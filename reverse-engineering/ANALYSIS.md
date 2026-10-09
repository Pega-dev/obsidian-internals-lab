# Obsidian Reverse Engineering Analysis

**Target:** `/usr/lib/obsidian/obsidian.asar`  
**SHA256:** `146ef8470d8cbb4a6db209bdc19bf2bad13350444186c0fd93c31087b142b92f`  
**Format:** Electron ASAR (not encrypted, integrity verified)  
**Build origin:** macOS (`.DS_Store` artifact present in `lib/`)

---

## Decompiled Output

| Folder | Source | Modules | Size |
|--------|--------|---------|------|
| `decompiled/` | `app.js` (main renderer, 3.9MB) | 197 | 9.7MB |
| `decompiled-main.js/` | `main.js` (Electron main process, 203KB) | 3 | 320KB |
| `decompiled-starter.js/` | `starter.js` (Electron entry, 461KB) | 3 | 968KB |
| `decompiled-worker.js/` | `worker.js` (background worker, 239KB) | 167 | 1.1MB |

Decompiled with **Wakaru 1.13.0** (`--unpack=auto`).  
Variable names are minified (single letters) — logic and structure are readable.

---

## Architecture

```
obsidian.asar
├── index.js              ← Electron main entry
├── main.js               ← Main process (IPC handlers, BrowserWindow, updater)
├── starter.js            ← Bootstrapper / vault selector UI
├── app.js                ← Full renderer app (CodeMirror, plugin API, vault engine)
├── worker.js             ← Background thread (search indexing, file watching)
├── sim.js                ← Sandbox iframe simulator
├── enhance.js            ← Renderer enhancements
├── help.js               ← In-app help renderer
├── i18n.js               ← i18n runtime (i18next, 48 locales)
└── lib/
    ├── codemirror/       ← Editor (CM6 core + vim + markdown + modes)
    ├── pdfjs/            ← PDF viewer + WASM (openjpeg, qcms)
    ├── mermaid.min.js    ← Diagram rendering
    ├── mathjax/          ← Math rendering
    ├── pixi.min.js       ← Graph view canvas (PixiJS)
    ├── defuddle.full.js  ← Web clipper content extraction
    ├── scrypt.js         ← Vault encryption key derivation
    ├── readability.js    ← Mozilla Readability (article extraction)
    ├── reveal/           ← Slides (Reveal.js)
    └── turndown.js       ← HTML→Markdown conversion
```

---

## Electron Boundaries

| Layer | File | Role |
|-------|------|------|
| Main process | `main.js` | OS APIs, file system, auto-updater, BrowserWindow management |
| Preload | (metadata module) | Bridges main ↔ renderer via contextBridge |
| Renderer | `index.html` + `app.js` | Full Obsidian UI |
| Renderer | `starter.html` + `starter.js` | Vault picker |
| Renderer | `quicklook/index.html` | Quick Look |
| Renderer | `help.html` + `help.js` | Help panel |
| Worker | `worker.js` | Search index, file watcher (off main thread) |

**External Node modules used in main process:**  
`child_process`, `crypto`, `electron`, `fs`, `net`, `original-fs`, `os`, `path`, `url`, `util`

> `original-fs` bypasses Electron's ASAR virtual filesystem for real disk I/O.

---

## IPC Channels (47 total)

All handlers registered in `main.js` line 66.

### File System / Vault
| Channel | Direction | Notes |
|---------|-----------|-------|
| `vault` | both | Vault state sync |
| `vault-list` | both | List all vaults |
| `vault-open` | both | Open vault |
| `vault-move` | main-only | Move vault on disk |
| `vault-remove` | main-only | Remove vault from list |
| `vault-message` | main-only | Internal vault messages |
| `trash` | both | Send file to trash |
| `copy-asar` | both | Copy ASAR to disk |
| `desktop-dir` | both | Get desktop path |
| `documents-dir` | both | Get documents path |
| `get-default-vault-path` | main-only | Default vault location |
| `get-documents-path` | main-only | Documents folder |
| `file-url` | both | Convert path→file:// URL |
| `open-file` | both | Open file in OS |
| `resources` | main-only | Access app resources |

### Network / Updates
| Channel | Direction | Notes |
|---------|-----------|-------|
| `request-url` | main-only | Renderer-proxied HTTP fetch |
| `open-url` | both | shell.openExternal |
| `check-update` | both | Check for app update |
| `disable-update` | both | Suppress update |
| `latest-public-version` | both | Get latest version string |
| `adblock-frequency` | both | Ad block frequency setting |
| `adblock-lists` | both | Ad block lists |

### App Control
| Channel | Direction | Notes |
|---------|-----------|-------|
| `cli` / `register-cli` | both | CLI command dispatch (handle/invoke) |
| `relaunch` | both | Restart app |
| `is-closing` / `is-quitting` | both | Quit state query |
| `disable-gpu` | both | GPU acceleration toggle |
| `frame` | both | Window frame control (sync) |
| `policy` | both | App policy flags |
| `sandbox` | both | Sandbox vault path |
| `get-sandbox-vault-path` | both | Sandbox vault location |
| `insider-build` | both | Insider/beta channel flag |
| `starter` | both | Bootstrapper state |
| `terms` | both | Terms of service state |
| `version` | both | App version |
| `set-language` | both | UI language |
| `set-icon` / `get-icon` | both | Window icon |
| `print-to-pdf` | main-only | Print to PDF |
| `create-browser-session` | both | In-app browser session |
| `context-menu` | main-only | Native context menu |
| `help` | both | Help panel |
| `render-menu` / `set-menu` / `update-menu-items` | both | Native menu |

---

## Storage Keys

### localStorage
`obsidian`, `obsidian-vault-path`, `vim`, `spellcheck-languages`,
`mobile-selected-vault`, `most-recently-installed-version`,
`communityPluginSortOrder`, `communityThemeSortOrder`,
`local-themes`, `site-theme`, `MathJax-Menu-Settings`,
`history-show-diff`, `pdfjs.history`, `pdfjs.preferences`,
`pdfjs.sidebarView`, `pdfjs.sidebarWidth`

### sessionStorage
`obsidian-uri` — vault URI, accessible from renderer JS

### IndexedDB
`indexedDB.open` — persistent storage for vault data

---

## Security Surface

| Finding | Severity | Notes |
|---------|----------|-------|
| `request-url` proxies HTTP through main process | Medium | No static origin validation visible; renderer controls the URL |
| `open-url` calls shell.openExternal | Medium | Protocol handler abuse if URL unsanitized |
| `copy-asar` writes ASAR to disk from renderer | Low-Medium | Filesystem write path exposed to renderer |
| `register-cli` dynamic dispatch via ipcMain.handle | Medium | Renderer can invoke CLI commands |
| `original-fs` ASAR sandbox bypass | Low | Legitimate use but widens disk access surface |
| Inline blob Workers | Low-Medium | `new Worker(URL.createObjectURL(new Blob([code])))` — runtime-assembled code |
| `obsidian-uri` in sessionStorage | Low | Exfiltrable via XSS in a renderer page |
| `defuddle.full.js` parses untrusted HTML | Low-Medium | Web clipper; XSS if output rendered without sanitization |
| WASM modules (`openjpeg.wasm`, `qcms_bg.wasm`) | Info | Image decode in WASM sandbox; extends attack surface |
| `lib/.DS_Store` leaks build platform | Info | Built on macOS |

---

## Graph Statistics (from REA analyze_javascript_application)

| Kind | Count |
|------|-------|
| javascript-module | 291 |
| endpoint | 485 |
| ipc-channel | 47 |
| ipc-handler | 47 |
| listener | 40 |
| worker | 24 |
| storage node | 33 |
| boundary | 11 |
| electron-renderer | 4 |
| electron-main | 1 |
| electron-preload | 1 |
| browser-window | 2 |

### Edge Relations
`defines` (15,731) · `aliases` (15,271) · `reads` (13,618) · `captures` (11,260) · `writes-property` (7,566) · `returns-to-call` (6,340) · `calls` (5,290)

---

## Tools Used

- **REA** — artifact inspection, JS application graph, IPC boundary recovery
- **Wakaru 1.13.0** — webpack bundle splitting + syntax decompilation
- **npx asar** — ASAR extraction
