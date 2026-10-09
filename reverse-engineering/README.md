# Obsidian Reverse Engineering

This folder contains the recovered JavaScript output from Obsidian's distributed binary, a full static analysis report, and a step-by-step guide to replicating the process.

Obsidian is a closed-source, proprietary Electron application. There is no public source repository. Everything here was recovered from the installed ASAR archive using static analysis and decompilation tools.

---

## What Is Here

| Path | Description |
|------|-------------|
| `ANALYSIS.md` | Full reverse engineering report: architecture, all 47 IPC channels, storage keys, security surface, graph statistics |
| `setup.md` | Step-by-step guide to extracting, decompiling, analyzing, patching, and repacking Obsidian |
| `decompiled/` | 197 modules recovered from `app.js` — the main renderer (CodeMirror, plugin API, vault engine) |
| `decompiled-main.js/` | 3 modules from `main.js` — the Electron main process (IPC handlers, OS APIs, auto-updater) |
| `decompiled-starter.js/` | 3 modules from `starter.js` — the vault picker bootstrapper |
| `decompiled-worker.js/` | 167 modules from `worker.js` — the background worker (search indexer, file watcher) |

---

## The Four Bundles

Obsidian ships four JavaScript bundles inside `obsidian.asar`. Each serves a distinct role:

**`app.js` (3.9 MB, 197 decompiled modules)**
The full renderer application. Contains CodeMirror 6, the plugin API, the vault engine, markdown processing, and all UI components. This is the main target for most patches.

**`main.js` (203 KB, 3 modules)**
The Electron main process. Registers all 47 IPC channels, manages `BrowserWindow`, handles the auto-updater, and bridges OS APIs to the renderer. Edit this to intercept or add IPC handlers.

**`starter.js` (461 KB, 3 modules)**
The vault selector UI shown before a vault is opened. Separate from the main renderer so it can load fast.

**`worker.js` (239 KB, 167 modules)**
A dedicated background thread. Handles search indexing and file watching so neither blocks the main UI thread.

---

## Key Findings

**Architecture**
- Full Electron app: main process, preload bridge, renderer, background worker, and several auxiliary renderer windows (quick look, help, sandbox)
- The plugin API (`registerMarkdownCodeBlockProcessor`, `registerEditorExtension`, etc.) is implemented entirely in `app.js`
- CodeMirror 6 is bundled inline, not loaded from a CDN

**IPC (47 channels)**
- `request-url` — renderer can proxy arbitrary HTTP requests through the main process
- `original-fs` — bypasses Electron's ASAR virtual filesystem for real disk access
- `register-cli` — renderer can dispatch CLI commands through main process
- `copy-asar` — renderer can trigger ASAR writes to disk
- Full list and analysis in `ANALYSIS.md`

**Notable bundled libraries**
- `lib/mermaid.min.js` — diagram rendering, lazy-loaded and initialized with `startOnLoad: false`
- `lib/scrypt.js` — vault encryption uses scrypt key derivation
- `lib/pdfjs/` — PDF viewer with WASM (openjpeg, qcms)
- `lib/pixi.min.js` — graph view canvas rendered with PixiJS

**How code block rendering works**
Obsidian maintains an internal `codeBlockPostProcessors` map. Calling `registerMarkdownCodeBlockProcessor(lang, fn)` adds an entry to this map. In Live Preview, CodeMirror checks `codeBlockPostProcessors.hasOwnProperty(lang)` to decide whether to render a code block as a widget. In Reading View, the markdown post-processor pipeline walks the DOM and calls the registered function for each matching block. This is the mechanism behind mermaid, the query language, and any plugin-registered language renderer.

---

## How to Replicate

See `setup.md` for the full step-by-step process, from extracting the ASAR on a fresh machine to running a patched build.

Short version:

```bash
# 1. Back up and extract
cp /usr/lib/obsidian/obsidian.asar ./obsidian.asar.bak
npx asar extract /usr/lib/obsidian/obsidian.asar ./obsidian-src

# 2. Decompile
npx @wakaru/cli@1.13.0 --unpack=auto --output ./decompiled ./obsidian-src/app.js

# 3. Analyze (open in REA, then use analyze_javascript_application and search_strings)

# 4. Patch ./obsidian-src/app.js directly, then repack
npx asar pack ./obsidian-src ./obsidian-patched.asar
electron43 ./obsidian-patched.asar
```

---

## Legal

For personal and educational use only. Keep this repository private.
This folder contains no original Obsidian source code — only recovered output from the publicly distributed binary.
Do not redistribute modified Obsidian binaries. See Obsidian's Terms of Service at obsidian.md/terms.
