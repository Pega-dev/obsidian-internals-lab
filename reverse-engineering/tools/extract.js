// Extract class -> method inventory from a minified Obsidian app.js.
// Handles both native ES classes (1.15+) and TypeScript ES5 output (A.prototype.m = function, Object.defineProperty(A.prototype, ...)).
// Usage: node extract.js <app.js> <out.json>
const fs = require('fs');
const acorn = require('acorn');
const walk = require('acorn-walk');

const [, , input, output] = process.argv;
const src = fs.readFileSync(input, 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script', allowHashBang: true });

const statics = [];
const classes = new Map(); // key -> {key, style, name, start, methods: {name: {kind, static, params, feats}}}

function keyName(k, computed) {
  if (!computed && k.type === 'Identifier') return k.name;
  if (k.type === 'Literal' && typeof k.value === 'string') return k.value;
  if (k.type === 'PrivateIdentifier') return '#' + k.name;
  return null;
}

// Feature set of a function body: property names accessed + string literals. Survives identifier renaming
// and (mostly) ES5 <-> ES2020 transpilation, so it's used to pair renamed methods.
function feats(fn) {
  const s = new Set();
  if (!fn) return [];
  walk.full(fn, (n) => {
    if (n.type === 'MemberExpression' && !n.computed && n.property.type === 'Identifier') s.add('.' + n.property.name);
    else if (n.type === 'Literal' && typeof n.value === 'string' && n.value.length > 1 && n.value.length < 60) s.add('"' + n.value);
  });
  // drop transpiler noise
  for (const x of ['.prototype', '.call', '.apply', '.length', '.label', '.sent', '.trys', '.ops', '.push', '.done', '.value', '.next', '.then']) s.delete(x);
  return [...s];
}

function enclosingFn(ancestors) {
  for (let i = ancestors.length - 2; i >= 0; i--) {
    const t = ancestors[i].type;
    if (t === 'FunctionExpression' || t === 'FunctionDeclaration' || t === 'ArrowFunctionExpression') return ancestors[i];
  }
  return ast;
}

function getClass(key, init) {
  if (!classes.has(key)) classes.set(key, { key, methods: {}, ...init });
  return classes.get(key);
}

function addMethod(cls, name, info) {
  if (name == null || name === 'constructor') return;
  const id = (info.static ? 'static ' : '') + name;
  const prev = cls.methods[id];
  if (prev && prev.kind !== info.kind) info.kind = 'accessor';
  cls.methods[id] = { ...prev, ...info, name };
}

function handleClass(node, ancestors) {
  let name = node.id ? node.id.name : null;
  const parent = ancestors[ancestors.length - 2];
  if (!name && parent && parent.type === 'VariableDeclarator' && parent.id.type === 'Identifier') name = parent.id.name;
  const cls = getClass('c' + node.start, { style: 'es-class', name, start: node.start, hasSuper: !!node.superClass });
  for (const m of node.body.body) {
    if (m.type === 'PropertyDefinition' && m.static && m.value && /Function/.test(m.value.type)) {
      addMethod(cls, keyName(m.key, m.computed), { kind: 'method', static: true, params: m.value.params.length, feats: feats(m.value.body) });
      continue;
    }
    if (m.type !== 'MethodDefinition') continue;
    const n = keyName(m.key, m.computed);
    addMethod(cls, n, { kind: m.kind, static: m.static, params: m.value.params.length, feats: feats(m.value.body) });
  }
}

walk.ancestor(ast, {
  ClassDeclaration: handleClass,
  ClassExpression: handleClass,
  AssignmentExpression(node, _st, ancestors) {
    const l = node.left;
    if (l.type !== 'MemberExpression' || l.computed && !(l.property.type === 'Literal')) return;
    const r = node.right;
    if (!(r.type === 'FunctionExpression' || r.type === 'ArrowFunctionExpression')) return;
    const scope = enclosingFn(ancestors);
    // A.prototype.m = function
    if (l.object.type === 'MemberExpression' && !l.object.computed && l.object.property.name === 'prototype' && l.object.object.type === 'Identifier') {
      const cls = getClass('p' + scope.start + ':' + l.object.object.name, { style: 'es5', name: l.object.object.name, start: node.start });
      addMethod(cls, keyName(l.property, l.computed), { kind: 'method', static: false, params: r.params.length, feats: feats(r.body) });
    }
    // A.m = function  (static; only kept if A also has prototype members in this scope - resolved later)
    else if (l.object.type === 'Identifier') {
      const k = 'p' + scope.start + ':' + l.object.name;
      statics.push({ k, name: keyName(l.property, l.computed), params: r.params.length, body: r.body });
    }
  },
  CallExpression(node, _st, ancestors) {
    // Object.defineProperty(A.prototype, "x", {get: function(){}, set: ...})
    const c = node.callee;
    if (c.type !== 'MemberExpression' || c.computed || c.property.name !== 'defineProperty' || node.arguments.length < 3) return;
    const [target, key, desc] = node.arguments;
    if (target.type !== 'MemberExpression' || target.computed || target.property.name !== 'prototype' || target.object.type !== 'Identifier') return;
    if (key.type !== 'Literal' || typeof key.value !== 'string' || desc.type !== 'ObjectExpression') return;
    const scope = enclosingFn(ancestors);
    const cls = getClass('p' + scope.start + ':' + target.object.name, { style: 'es5', name: target.object.name, start: node.start });
    for (const p of desc.properties) {
      const pk = p.key && keyName(p.key, p.computed);
      if (pk === 'get' || pk === 'set') {
        const fn = p.value;
        addMethod(cls, key.value, { kind: pk, static: false, params: fn.params ? fn.params.length : 0, feats: feats(fn.body) });
      }
    }
  },
});
for (const st of statics) {
  let cls = classes.get(st.k);
  if (!cls) { // esbuild assigns statics outside the class's scope: fall back to a uniquely named ES class
    const nm = st.k.split(':')[1];
    const c = [...classes.values()].filter((x) => x.style === 'es-class' && x.name === nm);
    if (c.length === 1) cls = c[0];
  }
  if (cls) addMethod(cls, st.name, { kind: 'method', static: true, params: st.params, feats: feats(st.body) });
}
const out = [...classes.values()].filter((c) => Object.keys(c.methods).length > 0);
fs.writeFileSync(output, JSON.stringify(out));
console.log(input, 'classes:', out.length, 'methods:', out.reduce((a, c) => a + Object.keys(c.methods).length, 0));
