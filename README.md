# obsidian-re

Reverse engineering workspace for Obsidian — decompiled bundles, static analysis, IPC map, and a live plugin built from the findings.

> **Private repo. For personal/educational use only.**
> Obsidian is closed source. This repo contains no original Obsidian source code — only recovered output from the publicly distributed binary.

---

## What's Here

| Path | Description |
|------|-------------|
| `reverse-engineering/` | All RE artifacts: decompiled bundles, full analysis report, and step-by-step replication guide |
| `plugin/` | Standalone plugin folder — copy this into your vault to install the HTML & React Renderer |
| `main.js` | Plugin source (development copy, mirrors `plugin/main.js`) |
| `manifest.json` | Plugin manifest (development copy) |
| `styles.css` | Plugin styles (development copy) |
| `test/` | Obsidian vault used for testing the plugin, with sample notes |

---

## React Renderer Plugin

A custom Obsidian plugin built directly from the reverse engineering findings. It renders ` ```react ` fenced code blocks as live, interactive React components inside notes — in both Reading View and Live Preview.

<!-- VIDEO DEMO -->
<!-- Paste your demo video embed or link here -->

### How it works

When a note containing a ` ```react ` block is opened, the plugin:

1. Lazily loads React 18, ReactDOM, and Babel Standalone from a CDN (cached after first load, so subsequent blocks render without network requests)
2. Transpiles the JSX at render time using Babel
3. Detects the entry component — by `export default`, a function named `App`, or the last capitalized function declaration
4. Mounts the component with `ReactDOM.createRoot` into a wrapper div
5. Unmounts cleanly when the note is closed or the block is edited

In Live Preview, the plugin registers a CodeMirror 6 `StateField` that watches the document for ` ```react ` fences and replaces them with rendered widgets. The cursor entering a block switches it back to raw code for editing.

All React hooks (`useState`, `useEffect`, `useRef`, etc.) are available as top-level names inside the block — no `React.` prefix needed.

### How it was built from the reverse engineering

The mermaid rendering pipeline in `obsidian.asar` was analyzed using REA to understand:

- How `registerMarkdownCodeBlockProcessor` populates the internal `codeBlockPostProcessors` map
- How Live Preview's CodeMirror widget system checks `codeBlockPostProcessors.hasOwnProperty(lang)` to decide which blocks to render as widgets
- The shape of the `ctx` object passed to processors (`addChild`, `getSectionInfo`, `replace`)
- Why a `StateField` is required instead of a `ViewPlugin` for decorations that span line breaks

The React plugin replicates the same pattern that Obsidian uses internally for mermaid, applied to JSX.

### Install

```bash
cp main.js manifest.json styles.css \
  "/path/to/your/vault/.obsidian/plugins/html-renderer/"
```

Then: **Settings → Community plugins → turn off Safe Mode → enable HTML Renderer**

### Usage

```
```react
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}
```
```

Component detection order: `export default` → function named `App` → last capitalized function declaration.

---

## HTML Renderer Plugin

Also included: the original HTML renderer. Renders ` ```html ` fenced blocks as live HTML inside notes.

- **Live Preview** — renders as you type, switches to raw code when the cursor is inside the block
- **Reading View** — always rendered
- Scripts execute in the note's DOM context (no iframe)
- External scripts are cached after first load

---

## Reverse Engineering

See [`reverse-engineering/`](reverse-engineering/) for the full artifacts:

- [`reverse-engineering/README.md`](reverse-engineering/README.md) — what was found, key findings, architecture overview
- [`reverse-engineering/setup.md`](reverse-engineering/setup.md) — step-by-step guide to replicating the process on a fresh machine
- [`reverse-engineering/ANALYSIS.md`](reverse-engineering/ANALYSIS.md) — full report: 47 IPC channels, storage keys, security surface, graph statistics

Tools used:

| Tool | Purpose |
|------|---------|
| REA (rea.dev) | Artifact inspection, JS application graph, IPC boundary analysis |
| Wakaru 1.13.0 | Webpack bundle splitting and syntax decompilation |
| npx asar | ASAR extraction and repacking |

---

## Legal

For personal and educational use only. Keep this repo private.
Do not redistribute modified Obsidian binaries — see Obsidian's Terms of Service at obsidian.md/terms.
