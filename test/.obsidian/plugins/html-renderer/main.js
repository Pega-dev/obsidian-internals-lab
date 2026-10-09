'use strict';

var obsidian = require('obsidian');
var view = require('@codemirror/view');
var state = require('@codemirror/state');

// Cache loaded external scripts so CDN hits only happen once per session
const scriptCache = new Map(); // url -> Promise<void>

function loadScript(src) {
  if (scriptCache.has(src)) return scriptCache.get(src);
  const p = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  scriptCache.set(src, p);
  return p;
}

// ── React renderer ────────────────────────────────────────────────────────────

const REACT_URL     = 'https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js';
const REACT_DOM_URL = 'https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js';
const BABEL_URL     = 'https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.5/babel.min.js';

async function loadReactStack() {
  await Promise.all([loadScript(REACT_URL), loadScript(REACT_DOM_URL)]);
  await loadScript(BABEL_URL);
}

async function renderReactInto(container, source) {
  container.innerHTML = '';
  const wrap = container.createDiv({ cls: 'react-renderer-root' });

  try {
    await loadReactStack();

    let code = source.trim();
    let entryPoint = null;

    // export default function Foo / export default class Foo
    code = code.replace(/\bexport\s+default\s+(function|class)\s+(\w+)/, (_, kw, name) => {
      entryPoint = name;
      return `${kw} ${name}`;
    });

    // export default <expr>
    if (!entryPoint) {
      code = code.replace(/\bexport\s+default\s+/, () => {
        entryPoint = '__ReactEntry__';
        return 'var __ReactEntry__ = ';
      });
    }

    // No explicit export: look for function App, or last capitalized function
    if (!entryPoint) {
      if (/\bfunction\s+App\b|\bconst\s+App\s*=/.test(code)) {
        entryPoint = 'App';
      } else {
        const fns = [...code.matchAll(/\bfunction\s+([A-Z]\w*)\s*[\({]/g)];
        if (fns.length) entryPoint = fns[fns.length - 1][1];
      }
    }

    if (!entryPoint) {
      throw new Error(
        'No component found. Define a function starting with a capital letter (e.g. function App()) or use "export default".'
      );
    }

    const transpiled = window.Babel.transform(code, {
      presets: ['react'],
      filename: 'block.jsx',
    }).code;

    const R = window.React;
    // Expose React hooks as top-level names so components can destructure or call them directly
    const runner = new Function(
      'React', 'useState', 'useEffect', 'useRef', 'useMemo', 'useCallback',
      'useReducer', 'useContext', 'useId', 'useLayoutEffect',
      `${transpiled}\nreturn typeof ${entryPoint} !== 'undefined' ? ${entryPoint} : null;`
    );

    const Component = runner(
      R, R.useState, R.useEffect, R.useRef, R.useMemo, R.useCallback,
      R.useReducer, R.useContext, R.useId, R.useLayoutEffect
    );

    if (typeof Component !== 'function') {
      throw new Error(`'${entryPoint}' is not a function or class component.`);
    }

    const root = window.ReactDOM.createRoot(wrap);
    root.render(R.createElement(Component));
    wrap._reactRoot = root;

  } catch (e) {
    wrap.createEl('pre', { cls: 'react-renderer-error', text: '⚠ ' + e.message });
    console.error('[html-renderer] React error:', e);
  }
}

class ReactBlockChild extends obsidian.MarkdownRenderChild {
  constructor(el, source) {
    super(el);
    this.source = source;
  }

  onload() {
    renderReactInto(this.containerEl, this.source);
  }

  onunload() {
    const wrap = this.containerEl.querySelector('.react-renderer-root');
    if (wrap && wrap._reactRoot) {
      wrap._reactRoot.unmount();
    }
  }
}

// Parse an HTML string and render it into `container` (a real DOM node)
async function renderHtmlInto(container, rawHtml) {
  container.innerHTML = '';

  const wrap = container.createDiv({ cls: 'html-renderer-root' });

  // Parse via DOMParser to extract parts
  const parser = new DOMParser();
  // Wrap in a body so DOMParser doesn't strip things
  const doc = parser.parseFromString(rawHtml, 'text/html');

  // 1. Inject <style> tags scoped into the wrapper
  for (const style of doc.querySelectorAll('style')) {
    const el = document.createElement('style');
    el.textContent = style.textContent;
    wrap.appendChild(el);
  }

  // 2. Clone non-script, non-style body content into wrapper
  for (const node of doc.body.childNodes) {
    if (node.nodeName === 'SCRIPT' || node.nodeName === 'STYLE') continue;
    wrap.appendChild(document.importNode(node, true));
  }

  // 3. Load external scripts in order, then run inline scripts
  const scripts = Array.from(doc.querySelectorAll('script'));
  const externalSrcs = scripts
    .filter(s => s.src && s.type !== 'text/babel')
    .map(s => s.src);

  // Load all external scripts (cached after first load)
  for (const src of externalSrcs) {
    try { await loadScript(src); } catch (e) { console.warn('[html-renderer] failed to load', src, e); }
  }

  // Run inline scripts (including Babel-transpiled ones)
  for (const script of scripts) {
    if (script.src) continue; // already loaded above
    try {
      let code = script.textContent;
      if (script.type === 'text/babel' && window.Babel) {
        code = window.Babel.transform(code, { presets: ['react'] }).code;
      }
      // Give inline script access to the wrapper element as `container`
      const fn = new Function('container', code);
      fn(wrap);
    } catch (e) {
      const err = wrap.createEl('pre', { cls: 'html-renderer-error' });
      err.textContent = '⚠ ' + e.message;
      console.error('[html-renderer] script error:', e);
    }
  }
}

// ── Reading View ─────────────────────────────────────────────────────────────

class HtmlBlockChild extends obsidian.MarkdownRenderChild {
  constructor(el, source) {
    super(el);
    this.source = source;
  }

  onload() {
    renderHtmlInto(this.containerEl, this.source);
  }
}

// ── Live Preview (CodeMirror 6) ───────────────────────────────────────────────

class HtmlWidget extends view.WidgetType {
  constructor(html) {
    super();
    this.html = html;
  }

  eq(other) {
    return other instanceof HtmlWidget && other.html === this.html;
  }

  toDOM() {
    const wrap = document.createElement('div');
    wrap.className = 'html-renderer-lp';
    renderHtmlInto(wrap, this.html);
    return wrap;
  }

  ignoreEvent() { return false; }
}

class ReactWidget extends view.WidgetType {
  constructor(code) {
    super();
    this.code = code;
  }

  eq(other) {
    return other instanceof ReactWidget && other.code === this.code;
  }

  toDOM() {
    const wrap = document.createElement('div');
    wrap.className = 'html-renderer-lp';
    renderReactInto(wrap, this.code);
    return wrap;
  }

  destroy(dom) {
    const root = dom.querySelector('.react-renderer-root');
    if (root && root._reactRoot) root._reactRoot.unmount();
  }

  ignoreEvent() { return false; }
}

const FENCE_RE = /^```(html|react)\n([\s\S]*?)^```/gm;

function buildDecorations(editorState) {
  const builder = new state.RangeSetBuilder();
  const doc = editorState.doc.toString();
  const cursorHead = editorState.selection.main.head;

  FENCE_RE.lastIndex = 0;
  let m;
  while ((m = FENCE_RE.exec(doc)) !== null) {
    const from = m.index;
    const to = from + m[0].length;
    if (cursorHead > from && cursorHead < to) continue;
    const lang = m[1];
    const code = m[2];
    builder.add(from, to, view.Decoration.replace({
      widget: lang === 'react' ? new ReactWidget(code) : new HtmlWidget(code),
    }));
  }
  return builder.finish();
}

// StateField (not ViewPlugin) is required for decorations that span line breaks
const livePreviewExt = state.StateField.define({
  create(editorState) { return buildDecorations(editorState); },
  update(decos, tr) {
    if (tr.docChanged || tr.selection) return buildDecorations(tr.state);
    return decos.map(tr.changes);
  },
  provide: f => view.EditorView.decorations.from(f),
});

// ── Plugin ────────────────────────────────────────────────────────────────────

class HtmlRendererPlugin extends obsidian.Plugin {
  async onload() {
    console.log('[html-renderer] loading');

    this.registerMarkdownCodeBlockProcessor('html', (source, el, ctx) => {
      ctx.addChild(new HtmlBlockChild(el, source));
    });

    this.registerMarkdownCodeBlockProcessor('react', (source, el, ctx) => {
      ctx.addChild(new ReactBlockChild(el, source));
    });

    try {
      this.registerEditorExtension([livePreviewExt]);
    } catch (e) {
      console.warn('[html-renderer] live preview registration failed:', e);
    }

    console.log('[html-renderer] loaded');
  }

  onunload() {
    scriptCache.clear();
    console.log('[html-renderer] unloaded');
  }
}

module.exports = HtmlRendererPlugin;
