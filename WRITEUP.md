# Reverse Engineering Obsidian

**How a closed-source Electron app renders code blocks, what its internals look like, and what changes between releases.**

*Status: closed (December 2026). Personal and educational project.*

---

## Contents

1. [Summary](#1-summary)
2. [Target and tools](#2-target-and-tools)
3. [Process](#3-process)
4. [What is inside `obsidian.asar`](#4-what-is-inside-obsidianasar)
5. [Finding: how code blocks are rendered](#5-finding-how-code-blocks-are-rendered)
6. [Finding: the Electron and IPC surface](#6-finding-the-electron-and-ipc-surface)
7. [Applying it: a React and HTML renderer plugin](#7-applying-it-a-react-and-html-renderer-plugin)
8. [Tracking internals across releases: 1.14.5 to 1.15.0](#8-tracking-internals-across-releases-1145-to-1150)
9. [What did not work](#9-what-did-not-work)
10. [Reproducing](#10-reproducing)
11. [Retrospective](#11-retrospective)
12. [Legal](#12-legal)

---

## 1. Summary

Obsidian is a closed-source Electron app. It ships no source maps, but its JavaScript bundles are packed in a readable ASAR archive. This project:

- extracted and decompiled the 1.14.x bundles and mapped the app's architecture, its 47 IPC channels and its local storage keys;
- traced how Obsidian turns a fenced code block (such as `mermaid`) into a rendered widget, in both Reading View and Live Preview;
- used that pipeline to build a plugin that renders ` ```react ` and ` ```html ` blocks live in notes;
- built a repeatable diff of Obsidian's internal API between releases and applied it to 1.14.5 → 1.15.0.

Main results:

- **Rendering:** the code-block rendering path is one shared registry. Every language renderer, built-in or plugin, goes through it.
- **Public API:** the documented API was unchanged between 1.14.5 and 1.15.0.
- **Rebuild:** 1.15.0 was rebuilt with a different bundler and compile target. The Publish site renderer was removed from the desktop app, mermaid was replaced by a shim, and several undocumented methods that plugins use were renamed, merged or added.

## 2. Target and tools

| | |
|---|---|
| Target | `/usr/lib/obsidian/obsidian.asar` (Linux package). Analysis on 1.14.x; version diff on 1.14.5 and 1.15.0 |
| Format | Electron ASAR, not encrypted. A `lib/.DS_Store` file shows it was built on macOS |
| [asar](https://github.com/electron/asar) | Extract and repack the archive |
| [Wakaru](https://github.com/pionxzh/wakaru) 1.13.0 | Split webpack bundles into modules and clean up the syntax |
| [REA](https://www.npmjs.com/package/rea-agents) (`rea-agents`, 7.1.0 at close) | Artifact inventory, JavaScript application graph, IPC boundary recovery |
| acorn + custom scripts (`reverse-engineering/tools/`) | Class and method inventory and version diff, where REA could not finish |

## 3. Process

1. **Back up and extract** the ASAR into a working directory. Never edit the installed file.
2. **Decompile** each bundle with Wakaru (`--unpack=auto --provenance`), then read the code by searching for string literals. Identifiers are minified, but strings, IPC channel names, CSS classes and object property names survive.
3. **Analyse with REA:** `analyze_javascript_application` on the ASAR recovers the Electron layers, IPC channels and handlers, workers, storage access and endpoints.
4. **Confirm by reading the code** for anything the rest of this write-up depends on.
5. **Build the plugin** on the public plugin API, using what step 4 showed.
6. **Diff two releases**, matching classes by method names, which minification leaves intact.

## 4. What is inside `obsidian.asar`

```
obsidian.asar
├── index.js        Electron entry
├── main.js         Main process: IPC handlers, BrowserWindow, auto-updater (≈200 KB)
├── starter.js      Vault picker window (≈450 KB)
├── app.js          Renderer: UI, plugin API, vault engine, CodeMirror 6 (3.4–3.9 MB)
├── worker.js       Background worker: search indexing, file watching (≈240 KB)
├── sim.js, enhance.js, help.js, i18n.js (48 locales), quicklook/, sandbox/
└── lib/
    ├── codemirror/     CodeMirror 6 + vim + legacy modes
    ├── pdfjs/          PDF viewer, with WASM (openjpeg, qcms)
    ├── mathjax/        Math
    ├── pixi.min.js     Graph view (PixiJS)
    ├── pele.min.js     Diagram renderer (replaces mermaid from 1.15.0)
    ├── mermaid.min.js  Mermaid (removed in 1.15.0)
    ├── reveal/         Slides
    ├── scrypt.js       Key derivation for encryption
    └── defuddle, readability, turndown   Web clipping and HTML → Markdown
```

| Layer | Files |
|---|---|
| Main process | `main.js` |
| Renderer windows | `index.html` + `app.js` (main UI), `starter.html` + `starter.js` (vault picker), `quicklook/`, `help.html` |
| Worker | `worker.js` |

The REA graph of the 1.14.x ASAR had 291 JavaScript modules, 485 endpoint references, 47 IPC channels with 47 handlers, 24 workers, 33 storage nodes, 4 renderer entries, 1 main and 1 preload.

**A caveat on "decompiled modules".** Wakaru reported 197 modules for `app.js`. Its provenance map, however, shows that one module (`entry.js`) covered bytes 244,764–3,942,121, about 94% of the bundle. The other modules were small library shims. Obsidian's own code (vault, workspace, plugin manager, metadata cache) was never split apart, so it was read by searching for strings, not module by module.

## 5. Finding: how code blocks are rendered

Obsidian keeps one registry, internally named `codeBlockPostProcessors`, that maps a language name to a render function.

- `Plugin.registerMarkdownCodeBlockProcessor(lang, fn)` adds an entry. Built-in renderers such as mermaid and the query block are registered the same way.
- **Reading View:** the Markdown post-processor pipeline walks the rendered HTML. For each `<pre><code class="language-X">` it calls the registered function with the source text, a container element and a context object (`ctx`). `ctx` provides `addChild` (to tie a component's lifetime to the block), `getSectionInfo` (the block's line range) and `replace`.
- **Live Preview:** the CodeMirror 6 integration checks `codeBlockPostProcessors.hasOwnProperty(lang)` for each fenced block. When it matches, it replaces the block with a widget that runs the same function. When the cursor enters the block, it shows the raw source again.

This means no patching is needed to support a new language: registering a processor gives you both views. One CodeMirror rule matters when you build your own Live Preview widgets: **decorations that replace line breaks (multi-line block widgets) must come from a `StateField`, not a `ViewPlugin`.** CodeMirror rejects such replacements from view plugins.

As of 1.15.0, Obsidian's own Live Preview code-block widget has a new `updateCode` method. This suggests blocks are now updated in place rather than rebuilt (an inference; not verified at runtime).

## 6. Finding: the Electron and IPC surface

`main.js` registers 47 IPC channels. Grouped:

| Group | Channels |
|---|---|
| Vault and files | `vault`, `vault-list`, `vault-open`, `vault-move`, `vault-remove`, `vault-message`, `trash`, `copy-asar`, `desktop-dir`, `documents-dir`, `get-default-vault-path`, `get-documents-path`, `file-url`, `open-file`, `resources` |
| Network and updates | `request-url`, `open-url`, `check-update`, `disable-update`, `latest-public-version`, `adblock-frequency`, `adblock-lists` |
| App and window | `cli`, `register-cli`, `relaunch`, `is-closing`, `is-quitting`, `disable-gpu`, `frame`, `policy`, `sandbox`, `get-sandbox-vault-path`, `insider-build`, `starter`, `terms`, `version`, `set-language`, `set-icon`, `get-icon`, `print-to-pdf`, `create-browser-session`, `context-menu`, `help`, `render-menu`, `set-menu`, `update-menu-items` |

The main process also uses `child_process`, `crypto`, `fs`, `net`, `original-fs` (which reads files directly, bypassing Electron's ASAR layer), `os`, `path`, `url` and `util`.

**Storage keys.** `localStorage`: `obsidian`, `obsidian-vault-path`, `vim`, `spellcheck-languages`, `mobile-selected-vault`, `most-recently-installed-version`, `communityPluginSortOrder`, `communityThemeSortOrder`, `local-themes`, `site-theme`, `MathJax-Menu-Settings`, `history-show-diff`, `pdfjs.*`. `sessionStorage`: `obsidian-uri`. IndexedDB is also used.

**Security reading.** Most of what an IPC scan flags here is intended behaviour, not a vulnerability:

- **`request-url`** proxies HTTP through the main process. This is how the public `requestUrl()` API gets around browser CORS rules for plugins.
- **`open-url`** calls `shell.openExternal`, which is normal for opening links.
- **Plugins run with full Node.js access in the renderer.** This is Obsidian's documented trust model: installing a community plugin means trusting its code.

The useful observation is about scope. Any code in the renderer, whether a plugin or an injected script, can reach every channel above, including `copy-asar`, `register-cli` and HTTP requests without CORS limits. No vulnerability was found or claimed.

## 7. Applying it: a React and HTML renderer plugin

`plugin/` is a working community plugin built on the findings in section 5:

- **What it renders:** ` ```react ` blocks become live React 18 components. React, ReactDOM and Babel load from a CDN on first use and are then cached. JSX is compiled at render time, and hooks are available without the `React.` prefix. The entry component is found by `export default`, then a function named `App`, then the last capitalised function.
- **HTML blocks:** ` ```html ` blocks are rendered as live HTML in the note itself, with no iframe, so their scripts run with the note's access.
- **Live Preview:** a CodeMirror `StateField` replaces fences with widgets and shows the source again when the cursor enters a block.
- **Animation Chat** (sidebar): sends a screenshot to a local vision LLM (Ollama or llama.cpp), gets React code back, previews it live and inserts it as a block.

Install by copying `plugin/` into `<vault>/.obsidian/plugins/html-react-renderer/` and enabling it under **Community plugins**. Sample notes are in `examples/`.

Honest assessment: the plugin shows the technique works, but very few Obsidian users write React in their notes. It is a demo, not a product.

## 8. Tracking internals across releases: 1.14.5 to 1.15.0

Plugins often rely on undocumented internals (`app.plugins`, Bases, view internals), and these break silently between releases. Diffing them is the reusable part of this project. Full results: [`reverse-engineering/version-diffs/1.14.5-to-1.15.0.md`](reverse-engineering/version-diffs/1.14.5-to-1.15.0.md).

| | 1.14.5 | 1.15.0 |
|---|---|---|
| `app.js` | 3,942,126 B | 3,372,270 B (−14%) |
| Build | webpack 5, TypeScript compiled to ES5 | esbuild, native ES classes |
| Classes / methods | 1,025 / 6,702 | 986 / 6,578 |

**Results**

- **Documented API: no change.** All 331 `obsidian.d.ts` method names present in 1.14.5 are present in 1.15.0, and none were added.
- **Complete rebuild.** Minified names and code shape all changed, so anything that matched Obsidian's minified code by pattern breaks.
- **Publish site renderer removed** from the desktop app: about 10 classes, including `getPublicHref`, `isCustomDomain` and `tryUnlockSite`.
- **Mermaid replaced.** `lib/mermaid.min.js` was deleted. Diagrams render through `pele`, and a compatibility object is installed as `window.mermaid` (`initialize`, `render`, `parse`, `mermaidAPI`).
- **Undocumented API changes:**
  - In Bases, `setGlobalFilters` and `setViewFilters` were merged into `setFilters(global, viewName, viewFilters)`.
  - Also in Bases, `getWidgetForIdent` was replaced by `getWidgetForProperty` and `evaluateProperty`.
  - New: `FileManager.insertIntoHeadingSection`, `app.plugins.writePluginFiles`, `MarkdownView.showSource`, tab `moveTab`/`getTabGroup`, and separate desktop and mobile PDF export methods.
- **Split, not removed:** the suggest dropdown class became a base class plus a subclass, and all its methods are still inherited.

**Method.** `tools/extract.js` parses `app.js` with acorn and lists each class's methods. It handles both native `class` bodies and ES5 `X.prototype.m = function` output, because minifiers keep property names. `tools/diff.py` labels classes with their `obsidian.d.ts` names and pairs classes across versions by unique best overlap of method names. It treats a removed/added method pair as a rename when the two bodies share property names and string literals. Every reported change was then checked against raw occurrence counts and read in context. Static only; fields are not compared.

## 9. What did not work

- **REA on `app.js`.** `analyze_javascript_application` returned 0 modules for both 1.14.5 and 1.15.0. It hit its limit of 524,288 alias states, even in `structure-only` mode with a 4 GB heap. So `compare_application_versions` had nothing to work with, and the version diff uses the custom scripts instead.
- **Wakaru on Obsidian's own code.** About 94% of `app.js` stayed one blob (section 4). Since 1.15.0 the bundle is esbuild output with no webpack module boundaries, so module splitting no longer applies.
- **Names.** There are no source maps, so original identifiers cannot be recovered. Classes can only be named by matching them against `obsidian.d.ts` or by inference from their method names.
- **Runtime confirmation.** All findings are static. None were confirmed by running a debugger against the app.

## 10. Reproducing

Prerequisites: Node.js 18+, Python 3, and `npm install -g rea-agents` for the REA steps.

```bash
# Extract (work on a copy, never the installed file)
cp /usr/lib/obsidian/obsidian.asar ./obsidian.asar.bak
npx asar extract ./obsidian.asar.bak ./obsidian-src

# Decompile a webpack-era bundle (≤ 1.14.x)
npx @wakaru/cli@1.13.0 --unpack=auto --provenance --output ./decompiled ./obsidian-src/app.js

# Application graph, IPC and storage (REA CLI; also available as an MCP server)
rea analyze-javascript-application "$PWD/obsidian-src" --json > graph.json

# Version diff: old builds are often in the package cache, e.g. on Arch:
#   tar -xf /var/cache/pacman/pkg/obsidian-<ver>-x86_64.pkg.tar.zst usr/lib/obsidian/obsidian.asar
npm install acorn@8 acorn-walk@8
node --max-old-space-size=6144 reverse-engineering/tools/extract.js old/app.js old.json
node --max-old-space-size=6144 reverse-engineering/tools/extract.js new/app.js new.json
npm pack obsidian && tar -xzf obsidian-*.tgz      # public obsidian.d.ts for labels
python3 -I reverse-engineering/tools/diff.py old.json new.json package/obsidian.d.ts diff.json
```

To test a patched build without touching the installed app: `npx asar pack ./obsidian-src ./patched.asar && electron ./patched.asar`. The plugin route (section 7) needs no patching and survives updates.

## 11. Retrospective

- **The most valuable output was the release diff, not the plugin.** Knowing what changed internally between releases is something plugin authors need, and it is rarely documented.
- **Most "security findings" from an automated IPC scan were designed features.** Reading the code was needed to tell them apart.
- **Tool limits were the main constraint.** Both decompiler-style splitting and graph analysis fail on a single 3–4 MB bundle with no module boundaries. A simple, purpose-built extractor that relies on what minification keeps (property names) worked better.
- **If this were continued**, the natural next steps would be:
  - running the diff on every release;
  - comparing `main.js` and `worker.js`;
  - contributing results to the community's undocumented-API type definitions.

## 12. Legal

For personal and educational use. Obsidian is proprietary. This repository contains no Obsidian source or decompiled output, only notes, findings, the author's own scripts and the plugin. The decompiled output that was committed earlier is still in git history: keep the repository private, or rewrite its history before publishing. Do not redistribute modified Obsidian builds; see [obsidian.md/terms](https://obsidian.md/terms).
