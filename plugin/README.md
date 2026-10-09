# HTML & React Renderer

An Obsidian plugin that renders ` ```html ` and ` ```react ` fenced code blocks as live, interactive content inside your notes — in both Reading View and Live Preview.

---

## What It Does

**HTML blocks** — write plain HTML with inline styles and scripts. The block renders as a live HTML element. Scripts run in the note's DOM context.

**React blocks** — write JSX React components. The plugin transpiles them at render time and mounts them as fully interactive components. State, effects, and all React hooks work.

Both block types:
- Render in **Reading View** (always shown rendered)
- Render in **Live Preview** (rendered when your cursor is outside the block, raw code when your cursor is inside)

---

## Installation

This plugin is not listed in the Obsidian community plugin browser. Install it manually.

**Step 1 — Locate your vault's plugin folder**

In Obsidian, go to **Settings → About** and note your vault path. Then navigate to:

```
<your-vault>/.obsidian/plugins/
```

If the `plugins/` folder does not exist, create it.

**Step 2 — Copy the plugin files**

Create a folder named `html-react-renderer` inside `plugins/` and copy the three files into it:

```
<your-vault>/
└── .obsidian/
    └── plugins/
        └── html-react-renderer/
            ├── main.js
            ├── manifest.json
            └── styles.css
```

On Linux/macOS you can do this in one command:

```bash
mkdir -p "/path/to/your/vault/.obsidian/plugins/html-react-renderer"
cp main.js manifest.json styles.css \
   "/path/to/your/vault/.obsidian/plugins/html-react-renderer/"
```

**Step 3 — Enable the plugin**

1. Open Obsidian
2. Go to **Settings → Community plugins**
3. If Safe Mode is on, turn it off
4. Find **HTML & React Renderer** in the installed plugins list
5. Toggle it on

---

## Usage

### HTML Blocks

Write standard HTML inside a ` ```html ` block:

````markdown
```html
<div style="padding: 16px; background: #1a1a2e; border-radius: 8px;">
  <h2 style="color: #e94560; font-family: sans-serif;">Hello</h2>
  <p style="color: #ccc; font-family: sans-serif;">This is live HTML.</p>
</div>
```
````

Scripts work too:

````markdown
```html
<button id="btn" style="padding: 8px 16px;">Click me</button>
<p id="out"></p>
<script>
  document.getElementById('btn').addEventListener('click', () => {
    document.getElementById('out').textContent = 'Clicked ' + (++count) + ' times';
  });
  let count = 0;
</script>
```
````

### React Blocks

Write a React component inside a ` ```react ` block. The plugin automatically detects which component to render.

**Simple component:**

````markdown
```react
function App() {
  return <h2 style={{ fontFamily: 'sans-serif', color: '#4dc8ff' }}>Hello from React</h2>;
}
```
````

**With state:**

````markdown
```react
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ fontFamily: 'sans-serif', display: 'flex', gap: 12, alignItems: 'center' }}>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <span style={{ fontSize: 24 }}>{count}</span>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}
```
````

**With export default:**

````markdown
```react
export default function Greeting() {
  const [name, setName] = useState('');
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <input
        placeholder="Your name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      {name && <p>Hello, <strong>{name}</strong>!</p>}
    </div>
  );
}
```
````

**Multiple components in one block:**

````markdown
```react
function Badge({ label, color }) {
  return (
    <span style={{
      background: color, color: '#fff',
      padding: '2px 10px', borderRadius: 999,
      fontFamily: 'sans-serif', fontSize: 13,
    }}>
      {label}
    </span>
  );
}

function App() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Badge label="React" color="#61dafb" />
      <Badge label="Obsidian" color="#7c3aed" />
      <Badge label="Live" color="#16a34a" />
    </div>
  );
}
```
````

When multiple components are defined, the plugin renders `App` if it exists, otherwise the last capitalized function declaration.

---

## Available Hooks

All React hooks are available as top-level names — no `React.` prefix needed:

| Hook | Available as |
|------|-------------|
| `React.useState` | `useState` |
| `React.useEffect` | `useEffect` |
| `React.useRef` | `useRef` |
| `React.useMemo` | `useMemo` |
| `React.useCallback` | `useCallback` |
| `React.useReducer` | `useReducer` |
| `React.useContext` | `useContext` |
| `React.useId` | `useId` |
| `React.useLayoutEffect` | `useLayoutEffect` |

`React` itself is also available if you need it directly (e.g. `React.createElement`, `React.createContext`).

---

## Component Detection

The plugin finds your entry component in this order:

1. `export default function Foo` or `export default class Foo`
2. `export default <expression>`
3. A function or const named `App`
4. The last function declaration whose name starts with a capital letter

---

## Notes

**Internet required on first render.** React, ReactDOM, and Babel are loaded from a CDN on first use. After the first load they are cached for the rest of the session, so subsequent blocks render without network requests.

**CSS animations work.** Render a `<style>` tag as part of your component to use `@keyframes`:

```jsx
function App() {
  return (
    <>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner { animation: spin 1s linear infinite; display: inline-block; }
      `}</style>
      <span className="spinner">--</span>
    </>
  );
}
```

**No external imports.** Because there is no bundler, you cannot use `import` statements to pull in npm packages. Use CDN `<script>` tags in an `html` block if you need an external library before writing React on top of it.

**Styles are scoped to the block visually but not technically.** Class names in `<style>` tags apply globally to the document. Use unique class names or inline styles to avoid conflicts when multiple blocks use the same class name.

---

## Troubleshooting

**Block shows as plain code in Reading View**
The plugin is not enabled. Go to Settings → Community plugins and toggle it on.

**Block shows as plain code in Live Preview**
Move your cursor outside the block. Live Preview shows raw code when the cursor is inside the block, rendered when it is outside.

**"No component found" error**
Make sure your component function name starts with a capital letter (e.g. `function App()` not `function app()`).

**Component renders but hooks throw an error**
Check the Obsidian developer console (Ctrl+Shift+I) for the full error message. A common cause is calling hooks conditionally or outside a component body.

**Changes to the note do not re-render the block**
Move your cursor into the block and back out. This triggers a re-render in Live Preview.
