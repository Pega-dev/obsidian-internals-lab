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

    // No explicit export: look for capitalized function/const, then arrow fn, then wrap
    if (!entryPoint) {
      // const App = ... (arrow or function expression)
      const constMatch = code.match(/\bconst\s+([A-Z]\w*)\s*=/);
      if (constMatch) {
        entryPoint = constMatch[1];
      } else {
        const fns = [...code.matchAll(/\bfunction\s+([A-Z]\w*)\s*[\({]/g)];
        if (fns.length) entryPoint = fns[fns.length - 1][1];
      }
    }

    // Last resort: rename a lowercase function/const to App, or wrap bare JSX
    if (!entryPoint) {
      const lcFn = code.match(/\bfunction\s+([a-z]\w*)\s*[\({]/);
      const lcConst = code.match(/\bconst\s+([a-z]\w*)\s*=/);
      if (lcFn) {
        code = code.replace(new RegExp(`\\bfunction\\s+${lcFn[1]}\\b`), `function App`);
        entryPoint = 'App';
      } else if (lcConst) {
        code = code.replace(new RegExp(`\\bconst\\s+${lcConst[1]}\\s*=`), `const App =`);
        entryPoint = 'App';
      } else {
        // Bare JSX or expression — wrap it
        code = `function App() { return (${code}); }`;
        entryPoint = 'App';
      }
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

// ── Animation Chat ────────────────────────────────────────────────────────────

const CHAT_VIEW_TYPE = 'animation-chat';

const DEFAULT_SETTINGS = {
  llmServerUrl: 'http://localhost:11434',
  llmServerType: 'ollama',
  modelName: 'llava',
  systemPrompt:
    'You are an expert React developer. Help the user build animated React components. ' +
    'When generating or updating code: output ONLY raw JSX/JS inside a ```jsx fence. ' +
    'Never use import statements — React hooks (useState, useEffect, useRef, useMemo, useCallback) ' +
    'are already available as globals. Use inline styles or a <style> tag for CSS animations. ' +
    'The code must contain a capitalized function or const component (e.g. function App()).',
};

function stripFences(text) {
  const fenced = text.match(/```(?:jsx?|tsx?|react|javascript)?\n?([\s\S]*?)```/i);
  if (fenced) return fenced[1].trim();
  return text.trim();
}

function stripImports(code) {
  return code
    .replace(/^import\s[\s\S]*?from\s+['"][^'"]+['"]\s*;?\n?/gm, '')
    .replace(/^import\s+['"][^'"]+['"]\s*;?\n?/gm, '')
    .trim();
}

function cleanCode(raw) {
  return stripImports(stripFences(raw));
}

async function callLLM(settings, messages) {
  const { llmServerUrl, llmServerType, modelName } = settings;

  let url, body;
  if (llmServerType === 'ollama') {
    url = llmServerUrl.replace(/\/$/, '') + '/api/chat';
    body = { model: modelName, stream: false, messages };
  } else {
    url = llmServerUrl.replace(/\/$/, '') + '/v1/chat/completions';
    body = { model: modelName, stream: false, messages };
  }

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`LLM server error ${resp.status}: ${errText.slice(0, 200)}`);
  }

  const data = await resp.json();
  const content = llmServerType === 'ollama'
    ? data?.message?.content
    : data?.choices?.[0]?.message?.content;

  if (!content) throw new Error('Empty response from LLM.');
  return content;
}

class AnimationChatView extends obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.history = [];   // [{role, content, images?}] — Ollama format
    this.imageBase64 = null;
    this.imageMimeType = null;
    this.latestCode = null;
  }

  getViewType() { return CHAT_VIEW_TYPE; }
  getDisplayText() { return 'Animation Chat'; }
  getIcon() { return 'sparkles'; }

  async onOpen() {
    const root = this.containerEl.children[1];
    root.empty();
    root.addClass('ag-chat-root');

    // ── Header: image area ──
    const header = root.createDiv({ cls: 'ag-header' });

    // Hidden file input — reused by drop zone and change button
    const fileInput = header.createEl('input', { type: 'file' });
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    fileInput.addEventListener('change', () => { if (fileInput.files?.[0]) this._loadImage(fileInput.files[0]); });
    this._fileInput = fileInput;

    // Drop zone (shown when no image loaded)
    const dropZone = header.createDiv({ cls: 'ag-drop-zone' });
    dropZone.setText('Drop image here, paste (Ctrl+V), or click to browse');
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.addClass('ag-drop-over'); });
    dropZone.addEventListener('dragleave', () => dropZone.removeClass('ag-drop-over'));
    dropZone.addEventListener('drop', e => {
      e.preventDefault(); dropZone.removeClass('ag-drop-over');
      const f = e.dataTransfer?.files?.[0];
      if (f?.type.startsWith('image/')) this._loadImage(f);
    });
    this._dropZone = dropZone;

    // Image row (shown after image loaded)
    const imgRow = header.createDiv({ cls: 'ag-img-row' });
    imgRow.style.display = 'none';
    const thumb = imgRow.createEl('img', { cls: 'ag-thumb' });
    const changeBtn = imgRow.createEl('button', { text: 'Change image', cls: 'ag-change-btn' });
    changeBtn.addEventListener('click', () => fileInput.click());
    this._imgRow = imgRow;
    this._thumbEl = thumb;

    // Paste handler
    root.addEventListener('paste', e => {
      const item = Array.from(e.clipboardData?.items || []).find(i => i.type.startsWith('image/'));
      if (item) this._loadImage(item.getAsFile());
    });

    // ── Chat area ──
    const chatArea = root.createDiv({ cls: 'ag-chat-area' });
    this._chatArea = chatArea;
    this._addBubble('system', 'Load an image to get started.');

    // ── Preview ──
    const previewWrap = root.createDiv({ cls: 'ag-preview-wrap' });
    previewWrap.style.display = 'none';
    this._previewWrap = previewWrap;
    const previewLabel = previewWrap.createDiv({ cls: 'ag-preview-label' });
    previewLabel.textContent = 'Live preview';
    const previewContainer = previewWrap.createDiv({ cls: 'ag-preview-container' });
    this._previewContainer = previewContainer;

    // ── Insert bar ──
    const insertBar = root.createDiv({ cls: 'ag-insert-bar' });
    insertBar.style.display = 'none';
    const insertBtn = insertBar.createEl('button', { text: '⬆ Insert into note', cls: 'mod-cta ag-insert-btn' });
    insertBtn.addEventListener('click', () => this._insertCode());
    this._insertBar = insertBar;

    // ── Input row ──
    const inputRow = root.createDiv({ cls: 'ag-input-row' });
    const textarea = inputRow.createEl('textarea', { cls: 'ag-input', placeholder: 'Describe changes… (Enter to send, Shift+Enter for newline)' });
    textarea.rows = 3;
    textarea.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this._send(); }
    });
    this._inputEl = textarea;
    const sendBtn = inputRow.createEl('button', { text: 'Send', cls: 'ag-send-btn mod-cta' });
    sendBtn.addEventListener('click', () => this._send());
    this._sendBtn = sendBtn;
  }

  _loadImage(file) {
    const reader = new FileReader();
    reader.onload = e => {
      const dataUrl = e.target.result;
      const [header, b64] = dataUrl.split(',');
      this.imageMimeType = header.match(/:(.*?);/)[1];
      this.imageBase64 = b64;

      // Swap drop zone → image row
      this._dropZone.style.display = 'none';
      this._thumbEl.src = dataUrl;
      this._imgRow.style.display = 'flex';

      // Reset conversation
      this.history = [];
      this._chatArea.empty();
      this._previewWrap.style.display = 'none';
      this._insertBar.style.display = 'none';
      this.latestCode = null;
      this._addBubble('system', 'Image loaded. Hit Send or describe what you want.');
      this._inputEl.focus();
    };
    reader.readAsDataURL(file);
  }

  async _send() {
    const text = this._inputEl.value.trim();
    if (!text && !this.imageBase64 && !this.history.length) {
      this._addBubble('system', '⚠ Load an image first.');
      return;
    }

    const userText = text || (this.history.length === 0
      ? 'Recreate this UI as an animated React component.'
      : '');
    if (!userText) return;

    this._inputEl.value = '';
    this._addBubble('user', userText);

    // Build the user message for this turn
    const isFirst = this.history.length === 0;
    const { llmServerType, systemPrompt } = this.plugin.settings;

    let userMsg;
    if (llmServerType === 'ollama') {
      userMsg = { role: 'user', content: userText };
      if (isFirst && this.imageBase64) userMsg.images = [this.imageBase64];
    } else {
      const parts = [{ type: 'text', text: userText }];
      if (isFirst && this.imageBase64) {
        parts.push({ type: 'image_url', image_url: { url: `data:${this.imageMimeType};base64,${this.imageBase64}` } });
      }
      userMsg = { role: 'user', content: parts };
    }

    this.history.push(userMsg);

    const messages = [
      { role: 'system', content: systemPrompt },
      ...this.history,
    ];

    this._sendBtn.disabled = true;
    const thinkingEl = this._addBubble('assistant', '⏳ thinking…');

    try {
      const raw = await callLLM(this.plugin.settings, messages);
      thinkingEl.textContent = raw;

      // Push assistant reply to history (text only, no images)
      this.history.push({ role: 'assistant', content: raw });

      // If response contains code, render it
      const code = cleanCode(raw);
      if (code.length > 20) {
        this.latestCode = code;
        this._renderPreview(code);
      }
    } catch (err) {
      thinkingEl.textContent = '⚠ ' + err.message;
      this.history.pop(); // remove failed user message
    } finally {
      this._sendBtn.disabled = false;
      this._inputEl.focus();
    }
  }

  _addBubble(role, text) {
    const bubble = this._chatArea.createDiv({ cls: `ag-bubble ag-bubble-${role}` });
    bubble.textContent = text;
    bubble.scrollIntoView({ behavior: 'smooth' });
    return bubble;
  }

  _renderPreview(code) {
    this._previewContainer.empty();
    this._previewWrap.style.display = 'block';
    renderReactInto(this._previewContainer, code);
    this._insertBar.style.display = 'flex';
  }

  _insertCode() {
    if (!this.latestCode) return;
    // getActiveViewOfType finds the last-focused markdown note even when sidebar has focus
    let mdView = this.app.workspace.getActiveViewOfType(obsidian.MarkdownView);
    if (!mdView) {
      // Fallback: find any visible markdown leaf
      this.app.workspace.iterateAllLeaves(leaf => {
        if (!mdView && leaf.view instanceof obsidian.MarkdownView) mdView = leaf.view;
      });
    }
    const editor = mdView?.editor;
    if (!editor) { this._addBubble('system', '⚠ No open note found. Open a note then try again.'); return; }
    editor.replaceSelection('```react\n' + this.latestCode + '\n```');
    this._addBubble('system', '✓ Inserted into note.');
  }

  async onClose() {}
}

class AnimationGeneratorModal extends obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.imageBase64 = null;
    this.imageMimeType = null;
    this.generatedCode = null;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass('ag-modal');

    contentEl.createEl('h2', { text: 'Generate Animation from Image' });

    // Drop zone
    const dropZone = contentEl.createDiv({ cls: 'ag-drop-zone' });
    dropZone.setText('Drop image here, paste (Ctrl+V), or click to browse');

    const fileInput = dropZone.createEl('input', { type: 'file' });
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';

    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', e => {
      e.preventDefault();
      dropZone.addClass('ag-drop-over');
    });
    dropZone.addEventListener('dragleave', () => dropZone.removeClass('ag-drop-over'));
    dropZone.addEventListener('drop', e => {
      e.preventDefault();
      dropZone.removeClass('ag-drop-over');
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith('image/')) this._loadImage(file);
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (file) this._loadImage(file);
    });

    // Paste handler on the modal element
    this.modalEl.addEventListener('paste', e => {
      const item = Array.from(e.clipboardData?.items || []).find(i => i.type.startsWith('image/'));
      if (item) this._loadImage(item.getAsFile());
    });

    // Preview image
    const preview = contentEl.createEl('img', { cls: 'ag-preview' });
    preview.style.display = 'none';
    this._previewEl = preview;

    // Optional prompt
    contentEl.createEl('label', { text: 'Additional instructions (optional):' });
    const promptInput = contentEl.createEl('textarea', { cls: 'ag-prompt' });
    promptInput.placeholder = "e.g. 'add a pulsing glow', 'use dark theme', 'make it interactive'";
    this._promptEl = promptInput;

    // Buttons row
    const btnRow = contentEl.createDiv({ cls: 'ag-btn-row' });

    const generateBtn = btnRow.createEl('button', { text: 'Generate', cls: 'ag-generate-btn mod-cta' });
    generateBtn.addEventListener('click', () => this._generate());
    this._generateBtn = generateBtn;

    const insertBtn = btnRow.createEl('button', { text: 'Insert into note', cls: 'ag-insert-btn' });
    insertBtn.style.display = 'none';
    insertBtn.addEventListener('click', () => this._insert());
    this._insertBtn = insertBtn;

    // Status / error
    const status = contentEl.createDiv({ cls: 'ag-status' });
    status.style.display = 'none';
    this._statusEl = status;

    // Code preview
    const codePre = contentEl.createEl('pre', { cls: 'ag-code-preview' });
    codePre.style.display = 'none';
    this._codeEl = codePre;
  }

  _loadImage(file) {
    const reader = new FileReader();
    reader.onload = e => {
      const dataUrl = e.target.result;
      // dataUrl: "data:image/png;base64,XXXX"
      const [header, b64] = dataUrl.split(',');
      this.imageMimeType = header.match(/:(.*?);/)[1];
      this.imageBase64 = b64;

      this._previewEl.src = dataUrl;
      this._previewEl.style.display = 'block';
      this._statusEl.style.display = 'none';
      this._codeEl.style.display = 'none';
      this._insertBtn.style.display = 'none';
      this.generatedCode = null;
    };
    reader.readAsDataURL(file);
  }

  async _generate() {
    if (!this.imageBase64) {
      this._showStatus('Please load an image first.', 'error');
      return;
    }

    this._generateBtn.disabled = true;
    this._showStatus('⏳ Generating…', 'info');
    this._codeEl.style.display = 'none';
    this._insertBtn.style.display = 'none';

    try {
      const code = await callLLM(
        this.plugin.settings,
        this.imageBase64,
        this.imageMimeType,
        this._promptEl.value.trim()
      );

      this.generatedCode = code;
      this._codeEl.textContent = code;
      this._codeEl.style.display = 'block';
      this._insertBtn.style.display = 'inline-block';
      this._showStatus('✓ Done — review the code below, then insert.', 'success');
    } catch (err) {
      this._showStatus('⚠ ' + err.message, 'error');
      console.error('[html-renderer] LLM error:', err);
    } finally {
      this._generateBtn.disabled = false;
    }
  }

  _insert() {
    if (!this.generatedCode) return;

    const editor = this.app.workspace.activeEditor?.editor;
    if (!editor) {
      this._showStatus('⚠ No active editor found. Open a note first.', 'error');
      return;
    }

    editor.replaceSelection('```react\n' + this.generatedCode + '\n```');
    this.close();
  }

  _showStatus(msg, type) {
    this._statusEl.textContent = msg;
    this._statusEl.className = 'ag-status ag-status-' + type;
    this._statusEl.style.display = 'block';
  }

  onClose() {
    this.contentEl.empty();
  }
}

// ── Settings Tab ──────────────────────────────────────────────────────────────

class AnimationGeneratorSettingTab extends obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl('h2', { text: 'HTML Renderer — Animation Generator' });

    new obsidian.Setting(containerEl)
      .setName('LLM server URL')
      .setDesc('Base URL of your local LLM server (Ollama: http://localhost:11434, llama.cpp: http://localhost:8080)')
      .addText(text => text
        .setPlaceholder('http://localhost:11434')
        .setValue(this.plugin.settings.llmServerUrl)
        .onChange(async val => {
          this.plugin.settings.llmServerUrl = val.trim();
          await this.plugin.saveData(this.plugin.settings);
        }));

    new obsidian.Setting(containerEl)
      .setName('Server type')
      .setDesc('Choose the LLM server API format')
      .addDropdown(drop => drop
        .addOption('ollama', 'Ollama')
        .addOption('llamacpp', 'llama.cpp server (OpenAI-compatible)')
        .setValue(this.plugin.settings.llmServerType)
        .onChange(async val => {
          this.plugin.settings.llmServerType = val;
          await this.plugin.saveData(this.plugin.settings);
        }));

    new obsidian.Setting(containerEl)
      .setName('Model name')
      .setDesc('Vision-capable model to use (e.g. llava, llava:13b, qwen2-vl, moondream)')
      .addText(text => text
        .setPlaceholder('llava')
        .setValue(this.plugin.settings.modelName)
        .onChange(async val => {
          this.plugin.settings.modelName = val.trim();
          await this.plugin.saveData(this.plugin.settings);
        }));

    new obsidian.Setting(containerEl)
      .setName('System prompt')
      .setDesc('Instructions sent to the model before each request')
      .addTextArea(text => {
        text.inputEl.rows = 6;
        text.inputEl.style.width = '100%';
        text
          .setValue(this.plugin.settings.systemPrompt)
          .onChange(async val => {
            this.plugin.settings.systemPrompt = val;
            await this.plugin.saveData(this.plugin.settings);
          });
      });
  }
}

// ── Plugin ────────────────────────────────────────────────────────────────────

class HtmlRendererPlugin extends obsidian.Plugin {
  async onload() {
    console.log('[html-renderer] loading');

    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.addSettingTab(new AnimationGeneratorSettingTab(this.app, this));

    this.registerView(CHAT_VIEW_TYPE, leaf => new AnimationChatView(leaf, this));

    this.addRibbonIcon('sparkles', 'Animation Chat', () => this._openChatView());

    this.addCommand({
      id: 'open-animation-chat',
      name: 'Open Animation Chat',
      callback: () => this._openChatView(),
    });

    this._registerBlocks();
  }

  async _openChatView() {
    const existing = this.app.workspace.getLeavesOfType(CHAT_VIEW_TYPE);
    if (existing.length) { this.app.workspace.revealLeaf(existing[0]); return; }
    const leaf = this.app.workspace.getRightLeaf(false);
    await leaf.setViewState({ type: CHAT_VIEW_TYPE, active: true });
    this.app.workspace.revealLeaf(leaf);
  }

  _registerBlocks() {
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
