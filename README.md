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

## Animation Chat (AI Code Generator)

A right-sidebar chatbot that turns a screenshot or mockup into a live animated React component — powered by a local vision LLM (Ollama or llama.cpp).

### How to use

1. Click the **✨ sparkles** ribbon icon on the left sidebar — the Animation Chat panel opens on the right
2. Drop an image, paste it (`Ctrl+V`), or click to browse
3. Hit **Send** (or type a description first, e.g. *"make it dark themed with glowing borders"*)
4. The LLM generates React code; a live preview appears below the chat
5. Chat back to iterate: *"add a pulse animation"*, *"make the button bigger"*
6. Hit **⬆ Insert into note** to drop the final code as a ` ```react ` block in the active note

### Requirements

A local vision-capable LLM must be running before you click Send:

**Ollama (recommended):**
```bash
ollama serve          # keep this running
ollama pull llava     # or moondream for faster results
```

**llama.cpp server:**
```bash
./llama-server -m your-llava.gguf --mmproj your-mmproj.gguf
```

### Settings

Go to **Settings → HTML & React Renderer**:

| Setting | Default | Description |
|---------|---------|-------------|
| LLM server URL | `http://localhost:11434` | Base URL of Ollama or llama.cpp |
| Server type | `Ollama` | API format to use |
| Model name | `llava` | Vision model (`llava`, `llava:13b`, `moondream`, `qwen2-vl`) |
| System prompt | *(built-in)* | Instructions prepended to every request |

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
mkdir -p "/path/to/your/vault/.obsidian/plugins/html-react-renderer"
cp main.js manifest.json styles.css \
  "/path/to/your/vault/.obsidian/plugins/html-react-renderer/"
```

Then: **Settings → Community plugins → turn off Safe Mode → enable HTML & React Renderer**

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
