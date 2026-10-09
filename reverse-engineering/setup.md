# Setup Guide — Reverse Engineering Obsidian

This guide walks through the complete process: extracting the ASAR, decompiling the JavaScript bundles, analyzing the application with REA, making a patch, and running the result. It assumes a Linux machine with Obsidian installed system-wide.

You are not compiling Obsidian from source — no source exists publicly. You are decompiling the distributed binary, reading what you recover, and optionally repacking a patched version.

---

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 18 or newer | `pacman -S nodejs` or `nvm install 18` |
| npm / npx | bundled with Node | — |
| asar | any | used via `npx asar` (auto-downloaded) |
| Wakaru | 1.13.0 | `npm install -g @wakaru/cli@1.13.0` |
| Electron | 43 | `pacman -S electron43` or system package |
| REA | current | download from rea.dev |

Confirm your setup:

```bash
node --version       # should be v18+
electron43 --version
npx asar --version
wakaru --version     # if installed globally
```

---

## Step 1 — Back Up the Original ASAR

Never modify the system-installed ASAR in place. Always work on a copy.

```bash
cp /usr/lib/obsidian/obsidian.asar ~/obsidian.asar.bak
```

Keep this backup. Obsidian's auto-updater will overwrite the system file on the next update, but if you have replaced it yourself and need to restore quickly, this is your recovery path.

---

## Step 2 — Extract the ASAR

```bash
npx asar extract /usr/lib/obsidian/obsidian.asar ./obsidian-src
```

This produces a directory `./obsidian-src/` with the full file tree:

```
obsidian-src/
├── index.js          Electron main entry point
├── main.js           Main process (IPC, BrowserWindow, updater)
├── starter.js        Vault picker UI
├── app.js            Full renderer application (3.9 MB)
├── worker.js         Background worker (search, file watching)
├── sim.js            Sandbox iframe simulator
├── enhance.js        Renderer enhancements
├── i18n.js           i18n runtime
├── help.js           Help panel renderer
├── index.html
├── starter.html
├── package.json
└── lib/
    ├── codemirror/   CodeMirror 6 core + extensions
    ├── mermaid.min.js
    ├── mathjax/
    ├── pdfjs/
    ├── pixi.min.js
    └── scrypt.js
```

The file you will spend most time reading is `app.js`. It contains the entire Obsidian UI, the plugin API, and the vault engine.

---

## Step 3 — Decompile the Bundles with Wakaru

The JavaScript files in `obsidian-src/` are minified webpack bundles. Wakaru splits them into individual modules and deobfuscates the syntax, making them readable.

Run Wakaru on each bundle separately:

```bash
# Main renderer — largest, most features
npx @wakaru/cli@1.13.0 \
  --unpack=auto \
  --output ./decompiled \
  --provenance \
  ./obsidian-src/app.js

# Electron main process — IPC handlers, OS APIs
npx @wakaru/cli@1.13.0 \
  --unpack=auto \
  --output ./decompiled-main.js \
  ./obsidian-src/main.js

# Vault picker bootstrapper
npx @wakaru/cli@1.13.0 \
  --unpack=auto \
  --output ./decompiled-starter.js \
  ./obsidian-src/starter.js

# Background worker — search and file watching
npx @wakaru/cli@1.13.0 \
  --unpack=auto \
  --output ./decompiled-worker.js \
  ./obsidian-src/worker.js
```

Each command produces a folder with:
- `entry.js` — the module that ties everything together
- `module-NNNN.js` — one file per webpack module
- `provenance.json` (if `--provenance` is passed) — maps each output module back to its byte range in the original bundle

Variable names remain minified (single letters) because the original TypeScript identifiers are stripped at build time and cannot be recovered. However, string literals, IPC channel names, CSS class names, and function structure are all preserved and readable.

Expected output sizes:

| Bundle | Output folder | Modules |
|--------|---------------|---------|
| `app.js` | `decompiled/` | 197 |
| `main.js` | `decompiled-main.js/` | 3 |
| `starter.js` | `decompiled-starter.js/` | 3 |
| `worker.js` | `decompiled-worker.js/` | 167 |

---

## Step 4 — Analyze with REA

REA performs static analysis on the ASAR directly, without decompiling. It recovers the application graph, IPC boundaries, storage access patterns, and cross-module call relationships.

Open the ASAR in REA:

```
File: /usr/lib/obsidian/obsidian.asar
```

Useful REA operations:

**`analyze_javascript_application`** — builds the full application graph: modules, endpoints, IPC channels, workers, storage nodes, and the edges between them. Run this first to get an overview.

**`inspect_artifact`** — lists all files in the ASAR with sizes and hashes. Use this to confirm what is bundled and check integrity.

**`search_strings`** — search string literals across the entire bundle. This is the fastest way to find code related to a specific feature, because string literals are never mangled.

```
Examples of useful searches:
  "mermaid"                   find diagram rendering code
  "registerMarkdownCodeBlock" find the plugin code block API
  "request-url"               find the HTTP proxy IPC handler
  "codeBlockPostProcessors"   find the Live Preview rendering map
```

**`get_call_graph`** or **`build_call_path`** — trace how a function is called from an entry point. Use this once you find a function of interest to understand its context.

**`search_procedures`** — find functions by name pattern. Useful for locating minified but structurally recognizable patterns.

The recovered IPC channel map (47 channels), storage key list, and security surface from this analysis are documented in full in `ANALYSIS.md`.

---

## Step 5 — Navigate the Decompiled Code

**Start at the entry point.**
`decompiled/entry.js` shows how modules are wired together. Follow the imports to find subsystems.

**Search by string literal, not by function name.**
Minified identifiers are meaningless. String literals are not minified. If you want to find where Obsidian registers the mermaid renderer, search for the string `"mermaid"`. If you want to find the vault encryption logic, search for `"scrypt"`.

```bash
grep -rn "mermaid" decompiled/
grep -rn "codeBlockPostProcessors" decompiled/
grep -rn "registerMarkdownCodeBlockProcessor" decompiled/
```

**Cross-reference with the minified bundle.**
When you find the logic you want in `decompiled/module-NNNN.js`, use a nearby unique string to locate the same code in `obsidian-src/app.js`. This is necessary because you patch the original bundle, not the decompiled output.

```bash
# Example: find "mermaid.min.js" in the original bundle
grep -n "mermaid.min.js" obsidian-src/app.js
```

**Use `ANALYSIS.md` as a map.**
The analysis report documents the major subsystems, all 47 IPC channels, and the security surface. Read it before diving into the code so you know which module handles what.

---

## Step 6 — Make a Patch

Edit files inside `./obsidian-src/` directly. The decompiled output in `decompiled/` is for reading — it is not what gets repacked.

```bash
# Open the file you want to patch
code ./obsidian-src/app.js

# Find the relevant section (search by string literal found in Step 5)
# Make your edit, save
```

For plugins (adding new functionality without touching Obsidian internals), you do not need to patch `app.js` at all. Use the plugin API — `registerMarkdownCodeBlockProcessor`, `registerEditorExtension`, etc. — in a standard community plugin. This is safer and survives Obsidian updates.

---

## Step 7 — Repack the ASAR

```bash
npx asar pack ./obsidian-src ./obsidian-patched.asar
```

Verify it packed correctly:

```bash
npx asar list ./obsidian-patched.asar | head -20
```

---

## Step 8 — Run the Patched Build

**Without touching the system install (recommended for testing):**

```bash
electron43 ./obsidian-patched.asar
```

This runs the patched ASAR in Electron without affecting the system Obsidian installation. Vaults and settings are shared with the normal installation (same `~/.config/obsidian/`).

**Replacing the system install (requires root):**

```bash
# Back up first (if you have not already)
sudo cp /usr/lib/obsidian/obsidian.asar /usr/lib/obsidian/obsidian.asar.bak

# Replace
sudo cp ./obsidian-patched.asar /usr/lib/obsidian/obsidian.asar

# Launch normally
obsidian
```

**Restore the original at any time:**

```bash
sudo cp /usr/lib/obsidian/obsidian.asar.bak /usr/lib/obsidian/obsidian.asar
```

---

## Iteration Loop

Once the workflow is set up, the loop is fast — no compilation step needed:

```bash
# Edit obsidian-src/app.js, then:
npx asar pack ./obsidian-src ./obsidian-patched.asar && electron43 ./obsidian-patched.asar
```

---

## Known Limitations

**No source maps.** Obsidian's public release does not include source maps. Original TypeScript identifiers are not recoverable. You read the decompiled output with single-letter variable names.

**Repacking does not re-minify.** The patched ASAR contains the original minified bundle with your edits. The file size may grow slightly if you add code, but startup time is not meaningfully affected.

**Auto-updater overwrites the system file.** When Obsidian updates, `/usr/lib/obsidian/obsidian.asar` is replaced. Keep your backup and maintain a patch script if you need changes to persist across updates.

**Dynamic requires.** Some modules use `require()` with computed paths. Static analysis (including REA) cannot trace all call targets. In practice, the static view is complete enough for most tasks.

---

## Legal

For personal and educational use only. Keep this repository private.
Do not redistribute modified Obsidian binaries. See Obsidian's Terms of Service at obsidian.md/terms.
