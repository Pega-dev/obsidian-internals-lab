(()=>{
    "use strict";
    var e = require("./module-9650.js");
    var t = ()=>{
        if (e && e.__esModule) {
            return e.default;
        }
        return e;
    };
    var r = require("./module-6658.js");
    var i = ()=>{
        if (r && r.__esModule) {
            return r.default;
        }
        return r;
    };
    var o = require("./module-4967.js");
    var s = t();
    var o_Parser = o.Parser;
    class l {
        constructor(){
            this.transformers = [];
        }
        addTransformer(e) {
            this.transformers.push(e);
        }
        removeTransformer(e) {
            for(let t = this.transformers, n = 0; n < t.length;){
                if (t[n] === e) {
                    t.splice(n, 1);
                } else {
                    n++;
                }
            }
        }
    }
    function c(e, t, n, r, i) {
        r.locator = i;
        const inlineTokenizers = e.prototype.inlineTokenizers;
        const inlineMethods = e.prototype.inlineMethods;
        inlineTokenizers[t] = r;
        inlineMethods.splice(inlineMethods.indexOf(n), 0, t);
    }
    function u(e, t, n, r, i) {
        r.locator = i;
        const blockTokenizers = e.prototype.blockTokenizers;
        const blockMethods = e.prototype.blockMethods;
        blockTokenizers[t] = r;
        blockMethods.splice(blockMethods.indexOf(n), 0, t);
    }
    function f(e, t, n) {
        for(var r = 0; r < e.length && e[r][0] !== t; r++);
        e.splice(r + 1, 0, [
            n
        ]);
    }
    var h = i();
    function p(e, t) {
        let end = t.position.end;
        let end_1 = t.position.end;
        const t_children = t.children;
        if (t_children.length > 0) {
            end = t_children[0].position.start;
            end_1 = t_children[t_children.length - 1].position.end;
        }
        return e.substring(end.offset, end_1.offset).trim();
    }
    var d = 32;
    var m = 91;
    function g(interruptFootnoteDefinition, t, n, r) {
        for(let i = interruptFootnoteDefinition.length, o = -1; ++o < i;){
            if (t[interruptFootnoteDefinition[o][0]].apply(n, r)) {
                return true;
            }
        }
        return false;
    }
    function y(e) {
        return !(!e.startsWith("./") && !e.startsWith("../")) || -1 === e.indexOf(":");
    }
    var v = /\u00A0/g;
    function b(e) {
        return (t = e, t.replace(v, " ")).trim().normalize("NFC");
        var t;
    }
    function k(e) {
        return e.split("#").filter((e)=>!!e).join(" > ").trim();
    }
    function w(e) {
        let title = "";
        const n = e.indexOf("|");
        const isAlias = n > 0;
        if (isAlias) {
            title = e.substring(n + 1).trim();
            e = e.substring(0, n).trim();
        } else {
            title = k(e = e.trim());
        }
        if (e.endsWith("\\")) {
            e = e.substring(0, e.length - 1);
        }
        return {
            href: e = b(e),
            title,
            isAlias
        };
    }
    var x = require("./module-2292.js");
    var A = ()=>{
        if (x && x.__esModule) {
            return x.default;
        }
        return x;
    };
    var S = require("./module-7497.js");
    var E = ()=>{
        if (S && S.__esModule) {
            return S.default;
        }
        return S;
    };
    var C = require("./module-7074.js");
    var O = ()=>{
        if (C && C.__esModule) {
            return C.default;
        }
        return C;
    };
    const SYMBOL_YAML_ALIAS = Symbol.for("yaml.alias");
    const SYMBOL_YAML_DOCUMENT = Symbol.for("yaml.document");
    const SYMBOL_YAML_MAP = Symbol.for("yaml.map");
    const SYMBOL_YAML_PAIR = Symbol.for("yaml.pair");
    const SYMBOL_YAML_SCALAR = Symbol.for("yaml.scalar");
    const SYMBOL_YAML_SEQ = Symbol.for("yaml.seq");
    const SYMBOL_YAML_NODE_TYPE = Symbol.for("yaml.node.type");
    const B = (e)=>!!e && typeof e === "object" && e[SYMBOL_YAML_NODE_TYPE] === SYMBOL_YAML_ALIAS;
    const R = (e)=>!!e && typeof e === "object" && e[SYMBOL_YAML_NODE_TYPE] === SYMBOL_YAML_DOCUMENT;
    const $ = (e)=>!!e && typeof e === "object" && e[SYMBOL_YAML_NODE_TYPE] === SYMBOL_YAML_MAP;
    const M = (e)=>!!e && typeof e === "object" && e[SYMBOL_YAML_NODE_TYPE] === SYMBOL_YAML_PAIR;
    const j = (e)=>!!e && typeof e === "object" && e[SYMBOL_YAML_NODE_TYPE] === SYMBOL_YAML_SCALAR;
    const U = (e)=>!!e && typeof e === "object" && e[SYMBOL_YAML_NODE_TYPE] === SYMBOL_YAML_SEQ;
    function _(e) {
        if (e && typeof e === "object") {
            switch(e[SYMBOL_YAML_NODE_TYPE]){
                case SYMBOL_YAML_MAP:
                case SYMBOL_YAML_SEQ:
                    return true;
            }
        }
        return false;
    }
    function K(e) {
        if (e && typeof e === "object") {
            switch(e[SYMBOL_YAML_NODE_TYPE]){
                case SYMBOL_YAML_ALIAS:
                case SYMBOL_YAML_MAP:
                case SYMBOL_YAML_SCALAR:
                case SYMBOL_YAML_SEQ:
                    return true;
            }
        }
        return false;
    }
    const z = Symbol("break visit");
    const F = Symbol("skip children");
    const V = Symbol("remove node");
    function H(e, t) {
        const n = Y(t);
        if (R(e)) {
            if (G(null, e.contents, n, Object.freeze([
                e
            ])) === V) {
                e.contents = null;
            }
        } else {
            G(null, e, n, Object.freeze([]));
        }
    }
    function G(e, t, n, r) {
        const i = X(e, t, n, r);
        if (K(i) || M(i)) {
            Q(e, r, i);
            return G(e, i, n, r);
        }
        if (typeof i !== "symbol") {
            if (_(t)) {
                r = Object.freeze(r.concat(t));
                for(let e = 0; e < t.items.length; ++e){
                    const i = G(e, t.items[e], n, r);
                    if (typeof i === "number") {
                        e = i - 1;
                    } else {
                        if (i === z) {
                            return z;
                        }
                        if (i === V) {
                            t.items.splice(e, 1);
                            e -= 1;
                        }
                    }
                }
            } else if (M(t)) {
                r = Object.freeze(r.concat(t));
                const e = G("key", t.key, n, r);
                if (e === z) {
                    return z;
                }
                if (e === V) {
                    t.key = null;
                }
                const i = G("value", t.value, n, r);
                if (i === z) {
                    return z;
                }
                if (i === V) {
                    t.value = null;
                }
            }
        }
        return i;
    }
    async function J(e, t) {
        const n = Y(t);
        if (R(e)) {
            if (await W(null, e.contents, n, Object.freeze([
                e
            ])) === V) {
                e.contents = null;
            }
        } else {
            await W(null, e, n, Object.freeze([]));
        }
    }
    async function W(e, t, n, r) {
        const i = await X(e, t, n, r);
        if (K(i) || M(i)) {
            Q(e, r, i);
            return W(e, i, n, r);
        }
        if (typeof i !== "symbol") {
            if (_(t)) {
                r = Object.freeze(r.concat(t));
                for(let e = 0; e < t.items.length; ++e){
                    const i = await W(e, t.items[e], n, r);
                    if (typeof i === "number") {
                        e = i - 1;
                    } else {
                        if (i === z) {
                            return z;
                        }
                        if (i === V) {
                            t.items.splice(e, 1);
                            e -= 1;
                        }
                    }
                }
            } else if (M(t)) {
                r = Object.freeze(r.concat(t));
                const e = await W("key", t.key, n, r);
                if (e === z) {
                    return z;
                }
                if (e === V) {
                    t.key = null;
                }
                const i = await W("value", t.value, n, r);
                if (i === z) {
                    return z;
                }
                if (i === V) {
                    t.value = null;
                }
            }
        }
        return i;
    }
    function Y(e) {
        if (typeof e === "object" && (e.Collection || e.Node || e.Value)) {
            return {
                Alias: e.Node,
                Map: e.Node,
                Scalar: e.Node,
                Seq: e.Node,
                ...e.Value && {
                    Map: e.Value,
                    Scalar: e.Value,
                    Seq: e.Value
                },
                ...e.Collection && {
                    Map: e.Collection,
                    Seq: e.Collection
                },
                ...e
            };
        }
        return e;
    }
    function X(e, t, n, r) {
        if (typeof n === "function") {
            return n(e, t, r);
        }
        if ($(t)) {
            return n.Map?.(e, t, r);
        }
        if (U(t)) {
            return n.Seq?.(e, t, r);
        }
        if (M(t)) {
            return n.Pair?.(e, t, r);
        }
        if (j(t)) {
            return n.Scalar?.(e, t, r);
        }
        if (B(t)) {
            return n.Alias?.(e, t, r);
        }
    }
    function Q(e, t, n) {
        const r = t[t.length - 1];
        if (_(r)) {
            r.items[e] = n;
        } else if (M(r)) {
            if (e === "key") {
                r.key = n;
            } else {
                r.value = n;
            }
        } else {
            if (!R(r)) {
                const e = B(r) ? "alias" : "scalar";
                throw new Error(`Cannot replace node with ${e} parent`);
            }
            r.contents = n;
        }
    }
    H.BREAK = z;
    H.SKIP = F;
    H.REMOVE = V;
    J.BREAK = z;
    J.SKIP = F;
    J.REMOVE = V;
    const Z = {
        "!": "%21",
        ",": "%2C",
        "[": "%5B",
        "]": "%5D",
        "{": "%7B",
        "}": "%7D"
    };
    class ee {
        constructor(e, t){
            this.docStart = null;
            this.docEnd = false;
            this.yaml = {
                ...ee.defaultYaml,
                ...e
            };
            this.tags = {
                ...ee.defaultTags,
                ...t
            };
        }
        clone() {
            const e = new ee(this.yaml, this.tags);
            e.docStart = this.docStart;
            return e;
        }
        atDocument() {
            const e = new ee(this.yaml, this.tags);
            switch(this.yaml.version){
                case "1.1":
                    this.atNextDocument = true;
                    break;
                case "1.2":
                    this.atNextDocument = false;
                    this.yaml = {
                        explicit: ee.defaultYaml.explicit,
                        version: "1.2"
                    };
                    this.tags = {
                        ...ee.defaultTags
                    };
            }
            return e;
        }
        add(e, t) {
            if (this.atNextDocument) {
                this.yaml = {
                    explicit: ee.defaultYaml.explicit,
                    version: "1.1"
                };
                this.tags = {
                    ...ee.defaultTags
                };
                this.atNextDocument = false;
            }
            const n = e.trim().split(/[ \t]+/);
            const r = n.shift();
            switch(r){
                case "%TAG":
                    {
                        if (n.length !== 2 && (t(0, "%TAG directive should contain exactly two parts"), n.length < 2)) {
                            return false;
                        }
                        const [e, r] = n;
                        this.tags[e] = r;
                        return true;
                    }
                case "%YAML":
                    {
                        this.yaml.explicit = true;
                        if (n.length !== 1) {
                            t(0, "%YAML directive should contain exactly one part");
                            return false;
                        }
                        const [e] = n;
                        if (e === "1.1" || e === "1.2") {
                            this.yaml.version = e;
                            return true;
                        }
                        t(6, `Unsupported YAML version ${e}`, /^\d+\.\d+$/.test(e));
                        return false;
                    }
                default:
                    t(0, `Unknown directive ${r}`, true);
                    return false;
            }
        }
        tagName(e, t) {
            if (e === "!") {
                return "!";
            }
            if (e[0] !== "!") {
                t(`Not a valid tag: ${e}`);
                return null;
            }
            if (e[1] === "<") {
                const n = e.slice(2, -1);
                if (n === "!" || n === "!!") {
                    t(`Verbatim tags aren't resolved, so ${e} is invalid.`);
                    return null;
                }
                if (e[e.length - 1] !== ">") {
                    t("Verbatim tags must end with a >");
                }
                return n;
            }
            const [, n, r] = e.match(/^(.*!)([^!]*)$/s);
            if (!r) {
                t(`The ${e} tag has no suffix`);
            }
            const i = this.tags[n];
            if (i) {
                try {
                    return i + decodeURIComponent(r);
                } catch (error) {
                    t(String(error));
                    return null;
                }
            }
            if (n === "!") {
                return e;
            }
            t(`Could not resolve tag: ${e}`);
            return null;
        }
        tagString(e) {
            for (const [t, n] of Object.entries(this.tags)){
                if (e.startsWith(n)) {
                    return t + e.substring(n.length).replace(/[!,[\]{}]/g, (e)=>Z[e]);
                }
            }
            if (e[0] === "!") {
                return e;
            }
            return `!<${e}>`;
        }
        toString(e) {
            const t = this.yaml.explicit ? [
                `%YAML ${this.yaml.version || "1.2"}`
            ] : [];
            const n = Object.entries(this.tags);
            let r;
            if (e && n.length > 0 && K(e.contents)) {
                const t = {};
                H(e.contents, (e, n)=>{
                    if (K(n) && n.tag) {
                        t[n.tag] = true;
                    }
                });
                r = Object.keys(t);
            } else {
                r = [];
            }
            for (const [i, o] of n){
                if (!(i === "!!" && o === "tag:yaml.org,2002:" || e && !r.some((e)=>e.startsWith(o)))) {
                    t.push(`%TAG ${i} ${o}`);
                }
            }
            return t.join("\n");
        }
    }
    function te(e) {
        if (/[\x00-\x19\s,[\]{}]/.test(e)) {
            const t = JSON.stringify(e);
            throw new Error(`Anchor must not contain whitespace or control characters: ${t}`);
        }
        return true;
    }
    function ne(e) {
        const t = new Set;
        H(e, {
            Value (e, n) {
                if (n.anchor) {
                    t.add(n.anchor);
                }
            }
        });
        return t;
    }
    function re(e, t) {
        for(let n = 1;; ++n){
            const r = `${e}${n}`;
            if (!t.has(r)) {
                return r;
            }
        }
    }
    function ie(e, t, n, r) {
        if (r && typeof r === "object") {
            if (Array.isArray(r)) {
                for(let t = 0, n = r.length; t < n; ++t){
                    const n = r[t];
                    const i = ie(e, r, String(t), n);
                    i === undefined ? delete r[t] : i !== n && (r[t] = i);
                }
            } else if (r instanceof Map) {
                for (const t of Array.from(r.keys())){
                    const n = r.get(t);
                    const i = ie(e, r, t, n);
                    if (i === undefined) {
                        r.delete(t);
                    } else if (i !== n) {
                        r.set(t, i);
                    }
                }
            } else if (r instanceof Set) {
                for (const t of Array.from(r)){
                    const n = ie(e, r, t, t);
                    if (n === undefined) {
                        r.delete(t);
                    } else if (n !== t) {
                        r.delete(t);
                        r.add(n);
                    }
                }
            } else {
                for (const [t, n] of Object.entries(r)){
                    const i = ie(e, r, t, n);
                    i === undefined ? delete r[t] : i !== n && (r[t] = i);
                }
            }
        }
        return e.call(t, n, r);
    }
    function oe(e, t, n) {
        if (Array.isArray(e)) {
            return e.map((e, t)=>oe(e, String(t), n));
        }
        if (e && typeof e.toJSON === "function") {
            if (!n || !j(r = e) && !_(r) || !r.anchor) {
                return e.toJSON(t, n);
            }
            const i = {
                aliasCount: 0,
                count: 1,
                res: undefined
            };
            n.anchors.set(e, i);
            n.onCreate = (e)=>{
                i.res = e;
                delete n.onCreate;
            };
            const o = e.toJSON(t, n);
            if (n.onCreate) {
                n.onCreate(o);
            }
            return o;
        }
        var r;
        if (typeof e !== "bigint" || n?.keep) {
            return e;
        }
        return Number(e);
    }
    ee.defaultYaml = {
        explicit: false,
        version: "1.2"
    };
    ee.defaultTags = {
        "!!": "tag:yaml.org,2002:"
    };
    class se {
        constructor(e){
            Object.defineProperty(this, SYMBOL_YAML_NODE_TYPE, {
                value: e
            });
        }
        clone() {
            const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
            if (this.range) {
                e.range = this.range.slice();
            }
            return e;
        }
        toJS(e, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
            if (!R(e)) {
                throw new TypeError("A document argument is required");
            }
            const o = {
                anchors: new Map,
                doc: e,
                keep: true,
                mapAsMap: mapAsMap === true,
                mapKeyWarned: false,
                maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
            };
            const s = oe(this, "", o);
            if (typeof onAnchor === "function") {
                for (const { count, res } of o.anchors.values()){
                    onAnchor(res, count);
                }
            }
            if (typeof reviver === "function") {
                return ie(reviver, {
                    "": s
                }, "", s);
            }
            return s;
        }
    }
    class ae extends se {
        constructor(e){
            super(SYMBOL_YAML_ALIAS);
            this.source = e;
            Object.defineProperty(this, "tag", {
                set () {
                    throw new Error("Alias nodes cannot have tags");
                }
            });
        }
        resolve(e) {
            let t;
            H(e, {
                Node: (e, n)=>{
                    if (n === this) {
                        return H.BREAK;
                    }
                    if (n.anchor === this.source) {
                        t = n;
                    }
                }
            });
            return t;
        }
        toJSON(e, t) {
            if (!t) {
                return {
                    source: this.source
                };
            }
            const { anchors, doc, maxAliasCount } = t;
            const o = this.resolve(doc);
            if (!o) {
                const e = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
                throw new ReferenceError(e);
            }
            let s = anchors.get(o);
            if (!s) {
                oe(o, null, t);
                s = anchors.get(o);
            }
            if (!s || s.res === undefined) {
                throw new ReferenceError("This should not happen: Alias anchor was not resolved?");
            }
            if (maxAliasCount >= 0 && (s.count += 1, s.aliasCount === 0 && (s.aliasCount = le(doc, o, anchors)), s.count * s.aliasCount > maxAliasCount)) {
                throw new ReferenceError("Excessive alias count indicates a resource exhaustion attack");
            }
            return s.res;
        }
        toString(e, t, n) {
            const r = `*${this.source}`;
            if (e) {
                te(this.source);
                if (e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
                    const e = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
                    throw new Error(e);
                }
                if (e.implicitKey) {
                    return `${r} `;
                }
            }
            return r;
        }
    }
    function le(e, t, n) {
        if (B(t)) {
            const r = t.resolve(e);
            const i = n && r && n.get(r);
            if (i) {
                return i.count * i.aliasCount;
            }
            return 0;
        }
        if (_(t)) {
            let r = 0;
            for (const i of t.items){
                const t = le(e, i, n);
                if (t > r) {
                    r = t;
                }
            }
            return r;
        }
        if (M(t)) {
            const r = le(e, t.key, n);
            const i = le(e, t.value, n);
            return Math.max(r, i);
        }
        return 1;
    }
    const ce = (e)=>!e || typeof e !== "function" && typeof e !== "object";
    class ue extends se {
        constructor(e){
            super(SYMBOL_YAML_SCALAR);
            this.value = e;
        }
        toJSON(e, t) {
            if (t?.keep) {
                return this.value;
            }
            return oe(this.value, e, t);
        }
        toString() {
            return String(this.value);
        }
    }
    ue.BLOCK_FOLDED = "BLOCK_FOLDED";
    ue.BLOCK_LITERAL = "BLOCK_LITERAL";
    ue.PLAIN = "PLAIN";
    ue.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    ue.QUOTE_SINGLE = "QUOTE_SINGLE";
    function fe(e, t, n) {
        if (R(e)) {
            e = e.contents;
        }
        if (K(e)) {
            return e;
        }
        if (M(e)) {
            const t = n.schema[SYMBOL_YAML_MAP].createNode?.(n.schema, null, n);
            t.items.push(e);
            return t;
        }
        if (e instanceof String || e instanceof Number || e instanceof Boolean || typeof BigInt !== "undefined" && e instanceof BigInt) {
            e = e.valueOf();
        }
        const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = n;
        let l;
        if (aliasDuplicateObjects && e && typeof e === "object") {
            l = sourceObjects.get(e);
            if (l) {
                if (!l.anchor) {
                    l.anchor = onAnchor(e);
                }
                return new ae(l.anchor);
            }
            l = {
                anchor: null,
                node: null
            };
            sourceObjects.set(e, l);
        }
        if (t?.startsWith("!!")) {
            t = `tag:yaml.org,2002:${t.slice(2)}`;
        }
        let c = ((e, t, n)=>{
            if (t) {
                const e = n.filter((e)=>e.tag === t);
                const r = e.find((e)=>!e.format) ?? e[0];
                if (!r) {
                    throw new Error(`Tag ${t} not found`);
                }
                return r;
            }
            return n.find((t)=>t.identify?.(e) && !t.format);
        })(e, t, schema.tags);
        if (!c) {
            if (e && typeof e.toJSON === "function") {
                e = e.toJSON();
            }
            if (!e || typeof e !== "object") {
                const t = new ue(e);
                if (l) {
                    l.node = t;
                }
                return t;
            }
            c = e instanceof Map ? schema[SYMBOL_YAML_MAP] : Symbol.iterator in Object(e) ? schema[SYMBOL_YAML_SEQ] : schema[SYMBOL_YAML_MAP];
        }
        if (onTagObj) {
            onTagObj(c);
            delete n.onTagObj;
        }
        const u = c?.createNode ? c.createNode(n.schema, e, n) : typeof c?.nodeClass?.from === "function" ? c.nodeClass.from(n.schema, e, n) : new ue(e);
        if (t) {
            u.tag = t;
        } else if (!c.default) {
            u.tag = c.tag;
        }
        if (l) {
            l.node = u;
        }
        return u;
    }
    function he(schema, t, n) {
        let r = n;
        for(let e = t.length - 1; e >= 0; --e){
            const n = t[e];
            if (typeof n === "number" && Number.isInteger(n) && n >= 0) {
                const e = [];
                e[n] = r;
                r = e;
            } else {
                r = new Map([
                    [
                        n,
                        r
                    ]
                ]);
            }
        }
        return fe(r, undefined, {
            aliasDuplicateObjects: false,
            keepUndefined: false,
            onAnchor: ()=>{
                throw new Error("This should not happen, please report a bug.");
            },
            schema,
            sourceObjects: new Map
        });
    }
    const pe = (e)=>e == null || typeof e === "object" && !!e[Symbol.iterator]().next().done;
    class de extends se {
        constructor(e, t){
            super(e);
            Object.defineProperty(this, "schema", {
                value: t,
                configurable: true,
                enumerable: false,
                writable: true
            });
        }
        clone(e) {
            const t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
            if (e) {
                t.schema = e;
            }
            t.items = t.items.map((t)=>{
                if (K(t) || M(t)) {
                    return t.clone(e);
                }
                return t;
            });
            if (this.range) {
                t.range = this.range.slice();
            }
            return t;
        }
        addIn(e, t) {
            if (pe(e)) {
                this.add(t);
            } else {
                const [n, ...r] = e;
                const i = this.get(n, true);
                if (_(i)) {
                    i.addIn(r, t);
                } else {
                    if (i !== undefined || !this.schema) {
                        throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
                    }
                    this.set(n, he(this.schema, r, t));
                }
            }
        }
        deleteIn([t, ...n]) {
            if (n.length === 0) {
                return this.delete(t);
            }
            const r = this.get(t, true);
            if (_(r)) {
                return r.deleteIn(n);
            }
            throw new Error(`Expected YAML collection at ${t}. Remaining path: ${n}`);
        }
        getIn([n, ...r], t) {
            const i = this.get(n, true);
            if (r.length === 0) {
                if (!t && j(i)) {
                    return i.value;
                }
                return i;
            }
            if (_(i)) {
                return i.getIn(r, t);
            }
        }
        hasAllNullValues(e) {
            return this.items.every((t)=>{
                if (!M(t)) {
                    return false;
                }
                const t_value = t.value;
                return t_value == null || e && j(t_value) && t_value.value == null && !t_value.commentBefore && !t_value.comment && !t_value.tag;
            });
        }
        hasIn([t, ...n]) {
            if (n.length === 0) {
                return this.has(t);
            }
            const r = this.get(t, true);
            return !!_(r) && r.hasIn(n);
        }
        setIn([n, ...r], t) {
            if (r.length === 0) {
                this.set(n, t);
            } else {
                const e = this.get(n, true);
                if (_(e)) {
                    e.setIn(r, t);
                } else {
                    if (e !== undefined || !this.schema) {
                        throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
                    }
                    this.set(n, he(this.schema, r, t));
                }
            }
        }
    }
    const commentString = (e)=>e.replace(/^(?!$)(?: $)?/gm, "#");
    function ge(e, t) {
        if (/^\n+$/.test(e)) {
            return e.substring(1);
        }
        if (t) {
            return e.replace(/^(?! *$)/gm, t);
        }
        return e;
    }
    const ye = (e, t, n)=>{
        if (e.endsWith("\n")) {
            return ge(n, t);
        }
        if (n.includes("\n")) {
            return `
${ge(n, t)}`;
        }
        return (e.endsWith(" ") ? "" : " ") + n;
    };
    const ve = "flow";
    const be = "block";
    const ke = "quoted";
    function we(e, t, n = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
        if (!lineWidth || lineWidth < 0) {
            return e;
        }
        if (lineWidth < minContentWidth) {
            minContentWidth = 0;
        }
        const l = Math.max(1 + minContentWidth, 1 + lineWidth - t.length);
        if (e.length <= l) {
            return e;
        }
        const c = [];
        const u = {};
        let f;
        let h;
        let p = lineWidth - t.length;
        typeof indentAtStart === "number" && (indentAtStart > lineWidth - Math.max(2, minContentWidth) ? c.push(0) : p = lineWidth - indentAtStart);
        let d = false;
        let m = -1;
        let g = -1;
        let y = -1;
        if (n === be) {
            m = xe(e, m, t.length);
            if (-1 !== m) {
                p = m + l;
            }
        }
        for(let r; r = e[m += 1];){
            if (n === ke && r === "\\") {
                g = m;
                switch(e[m + 1]){
                    case "x":
                        m += 3;
                        break;
                    case "u":
                        m += 5;
                        break;
                    case "U":
                        m += 9;
                        break;
                    default:
                        m += 1;
                }
                y = m;
            }
            if (r === "\n") {
                if (n === be) {
                    m = xe(e, m, t.length);
                }
                p = m + t.length + l;
                f = undefined;
            } else {
                if (r === " " && h && h !== " " && h !== "\n" && h !== "\t") {
                    const t = e[m + 1];
                    if (t && t !== " " && t !== "\n" && t !== "\t") {
                        f = m;
                    }
                }
                if (m >= p) {
                    if (f) {
                        c.push(f);
                        p = f + l;
                        f = undefined;
                    } else if (n === ke) {
                        while(h === " " || h === "\t"){
                            h = r;
                            r = e[m += 1];
                            d = true;
                        }
                        const t = m > y + 1 ? m - 2 : g - 1;
                        if (u[t]) {
                            return e;
                        }
                        c.push(t);
                        u[t] = true;
                        p = t + l;
                        f = undefined;
                    } else {
                        d = true;
                    }
                }
            }
            h = r;
        }
        if (d && onOverflow) {
            onOverflow();
        }
        if (c.length === 0) {
            return e;
        }
        if (onFold) {
            onFold();
        }
        let v = e.slice(0, c[0]);
        for(let r = 0; r < c.length; ++r){
            const i = c[r];
            const o = c[r + 1] || e.length;
            if (i === 0) {
                v = `
${t}${e.slice(0, o)}`;
            } else {
                if (n === ke && u[i]) {
                    v += `${e[i]}\\`;
                }
                v += `
${t}${e.slice(i + 1, o)}`;
            }
        }
        return v;
    }
    function xe(e, t, n) {
        let r = t;
        let i = t + 1;
        let o = e[i];
        while(o === " " || o === "\t"){
            if (t < i + n) {
                o = e[++t];
            } else {
                do {
                    o = e[++t];
                }while (o && o !== "\n")
                r = t;
                i = t + 1;
                o = e[i];
            }
        }
        return r;
    }
    const Ae = (e, t)=>({
            indentAtStart: t ? e.indent.length : e.indentAtStart,
            lineWidth: e.options.lineWidth,
            minContentWidth: e.options.minContentWidth
        });
    const Se = (e)=>/^(%|---|\.\.\.)/m.test(e);
    function Ee(e, t) {
        const n = JSON.stringify(e);
        if (t.options.doubleQuotedAsJSON) {
            return n;
        }
        const { implicitKey } = t;
        const doubleQuotedMinMultiLineLength = t.options.doubleQuotedMinMultiLineLength;
        const o = t.indent || (Se(e) ? "  " : "");
        let s = "";
        let a = 0;
        for(let e = 0, t = n[e]; t; t = n[++e]){
            if (t === " " && n[e + 1] === "\\" && n[e + 2] === "n") {
                s += `${n.slice(a, e)}\\ `;
                e += 1;
                a = e;
                t = "\\";
            }
            if (t === "\\") {
                switch(n[e + 1]){
                    case "u":
                        {
                            s += n.slice(a, e);
                            const t = n.substr(e + 2, 4);
                            switch(t){
                                case "0000":
                                    s += "\\0";
                                    break;
                                case "0007":
                                    s += "\\a";
                                    break;
                                case "000b":
                                    s += "\\v";
                                    break;
                                case "001b":
                                    s += "\\e";
                                    break;
                                case "0085":
                                    s += "\\N";
                                    break;
                                case "00a0":
                                    s += "\\_";
                                    break;
                                case "2028":
                                    s += "\\L";
                                    break;
                                case "2029":
                                    s += "\\P";
                                    break;
                                default:
                                    if (t.substr(0, 2) === "00") {
                                        s += `\\x${t.substr(2)}`;
                                    } else {
                                        s += n.substr(e, 6);
                                    }
                            }
                            e += 5;
                            a = e + 1;
                        }
                        break;
                    case "n":
                        if (implicitKey || n[e + 2] === '"' || n.length < doubleQuotedMinMultiLineLength) {
                            e += 1;
                        } else {
                            for(s += `${n.slice(a, e)}

`; n[e + 2] === "\\" && n[e + 3] === "n" && n[e + 4] !== '"';){
                                s += "\n";
                                e += 2;
                            }
                            s += o;
                            if (n[e + 2] === " ") {
                                s += "\\";
                            }
                            e += 1;
                            a = e + 1;
                        }
                        break;
                    default:
                        e += 1;
                }
            }
        }
        s = a ? s + n.slice(a) : n;
        if (implicitKey) {
            return s;
        }
        return we(s, o, ke, Ae(t, false));
    }
    function Ce(e, t) {
        if (t.options.singleQuote === false || t.implicitKey && e.includes("\n") || /[ \t]\n|\n[ \t]/.test(e)) {
            return Ee(e, t);
        }
        const n = t.indent || (Se(e) ? "  " : "");
        const r = `'${e.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`)}'`;
        if (t.implicitKey) {
            return r;
        }
        return we(r, n, ve, Ae(t, false));
    }
    function Oe(e, t) {
        const { singleQuote } = t.options;
        let r;
        if (singleQuote === false) {
            r = Ee;
        } else {
            const t = e.includes('"');
            const i = e.includes("'");
            r = t && !i ? Ce : i && !t ? Ee : singleQuote ? Ce : Ee;
        }
        return r(e, t);
    }
    let Ne;
    try {
        Ne = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch  {
        Ne = /\n+(?!\n|$)/g;
    }
    function Te({ comment, type, value }, r, i, o) {
        const { blockQuote, commentString, lineWidth } = r.options;
        if (!blockQuote || /\n[\t ]+$/.test(value) || /^\s*$/.test(value)) {
            return Oe(value, r);
        }
        const c = r.indent || (r.forceBlockIndent || Se(value) ? "  " : "");
        const u = blockQuote === "literal" || blockQuote !== "folded" && type !== ue.BLOCK_FOLDED && (type === ue.BLOCK_LITERAL || !((value_1, lineWidth_1, n)=>{
            if (!lineWidth_1 || lineWidth_1 < 0) {
                return false;
            }
            const r = lineWidth_1 - n;
            const e_length = value_1.length;
            if (e_length <= r) {
                return false;
            }
            for(let t = 0, n = 0; t < e_length; ++t){
                if (value_1[t] === "\n") {
                    if (t - n > r) {
                        return true;
                    }
                    n = t + 1;
                    if (e_length - n <= r) {
                        return false;
                    }
                }
            }
            return true;
        })(value, lineWidth, c.length));
        if (!value) {
            if (u) {
                return "|\n";
            }
            return ">\n";
        }
        let f;
        let h;
        for(h = value.length; h > 0; --h){
            const e = value[h - 1];
            if (e !== "\n" && e !== "\t" && e !== " ") {
                break;
            }
        }
        let p = value.substring(h);
        const d = p.indexOf("\n");
        if (-1 === d) {
            f = "-";
        } else if (value === p || d !== p.length - 1) {
            f = "+";
            if (o) {
                o();
            }
        } else {
            f = "";
        }
        if (p) {
            value = value.slice(0, -p.length);
            if (p[p.length - 1] === "\n") {
                p = p.slice(0, -1);
            }
            p = p.replace(Ne, `$&${c}`);
        }
        let m;
        let g = false;
        let y = -1;
        for(m = 0; m < value.length; ++m){
            const e = value[m];
            if (e === " ") {
                g = true;
            } else {
                if (e !== "\n") {
                    break;
                }
                y = m;
            }
        }
        let v = value.substring(0, y < m ? y + 1 : m);
        if (v) {
            value = value.substring(v.length);
            v = v.replace(/\n+/g, `$&${c}`);
        }
        let b = (g ? c ? "2" : "1" : "") + f;
        if (comment) {
            b += ` ${commentString(comment.replace(/ ?[\r\n]+/g, " "))}`;
            if (i) {
                i();
            }
        }
        if (!u) {
            const e = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${c}`);
            let i = false;
            const o = Ae(r, true);
            if (blockQuote !== "folded" && type !== ue.BLOCK_FOLDED) {
                o.onOverflow = ()=>{
                    i = true;
                };
            }
            const a = we(`${v}${e}${p}`, c, be, o);
            if (!i) {
                return `>${b}
${c}${a}`;
            }
        }
        return `|${b}
${c}${v}${value = value.replace(/\n+/g, `$&${c}`)}${p}`;
    }
    function Le(e, t, n, r) {
        const { implicitKey, inFlow } = t;
        const s = typeof e.value === "string" ? e : {
            ...e,
            value: String(e.value)
        };
        let { type } = e;
        if (type !== ue.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)) {
            type = ue.QUOTE_DOUBLE;
        }
        const l = (e)=>{
            switch(e){
                case ue.BLOCK_FOLDED:
                case ue.BLOCK_LITERAL:
                    if (implicitKey || inFlow) {
                        return Oe(s.value, t);
                    }
                    return Te(s, t, n, r);
                case ue.QUOTE_DOUBLE:
                    return Ee(s.value, t);
                case ue.QUOTE_SINGLE:
                    return Ce(s.value, t);
                case ue.PLAIN:
                    return ((e, t, n, r)=>{
                        const { type, value } = e;
                        const { actualString, implicitKey, indent, indentStep, inFlow } = t;
                        if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
                            return Oe(value, t);
                        }
                        if (!value || /^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
                            if (implicitKey || inFlow || !value.includes("\n")) {
                                return Oe(value, t);
                            }
                            return Te(e, t, n, r);
                        }
                        if (!implicitKey && !inFlow && type !== ue.PLAIN && value.includes("\n")) {
                            return Te(e, t, n, r);
                        }
                        if (Se(value)) {
                            if (indent === "") {
                                t.forceBlockIndent = true;
                                return Te(e, t, n, r);
                            }
                            if (implicitKey && indent === indentStep) {
                                return Oe(value, t);
                            }
                        }
                        const f = value.replace(/\n+/g, `$&
${indent}`);
                        if (actualString) {
                            const e = (e)=>e.default && e.tag !== "tag:yaml.org,2002:str" && e.test?.test(f);
                            const { compat, tags } = t.doc.schema;
                            if (tags.some(e) || compat?.some(e)) {
                                return Oe(value, t);
                            }
                        }
                        if (implicitKey) {
                            return f;
                        }
                        return we(f, indent, ve, Ae(t, false));
                    })(s, t, n, r);
                default:
                    return null;
            }
        };
        let c = l(type);
        if (c === null) {
            const { defaultKeyType, defaultStringType } = t.options;
            const r = implicitKey && defaultKeyType || defaultStringType;
            c = l(r);
            if (c === null) {
                throw new Error(`Unsupported default string type ${r}`);
            }
        }
        return c;
    }
    function Ie(e, t) {
        const options = {
            blockQuote: true,
            commentString,
            defaultKeyType: null,
            defaultStringType: "PLAIN",
            directives: null,
            doubleQuotedAsJSON: false,
            doubleQuotedMinMultiLineLength: 40,
            falseStr: "false",
            flowCollectionPadding: true,
            indentSeq: true,
            lineWidth: 80,
            minContentWidth: 20,
            nullStr: "null",
            simpleKeys: false,
            singleQuote: null,
            trueStr: "true",
            verifyAliasOrder: true,
            ...e.schema.toStringOptions,
            ...t
        };
        let inFlow;
        switch(options.collectionStyle){
            case "block":
                inFlow = false;
                break;
            case "flow":
                inFlow = true;
                break;
            default:
                inFlow = null;
        }
        return {
            anchors: new Set,
            doc: e,
            flowCollectionPadding: options.flowCollectionPadding ? " " : "",
            indent: "",
            indentStep: typeof options.indent === "number" ? " ".repeat(options.indent) : "  ",
            inFlow,
            options
        };
    }
    function qe(e, t, n, r) {
        if (M(e)) {
            return e.toString(t, n, r);
        }
        if (B(e)) {
            if (t.doc.directives) {
                return e.toString(t);
            }
            if (t.resolvedAliases?.has(e)) {
                throw new TypeError("Cannot stringify circular structure without alias nodes");
            }
            if (t.resolvedAliases) {
                t.resolvedAliases.add(e);
            } else {
                t.resolvedAliases = new Set([
                    e
                ]);
            }
            e = e.resolve(t.doc);
        }
        let i;
        const o = K(e) ? e : t.doc.createNode(e, {
            onTagObj: (e)=>i = e
        });
        if (!i) {
            i = ((e, t)=>{
                if (t.tag) {
                    const n = e.filter((e)=>e.tag === t.tag);
                    if (n.length > 0) {
                        return n.find((e)=>e.format === t.format) ?? n[0];
                    }
                }
                let n;
                let r;
                if (j(t)) {
                    r = t.value;
                    let i = e.filter((e)=>e.identify?.(r));
                    if (i.length > 1) {
                        const e = i.filter((e)=>e.test);
                        if (e.length > 0) {
                            i = e;
                        }
                    }
                    n = i.find((e)=>e.format === t.format) ?? i.find((e)=>!e.format);
                } else {
                    r = t;
                    n = e.find((e)=>e.nodeClass && r instanceof e.nodeClass);
                }
                if (!n) {
                    throw new Error(`Tag not resolved for ${r?.constructor?.name ?? typeof r} value`);
                }
                return n;
            })(t.doc.schema.tags, o);
        }
        const s = ((e, t, { anchors, doc })=>{
            if (!doc.directives) {
                return "";
            }
            const i = [];
            const o = (j(e) || _(e)) && e.anchor;
            if (o && te(o)) {
                anchors.add(o);
                i.push(`&${o}`);
            }
            const s = e.tag ? e.tag : t.default ? null : t.tag;
            if (s) {
                i.push(doc.directives.tagString(s));
            }
            return i.join(" ");
        })(o, i, t);
        if (s.length > 0) {
            t.indentAtStart = (t.indentAtStart ?? 0) + s.length + 1;
        }
        const a = typeof i.stringify === "function" ? i.stringify(o, t, n, r) : j(o) ? Le(o, t, n, r) : o.toString(t, n, r);
        if (s) {
            if (j(o) || a[0] === "{" || a[0] === "[") {
                return `${s} ${a}`;
            }
            return `${s}
${t.indent}${a}`;
        }
        return a;
    }
    function De(logLevel, t) {
        if (!(logLevel !== "debug" && logLevel !== "warn")) {
            console.warn(t);
        }
    }
    const Pe = "<<";
    const merge = {
        identify: (e)=>e === Pe || typeof e === "symbol" && e.description === Pe,
        default: "key",
        tag: "tag:yaml.org,2002:merge",
        test: /^<<$/,
        resolve: ()=>Object.assign(new ue(Symbol(Pe)), {
                addToJSMap
            }),
        stringify: ()=>Pe
    };
    function addToJSMap(e, t, n) {
        n = e && B(n) ? n.resolve(e.doc) : n;
        if (U(n)) {
            for (const r of n.items){
                $e(e, t, r);
            }
        } else if (Array.isArray(n)) {
            for (const r of n){
                $e(e, t, r);
            }
        } else {
            $e(e, t, n);
        }
    }
    function $e(e, t, n) {
        const r = e && B(n) ? n.resolve(e.doc) : n;
        if (!$(r)) {
            throw new Error("Merge sources must be maps or map aliases");
        }
        const i = r.toJSON(null, e, Map);
        for (const [e, n] of i){
            t instanceof Map ? t.has(e) || t.set(e, n) : t instanceof Set ? t.add(e) : Object.prototype.hasOwnProperty.call(t, e) || Object.defineProperty(t, e, {
                value: n,
                writable: true,
                enumerable: true,
                configurable: true
            });
        }
        return t;
    }
    function Me(e, t, { key, value }) {
        if (K(key) && key.addToJSMap) {
            key.addToJSMap(e, t, value);
        } else if (((e, t)=>(merge.identify(t) || j(t) && (!t.type || t.type === ue.PLAIN) && merge.identify(t.value)) && e?.doc.schema.tags.some((e)=>e.tag === merge.tag && e.default))(e, key)) {
            addToJSMap(e, t, value);
        } else {
            const i = oe(key, "", e);
            if (t instanceof Map) {
                t.set(i, oe(value, i, e));
            } else if (t instanceof Set) {
                t.add(i);
            } else {
                const o = ((key_1, t, n)=>{
                    if (t === null) {
                        return "";
                    }
                    if (typeof t !== "object") {
                        return String(t);
                    }
                    if (K(key_1) && n?.doc) {
                        const t = Ie(n.doc, {});
                        t.anchors = new Set;
                        for (const e of n.anchors.keys()){
                            t.anchors.add(e.anchor);
                        }
                        t.inFlow = true;
                        t.inStringifyKey = true;
                        const r = key_1.toString(t);
                        if (!n.mapKeyWarned) {
                            let e = JSON.stringify(r);
                            if (e.length > 40) {
                                e = `${e.substring(0, 36)}..."`;
                            }
                            De(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`);
                            n.mapKeyWarned = true;
                        }
                        return r;
                    }
                    return JSON.stringify(t);
                })(key, i, e);
                const s = oe(value, o, e);
                if (o in t) {
                    Object.defineProperty(t, o, {
                        value: s,
                        writable: true,
                        enumerable: true,
                        configurable: true
                    });
                } else {
                    t[o] = s;
                }
            }
        }
        return t;
    }
    function je(e, t, n) {
        const r = fe(e, undefined, n);
        const i = fe(t, undefined, n);
        return new Ue(r, i);
    }
    class Ue {
        constructor(e, t = null){
            Object.defineProperty(this, SYMBOL_YAML_NODE_TYPE, {
                value: SYMBOL_YAML_PAIR
            });
            this.key = e;
            this.value = t;
        }
        clone(e) {
            let { key, value } = this;
            if (K(key)) {
                key = key.clone(e);
            }
            if (K(value)) {
                value = value.clone(e);
            }
            return new Ue(key, value);
        }
        toJSON(e, t) {
            return Me(t, t?.mapAsMap ? new Map : {}, this);
        }
        toString(e, t, n) {
            if (e?.doc) {
                return (({ key, value }, n, r, i)=>{
                    const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = n;
                    let h = K(key) && key.comment || null;
                    if (simpleKeys) {
                        if (h) {
                            throw new Error("With simple keys, key nodes cannot have comments");
                        }
                        if (_(key) || !K(key) && typeof key === "object") {
                            throw new Error("With simple keys, collection cannot be used as a key value");
                        }
                    }
                    let p = !simpleKeys && (!key || h && value == null && !n.inFlow || _(key) || (j(key) ? key.type === ue.BLOCK_FOLDED || key.type === ue.BLOCK_LITERAL : typeof key === "object"));
                    n = {
                        ...n,
                        allNullValues: false,
                        implicitKey: !p && (simpleKeys || !allNullValues),
                        indent: indent + indentStep
                    };
                    let d;
                    let m;
                    let g;
                    let y = false;
                    let v = false;
                    let b = qe(key, n, ()=>y = true, ()=>v = true);
                    if (!p && !n.inFlow && b.length > 1024) {
                        if (simpleKeys) {
                            throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
                        }
                        p = true;
                    }
                    if (n.inFlow) {
                        if (allNullValues || value == null) {
                            if (y && r) {
                                r();
                            }
                            if (b === "") {
                                return "?";
                            }
                            if (p) {
                                return `? ${b}`;
                            }
                            return b;
                        }
                    } else if (allNullValues && !simpleKeys || value == null && p) {
                        b = `? ${b}`;
                        if (h && !y) {
                            b += ye(b, n.indent, commentString(h));
                        } else if (v && i) {
                            i();
                        }
                        return b;
                    }
                    if (y) {
                        h = null;
                    }
                    if (p) {
                        if (h) {
                            b += ye(b, n.indent, commentString(h));
                        }
                        b = `? ${b}
${indent}:`;
                    } else {
                        b = `${b}:`;
                        if (h) {
                            b += ye(b, n.indent, commentString(h));
                        }
                    }
                    if (K(value)) {
                        d = !!value.spaceBefore;
                        m = value.commentBefore;
                        g = value.comment;
                    } else {
                        d = false;
                        m = null;
                        g = null;
                        if (value && typeof value === "object") {
                            value = doc.createNode(value);
                        }
                    }
                    n.implicitKey = false;
                    if (!(p || h || !j(value))) {
                        n.indentAtStart = b.length + 1;
                    }
                    v = false;
                    if (!(indentSeq || !(indentStep.length >= 2) || n.inFlow || p || !U(value) || value.flow || value.tag || value.anchor)) {
                        n.indent = n.indent.substring(2);
                    }
                    let k = false;
                    const w = qe(value, n, ()=>k = true, ()=>v = true);
                    let x = " ";
                    if (h || d || m) {
                        x = d ? "\n" : "";
                        if (m) {
                            x += `
${ge(commentString(m), n.indent)}`;
                        }
                        if (w !== "" || n.inFlow) {
                            x += `
${n.indent}`;
                        } else if (x === "\n") {
                            x = "\n\n";
                        }
                    } else if (!p && _(value)) {
                        const e = w[0];
                        const r = w.indexOf("\n");
                        const i = -1 !== r;
                        const o = n.inFlow ?? value.flow ?? value.items.length === 0;
                        if (i || !o) {
                            let t = false;
                            if (i && (e === "&" || e === "!")) {
                                let n = w.indexOf(" ");
                                if (e === "&" && -1 !== n && n < r && w[n + 1] === "!") {
                                    n = w.indexOf(" ", n + 1);
                                }
                                if (-1 === n || r < n) {
                                    t = true;
                                }
                            }
                            if (!t) {
                                x = `
${n.indent}`;
                            }
                        }
                    } else {
                        if (!(w !== "" && w[0] !== "\n")) {
                            x = "";
                        }
                    }
                    b += x + w;
                    n.inFlow ? k && r && r() : g && !k ? b += ye(b, n.indent, commentString(g)) : v && i && i();
                    return b;
                })(this, e, t, n);
            }
            return JSON.stringify(this);
        }
    }
    function _e(e, t, n) {
        return (t.inFlow ?? e.flow ? ze : Ke)(e, t, n);
    }
    function Ke({ comment, items }, n, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
        const { indent, options: { commentString } } = n;
        const u = {
            ...n,
            indent: itemIndent,
            type: null
        };
        let f = false;
        const h = [];
        for (const i of items){
            let s = null;
            if (K(i)) {
                if (!f && i.spaceBefore) {
                    h.push("");
                }
                Fe(n, h, i.commentBefore, f);
                if (i.comment) {
                    s = i.comment;
                }
            } else if (M(i)) {
                const e = K(i.key) ? i.key : null;
                if (e) {
                    if (!f && e.spaceBefore) {
                        h.push("");
                    }
                    Fe(n, h, e.commentBefore, f);
                }
            }
            f = false;
            let a = qe(i, u, ()=>s = null, ()=>f = true);
            if (s) {
                a += ye(a, itemIndent, commentString(s));
            }
            if (f && s) {
                f = false;
            }
            h.push(blockItemPrefix + a);
        }
        let p;
        if (h.length === 0) {
            p = flowChars.start + flowChars.end;
        } else {
            p = h[0];
            for(let e = 1; e < h.length; ++e){
                const t = h[e];
                p += t ? `
${indent}${t}` : "\n";
            }
        }
        if (comment) {
            p += `
${ge(commentString(comment), indent)}`;
            if (onComment) {
                onComment();
            }
        } else if (f && onChompKeep) {
            onChompKeep();
        }
        return p;
    }
    function ze({ items }, t, { flowChars, itemIndent }) {
        const { indent, indentStep, flowCollectionPadding, options: { commentString } } = t;
        itemIndent += indentStep;
        const l = {
            ...t,
            indent: itemIndent,
            inFlow: true,
            type: null
        };
        let c = false;
        let u = 0;
        const f = [];
        for(let n = 0; n < items.length; ++n){
            const item = items[n];
            let o = null;
            if (K(item)) {
                if (item.spaceBefore) {
                    f.push("");
                }
                Fe(t, f, item.commentBefore, false);
                if (item.comment) {
                    o = item.comment;
                }
            } else if (M(item)) {
                const e = K(item.key) ? item.key : null;
                if (e) {
                    if (e.spaceBefore) {
                        f.push("");
                    }
                    Fe(t, f, e.commentBefore, false);
                    if (e.comment) {
                        c = true;
                    }
                }
                const n = K(item.value) ? item.value : null;
                n ? (n.comment && (o = n.comment), n.commentBefore && (c = true)) : item.value == null && e?.comment && (o = e.comment);
            }
            if (o) {
                c = true;
            }
            let s = qe(item, l, ()=>o = null);
            if (n < items.length - 1) {
                s += ",";
            }
            if (o) {
                s += ye(s, itemIndent, commentString(o));
            }
            if (!c && (f.length > u || s.includes("\n"))) {
                c = true;
            }
            f.push(s);
            u = f.length;
        }
        const { start, end } = flowChars;
        if (f.length === 0) {
            return start + end;
        }
        if (!c) {
            const e = f.reduce((acc, item)=>acc + item.length + 2, 2);
            c = t.options.lineWidth > 0 && e > t.options.lineWidth;
        }
        if (c) {
            let e = start;
            for (const t of f){
                e += t ? `
${indentStep}${indent}${t}` : "\n";
            }
            return `${e}
${indent}${end}`;
        }
        return `${start}${flowCollectionPadding}${f.join(" ")}${flowCollectionPadding}${end}`;
    }
    function Fe({ indent, options: { commentString } }, n, r, i) {
        if (r && i) {
            r = r.replace(/^\n+/, "");
        }
        if (r) {
            const i = ge(commentString(r), indent);
            n.push(i.trimStart());
        }
    }
    function Ve(items, t) {
        const n = j(t) ? t.value : t;
        for (const r of items){
            if (M(r)) {
                if (r.key === t || r.key === n) {
                    return r;
                }
                if (j(r.key) && r.key.value === n) {
                    return r;
                }
            }
        }
    }
    class He extends de {
        static get tagName() {
            return "tag:yaml.org,2002:map";
        }
        constructor(e){
            super(SYMBOL_YAML_MAP, e);
            this.items = [];
        }
        static from(e, t, n) {
            const { keepUndefined, replacer } = n;
            const o = new this(e);
            const s = (e, s)=>{
                if (typeof replacer === "function") {
                    s = replacer.call(t, e, s);
                } else if (Array.isArray(replacer) && !replacer.includes(e)) {
                    return;
                }
                if (s !== undefined || keepUndefined) {
                    o.items.push(je(e, s, n));
                }
            };
            if (t instanceof Map) {
                for (const [e, n] of t){
                    s(e, n);
                }
            } else if (t && typeof t === "object") {
                for (const e of Object.keys(t)){
                    s(e, t[e]);
                }
            }
            if (typeof e.sortMapEntries === "function") {
                o.items.sort(e.sortMapEntries);
            }
            return o;
        }
        add(e, t) {
            let n;
            n = M(e) ? e : e && typeof e === "object" && "key" in e ? new Ue(e.key, e.value) : new Ue(e, e?.value);
            const r = Ve(this.items, n.key);
            const i = this.schema?.sortMapEntries;
            if (r) {
                if (!t) {
                    throw new Error(`Key ${n.key} already set`);
                }
                if (j(r.value) && ce(n.value)) {
                    r.value.value = n.value;
                } else {
                    r.value = n.value;
                }
            } else if (i) {
                const e = this.items.findIndex((e)=>i(n, e) < 0);
                if (-1 === e) {
                    this.items.push(n);
                } else {
                    this.items.splice(e, 0, n);
                }
            } else {
                this.items.push(n);
            }
        }
        delete(e) {
            const t = Ve(this.items, e);
            if (!t) {
                return false;
            }
            return this.items.splice(this.items.indexOf(t), 1).length > 0;
        }
        get(e, t) {
            const n = Ve(this.items, e);
            const r = n?.value;
            return (!t && j(r) ? r.value : r) ?? undefined;
        }
        has(e) {
            return !!Ve(this.items, e);
        }
        set(e, t) {
            this.add(new Ue(e, t), true);
        }
        toJSON(e, t, n) {
            const r = n ? new n : t?.mapAsMap ? new Map : {};
            if (t?.onCreate) {
                t.onCreate(r);
            }
            for (const e of this.items){
                Me(t, r, e);
            }
            return r;
        }
        toString(e, t, n) {
            if (!e) {
                return JSON.stringify(this);
            }
            for (const e of this.items){
                if (!M(e)) {
                    throw new Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);
                }
            }
            if (!e.allNullValues && this.hasAllNullValues(false)) {
                e = {
                    ...e,
                    allNullValues: true
                };
            }
            return _e(this, e, {
                blockItemPrefix: "",
                flowChars: {
                    start: "{",
                    end: "}"
                },
                itemIndent: e.indent || "",
                onChompKeep: n,
                onComment: t
            });
        }
    }
    const Ge = {
        collection: "map",
        default: true,
        nodeClass: He,
        tag: "tag:yaml.org,2002:map",
        resolve: (e, t)=>{
            if (!$(e)) {
                t("Expected a mapping for this tag");
            }
            return e;
        },
        createNode: (e, t, n)=>He.from(e, t, n)
    };
    class Je extends de {
        static get tagName() {
            return "tag:yaml.org,2002:seq";
        }
        constructor(e){
            super(SYMBOL_YAML_SEQ, e);
            this.items = [];
        }
        add(e) {
            this.items.push(e);
        }
        delete(e) {
            const t = We(e);
            if (typeof t !== "number") {
                return false;
            }
            return this.items.splice(t, 1).length > 0;
        }
        get(e, t) {
            const n = We(e);
            if (typeof n !== "number") {
                return;
            }
            const r = this.items[n];
            if (!t && j(r)) {
                return r.value;
            }
            return r;
        }
        has(e) {
            const t = We(e);
            return typeof t === "number" && t < this.items.length;
        }
        set(e, t) {
            const n = We(e);
            if (typeof n !== "number") {
                throw new Error(`Expected a valid index, not ${e}.`);
            }
            const r = this.items[n];
            if (j(r) && ce(t)) {
                r.value = t;
            } else {
                this.items[n] = t;
            }
        }
        toJSON(e, t) {
            const n = [];
            if (t?.onCreate) {
                t.onCreate(n);
            }
            let r = 0;
            for (const e of this.items){
                n.push(oe(e, String(r++), t));
            }
            return n;
        }
        toString(e, t, n) {
            if (e) {
                return _e(this, e, {
                    blockItemPrefix: "- ",
                    flowChars: {
                        start: "[",
                        end: "]"
                    },
                    itemIndent: `${e.indent || ""}  `,
                    onChompKeep: n,
                    onComment: t
                });
            }
            return JSON.stringify(this);
        }
        static from(e, t, n) {
            const { replacer } = n;
            const i = new this(e);
            if (t && Symbol.iterator in Object(t)) {
                let e = 0;
                for (let o of t){
                    if (typeof replacer === "function") {
                        const n = t instanceof Set ? o : String(e++);
                        o = replacer.call(t, n, o);
                    }
                    i.items.push(fe(o, undefined, n));
                }
            }
            return i;
        }
    }
    function We(e) {
        let t = j(e) ? e.value : e;
        if (t && typeof t === "string") {
            t = Number(t);
        }
        if (typeof t === "number" && Number.isInteger(t) && t >= 0) {
            return t;
        }
        return null;
    }
    const Ye = {
        collection: "seq",
        default: true,
        nodeClass: Je,
        tag: "tag:yaml.org,2002:seq",
        resolve: (e, t)=>{
            if (!U(e)) {
                t("Expected a sequence for this tag");
            }
            return e;
        },
        createNode: (e, t, n)=>Je.from(e, t, n)
    };
    const Xe = {
        identify: (e)=>typeof e === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (e)=>e,
        stringify: (e, t, n, r)=>Le(e, t = {
                actualString: true,
                ...t
            }, n, r)
    };
    const Qe = {
        identify: (e)=>e == null,
        createNode: ()=>new ue(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^(?:~|[Nn]ull|NULL)?$/,
        resolve: ()=>new ue(null),
        stringify: ({ source }, t)=>{
            if (typeof source === "string" && Qe.test.test(source)) {
                return source;
            }
            return t.options.nullStr;
        }
    };
    const bool = {
        identify: (e)=>typeof e === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
        resolve: (e)=>new ue(e[0] === "t" || e[0] === "T"),
        stringify ({ source, value }, n) {
            if (source && bool.test.test(source)) {
                if (value === (source[0] === "t" || source[0] === "T")) {
                    return source;
                }
            }
            if (value) {
                return n.options.trueStr;
            }
            return n.options.falseStr;
        }
    };
    function et({ format, minFractionDigits, tag, value }) {
        if (typeof value === "bigint") {
            return String(value);
        }
        const i = typeof value === "number" ? value : Number(value);
        if (!isFinite(i)) {
            if (isNaN(i)) {
                return ".nan";
            }
            if (i < 0) {
                return "-.inf";
            }
            return ".inf";
        }
        let o = JSON.stringify(value);
        if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^\d/.test(o)) {
            let e = o.indexOf(".");
            if (e < 0) {
                e = o.length;
                o += ".";
            }
            let n = minFractionDigits - (o.length - e - 1);
            while(n-- > 0){
                o += "0";
            }
        }
        return o;
    }
    const floatNaN = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
        resolve: (e)=>{
            if (e.slice(-3).toLowerCase() === "nan") {
                return NaN;
            }
            if (e[0] === "-") {
                return Number.NEGATIVE_INFINITY;
            }
            return Number.POSITIVE_INFINITY;
        },
        stringify: et
    };
    const floatExp = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        format: "EXP",
        test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
        resolve: (e)=>parseFloat(e),
        stringify (e) {
            const t = Number(e.value);
            if (isFinite(t)) {
                return t.toExponential();
            }
            return et(e);
        }
    };
    const float = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
        resolve (e) {
            const t = new ue(parseFloat(e));
            const n = e.indexOf(".");
            if (-1 !== n && e[e.length - 1] === "0") {
                t.minFractionDigits = e.length - n - 1;
            }
            return t;
        },
        stringify: et
    };
    const it = (e)=>typeof e === "bigint" || Number.isInteger(e);
    const ot = (e, t, n, { intAsBigInt })=>{
        if (intAsBigInt) {
            return BigInt(e);
        }
        return parseInt(e.substring(t), n);
    };
    function st(e, t, n) {
        const { value } = e;
        if (it(value) && value >= 0) {
            return n + value.toString(t);
        }
        return et(e);
    }
    const intOct = {
        identify: (e)=>it(e) && e >= 0,
        default: true,
        tag: "tag:yaml.org,2002:int",
        format: "OCT",
        test: /^0o[0-7]+$/,
        resolve: (e, t, n)=>ot(e, 2, 8, n),
        stringify: (e)=>st(e, 8, "0o")
    };
    const int = {
        identify: it,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^[-+]?[0-9]+$/,
        resolve: (e, t, n)=>ot(e, 0, 10, n),
        stringify: et
    };
    const intHex = {
        identify: (e)=>it(e) && e >= 0,
        default: true,
        tag: "tag:yaml.org,2002:int",
        format: "HEX",
        test: /^0x[0-9a-fA-F]+$/,
        resolve: (e, t, n)=>ot(e, 2, 16, n),
        stringify: (e)=>st(e, 16, "0x")
    };
    const ut = [
        Ge,
        Ye,
        Xe,
        Qe,
        bool,
        intOct,
        int,
        intHex,
        floatNaN,
        floatExp,
        float
    ];
    function ft(e) {
        return typeof e === "bigint" || Number.isInteger(e);
    }
    const ht = ({ value })=>JSON.stringify(value);
    const pt = [
        Ge,
        Ye
    ].concat([
        {
            identify: (e)=>typeof e === "string",
            default: true,
            tag: "tag:yaml.org,2002:str",
            resolve: (e)=>e,
            stringify: ht
        },
        {
            identify: (e)=>e == null,
            createNode: ()=>new ue(null),
            default: true,
            tag: "tag:yaml.org,2002:null",
            test: /^null$/,
            resolve: ()=>null,
            stringify: ht
        },
        {
            identify: (e)=>typeof e === "boolean",
            default: true,
            tag: "tag:yaml.org,2002:bool",
            test: /^true$|^false$/,
            resolve: (e)=>e === "true",
            stringify: ht
        },
        {
            identify: ft,
            default: true,
            tag: "tag:yaml.org,2002:int",
            test: /^-?(?:0|[1-9][0-9]*)$/,
            resolve: (e, t, { intAsBigInt })=>{
                if (intAsBigInt) {
                    return BigInt(e);
                }
                return parseInt(e, 10);
            },
            stringify: ({ value })=>{
                if (ft(value)) {
                    return value.toString();
                }
                return JSON.stringify(value);
            }
        },
        {
            identify: (e)=>typeof e === "number",
            default: true,
            tag: "tag:yaml.org,2002:float",
            test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
            resolve: (e)=>parseFloat(e),
            stringify: ht
        }
    ], {
        default: true,
        tag: "",
        test: /^/,
        resolve: (e, t)=>{
            t(`Unresolved plain scalar ${JSON.stringify(e)}`);
            return e;
        }
    });
    const binary = {
        identify: (e)=>e instanceof Uint8Array,
        default: false,
        tag: "tag:yaml.org,2002:binary",
        resolve (e, t) {
            if (typeof atob === "function") {
                const t = atob(e.replace(/[\n\r]/g, ""));
                const n = new Uint8Array(t.length);
                for(let e = 0; e < t.length; ++e){
                    n[e] = t.charCodeAt(e);
                }
                return n;
            }
            t("This environment does not support reading binary tags; either Buffer or atob is required");
            return e;
        },
        stringify ({ comment, type, value }, r, i, o) {
            const s = value;
            let a;
            if (typeof btoa !== "function") {
                throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
            }
            {
                let e = "";
                for(let t = 0; t < s.length; ++t){
                    e += String.fromCharCode(s[t]);
                }
                a = btoa(e);
            }
            if (!type) {
                type = ue.BLOCK_LITERAL;
            }
            if (type !== ue.QUOTE_DOUBLE) {
                const e = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth);
                const n = Math.ceil(a.length / e);
                const i = new Array(n);
                for(let t = 0, r = 0; t < n; ++t, r += e){
                    i[t] = a.substr(r, e);
                }
                a = i.join(type === ue.BLOCK_LITERAL ? "\n" : " ");
            }
            return Le({
                comment,
                type,
                value: a
            }, r, i, o);
        }
    };
    function resolve(e, t) {
        if (U(e)) {
            for(let n = 0; n < e.items.length; ++n){
                let r = e.items[n];
                if (!M(r)) {
                    if ($(r)) {
                        if (r.items.length > 1) {
                            t("Each pair must have its own sequence indicator");
                        }
                        const e = r.items[0] || new Ue(new ue(null));
                        if (r.commentBefore) {
                            e.key.commentBefore = e.key.commentBefore ? `${r.commentBefore}
${e.key.commentBefore}` : r.commentBefore;
                        }
                        if (r.comment) {
                            const t = e.value ?? e.key;
                            t.comment = t.comment ? `${r.comment}
${t.comment}` : r.comment;
                        }
                        r = e;
                    }
                    e.items[n] = M(r) ? r : new Ue(r);
                }
            }
        } else {
            t("Expected a sequence for this tag");
        }
        return e;
    }
    function createNode(e, t, n) {
        const { replacer } = n;
        const i = new Je(e);
        i.tag = "tag:yaml.org,2002:pairs";
        let o = 0;
        if (t && Symbol.iterator in Object(t)) {
            for (let e of t){
                let s;
                let a;
                if (typeof replacer === "function") {
                    e = replacer.call(t, String(o++), e);
                }
                if (Array.isArray(e)) {
                    if (e.length !== 2) {
                        throw new TypeError(`Expected [key, value] tuple: ${e}`);
                    }
                    s = e[0];
                    a = e[1];
                } else if (e && e instanceof Object) {
                    const t = Object.keys(e);
                    if (t.length !== 1) {
                        throw new TypeError(`Expected tuple with one key, not ${t.length} keys`);
                    }
                    s = t[0];
                    a = e[s];
                } else {
                    s = e;
                }
                i.items.push(je(s, a, n));
            }
        }
        return i;
    }
    const pairs = {
        collection: "seq",
        default: false,
        tag: "tag:yaml.org,2002:pairs",
        resolve,
        createNode
    };
    class vt extends Je {
        constructor(){
            super();
            this.add = He.prototype.add.bind(this);
            this.delete = He.prototype.delete.bind(this);
            this.get = He.prototype.get.bind(this);
            this.has = He.prototype.has.bind(this);
            this.set = He.prototype.set.bind(this);
            this.tag = vt.tag;
        }
        toJSON(e, t) {
            if (!t) {
                return super.toJSON(e);
            }
            const n = new Map;
            if (t?.onCreate) {
                t.onCreate(n);
            }
            for (const e of this.items){
                let r;
                let i;
                if (M(e)) {
                    r = oe(e.key, "", t);
                    i = oe(e.value, r, t);
                } else {
                    r = oe(e, "", t);
                }
                if (n.has(r)) {
                    throw new Error("Ordered maps must not include duplicate keys");
                }
                n.set(r, i);
            }
            return n;
        }
        static from(e, t, n) {
            const r = createNode(e, t, n);
            const i = new this;
            i.items = r.items;
            return i;
        }
    }
    vt.tag = "tag:yaml.org,2002:omap";
    const omap = {
        collection: "seq",
        identify: (e)=>e instanceof Map,
        nodeClass: vt,
        default: false,
        tag: "tag:yaml.org,2002:omap",
        resolve (e, t) {
            const n = resolve(e, t);
            const r = [];
            for (const { key } of n.items){
                j(key) && (r.includes(key.value) ? t(`Ordered maps must not include duplicate keys: ${key.value}`) : r.push(key.value));
            }
            return Object.assign(new vt, n);
        },
        createNode: (e, t, n)=>vt.from(e, t, n)
    };
    function kt({ value, source }, n) {
        if (source && (value ? wt : xt).test.test(source)) {
            return source;
        }
        if (value) {
            return n.options.trueStr;
        }
        return n.options.falseStr;
    }
    const wt = {
        identify: (e)=>e === true,
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
        resolve: ()=>new ue(true),
        stringify: kt
    };
    const xt = {
        identify: (e)=>e === false,
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
        resolve: ()=>new ue(false),
        stringify: kt
    };
    const At = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
        resolve: (e)=>{
            if (e.slice(-3).toLowerCase() === "nan") {
                return NaN;
            }
            if (e[0] === "-") {
                return Number.NEGATIVE_INFINITY;
            }
            return Number.POSITIVE_INFINITY;
        },
        stringify: et
    };
    const St = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        format: "EXP",
        test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
        resolve: (e)=>parseFloat(e.replace(/_/g, "")),
        stringify (e) {
            const t = Number(e.value);
            if (isFinite(t)) {
                return t.toExponential();
            }
            return et(e);
        }
    };
    const Et = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
        resolve (e) {
            const t = new ue(parseFloat(e.replace(/_/g, "")));
            const n = e.indexOf(".");
            if (-1 !== n) {
                const r = e.substring(n + 1).replace(/_/g, "");
                if (r[r.length - 1] === "0") {
                    t.minFractionDigits = r.length;
                }
            }
            return t;
        },
        stringify: et
    };
    const Ct = (e)=>typeof e === "bigint" || Number.isInteger(e);
    function Ot(e, t, n, { intAsBigInt }) {
        const i = e[0];
        if (!(i !== "-" && i !== "+")) {
            t += 1;
        }
        e = e.substring(t).replace(/_/g, "");
        if (intAsBigInt) {
            switch(n){
                case 2:
                    e = `0b${e}`;
                    break;
                case 8:
                    e = `0o${e}`;
                    break;
                case 16:
                    e = `0x${e}`;
            }
            const t = BigInt(e);
            if (i === "-") {
                return BigInt(-1) * t;
            }
            return t;
        }
        const o = parseInt(e, n);
        if (i === "-") {
            return -1 * o;
        }
        return o;
    }
    function Nt(e, t, n) {
        const { value } = e;
        if (Ct(value)) {
            const e = value.toString(t);
            if (value < 0) {
                return `-${n}${e.substr(1)}`;
            }
            return n + e;
        }
        return et(e);
    }
    const Tt = {
        identify: Ct,
        default: true,
        tag: "tag:yaml.org,2002:int",
        format: "BIN",
        test: /^[-+]?0b[0-1_]+$/,
        resolve: (e, t, n)=>Ot(e, 2, 2, n),
        stringify: (e)=>Nt(e, 2, "0b")
    };
    const Lt = {
        identify: Ct,
        default: true,
        tag: "tag:yaml.org,2002:int",
        format: "OCT",
        test: /^[-+]?0[0-7_]+$/,
        resolve: (e, t, n)=>Ot(e, 1, 8, n),
        stringify: (e)=>Nt(e, 8, "0")
    };
    const It = {
        identify: Ct,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^[-+]?[0-9][0-9_]*$/,
        resolve: (e, t, n)=>Ot(e, 0, 10, n),
        stringify: et
    };
    const qt = {
        identify: Ct,
        default: true,
        tag: "tag:yaml.org,2002:int",
        format: "HEX",
        test: /^[-+]?0x[0-9a-fA-F_]+$/,
        resolve: (e, t, n)=>Ot(e, 2, 16, n),
        stringify: (e)=>Nt(e, 16, "0x")
    };
    class Dt extends He {
        constructor(e){
            super(e);
            this.tag = Dt.tag;
        }
        add(e) {
            let t;
            t = M(e) ? e : e && typeof e === "object" && "key" in e && "value" in e && e.value === null ? new Ue(e.key, null) : new Ue(e, null);
            if (!Ve(this.items, t.key)) {
                this.items.push(t);
            }
        }
        get(e, t) {
            const n = Ve(this.items, e);
            if (!t && M(n)) {
                if (j(n.key)) {
                    return n.key.value;
                }
                return n.key;
            }
            return n;
        }
        set(e, t) {
            if (typeof t !== "boolean") {
                throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
            }
            const n = Ve(this.items, e);
            if (n && !t) {
                this.items.splice(this.items.indexOf(n), 1);
            } else if (!n && t) {
                this.items.push(new Ue(e));
            }
        }
        toJSON(e, t) {
            return super.toJSON(e, t, Set);
        }
        toString(e, t, n) {
            if (!e) {
                return JSON.stringify(this);
            }
            if (this.hasAllNullValues(true)) {
                return super.toString({
                    ...e,
                    allNullValues: true
                }, t, n);
            }
            throw new Error("Set items must all have null values");
        }
        static from(e, t, n) {
            const { replacer } = n;
            const i = new this(e);
            if (t && Symbol.iterator in Object(t)) {
                for (let e of t){
                    if (typeof replacer === "function") {
                        e = replacer.call(t, e, e);
                    }
                    i.items.push(je(e, null, n));
                }
            }
            return i;
        }
    }
    Dt.tag = "tag:yaml.org,2002:set";
    const set = {
        collection: "map",
        identify: (e)=>e instanceof Set,
        nodeClass: Dt,
        default: false,
        tag: "tag:yaml.org,2002:set",
        createNode: (e, t, n)=>Dt.from(e, t, n),
        resolve (e, t) {
            if ($(e)) {
                if (e.hasAllNullValues(true)) {
                    return Object.assign(new Dt, e);
                }
                t("Set items must all have null values");
            } else {
                t("Expected a mapping for this tag");
            }
            return e;
        }
    };
    function Bt(e, t) {
        const n = e[0];
        const r = n === "-" || n === "+" ? e.substring(1) : e;
        const i = (e)=>{
            if (t) {
                return BigInt(e);
            }
            return Number(e);
        };
        const o = r.replace(/_/g, "").split(":").reduce((acc, item)=>acc * i(60) + i(item), i(0));
        if (n === "-") {
            return i(-1) * o;
        }
        return o;
    }
    function Rt(e) {
        let { value } = e;
        let n = (e)=>e;
        if (typeof value === "bigint") {
            n = (e)=>BigInt(e);
        } else if (isNaN(value) || !isFinite(value)) {
            return et(e);
        }
        let r = "";
        if (value < 0) {
            r = "-";
            value *= n(-1);
        }
        const i = n(60);
        const o = [
            value % i
        ];
        if (value < 60) {
            o.unshift(0);
        } else {
            value = (value - o[0]) / i;
            o.unshift(value % i);
            if (value >= 60) {
                value = (value - o[0]) / i;
                o.unshift(value);
            }
        }
        return r + o.map((e)=>String(e).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    const intTime = {
        identify: (e)=>typeof e === "bigint" || Number.isInteger(e),
        default: true,
        tag: "tag:yaml.org,2002:int",
        format: "TIME",
        test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
        resolve: (e, t, { intAsBigInt })=>Bt(e, intAsBigInt),
        stringify: Rt
    };
    const floatTime = {
        identify: (e)=>typeof e === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        format: "TIME",
        test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
        resolve: (e)=>Bt(e, false),
        stringify: Rt
    };
    const timestamp = {
        identify: (e)=>e instanceof Date,
        default: true,
        tag: "tag:yaml.org,2002:timestamp",
        test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
        resolve (e) {
            const t = e.match(timestamp.test);
            if (!t) {
                throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
            }
            const [, n, r, i, o, s, a] = t.map(Number);
            const l = t[7] ? Number(`${t[7]}00`.substr(1, 3)) : 0;
            let c = Date.UTC(n, r - 1, i, o || 0, s || 0, a || 0, l);
            const u = t[8];
            if (u && u !== "Z") {
                let e = Bt(u, false);
                if (Math.abs(e) < 30) {
                    e *= 60;
                }
                c -= 60000 * e;
            }
            return new Date(c);
        },
        stringify: ({ value })=>value.toISOString().replace(/(T00:00:00)?\.000Z$/, "")
    };
    const Ut = [
        Ge,
        Ye,
        Xe,
        Qe,
        wt,
        xt,
        Tt,
        Lt,
        It,
        qt,
        At,
        St,
        Et,
        binary,
        merge,
        omap,
        pairs,
        set,
        intTime,
        floatTime,
        timestamp
    ];
    const _t = new Map([
        [
            "core",
            ut
        ],
        [
            "failsafe",
            [
                Ge,
                Ye,
                Xe
            ]
        ],
        [
            "json",
            pt
        ],
        [
            "yaml11",
            Ut
        ],
        [
            "yaml-1.1",
            Ut
        ]
    ]);
    const Kt = {
        binary,
        bool,
        float,
        floatExp,
        floatNaN,
        floatTime,
        int,
        intHex,
        intOct,
        intTime,
        map: Ge,
        merge,
        null: Qe,
        omap,
        pairs,
        seq: Ye,
        set,
        timestamp
    };
    const zt = {
        "tag:yaml.org,2002:binary": binary,
        "tag:yaml.org,2002:merge": merge,
        "tag:yaml.org,2002:omap": omap,
        "tag:yaml.org,2002:pairs": pairs,
        "tag:yaml.org,2002:set": set,
        "tag:yaml.org,2002:timestamp": timestamp
    };
    function Ft(e, t, n) {
        const r = _t.get(t);
        if (r && !e) {
            if (n && !r.includes(merge)) {
                return r.concat(merge);
            }
            return r.slice();
        }
        let i = r;
        if (!i) {
            if (!Array.isArray(e)) {
                const e = Array.from(_t.keys()).filter((e)=>e !== "yaml11").map((e)=>JSON.stringify(e)).join(", ");
                throw new Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`);
            }
            i = [];
        }
        if (Array.isArray(e)) {
            for (const t of e){
                i = i.concat(t);
            }
        } else {
            if (typeof e === "function") {
                i = e(i.slice());
            }
        }
        if (n) {
            i = i.concat(merge);
        }
        return i.reduce((acc, item)=>{
            const n = typeof item === "string" ? Kt[item] : item;
            if (!n) {
                const e = JSON.stringify(item);
                const n = Object.keys(Kt).map((e)=>JSON.stringify(e)).join(", ");
                throw new Error(`Unknown custom tag ${e}; use one of ${n}`);
            }
            if (!acc.includes(n)) {
                acc.push(n);
            }
            return acc;
        }, []);
    }
    const Vt = (e, t)=>{
        if (e.key < t.key) {
            return -1;
        }
        if (e.key > t.key) {
            return 1;
        }
        return 0;
    };
    class Ht {
        constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }){
            this.compat = Array.isArray(compat) ? Ft(compat, "compat") : compat ? Ft(null, compat) : null;
            this.name = typeof schema === "string" && schema || "core";
            this.knownTags = resolveKnownTags ? zt : {};
            this.tags = Ft(customTags, this.name, merge);
            this.toStringOptions = toStringDefaults ?? null;
            Object.defineProperty(this, SYMBOL_YAML_MAP, {
                value: Ge
            });
            Object.defineProperty(this, SYMBOL_YAML_SCALAR, {
                value: Xe
            });
            Object.defineProperty(this, SYMBOL_YAML_SEQ, {
                value: Ye
            });
            this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? Vt : null;
        }
        clone() {
            const e = Object.create(Ht.prototype, Object.getOwnPropertyDescriptors(this));
            e.tags = this.tags.slice();
            return e;
        }
    }
    class Gt {
        constructor(e, t, n){
            this.commentBefore = null;
            this.comment = null;
            this.errors = [];
            this.warnings = [];
            Object.defineProperty(this, SYMBOL_YAML_NODE_TYPE, {
                value: SYMBOL_YAML_DOCUMENT
            });
            let r = null;
            if (typeof t === "function" || Array.isArray(t)) {
                r = t;
            } else if (n === undefined && t) {
                n = t;
                t = undefined;
            }
            const i = {
                intAsBigInt: false,
                keepSourceTokens: false,
                logLevel: "warn",
                prettyErrors: true,
                strict: true,
                stringKeys: false,
                uniqueKeys: true,
                version: "1.2",
                ...n
            };
            this.options = i;
            let { version } = i;
            if (n?._directives) {
                this.directives = n._directives.atDocument();
                if (this.directives.yaml.explicit) {
                    version = this.directives.yaml.version;
                }
            } else {
                this.directives = new ee({
                    version
                });
            }
            this.setSchema(version, n);
            this.contents = e === undefined ? null : this.createNode(e, r, n);
        }
        clone() {
            const e = Object.create(Gt.prototype, {
                [SYMBOL_YAML_NODE_TYPE]: {
                    value: SYMBOL_YAML_DOCUMENT
                }
            });
            e.commentBefore = this.commentBefore;
            e.comment = this.comment;
            e.errors = this.errors.slice();
            e.warnings = this.warnings.slice();
            e.options = {
                ...this.options
            };
            if (this.directives) {
                e.directives = this.directives.clone();
            }
            e.schema = this.schema.clone();
            e.contents = K(this.contents) ? this.contents.clone(e.schema) : this.contents;
            if (this.range) {
                e.range = this.range.slice();
            }
            return e;
        }
        add(e) {
            if (Jt(this.contents)) {
                this.contents.add(e);
            }
        }
        addIn(e, t) {
            if (Jt(this.contents)) {
                this.contents.addIn(e, t);
            }
        }
        createAlias(e, t) {
            if (!e.anchor) {
                const n = ne(this);
                e.anchor = !t || n.has(t) ? re(t || "a", n) : t;
            }
            return new ae(e.anchor);
        }
        createNode(e, t, n) {
            let replacer;
            if (typeof t === "function") {
                e = t.call({
                    "": e
                }, "", e);
                replacer = t;
            } else if (Array.isArray(t)) {
                const e = (e)=>typeof e === "number" || e instanceof String || e instanceof Number;
                const n = t.filter(e).map(String);
                if (n.length > 0) {
                    t = t.concat(n);
                }
                replacer = t;
            } else {
                if (n === undefined && t) {
                    n = t;
                    t = undefined;
                }
            }
            const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = n ?? {};
            const { onAnchor, setAnchors, sourceObjects } = ((e, t)=>{
                const n = [];
                const sourceObjects_1 = new Map;
                let i = null;
                return {
                    onAnchor: (r)=>{
                        n.push(r);
                        if (!i) {
                            i = ne(e);
                        }
                        const o = re(t, i);
                        i.add(o);
                        return o;
                    },
                    setAnchors: ()=>{
                        for (const e of n){
                            const t = sourceObjects_1.get(e);
                            if (typeof t !== "object" || !t.anchor || !j(t.node) && !_(t.node)) {
                                const t = new Error("Failed to resolve repeated object (this should not happen)");
                                t.source = e;
                                throw t;
                            }
                            t.node.anchor = t.anchor;
                        }
                    },
                    sourceObjects: sourceObjects_1
                };
            })(this, anchorPrefix || "a");
            const p = fe(e, tag, {
                aliasDuplicateObjects: aliasDuplicateObjects ?? true,
                keepUndefined: keepUndefined ?? false,
                onAnchor,
                onTagObj,
                replacer,
                schema: this.schema,
                sourceObjects
            });
            if (flow && _(p)) {
                p.flow = true;
            }
            setAnchors();
            return p;
        }
        createPair(e, t, n = {}) {
            const r = this.createNode(e, null, n);
            const i = this.createNode(t, null, n);
            return new Ue(r, i);
        }
        delete(e) {
            return !!Jt(this.contents) && this.contents.delete(e);
        }
        deleteIn(e) {
            if (pe(e)) {
                return this.contents != null && (this.contents = null, true);
            }
            return !!Jt(this.contents) && this.contents.deleteIn(e);
        }
        get(e, t) {
            if (_(this.contents)) {
                return this.contents.get(e, t);
            }
        }
        getIn(e, t) {
            if (pe(e)) {
                if (!t && j(this.contents)) {
                    return this.contents.value;
                }
                return this.contents;
            }
            if (_(this.contents)) {
                return this.contents.getIn(e, t);
            }
        }
        has(e) {
            return !!_(this.contents) && this.contents.has(e);
        }
        hasIn(e) {
            if (pe(e)) {
                return this.contents !== undefined;
            }
            return !!_(this.contents) && this.contents.hasIn(e);
        }
        set(e, t) {
            if (this.contents == null) {
                this.contents = he(this.schema, [
                    e
                ], t);
            } else if (Jt(this.contents)) {
                this.contents.set(e, t);
            }
        }
        setIn(e, t) {
            if (pe(e)) {
                this.contents = t;
            } else if (this.contents == null) {
                this.contents = he(this.schema, Array.from(e), t);
            } else if (Jt(this.contents)) {
                this.contents.setIn(e, t);
            }
        }
        setSchema(version_1, t = {}) {
            let n;
            if (typeof version_1 === "number") {
                version_1 = String(version_1);
            }
            switch(version_1){
                case "1.1":
                    if (this.directives) {
                        this.directives.yaml.version = "1.1";
                    } else {
                        this.directives = new ee({
                            version: "1.1"
                        });
                    }
                    n = {
                        resolveKnownTags: false,
                        schema: "yaml-1.1"
                    };
                    break;
                case "1.2":
                case "next":
                    if (this.directives) {
                        this.directives.yaml.version = version_1;
                    } else {
                        this.directives = new ee({
                            version: version_1
                        });
                    }
                    n = {
                        resolveKnownTags: true,
                        schema: "core"
                    };
                    break;
                case null:
                    this.directives && delete this.directives;
                    n = null;
                    break;
                default:
                    {
                        const t = JSON.stringify(version_1);
                        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`);
                    }
            }
            if (t.schema instanceof Object) {
                this.schema = t.schema;
            } else {
                if (!n) {
                    throw new Error("With a null YAML version, the { schema: Schema } option is required");
                }
                this.schema = new Ht(Object.assign(n, t));
            }
        }
        toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
            const s = {
                anchors: new Map,
                doc: this,
                keep: !json,
                mapAsMap: mapAsMap === true,
                mapKeyWarned: false,
                maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
            };
            const a = oe(this.contents, jsonArg ?? "", s);
            if (typeof onAnchor === "function") {
                for (const { count, res } of s.anchors.values()){
                    onAnchor(res, count);
                }
            }
            if (typeof reviver === "function") {
                return ie(reviver, {
                    "": a
                }, "", a);
            }
            return a;
        }
        toJSON(jsonArg, onAnchor) {
            return this.toJS({
                json: true,
                jsonArg,
                mapAsMap: false,
                onAnchor
            });
        }
        toString(e = {}) {
            if (this.errors.length > 0) {
                throw new Error("Document with errors cannot be stringified");
            }
            if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
                const t = JSON.stringify(e.indent);
                throw new Error(`"indent" option must be a positive integer, not ${t}`);
            }
            return ((e, t)=>{
                const n = [];
                let r = t.directives === true;
                if (t.directives !== false && e.directives) {
                    const t = e.directives.toString(e);
                    if (t) {
                        n.push(t);
                        r = true;
                    } else if (e.directives.docStart) {
                        r = true;
                    }
                }
                if (r) {
                    n.push("---");
                }
                const i = Ie(e, t);
                const { commentString } = i.options;
                if (e.commentBefore) {
                    if (n.length !== 1) {
                        n.unshift("");
                    }
                    const t = commentString(e.commentBefore);
                    n.unshift(ge(t, ""));
                }
                let s = false;
                let a = null;
                if (e.contents) {
                    if (K(e.contents)) {
                        if (e.contents.spaceBefore && r) {
                            n.push("");
                        }
                        if (e.contents.commentBefore) {
                            const t = commentString(e.contents.commentBefore);
                            n.push(ge(t, ""));
                        }
                        i.forceBlockIndent = !!e.comment;
                        a = e.contents.comment;
                    }
                    const t = a ? undefined : ()=>s = true;
                    let l = qe(e.contents, i, ()=>a = null, t);
                    if (a) {
                        l += ye(l, "", commentString(a));
                    }
                    if (l[0] !== "|" && l[0] !== ">" || n[n.length - 1] !== "---") {
                        n.push(l);
                    } else {
                        n[n.length - 1] = `--- ${l}`;
                    }
                } else {
                    n.push(qe(e.contents, i));
                }
                if (e.directives?.docEnd) {
                    if (e.comment) {
                        const t = commentString(e.comment);
                        if (t.includes("\n")) {
                            n.push("...");
                            n.push(ge(t, ""));
                        } else {
                            n.push(`... ${t}`);
                        }
                    } else {
                        n.push("...");
                    }
                } else {
                    let t = e.comment;
                    if (t && s) {
                        t = t.replace(/^\n+/, "");
                    }
                    if (t) {
                        if (!(s && !a || n[n.length - 1] === "")) {
                            n.push("");
                        }
                        n.push(ge(commentString(t), ""));
                    }
                }
                return `${n.join("\n")}
`;
            })(this, e);
        }
    }
    function Jt(contents) {
        if (_(contents)) {
            return true;
        }
        throw new Error("Expected a YAML collection as document contents");
    }
    class Wt extends Error {
        constructor(e, t, n, r){
            super();
            this.name = e;
            this.code = n;
            this.message = r;
            this.pos = t;
        }
    }
    class Yt extends Wt {
        constructor(e, t, n){
            super("YAMLParseError", e, t, n);
        }
    }
    class Xt extends Wt {
        constructor(e, t, n){
            super("YAMLWarning", e, t, n);
        }
    }
    const Qt = (e, lineCounter)=>(n)=>{
            if (-1 === n.pos[0]) {
                return;
            }
            n.linePos = n.pos.map((e)=>lineCounter.linePos(e));
            const { line, col } = n.linePos[0];
            n.message += ` at line ${line}, column ${col}`;
            let o = col - 1;
            let s = e.substring(lineCounter.lineStarts[line - 1], lineCounter.lineStarts[line]).replace(/[\n\r]+$/, "");
            if (o >= 60 && s.length > 80) {
                const e = Math.min(o - 39, s.length - 79);
                s = `…${s.substring(e)}`;
                o -= e - 1;
            }
            if (s.length > 80) {
                s = `${s.substring(0, 79)}…`;
            }
            if (line > 1 && /^ *$/.test(s.substring(0, o))) {
                let n = e.substring(lineCounter.lineStarts[line - 2], lineCounter.lineStarts[line - 1]);
                if (n.length > 80) {
                    n = `${n.substring(0, 79)}…
`;
                }
                s = n + s;
            }
            if (/[^ ]/.test(s)) {
                let e = 1;
                const t = n.linePos[1];
                if (t && t.line === line && t.col > col) {
                    e = Math.max(1, Math.min(t.col - col, 80 - o));
                }
                const a = " ".repeat(o) + "^".repeat(e);
                n.message += `:

${s}
${a}
`;
            }
        };
    function Zt(e, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
        let spaceBefore = false;
        let c = startOnNewline;
        let u = startOnNewline;
        let f = "";
        let h = "";
        let hasNewline = false;
        let d = false;
        let m = null;
        let anchor = null;
        let tag = null;
        let newlineAfterProp = null;
        let comma = null;
        let found = null;
        let w = null;
        for (const i of e){
            if (d) {
                if (i.type !== "space" && i.type !== "newline" && i.type !== "comma") {
                    onError(i.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
                }
                d = false;
            }
            if (m) {
                if (c && i.type !== "comment" && i.type !== "newline") {
                    onError(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
                }
                m = null;
            }
            switch(i.type){
                case "space":
                    if (!(flow || indicator === "doc-start" && next?.type === "flow-collection" || !i.source.includes("\t"))) {
                        m = i;
                    }
                    u = true;
                    break;
                case "comment":
                    {
                        if (!u) {
                            onError(i, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
                        }
                        const e = i.source.substring(1) || " ";
                        if (f) {
                            f += h + e;
                        } else {
                            f = e;
                        }
                        h = "";
                        c = false;
                        break;
                    }
                case "newline":
                    if (c) {
                        if (f) {
                            f += i.source;
                        } else if (!(found && indicator === "seq-item-ind")) {
                            spaceBefore = true;
                        }
                    } else {
                        h += i.source;
                    }
                    c = true;
                    hasNewline = true;
                    if (anchor || tag) {
                        newlineAfterProp = i;
                    }
                    u = true;
                    break;
                case "anchor":
                    if (anchor) {
                        onError(i, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
                    }
                    if (i.source.endsWith(":")) {
                        onError(i.offset + i.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
                    }
                    anchor = i;
                    if (w === null) {
                        w = i.offset;
                    }
                    c = false;
                    u = false;
                    d = true;
                    break;
                case "tag":
                    if (tag) {
                        onError(i, "MULTIPLE_TAGS", "A node can have at most one tag");
                    }
                    tag = i;
                    if (w === null) {
                        w = i.offset;
                    }
                    c = false;
                    u = false;
                    d = true;
                    break;
                case indicator:
                    if (anchor || tag) {
                        onError(i, "BAD_PROP_ORDER", `Anchors and tags must be after the ${i.source} indicator`);
                    }
                    if (found) {
                        onError(i, "UNEXPECTED_TOKEN", `Unexpected ${i.source} in ${flow ?? "collection"}`);
                    }
                    found = i;
                    c = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
                    u = false;
                    break;
                case "comma":
                    if (flow) {
                        if (comma) {
                            onError(i, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
                        }
                        comma = i;
                        c = false;
                        u = false;
                        break;
                    }
                default:
                    onError(i, "UNEXPECTED_TOKEN", `Unexpected ${i.type} token`);
                    c = false;
                    u = false;
            }
        }
        const x = e[e.length - 1];
        const A = x ? x.offset + x.source.length : offset;
        if (d && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
            onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
        }
        if (m && (c && m.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq")) {
            onError(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
        }
        return {
            comma,
            found,
            spaceBefore,
            comment: f,
            hasNewline,
            anchor,
            tag,
            newlineAfterProp,
            end: A,
            start: w ?? A
        };
    }
    function en(e) {
        if (!e) {
            return null;
        }
        switch(e.type){
            case "alias":
            case "scalar":
            case "double-quoted-scalar":
            case "single-quoted-scalar":
                if (e.source.includes("\n")) {
                    return true;
                }
                if (e.end) {
                    for (const t of e.end){
                        if (t.type === "newline") {
                            return true;
                        }
                    }
                }
                return false;
            case "flow-collection":
                for (const t of e.items){
                    for (const e of t.start){
                        if (e.type === "newline") {
                            return true;
                        }
                    }
                    if (t.sep) {
                        for (const e of t.sep){
                            if (e.type === "newline") {
                                return true;
                            }
                        }
                    }
                    if (en(t.key) || en(t.value)) {
                        return true;
                    }
                }
                return false;
            default:
                return true;
        }
    }
    function tn(indent, t, n) {
        if (t?.type === "flow-collection") {
            const r = t.end[0];
            if (r.indent === indent && (r.source === "]" || r.source === "}") && en(t)) {
                n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
            }
        }
    }
    function nn(e, items, n) {
        const { uniqueKeys } = e.options;
        if (uniqueKeys === false) {
            return false;
        }
        const i = typeof uniqueKeys === "function" ? uniqueKeys : (e, t)=>e === t || j(e) && j(t) && e.value === t.value;
        return items.some((e)=>i(e.key, n));
    }
    const rn = "All mapping items must start at the same column";
    function on(e, t, n, r) {
        let i = "";
        if (e) {
            let o = false;
            let s = "";
            for (const a of e){
                const { source, type } = a;
                switch(type){
                    case "space":
                        o = true;
                        break;
                    case "comment":
                        {
                            if (n && !o) {
                                r(a, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
                            }
                            const t = source.substring(1) || " ";
                            if (i) {
                                i += s + t;
                            } else {
                                i = t;
                            }
                            s = "";
                            break;
                        }
                    case "newline":
                        if (i) {
                            s += source;
                        }
                        o = true;
                        break;
                    default:
                        r(a, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
                }
                t += source.length;
            }
        }
        return {
            comment: i,
            offset: t
        };
    }
    const sn = "Block collections are not allowed within flow collections";
    const an = (e)=>e && (e.type === "block-map" || e.type === "block-seq");
    function ln(e, t, n, r, i, o) {
        const s = n.type === "block-map" ? (({ composeNode, composeEmptyNode }, n, r, i, o)=>{
            const s = new (o?.nodeClass ?? He)(n.schema);
            if (n.atRoot) {
                n.atRoot = false;
            }
            let r_offset = r.offset;
            let l = null;
            for (const o of r.items){
                const { start, key, sep, value } = o;
                const p = Zt(start, {
                    indicator: "explicit-key-ind",
                    next: key ?? sep?.[0],
                    offset: r_offset,
                    onError: i,
                    parentIndent: r.indent,
                    startOnNewline: true
                });
                const d = !p.found;
                if (d) {
                    key && (key.type === "block-seq" ? i(r_offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in key && key.indent !== r.indent && i(r_offset, "BAD_INDENT", rn));
                    if (!p.anchor && !p.tag && !sep) {
                        l = p.end;
                        p.comment && (s.comment ? s.comment += `
${p.comment}` : s.comment = p.comment);
                        continue;
                    }
                    if (p.newlineAfterProp || en(key)) {
                        i(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
                    }
                } else {
                    if (p.found?.indent !== r.indent) {
                        i(r_offset, "BAD_INDENT", rn);
                    }
                }
                n.atKey = true;
                const m = p.end;
                const g = key ? composeNode(n, key, p, i) : composeEmptyNode(n, m, start, null, p, i);
                if (n.schema.compat) {
                    tn(r.indent, key, i);
                }
                n.atKey = false;
                if (nn(n, s.items, g)) {
                    i(m, "DUPLICATE_KEY", "Map keys must be unique");
                }
                const y = Zt(sep ?? [], {
                    indicator: "map-value-ind",
                    next: value,
                    offset: g.range[2],
                    onError: i,
                    parentIndent: r.indent,
                    startOnNewline: !key || key.type === "block-scalar"
                });
                r_offset = y.end;
                if (y.found) {
                    d && (value?.type !== "block-map" || y.hasNewline || i(r_offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && p.start < y.found.offset - 1024 && i(g.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
                    const l = value ? composeNode(n, value, y, i) : composeEmptyNode(n, r_offset, sep, null, y, i);
                    if (n.schema.compat) {
                        tn(r.indent, value, i);
                    }
                    r_offset = l.range[2];
                    const c = new Ue(g, l);
                    if (n.options.keepSourceTokens) {
                        c.srcToken = o;
                    }
                    s.items.push(c);
                } else {
                    if (d) {
                        i(g.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
                    }
                    y.comment && (g.comment ? g.comment += `
${y.comment}` : g.comment = y.comment);
                    const e = new Ue(g);
                    if (n.options.keepSourceTokens) {
                        e.srcToken = o;
                    }
                    s.items.push(e);
                }
            }
            if (l && l < r_offset) {
                i(l, "IMPOSSIBLE", "Map comment with trailing content");
            }
            s.range = [
                r.offset,
                r_offset,
                l ?? r_offset
            ];
            return s;
        })(e, t, n, r, o) : n.type === "block-seq" ? (({ composeNode, composeEmptyNode }, n, r, i, o)=>{
            const s = new (o?.nodeClass ?? Je)(n.schema);
            if (n.atRoot) {
                n.atRoot = false;
            }
            if (n.atKey) {
                n.atKey = false;
            }
            let r_offset = r.offset;
            let l = null;
            for (const { start, value } of r.items){
                const u = Zt(start, {
                    indicator: "seq-item-ind",
                    next: value,
                    offset: r_offset,
                    onError: i,
                    parentIndent: r.indent,
                    startOnNewline: true
                });
                if (!u.found) {
                    if (!(u.anchor || u.tag || value)) {
                        l = u.end;
                        if (u.comment) {
                            s.comment = u.comment;
                        }
                        continue;
                    }
                    if (value && value.type === "block-seq") {
                        i(u.end, "BAD_INDENT", "All sequence items must start at the same column");
                    } else {
                        i(r_offset, "MISSING_CHAR", "Sequence item without - indicator");
                    }
                }
                const f = value ? composeNode(n, value, u, i) : composeEmptyNode(n, u.end, start, null, u, i);
                if (n.schema.compat) {
                    tn(r.indent, value, i);
                }
                r_offset = f.range[2];
                s.items.push(f);
            }
            s.range = [
                r.offset,
                r_offset,
                l ?? r_offset
            ];
            return s;
        })(e, t, n, r, o) : (({ composeNode, composeEmptyNode }, n, r, i, o)=>{
            const s = r.start.source === "{";
            const flow = s ? "flow map" : "flow sequence";
            const l = new (o?.nodeClass ?? (s ? He : Je))(n.schema);
            l.flow = true;
            const n_atRoot = n.atRoot;
            if (n_atRoot) {
                n.atRoot = false;
            }
            if (n.atKey) {
                n.atKey = false;
            }
            let u = r.offset + r.start.source.length;
            for(let o = 0; o < r.items.length; ++o){
                const item = r.items[o];
                const { start, key, sep, value } = item;
                const m = Zt(start, {
                    flow,
                    indicator: "explicit-key-ind",
                    next: key ?? sep?.[0],
                    offset: u,
                    onError: i,
                    parentIndent: r.indent,
                    startOnNewline: false
                });
                if (!m.found) {
                    if (!(m.anchor || m.tag || sep || value)) {
                        if (o === 0 && m.comma) {
                            i(m.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
                        } else if (o < r.items.length - 1) {
                            i(m.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${flow}`);
                        }
                        m.comment && (l.comment ? l.comment += `
${m.comment}` : l.comment = m.comment);
                        u = m.end;
                        continue;
                    }
                    if (!s && n.options.strict && en(key)) {
                        i(key, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    }
                }
                if (o === 0) {
                    if (m.comma) {
                        i(m.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
                    }
                } else {
                    if (!m.comma) {
                        i(m.start, "MISSING_CHAR", `Missing , between ${flow} items`);
                    }
                    if (m.comment) {
                        let e = "";
                        e: for (const t of start){
                            switch(t.type){
                                case "comma":
                                case "space":
                                    break;
                                case "comment":
                                    e = t.source.substring(1);
                                    break e;
                                default:
                                    break e;
                            }
                        }
                        if (e) {
                            let t = l.items[l.items.length - 1];
                            if (M(t)) {
                                t = t.value ?? t.key;
                            }
                            if (t.comment) {
                                t.comment += `
${e}`;
                            } else {
                                t.comment = e;
                            }
                            m.comment = m.comment.substring(e.length + 1);
                        }
                    }
                }
                if (s || sep || m.found) {
                    n.atKey = true;
                    const o = m.end;
                    const g = key ? composeNode(n, key, m, i) : composeEmptyNode(n, o, start, null, m, i);
                    if (an(key)) {
                        i(g.range, "BLOCK_IN_FLOW", sn);
                    }
                    n.atKey = false;
                    const y = Zt(sep ?? [], {
                        flow,
                        indicator: "map-value-ind",
                        next: value,
                        offset: g.range[2],
                        onError: i,
                        parentIndent: r.indent,
                        startOnNewline: false
                    });
                    if (y.found) {
                        if (!s && !m.found && n.options.strict) {
                            if (sep) {
                                for (const e of sep){
                                    if (e === y.found) {
                                        break;
                                    }
                                    if (e.type === "newline") {
                                        i(e, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                                        break;
                                    }
                                }
                            }
                            if (m.start < y.found.offset - 1024) {
                                i(y.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
                            }
                        }
                    } else {
                        value && ("source" in value && value.source && value.source[0] === ":" ? i(value, "MISSING_CHAR", `Missing space after : in ${flow}`) : i(y.start, "MISSING_CHAR", `Missing , or : between ${flow} items`));
                    }
                    const v = value ? composeNode(n, value, y, i) : y.found ? composeEmptyNode(n, y.end, sep, null, y, i) : null;
                    v ? an(value) && i(v.range, "BLOCK_IN_FLOW", sn) : y.comment && (g.comment ? g.comment += `
${y.comment}` : g.comment = y.comment);
                    const b = new Ue(g, v);
                    if (n.options.keepSourceTokens) {
                        b.srcToken = item;
                    }
                    if (s) {
                        const e = l;
                        if (nn(n, e.items, g)) {
                            i(o, "DUPLICATE_KEY", "Map keys must be unique");
                        }
                        e.items.push(b);
                    } else {
                        const e = new He(n.schema);
                        e.flow = true;
                        e.items.push(b);
                        const t = (v ?? g).range;
                        e.range = [
                            g.range[0],
                            t[1],
                            t[2]
                        ];
                        l.items.push(e);
                    }
                    u = v ? v.range[2] : y.end;
                } else {
                    const r = value ? composeNode(n, value, m, i) : composeEmptyNode(n, m.end, sep, null, m, i);
                    l.items.push(r);
                    u = r.range[2];
                    if (an(value)) {
                        i(r.range, "BLOCK_IN_FLOW", sn);
                    }
                }
            }
            const f = s ? "}" : "]";
            const [h, ...p] = r.end;
            let d = u;
            if (h && h.source === f) {
                d = h.offset + h.source.length;
            } else {
                const e = flow[0].toUpperCase() + flow.substring(1);
                i(u, n_atRoot ? "MISSING_CHAR" : "BAD_INDENT", n_atRoot ? `${e} must end with a ${f}` : `${e} in block collection must be sufficiently indented and end with a ${f}`);
                if (h && h.source.length !== 1) {
                    p.unshift(h);
                }
            }
            if (p.length > 0) {
                const e = on(p, d, n.options.strict, i);
                e.comment && (l.comment ? l.comment += `
${e.comment}` : l.comment = e.comment);
                l.range = [
                    r.offset,
                    d,
                    e.offset
                ];
            } else {
                l.range = [
                    r.offset,
                    d,
                    d
                ];
            }
            return l;
        })(e, t, n, r, o);
        const s_constructor = s.constructor;
        if (i === "!" || i === s_constructor.tagName) {
            s.tag = s_constructor.tagName;
            return s;
        }
        if (i) {
            s.tag = i;
        }
        return s;
    }
    function cn(e, t, n) {
        const t_offset = t.offset;
        const i = (({ offset, props }, n, r)=>{
            if (props[0].type !== "block-scalar-header") {
                r(props[0], "IMPOSSIBLE", "Block scalar header not found");
                return null;
            }
            const { source } = props[0];
            const mode = source[0];
            let indent = 0;
            let chomp = "";
            let l = -1;
            for(let t = 1; t < source.length; ++t){
                const n = source[t];
                if (chomp || n !== "-" && n !== "+") {
                    const r = Number(n);
                    if (!indent && r) {
                        indent = r;
                    } else if (-1 === l) {
                        l = offset + t;
                    }
                } else {
                    chomp = n;
                }
            }
            if (-1 !== l) {
                r(l, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
            }
            let c = false;
            let u = "";
            let source_length = source.length;
            for(let e = 1; e < props.length; ++e){
                const prop = props[e];
                switch(prop.type){
                    case "space":
                        c = true;
                    case "newline":
                        source_length += prop.source.length;
                        break;
                    case "comment":
                        if (n && !c) {
                            r(prop, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
                        }
                        source_length += prop.source.length;
                        u = prop.source.substring(1);
                        break;
                    case "error":
                        r(prop, "UNEXPECTED_TOKEN", prop.message);
                        source_length += prop.source.length;
                        break;
                    default:
                        {
                            r(prop, "UNEXPECTED_TOKEN", `Unexpected token in block scalar header: ${prop.type}`);
                            const e = prop.source;
                            if (e && typeof e === "string") {
                                source_length += e.length;
                            }
                        }
                }
            }
            return {
                mode,
                indent,
                chomp,
                comment: u,
                length: source_length
            };
        })(t, e.options.strict, n);
        if (!i) {
            return {
                value: "",
                type: null,
                comment: "",
                range: [
                    t_offset,
                    t_offset,
                    t_offset
                ]
            };
        }
        const o = i.mode === ">" ? ue.BLOCK_FOLDED : ue.BLOCK_LITERAL;
        const s = t.source ? ((e)=>{
            const t = e.split(/\n( *)/);
            const n = t[0];
            const r = n.match(/^( *)/);
            const i = [
                r?.[1] ? [
                    r[1],
                    n.slice(r[1].length)
                ] : [
                    "",
                    n
                ]
            ];
            for(let e = 1; e < t.length; e += 2){
                i.push([
                    t[e],
                    t[e + 1]
                ]);
            }
            return i;
        })(t.source) : [];
        let s_length = s.length;
        for(let e = s.length - 1; e >= 0; --e){
            const t = s[e][1];
            if (t !== "" && t !== "\r") {
                break;
            }
            s_length = e;
        }
        if (s_length === 0) {
            const e = i.chomp === "+" && s.length > 0 ? "\n".repeat(Math.max(1, s.length - 1)) : "";
            let n = t_offset + i.length;
            if (t.source) {
                n += t.source.length;
            }
            return {
                value: e,
                type: o,
                comment: i.comment,
                range: [
                    t_offset,
                    n,
                    n
                ]
            };
        }
        let l = t.indent + i.indent;
        let c = t.offset + i.length;
        let u = 0;
        for(let t = 0; t < s_length; ++t){
            const [r, o] = s[t];
            if (o !== "" && o !== "\r") {
                if (r.length < l) {
                    const e = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
                    n(c + r.length, "MISSING_CHAR", e);
                }
                if (i.indent === 0) {
                    l = r.length;
                }
                u = t;
                if (l === 0 && !e.atRoot) {
                    n(c, "BAD_INDENT", "Block scalar values in collections must be indented");
                }
                break;
            }
            if (i.indent === 0 && r.length > l) {
                l = r.length;
            }
            c += r.length + o.length + 1;
        }
        for(let e = s.length - 1; e >= s_length; --e){
            if (s[e][0].length > l) {
                s_length = e + 1;
            }
        }
        let f = "";
        let h = "";
        let p = false;
        for(let e = 0; e < u; ++e){
            f += `${s[e][0].slice(l)}
`;
        }
        for(let e = u; e < s_length; ++e){
            let [t, r] = s[e];
            c += t.length + r.length + 1;
            const a = r[r.length - 1] === "\r";
            if (a) {
                r = r.slice(0, -1);
            }
            if (r && t.length < l) {
                const e = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
                n(c - r.length - (a ? 2 : 1), "BAD_INDENT", e);
                t = "";
            }
            if (o === ue.BLOCK_LITERAL) {
                f += h + t.slice(l) + r;
                h = "\n";
            } else if (t.length > l || r[0] === "\t") {
                if (h === " ") {
                    h = "\n";
                } else if (!(p || h !== "\n")) {
                    h = "\n\n";
                }
                f += h + t.slice(l) + r;
                h = "\n";
                p = true;
            } else if (r === "") {
                if (h === "\n") {
                    f += "\n";
                } else {
                    h = "\n";
                }
            } else {
                f += h + r;
                h = " ";
                p = false;
            }
        }
        switch(i.chomp){
            case "-":
                break;
            case "+":
                for(let e = s_length; e < s.length; ++e){
                    f += `
${s[e][0].slice(l)}`;
                }
                if (f[f.length - 1] !== "\n") {
                    f += "\n";
                }
                break;
            default:
                f += "\n";
        }
        const d = t_offset + i.length + t.source.length;
        return {
            value: f,
            type: o,
            comment: i.comment,
            range: [
                t_offset,
                d,
                d
            ]
        };
    }
    function un(e, strict, n) {
        const { offset, type, source, end } = e;
        let a;
        let l;
        const c = (e, t, i)=>n(offset + e, t, i);
        switch(type){
            case "scalar":
                a = ue.PLAIN;
                l = ((source_1, t)=>{
                    let n = "";
                    switch(source_1[0]){
                        case "\t":
                            n = "a tab character";
                            break;
                        case ",":
                            n = "flow indicator character ,";
                            break;
                        case "%":
                            n = "directive indicator character %";
                            break;
                        case "|":
                        case ">":
                            n = `block scalar indicator ${source_1[0]}`;
                            break;
                        case "@":
                        case "`":
                            n = `reserved character ${source_1[0]}`;
                    }
                    if (n) {
                        t(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`);
                    }
                    return fn(source_1);
                })(source, c);
                break;
            case "single-quoted-scalar":
                a = ue.QUOTE_SINGLE;
                l = ((source_1, t)=>{
                    if (!(source_1[source_1.length - 1] === "'" && source_1.length !== 1)) {
                        t(source_1.length, "MISSING_CHAR", "Missing closing 'quote");
                    }
                    return fn(source_1.slice(1, -1)).replace(/''/g, "'");
                })(source, c);
                break;
            case "double-quoted-scalar":
                a = ue.QUOTE_DOUBLE;
                l = ((source_1, t)=>{
                    let n = "";
                    for(let r = 1; r < source_1.length - 1; ++r){
                        const i = source_1[r];
                        if (i !== "\r" || source_1[r + 1] !== "\n") {
                            if (i === "\n") {
                                const { fold, offset } = hn(source_1, r);
                                n += fold;
                                r = offset;
                            } else if (i === "\\") {
                                let i = source_1[++r];
                                const o = pn[i];
                                if (o) {
                                    n += o;
                                } else if (i === "\n") {
                                    for(i = source_1[r + 1]; i === " " || i === "\t";){
                                        i = source_1[1 + ++r];
                                    }
                                } else if (i === "\r" && source_1[r + 1] === "\n") {
                                    for(i = source_1[1 + ++r]; i === " " || i === "\t";){
                                        i = source_1[1 + ++r];
                                    }
                                } else if (i === "x" || i === "u" || i === "U") {
                                    const o = {
                                        x: 2,
                                        u: 4,
                                        U: 8
                                    }[i];
                                    n += dn(source_1, r + 1, o, t);
                                    r += o;
                                } else {
                                    const i = source_1.substr(r - 1, 2);
                                    t(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${i}`);
                                    n += i;
                                }
                            } else if (i === " " || i === "\t") {
                                const t = r;
                                let o = source_1[r + 1];
                                while(o === " " || o === "\t"){
                                    o = source_1[1 + ++r];
                                }
                                if (!(o === "\n" || o === "\r" && source_1[r + 2] === "\n")) {
                                    n += r > t ? source_1.slice(t, r + 1) : i;
                                }
                            } else {
                                n += i;
                            }
                        }
                    }
                    if (!(source_1[source_1.length - 1] === '"' && source_1.length !== 1)) {
                        t(source_1.length, "MISSING_CHAR", 'Missing closing "quote');
                    }
                    return n;
                })(source, c);
                break;
            default:
                n(e, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
                return {
                    value: "",
                    type: null,
                    comment: "",
                    range: [
                        offset,
                        offset + source.length,
                        offset + source.length
                    ]
                };
        }
        const u = offset + source.length;
        const f = on(end, u, strict, n);
        return {
            value: l,
            type: a,
            comment: f.comment,
            range: [
                offset,
                u,
                f.offset
            ]
        };
    }
    function fn(e) {
        let t;
        let n;
        try {
            t = new RegExp("(.*?)(?<![ \t])[ \t]*\r?\n", "sy");
            n = new RegExp("[ \t]*(.*?)(?:(?<![ \t])[ \t]*)?\r?\n", "sy");
        } catch  {
            t = /(.*?)[ \t]*\r?\n/sy;
            n = /[ \t]*(.*?)[ \t]*\r?\n/sy;
        }
        let r = t.exec(e);
        if (!r) {
            return e;
        }
        let i = r[1];
        let o = " ";
        let t_lastIndex = t.lastIndex;
        for(n.lastIndex = t_lastIndex; r = n.exec(e);){
            if (r[1] === "") {
                if (o === "\n") {
                    i += o;
                } else {
                    o = "\n";
                }
            } else {
                i += o + r[1];
                o = " ";
            }
            t_lastIndex = n.lastIndex;
        }
        const a = /[ \t]*(.*)/sy;
        a.lastIndex = t_lastIndex;
        r = a.exec(e);
        return i + o + (r?.[1] ?? "");
    }
    function hn(source, t) {
        let fold = "";
        let r = source[t + 1];
        while(!(r !== " " && r !== "\t" && r !== "\n" && r !== "\r" || r === "\r" && source[t + 2] !== "\n")){
            if (r === "\n") {
                fold += "\n";
            }
            r = source[(t += 1) + 1];
        }
        if (!fold) {
            fold = " ";
        }
        return {
            fold,
            offset: t
        };
    }
    const pn = {
        0: "\0",
        a: "",
        b: "\b",
        e: "",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "\t",
        v: "\v",
        N: "",
        _: " ",
        L: "\u2028",
        P: "\u2029",
        " ": " ",
        '"': '"',
        "/": "/",
        "\\": "\\",
        "\t": "\t"
    };
    function dn(source, t, n, r) {
        const i = source.substr(t, n);
        const o = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
        if (isNaN(o)) {
            const i = source.substr(t - 2, n + 2);
            r(t - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${i}`);
            return i;
        }
        return String.fromCodePoint(o);
    }
    function mn(e, t, tag, r) {
        const { value, type, comment, range } = t.type === "block-scalar" ? cn(e, t, r) : un(t, e.options.strict, r);
        const l = tag ? e.directives.tagName(tag.source, (e)=>r(tag, "TAG_RESOLVE_FAILED", e)) : null;
        let c;
        let u;
        c = e.options.stringKeys && e.atKey ? e.schema[SYMBOL_YAML_SCALAR] : l ? ((e, value_1, n, tag_1, i)=>{
            if (n === "!") {
                return e[SYMBOL_YAML_SCALAR];
            }
            const o = [];
            for (const t of e.tags){
                if (!t.collection && t.tag === n) {
                    if (!t.default || !t.test) {
                        return t;
                    }
                    o.push(t);
                }
            }
            for (const e of o){
                if (e.test?.test(value_1)) {
                    return e;
                }
            }
            const s = e.knownTags[n];
            if (s && !s.collection) {
                e.tags.push({
                    ...s,
                    default: false,
                    test: undefined
                });
                return s;
            }
            i(tag_1, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str");
            return e[SYMBOL_YAML_SCALAR];
        })(e.schema, value, l, tag, r) : t.type === "scalar" ? (({ atKey, directives, schema }, value_1, i, o)=>{
            const s = schema.tags.find((t)=>(t.default === true || atKey && t.default === "key") && t.test?.test(value_1)) || schema[SYMBOL_YAML_SCALAR];
            if (schema.compat) {
                const e = schema.compat.find((e)=>e.default && e.test?.test(value_1)) ?? schema[SYMBOL_YAML_SCALAR];
                if (s.tag !== e.tag) {
                    o(i, "TAG_RESOLVE_FAILED", `Value may be parsed as either ${directives.tagString(s.tag)} or ${directives.tagString(e.tag)}`, true);
                }
            }
            return s;
        })(e, value, t, r) : e.schema[SYMBOL_YAML_SCALAR];
        try {
            const o = c.resolve(value, (e)=>r(tag ?? t, "TAG_RESOLVE_FAILED", e), e.options);
            u = j(o) ? o : new ue(o);
        } catch (error) {
            const o = error instanceof Error ? error.message : String(error);
            r(tag ?? t, "TAG_RESOLVE_FAILED", o);
            u = new ue(value);
        }
        u.range = range;
        u.source = value;
        if (type) {
            u.type = type;
        }
        if (l) {
            u.tag = l;
        }
        if (c.format) {
            u.format = c.format;
        }
        if (comment) {
            u.comment = comment;
        }
        return u;
    }
    function gn(e, t, n) {
        if (t) {
            if (n === null) {
                n = t.length;
            }
            for(let r = n - 1; r >= 0; --r){
                let n = t[r];
                switch(n.type){
                    case "space":
                    case "comment":
                    case "newline":
                        e -= n.source.length;
                        continue;
                }
                for(n = t[++r]; n?.type === "space";){
                    e += n.source.length;
                    n = t[++r];
                }
                break;
            }
        }
        return e;
    }
    const yn = {
        composeNode,
        composeEmptyNode
    };
    function composeNode(e, t, n, r) {
        const e_atKey = e.atKey;
        const { spaceBefore, comment, anchor, tag } = n;
        let c;
        let u = true;
        switch(t.type){
            case "alias":
                c = (({ options }, { offset, source, end }, i)=>{
                    const o = new ae(source.substring(1));
                    if (o.source === "") {
                        i(offset, "BAD_ALIAS", "Alias cannot be an empty string");
                    }
                    if (o.source.endsWith(":")) {
                        i(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
                    }
                    const s = offset + source.length;
                    const a = on(end, s, options.strict, i);
                    o.range = [
                        offset,
                        s,
                        a.offset
                    ];
                    if (a.comment) {
                        o.comment = a.comment;
                    }
                    return o;
                })(e, t, r);
                if (anchor || tag) {
                    r(t, "ALIAS_PROPS", "An alias node must not specify any properties");
                }
                break;
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar":
            case "block-scalar":
                c = mn(e, t, tag, r);
                if (anchor) {
                    c.anchor = anchor.source.substring(1);
                }
                break;
            case "block-map":
            case "block-seq":
            case "flow-collection":
                c = ((e, t, n, r, i)=>{
                    const r_tag = r.tag;
                    const s = r_tag ? t.directives.tagName(r_tag.source, (e)=>i(r_tag, "TAG_RESOLVE_FAILED", e)) : null;
                    if (n.type === "block-seq") {
                        const { anchor, newlineAfterProp } = r;
                        const n = anchor && r_tag ? anchor.offset > r_tag.offset ? anchor : r_tag : anchor ?? r_tag;
                        if (n && (!newlineAfterProp || newlineAfterProp.offset < n.offset)) {
                            i(n, "MISSING_CHAR", "Missing newline after block sequence props");
                        }
                    }
                    const a = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
                    if (!r_tag || !s || s === "!" || s === He.tagName && a === "map" || s === Je.tagName && a === "seq") {
                        return ln(e, t, n, i, s);
                    }
                    let l = t.schema.tags.find((e)=>e.tag === s && e.collection === a);
                    if (!l) {
                        const r = t.schema.knownTags[s];
                        if (!r || r.collection !== a) {
                            if (r?.collection) {
                                i(r_tag, "BAD_COLLECTION_TYPE", `${r.tag} used for ${a} collection, but expects ${r.collection}`, true);
                            } else {
                                i(r_tag, "TAG_RESOLVE_FAILED", `Unresolved tag: ${s}`, true);
                            }
                            return ln(e, t, n, i, s);
                        }
                        t.schema.tags.push({
                            ...r,
                            default: false
                        });
                        l = r;
                    }
                    const c = ln(e, t, n, i, s, l);
                    const u = l.resolve?.(c, (e)=>i(r_tag, "TAG_RESOLVE_FAILED", e), t.options) ?? c;
                    const f = K(u) ? u : new ue(u);
                    f.range = c.range;
                    f.tag = s;
                    if (l?.format) {
                        f.format = l.format;
                    }
                    return f;
                })(yn, e, t, n, r);
                if (anchor) {
                    c.anchor = anchor.source.substring(1);
                }
                break;
            default:
                r(t, "UNEXPECTED_TOKEN", t.type === "error" ? t.message : `Unsupported token (type: ${t.type})`);
                c = composeEmptyNode(e, t.offset, undefined, null, n, r);
                u = false;
        }
        if (anchor && c.anchor === "") {
            r(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
        }
        if (e_atKey && e.options.stringKeys && (!j(c) || typeof c.value !== "string" || c.tag && c.tag !== "tag:yaml.org,2002:str")) {
            r(tag ?? t, "NON_STRING_KEY", "With stringKeys, all keys must be strings");
        }
        if (spaceBefore) {
            c.spaceBefore = true;
        }
        comment && (t.type === "scalar" && t.source === "" ? c.comment = comment : c.commentBefore = comment);
        if (e.options.keepSourceTokens && u) {
            c.srcToken = t;
        }
        return c;
    }
    function composeEmptyNode(e, t, n, r, { spaceBefore, comment, anchor, tag, end }, c) {
        const u = mn(e, {
            type: "scalar",
            offset: gn(t, n, r),
            indent: -1,
            source: ""
        }, tag, c);
        if (anchor) {
            u.anchor = anchor.source.substring(1);
            if (u.anchor === "") {
                c(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
            }
        }
        if (spaceBefore) {
            u.spaceBefore = true;
        }
        if (comment) {
            u.comment = comment;
            u.range[2] = end;
        }
        return u;
    }
    function kn(e) {
        if (typeof e === "number") {
            return [
                e,
                e + 1
            ];
        }
        if (Array.isArray(e)) {
            if (e.length === 2) {
                return e;
            }
            return [
                e[0],
                e[1]
            ];
        }
        const { offset, source } = e;
        return [
            offset,
            offset + (typeof source === "string" ? source.length : 1)
        ];
    }
    function wn(prelude) {
        let t = "";
        let n = false;
        let afterEmptyLine = false;
        for(let i = 0; i < prelude.length; ++i){
            const o = prelude[i];
            switch(o[0]){
                case "#":
                    t += (t === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (o.substring(1) || " ");
                    n = true;
                    afterEmptyLine = false;
                    break;
                case "%":
                    if (prelude[i + 1]?.[0] !== "#") {
                        i += 1;
                    }
                    n = false;
                    break;
                default:
                    if (!n) {
                        afterEmptyLine = true;
                    }
                    n = false;
            }
        }
        return {
            comment: t,
            afterEmptyLine
        };
    }
    class xn {
        constructor(e = {}){
            this.doc = null;
            this.atDirectives = false;
            this.prelude = [];
            this.errors = [];
            this.warnings = [];
            this.onError = (e, t, n, r)=>{
                const i = kn(e);
                if (r) {
                    this.warnings.push(new Xt(i, t, n));
                } else {
                    this.errors.push(new Yt(i, t, n));
                }
            };
            this.directives = new ee({
                version: e.version || "1.2"
            });
            this.options = e;
        }
        decorate(e, t) {
            const { comment, afterEmptyLine } = wn(this.prelude);
            if (comment) {
                const i = e.contents;
                if (t) {
                    e.comment = e.comment ? `${e.comment}
${comment}` : comment;
                } else if (afterEmptyLine || e.directives.docStart || !i) {
                    e.commentBefore = comment;
                } else if (_(i) && !i.flow && i.items.length > 0) {
                    let e = i.items[0];
                    if (M(e)) {
                        e = e.key;
                    }
                    const t = e.commentBefore;
                    e.commentBefore = t ? `${comment}
${t}` : comment;
                } else {
                    const e = i.commentBefore;
                    i.commentBefore = e ? `${comment}
${e}` : comment;
                }
            }
            if (t) {
                Array.prototype.push.apply(e.errors, this.errors);
                Array.prototype.push.apply(e.warnings, this.warnings);
            } else {
                e.errors = this.errors;
                e.warnings = this.warnings;
            }
            this.prelude = [];
            this.errors = [];
            this.warnings = [];
        }
        streamInfo() {
            return {
                comment: wn(this.prelude).comment,
                directives: this.directives,
                errors: this.errors,
                warnings: this.warnings
            };
        }
        *compose(e, t = false, n = -1) {
            for (const t of e){
                yield* this.next(t);
            }
            yield* this.end(t, n);
        }
        *next(e) {
            switch(e.type){
                case "directive":
                    this.directives.add(e.source, (t, n, r)=>{
                        const i = kn(e);
                        i[0] += t;
                        this.onError(i, "BAD_DIRECTIVE", n, r);
                    });
                    this.prelude.push(e.source);
                    this.atDirectives = true;
                    break;
                case "document":
                    {
                        const t = ((e, _directives, { offset, start, value, end }, s)=>{
                            const a = {
                                _directives,
                                ...e
                            };
                            const l = new Gt(undefined, a);
                            const c = {
                                atKey: false,
                                atRoot: true,
                                directives: l.directives,
                                options: l.options,
                                schema: l.schema
                            };
                            const u = Zt(start, {
                                indicator: "doc-start",
                                next: value ?? end?.[0],
                                offset,
                                onError: s,
                                parentIndent: 0,
                                startOnNewline: true
                            });
                            if (u.found) {
                                l.directives.docStart = true;
                                if (!(!value || value.type !== "block-map" && value.type !== "block-seq" || u.hasNewline)) {
                                    s(u.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
                                }
                            }
                            l.contents = value ? composeNode(c, value, u, s) : composeEmptyNode(c, u.end, start, null, u, s);
                            const f = l.contents.range[2];
                            const h = on(end, f, false, s);
                            if (h.comment) {
                                l.comment = h.comment;
                            }
                            l.range = [
                                offset,
                                f,
                                h.offset
                            ];
                            return l;
                        })(this.options, this.directives, e, this.onError);
                        if (this.atDirectives && !t.directives.docStart) {
                            this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
                        }
                        this.decorate(t, false);
                        if (this.doc) {
                            yield this.doc;
                        }
                        this.doc = t;
                        this.atDirectives = false;
                        break;
                    }
                case "byte-order-mark":
                case "space":
                    break;
                case "comment":
                case "newline":
                    this.prelude.push(e.source);
                    break;
                case "error":
                    {
                        const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message;
                        const n = new Yt(kn(e), "UNEXPECTED_TOKEN", t);
                        if (this.atDirectives || !this.doc) {
                            this.errors.push(n);
                        } else {
                            this.doc.errors.push(n);
                        }
                        break;
                    }
                case "doc-end":
                    {
                        if (!this.doc) {
                            const t = "Unexpected doc-end without preceding document";
                            this.errors.push(new Yt(kn(e), "UNEXPECTED_TOKEN", t));
                            break;
                        }
                        this.doc.directives.docEnd = true;
                        const t = on(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
                        this.decorate(this.doc, true);
                        if (t.comment) {
                            const e = this.doc.comment;
                            this.doc.comment = e ? `${e}
${t.comment}` : t.comment;
                        }
                        this.doc.range[2] = t.offset;
                        break;
                    }
                default:
                    this.errors.push(new Yt(kn(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
            }
        }
        *end(e = false, t = -1) {
            if (this.doc) {
                this.decorate(this.doc, true);
                yield this.doc;
                this.doc = null;
            } else if (e) {
                const e = {
                    _directives: this.directives,
                    ...this.options
                };
                const n = new Gt(undefined, e);
                if (this.atDirectives) {
                    this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line");
                }
                n.range = [
                    0,
                    t,
                    t
                ];
                this.decorate(n, false);
                yield n;
            }
        }
    }
    const An = Symbol("break visit");
    const Sn = Symbol("skip children");
    const En = Symbol("remove item");
    function Cn(e, t) {
        if ("type" in e && e.type === "document") {
            e = {
                start: e.start,
                value: e.value
            };
        }
        On(Object.freeze([]), e, t);
    }
    function On(e, t, n) {
        let r = n(t, e);
        if (typeof r === "symbol") {
            return r;
        }
        for (const i of [
            "key",
            "value"
        ]){
            const o = t[i];
            if (o && "items" in o) {
                for(let t = 0; t < o.items.length; ++t){
                    const r = On(Object.freeze(e.concat([
                        [
                            i,
                            t
                        ]
                    ])), o.items[t], n);
                    if (typeof r === "number") {
                        t = r - 1;
                    } else {
                        if (r === An) {
                            return An;
                        }
                        if (r === En) {
                            o.items.splice(t, 1);
                            t -= 1;
                        }
                    }
                }
                if (typeof r === "function" && i === "key") {
                    r = r(t, e);
                }
            }
        }
        if (typeof r === "function") {
            return r(t, e);
        }
        return r;
    }
    Cn.BREAK = An;
    Cn.SKIP = Sn;
    Cn.REMOVE = En;
    Cn.itemAtPath = (e, t)=>{
        let n = e;
        for (const [e, r] of t){
            const t = n?.[e];
            if (!t || !("items" in t)) {
                return;
            }
            n = t.items[r];
        }
        return n;
    };
    Cn.parentCollection = (e, t)=>{
        const n = Cn.itemAtPath(e, t.slice(0, -1));
        const r = t[t.length - 1][0];
        const i = n?.[r];
        if (i && "items" in i) {
            return i;
        }
        throw new Error("Parent collection not found");
    };
    const Nn = "";
    function Tn(e) {
        switch(e){
            case undefined:
            case " ":
            case "\n":
            case "\r":
            case "\t":
                return true;
            default:
                return false;
        }
    }
    const Ln = new Set("0123456789ABCDEFabcdef");
    const In = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    const qn = new Set(",[]{}");
    const Dn = new Set(" ,[]{}\n\r\t");
    const Pn = (e)=>!e || Dn.has(e);
    class Bn {
        constructor(){
            this.atEnd = false;
            this.blockScalarIndent = -1;
            this.blockScalarKeep = false;
            this.buffer = "";
            this.flowKey = false;
            this.flowLevel = 0;
            this.indentNext = 0;
            this.indentValue = 0;
            this.lineEndPos = null;
            this.next = null;
            this.pos = 0;
        }
        *lex(e, t = false) {
            if (e) {
                if (typeof e !== "string") {
                    throw TypeError("source is not a string");
                }
                this.buffer = this.buffer ? this.buffer + e : e;
                this.lineEndPos = null;
            }
            this.atEnd = !t;
            let n = this.next ?? "stream";
            while(n && (t || this.hasChars(1))){
                n = yield* this.parseNext(n);
            }
        }
        atLineEnd() {
            let pos = this.pos;
            let t = this.buffer[pos];
            while(t === " " || t === "\t"){
                t = this.buffer[++pos];
            }
            return !t || t === "#" || t === "\n" || t === "\r" && this.buffer[pos + 1] === "\n";
        }
        charAt(e) {
            return this.buffer[this.pos + e];
        }
        continueScalar(e) {
            let t = this.buffer[e];
            if (this.indentNext > 0) {
                let n = 0;
                while(t === " "){
                    t = this.buffer[++n + e];
                }
                if (t === "\r") {
                    const t = this.buffer[n + e + 1];
                    if (t === "\n" || !t && !this.atEnd) {
                        return e + n + 1;
                    }
                }
                if (t === "\n" || n >= this.indentNext || !t && !this.atEnd) {
                    return e + n;
                }
                return -1;
            }
            if (t === "-" || t === ".") {
                const t = this.buffer.substr(e, 3);
                if ((t === "---" || t === "...") && Tn(this.buffer[e + 3])) {
                    return -1;
                }
            }
            return e;
        }
        getLine() {
            let lineEndPos = this.lineEndPos;
            if (typeof lineEndPos !== "number" || -1 !== lineEndPos && lineEndPos < this.pos) {
                lineEndPos = this.buffer.indexOf("\n", this.pos);
                this.lineEndPos = lineEndPos;
            }
            if (-1 === lineEndPos) {
                if (this.atEnd) {
                    return this.buffer.substring(this.pos);
                }
                return null;
            }
            if (this.buffer[lineEndPos - 1] === "\r") {
                lineEndPos -= 1;
            }
            return this.buffer.substring(this.pos, lineEndPos);
        }
        hasChars(e) {
            return this.pos + e <= this.buffer.length;
        }
        setNext(e) {
            this.buffer = this.buffer.substring(this.pos);
            this.pos = 0;
            this.lineEndPos = null;
            this.next = e;
            return null;
        }
        peek(e) {
            return this.buffer.substr(this.pos, e);
        }
        *parseNext(e) {
            switch(e){
                case "stream":
                    return yield* this.parseStream();
                case "line-start":
                    return yield* this.parseLineStart();
                case "block-start":
                    return yield* this.parseBlockStart();
                case "doc":
                    return yield* this.parseDocument();
                case "flow":
                    return yield* this.parseFlowCollection();
                case "quoted-scalar":
                    return yield* this.parseQuotedScalar();
                case "block-scalar":
                    return yield* this.parseBlockScalar();
                case "plain-scalar":
                    return yield* this.parsePlainScalar();
            }
        }
        *parseStream() {
            let e = this.getLine();
            if (e === null) {
                return this.setNext("stream");
            }
            if (e[0] === "\ufeff") {
                yield* this.pushCount(1);
                e = e.substring(1);
            }
            if (e[0] === "%") {
                let t = e.length;
                let n = e.indexOf("#");
                while(-1 !== n){
                    const r = e[n - 1];
                    if (r === " " || r === "\t") {
                        t = n - 1;
                        break;
                    }
                    n = e.indexOf("#", n + 1);
                }
                while(true){
                    const n = e[t - 1];
                    if (n !== " " && n !== "\t") {
                        break;
                    }
                    t -= 1;
                }
                const r = (yield* this.pushCount(t)) + (yield* this.pushSpaces(true));
                yield* this.pushCount(e.length - r);
                this.pushNewline();
                return "stream";
            }
            if (this.atLineEnd()) {
                const t = yield* this.pushSpaces(true);
                yield* this.pushCount(e.length - t);
                yield* this.pushNewline();
                return "stream";
            }
            yield "";
            return yield* this.parseLineStart();
        }
        *parseLineStart() {
            const e = this.charAt(0);
            if (!e && !this.atEnd) {
                return this.setNext("line-start");
            }
            if (e === "-" || e === ".") {
                if (!this.atEnd && !this.hasChars(4)) {
                    return this.setNext("line-start");
                }
                const e = this.peek(3);
                if ((e === "---" || e === "...") && Tn(this.charAt(3))) {
                    yield* this.pushCount(3);
                    this.indentValue = 0;
                    this.indentNext = 0;
                    if (e === "---") {
                        return "doc";
                    }
                    return "stream";
                }
            }
            this.indentValue = yield* this.pushSpaces(false);
            if (this.indentNext > this.indentValue && !Tn(this.charAt(1))) {
                this.indentNext = this.indentValue;
            }
            return yield* this.parseBlockStart();
        }
        *parseBlockStart() {
            const [e, t] = this.peek(2);
            if (!t && !this.atEnd) {
                return this.setNext("block-start");
            }
            if ((e === "-" || e === "?" || e === ":") && Tn(t)) {
                const e = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
                this.indentNext = this.indentValue + 1;
                this.indentValue += e;
                return yield* this.parseBlockStart();
            }
            return "doc";
        }
        *parseDocument() {
            yield* this.pushSpaces(true);
            const e = this.getLine();
            if (e === null) {
                return this.setNext("doc");
            }
            let t = yield* this.pushIndicators();
            switch(e[t]){
                case "#":
                    yield* this.pushCount(e.length - t);
                case undefined:
                    yield* this.pushNewline();
                    return yield* this.parseLineStart();
                case "{":
                case "[":
                    yield* this.pushCount(1);
                    this.flowKey = false;
                    this.flowLevel = 1;
                    return "flow";
                case "}":
                case "]":
                    yield* this.pushCount(1);
                    return "doc";
                case "*":
                    yield* this.pushUntil(Pn);
                    return "doc";
                case '"':
                case "'":
                    return yield* this.parseQuotedScalar();
                case "|":
                case ">":
                    t += yield* this.parseBlockScalarHeader();
                    t += yield* this.pushSpaces(true);
                    yield* this.pushCount(e.length - t);
                    yield* this.pushNewline();
                    return yield* this.parseBlockScalar();
                default:
                    return yield* this.parsePlainScalar();
            }
        }
        *parseFlowCollection() {
            let e;
            let t;
            let n = -1;
            do {
                e = yield* this.pushNewline();
                if (e > 0) {
                    t = yield* this.pushSpaces(false);
                    this.indentValue = n = t;
                } else {
                    t = 0;
                }
                t += yield* this.pushSpaces(true);
            }while (e + t > 0)
            const r = this.getLine();
            if (r === null) {
                return this.setNext("flow");
            }
            if (-1 !== n && n < this.indentNext && r[0] !== "#" || n === 0 && (r.startsWith("---") || r.startsWith("...")) && Tn(r[3])) {
                if (!(n === this.indentNext - 1 && this.flowLevel === 1 && (r[0] === "]" || r[0] === "}"))) {
                    this.flowLevel = 0;
                    yield "";
                    return yield* this.parseLineStart();
                }
            }
            let i = 0;
            while(r[i] === ","){
                i += yield* this.pushCount(1);
                i += yield* this.pushSpaces(true);
                this.flowKey = false;
            }
            i += yield* this.pushIndicators();
            switch(r[i]){
                case undefined:
                    return "flow";
                case "#":
                    yield* this.pushCount(r.length - i);
                    return "flow";
                case "{":
                case "[":
                    yield* this.pushCount(1);
                    this.flowKey = false;
                    this.flowLevel += 1;
                    return "flow";
                case "}":
                case "]":
                    yield* this.pushCount(1);
                    this.flowKey = true;
                    this.flowLevel -= 1;
                    if (this.flowLevel) {
                        return "flow";
                    }
                    return "doc";
                case "*":
                    yield* this.pushUntil(Pn);
                    return "flow";
                case '"':
                case "'":
                    this.flowKey = true;
                    return yield* this.parseQuotedScalar();
                case ":":
                    {
                        const e = this.charAt(1);
                        if (this.flowKey || Tn(e) || e === ",") {
                            this.flowKey = false;
                            yield* this.pushCount(1);
                            yield* this.pushSpaces(true);
                            return "flow";
                        }
                    }
                default:
                    this.flowKey = false;
                    return yield* this.parsePlainScalar();
            }
        }
        *parseQuotedScalar() {
            const e = this.charAt(0);
            let t = this.buffer.indexOf(e, this.pos + 1);
            if (e === "'") {
                while(-1 !== t && this.buffer[t + 1] === "'"){
                    t = this.buffer.indexOf("'", t + 2);
                }
            } else {
                while(-1 !== t){
                    let e = 0;
                    while(this.buffer[t - 1 - e] === "\\"){
                        e += 1;
                    }
                    if (e % 2 == 0) {
                        break;
                    }
                    t = this.buffer.indexOf('"', t + 1);
                }
            }
            const n = this.buffer.substring(0, t);
            let r = n.indexOf("\n", this.pos);
            if (-1 !== r) {
                while(-1 !== r){
                    const e = this.continueScalar(r + 1);
                    if (-1 === e) {
                        break;
                    }
                    r = n.indexOf("\n", e);
                }
                if (-1 !== r) {
                    t = r - (n[r - 1] === "\r" ? 2 : 1);
                }
            }
            if (-1 === t) {
                if (!this.atEnd) {
                    return this.setNext("quoted-scalar");
                }
                t = this.buffer.length;
            }
            yield* this.pushToIndex(t + 1, false);
            if (this.flowLevel) {
                return "flow";
            }
            return "doc";
        }
        *parseBlockScalarHeader() {
            this.blockScalarIndent = -1;
            this.blockScalarKeep = false;
            let pos = this.pos;
            while(true){
                const t = this.buffer[++pos];
                if (t === "+") {
                    this.blockScalarKeep = true;
                } else if (t > "0" && t <= "9") {
                    this.blockScalarIndent = Number(t) - 1;
                } else if (t !== "-") {
                    break;
                }
            }
            return yield* this.pushUntil((e)=>Tn(e) || e === "#");
        }
        *parseBlockScalar() {
            let e;
            let t = this.pos - 1;
            let n = 0;
            e: for(let r = this.pos; e = this.buffer[r]; ++r){
                switch(e){
                    case " ":
                        n += 1;
                        break;
                    case "\n":
                        t = r;
                        n = 0;
                        break;
                    case "\r":
                        {
                            const e = this.buffer[r + 1];
                            if (!e && !this.atEnd) {
                                return this.setNext("block-scalar");
                            }
                            if (e === "\n") {
                                break;
                            }
                        }
                    default:
                        break e;
                }
            }
            if (!e && !this.atEnd) {
                return this.setNext("block-scalar");
            }
            if (n >= this.indentNext) {
                if (-1 === this.blockScalarIndent) {
                    this.indentNext = n;
                } else {
                    this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
                }
                do {
                    const e = this.continueScalar(t + 1);
                    if (-1 === e) {
                        break;
                    }
                    t = this.buffer.indexOf("\n", e);
                }while (-1 !== t)
                if (-1 === t) {
                    if (!this.atEnd) {
                        return this.setNext("block-scalar");
                    }
                    t = this.buffer.length;
                }
            }
            let r = t + 1;
            for(e = this.buffer[r]; e === " ";){
                e = this.buffer[++r];
            }
            if (e === "\t") {
                while(e === "\t" || e === " " || e === "\r" || e === "\n"){
                    e = this.buffer[++r];
                }
                t = r - 1;
            } else if (!this.blockScalarKeep) {
                while(true){
                    let e = t - 1;
                    let r = this.buffer[e];
                    if (r === "\r") {
                        r = this.buffer[--e];
                    }
                    const i = e;
                    while(r === " "){
                        r = this.buffer[--e];
                    }
                    if (!(r === "\n" && e >= this.pos && e + 1 + n > i)) {
                        break;
                    }
                    t = e;
                }
            }
            yield Nn;
            yield* this.pushToIndex(t + 1, true);
            return yield* this.parseLineStart();
        }
        *parsePlainScalar() {
            const e = this.flowLevel > 0;
            let t;
            let n = this.pos - 1;
            let r = this.pos - 1;
            while(t = this.buffer[++r]){
                if (t === ":") {
                    const t = this.buffer[r + 1];
                    if (Tn(t) || e && qn.has(t)) {
                        break;
                    }
                    n = r;
                } else if (Tn(t)) {
                    let i = this.buffer[r + 1];
                    t === "\r" && (i === "\n" ? (r += 1, t = "\n", i = this.buffer[r + 1]) : n = r);
                    if (i === "#" || e && qn.has(i)) {
                        break;
                    }
                    if (t === "\n") {
                        const e = this.continueScalar(r + 1);
                        if (-1 === e) {
                            break;
                        }
                        r = Math.max(r, e - 2);
                    }
                } else {
                    if (e && qn.has(t)) {
                        break;
                    }
                    n = r;
                }
            }
            if (t || this.atEnd) {
                yield Nn;
                yield* this.pushToIndex(n + 1, true);
                if (e) {
                    return "flow";
                }
                return "doc";
            }
            return this.setNext("plain-scalar");
        }
        *pushCount(e) {
            if (e > 0) {
                yield this.buffer.substr(this.pos, e);
                this.pos += e;
                return e;
            }
            return 0;
        }
        *pushToIndex(e, t) {
            const n = this.buffer.slice(this.pos, e);
            if (n) {
                yield n;
                this.pos += n.length;
                return n.length;
            }
            if (t) {
                yield "";
            }
            return 0;
        }
        *pushIndicators() {
            switch(this.charAt(0)){
                case "!":
                    return (yield* this.pushTag()) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
                case "&":
                    return (yield* this.pushUntil(Pn)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
                case "-":
                case "?":
                case ":":
                    {
                        const e = this.flowLevel > 0;
                        const t = this.charAt(1);
                        if (Tn(t) || e && qn.has(t)) {
                            if (e) {
                                if (this.flowKey) {
                                    this.flowKey = false;
                                }
                            } else {
                                this.indentNext = this.indentValue + 1;
                            }
                            return (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
                        }
                    }
            }
            return 0;
        }
        *pushTag() {
            if (this.charAt(1) === "<") {
                let e = this.pos + 2;
                let t = this.buffer[e];
                while(!Tn(t) && t !== ">"){
                    t = this.buffer[++e];
                }
                return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
            }
            {
                let e = this.pos + 1;
                let t = this.buffer[e];
                while(t){
                    if (In.has(t)) {
                        t = this.buffer[++e];
                    } else {
                        if (t !== "%" || !Ln.has(this.buffer[e + 1]) || !Ln.has(this.buffer[e + 2])) {
                            break;
                        }
                        t = this.buffer[e += 3];
                    }
                }
                return yield* this.pushToIndex(e, false);
            }
        }
        *pushNewline() {
            const e = this.buffer[this.pos];
            if (e === "\n") {
                return yield* this.pushCount(1);
            }
            if (e === "\r" && this.charAt(1) === "\n") {
                return yield* this.pushCount(2);
            }
            return 0;
        }
        *pushSpaces(e) {
            let t;
            let n = this.pos - 1;
            do {
                t = this.buffer[++n];
            }while (t === " " || e && t === "\t")
            const r = n - this.pos;
            if (r > 0) {
                yield this.buffer.substr(this.pos, r);
                this.pos = n;
            }
            return r;
        }
        *pushUntil(e) {
            let pos = this.pos;
            let n = this.buffer[pos];
            while(!e(n)){
                n = this.buffer[++pos];
            }
            return yield* this.pushToIndex(pos, false);
        }
    }
    function Rn(e, t) {
        for(let n = 0; n < e.length; ++n){
            if (e[n].type === t) {
                return true;
            }
        }
        return false;
    }
    function $n(start) {
        for(let t = 0; t < start.length; ++t){
            switch(start[t].type){
                case "space":
                case "comment":
                case "newline":
                    break;
                default:
                    return t;
            }
        }
        return -1;
    }
    function Mn(e) {
        switch(e?.type){
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar":
            case "flow-collection":
                return true;
            default:
                return false;
        }
    }
    function jn(e) {
        switch(e.type){
            case "document":
                return e.start;
            case "block-map":
                {
                    const t = e.items[e.items.length - 1];
                    return t.sep ?? t.start;
                }
            case "block-seq":
                return e.items[e.items.length - 1].start;
            default:
                return [];
        }
    }
    function Un(e) {
        if (e.length === 0) {
            return [];
        }
        let e_length = e.length;
        e: while(--e_length >= 0){
            switch(e[e_length].type){
                case "doc-start":
                case "explicit-key-ind":
                case "map-value-ind":
                case "seq-item-ind":
                case "newline":
                    break e;
            }
        }
        while(e[++e_length]?.type === "space");
        return e.splice(e_length, e.length);
    }
    function _n(e) {
        if (e.start.type === "flow-seq-start") {
            for (const t of e.items){
                !t.sep || t.value || Rn(t.start, "explicit-key-ind") || Rn(t.sep, "map-value-ind") || (t.key && (t.value = t.key), delete t.key, Mn(t.value) ? t.value.end ? Array.prototype.push.apply(t.value.end, t.sep) : t.value.end = t.sep : Array.prototype.push.apply(t.start, t.sep), delete t.sep);
            }
        }
    }
    class Kn {
        constructor(e){
            this.atNewLine = true;
            this.atScalar = false;
            this.indent = 0;
            this.offset = 0;
            this.onKeyLine = false;
            this.stack = [];
            this.source = "";
            this.type = "";
            this.lexer = new Bn;
            this.onNewLine = e;
        }
        *parse(e, t = false) {
            if (this.onNewLine && this.offset === 0) {
                this.onNewLine(0);
            }
            for (const n of this.lexer.lex(e, t)){
                yield* this.next(n);
            }
            if (!t) {
                yield* this.end();
            }
        }
        *next(source) {
            this.source = source;
            if (this.atScalar) {
                this.atScalar = false;
                yield* this.step();
                return void (this.offset += source.length);
            }
            const t = ((source_1)=>{
                switch(source_1){
                    case "\ufeff":
                        return "byte-order-mark";
                    case "":
                        return "doc-mode";
                    case "":
                        return "flow-error-end";
                    case Nn:
                        return "scalar";
                    case "---":
                        return "doc-start";
                    case "...":
                        return "doc-end";
                    case "":
                    case "\n":
                    case "\r\n":
                        return "newline";
                    case "-":
                        return "seq-item-ind";
                    case "?":
                        return "explicit-key-ind";
                    case ":":
                        return "map-value-ind";
                    case "{":
                        return "flow-map-start";
                    case "}":
                        return "flow-map-end";
                    case "[":
                        return "flow-seq-start";
                    case "]":
                        return "flow-seq-end";
                    case ",":
                        return "comma";
                }
                switch(source_1[0]){
                    case " ":
                    case "\t":
                        return "space";
                    case "#":
                        return "comment";
                    case "%":
                        return "directive-line";
                    case "*":
                        return "alias";
                    case "&":
                        return "anchor";
                    case "!":
                        return "tag";
                    case "'":
                        return "single-quoted-scalar";
                    case '"':
                        return "double-quoted-scalar";
                    case "|":
                    case ">":
                        return "block-scalar-header";
                }
                return null;
            })(source);
            if (t) {
                if (t === "scalar") {
                    this.atNewLine = false;
                    this.atScalar = true;
                    this.type = "scalar";
                } else {
                    this.type = t;
                    yield* this.step();
                    switch(t){
                        case "newline":
                            this.atNewLine = true;
                            this.indent = 0;
                            if (this.onNewLine) {
                                this.onNewLine(this.offset + source.length);
                            }
                            break;
                        case "space":
                            if (this.atNewLine && source[0] === " ") {
                                this.indent += source.length;
                            }
                            break;
                        case "explicit-key-ind":
                        case "map-value-ind":
                        case "seq-item-ind":
                            if (this.atNewLine) {
                                this.indent += source.length;
                            }
                            break;
                        case "doc-mode":
                        case "flow-error-end":
                            return;
                        default:
                            this.atNewLine = false;
                    }
                    this.offset += source.length;
                }
            } else {
                const t = `Not a YAML token: ${source}`;
                yield* this.pop({
                    type: "error",
                    offset: this.offset,
                    message: t,
                    source
                });
                this.offset += source.length;
            }
        }
        *end() {
            while(this.stack.length > 0){
                yield* this.pop();
            }
        }
        get sourceToken() {
            return {
                type: this.type,
                offset: this.offset,
                indent: this.indent,
                source: this.source
            };
        }
        *step() {
            const e = this.peek(1);
            if (this.type !== "doc-end" || e && e.type === "doc-end") {
                if (!e) {
                    return yield* this.stream();
                }
                switch(e.type){
                    case "document":
                        return yield* this.document(e);
                    case "alias":
                    case "scalar":
                    case "single-quoted-scalar":
                    case "double-quoted-scalar":
                        return yield* this.scalar(e);
                    case "block-scalar":
                        return yield* this.blockScalar(e);
                    case "block-map":
                        return yield* this.blockMap(e);
                    case "block-seq":
                        return yield* this.blockSequence(e);
                    case "flow-collection":
                        return yield* this.flowCollection(e);
                    case "doc-end":
                        return yield* this.documentEnd(e);
                }
                yield* this.pop();
            } else {
                while(this.stack.length > 0){
                    yield* this.pop();
                }
                this.stack.push({
                    type: "doc-end",
                    offset: this.offset,
                    source: this.source
                });
            }
        }
        peek(e) {
            return this.stack[this.stack.length - e];
        }
        *pop(e) {
            const t = e ?? this.stack.pop();
            if (t) {
                if (this.stack.length === 0) {
                    yield t;
                } else {
                    const e = this.peek(1);
                    if (t.type === "block-scalar") {
                        t.indent = "indent" in e ? e.indent : 0;
                    } else if (t.type === "flow-collection" && e.type === "document") {
                        t.indent = 0;
                    }
                    if (t.type === "flow-collection") {
                        _n(t);
                    }
                    switch(e.type){
                        case "document":
                            e.value = t;
                            break;
                        case "block-scalar":
                            e.props.push(t);
                            break;
                        case "block-map":
                            {
                                const n = e.items[e.items.length - 1];
                                if (n.value) {
                                    e.items.push({
                                        start: [],
                                        key: t,
                                        sep: []
                                    });
                                    return void (this.onKeyLine = true);
                                }
                                if (!n.sep) {
                                    Object.assign(n, {
                                        key: t,
                                        sep: []
                                    });
                                    return void (this.onKeyLine = !n.explicitKey);
                                }
                                n.value = t;
                                break;
                            }
                        case "block-seq":
                            {
                                const n = e.items[e.items.length - 1];
                                if (n.value) {
                                    e.items.push({
                                        start: [],
                                        value: t
                                    });
                                } else {
                                    n.value = t;
                                }
                                break;
                            }
                        case "flow-collection":
                            {
                                const n = e.items[e.items.length - 1];
                                return void (!n || n.value ? e.items.push({
                                    start: [],
                                    key: t,
                                    sep: []
                                }) : n.sep ? n.value = t : Object.assign(n, {
                                    key: t,
                                    sep: []
                                }));
                            }
                        default:
                            yield* this.pop();
                            yield* this.pop(t);
                    }
                    if (!(e.type !== "document" && e.type !== "block-map" && e.type !== "block-seq" || t.type !== "block-map" && t.type !== "block-seq")) {
                        const n = t.items[t.items.length - 1];
                        if (n && !n.sep && !n.value && n.start.length > 0 && -1 === $n(n.start) && (t.indent === 0 || n.start.every((e)=>e.type !== "comment" || e.indent < t.indent))) {
                            if (e.type === "document") {
                                e.end = n.start;
                            } else {
                                e.items.push({
                                    start: n.start
                                });
                            }
                            t.items.splice(-1, 1);
                        }
                    }
                }
            } else {
                const e = "Tried to pop an empty stack";
                yield {
                    type: "error",
                    offset: this.offset,
                    source: "",
                    message: e
                };
            }
        }
        *stream() {
            switch(this.type){
                case "directive-line":
                    return void (yield {
                        type: "directive",
                        offset: this.offset,
                        source: this.source
                    });
                case "byte-order-mark":
                case "space":
                case "comment":
                case "newline":
                    return void (yield this.sourceToken);
                case "doc-mode":
                case "doc-start":
                    {
                        const e = {
                            type: "document",
                            offset: this.offset,
                            start: []
                        };
                        if (this.type === "doc-start") {
                            e.start.push(this.sourceToken);
                        }
                        return void this.stack.push(e);
                    }
            }
            yield {
                type: "error",
                offset: this.offset,
                message: `Unexpected ${this.type} token in YAML stream`,
                source: this.source
            };
        }
        *document(e) {
            if (e.value) {
                return yield* this.lineEnd(e);
            }
            switch(this.type){
                case "doc-start":
                    return void (-1 !== $n(e.start) ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken));
                case "anchor":
                case "tag":
                case "space":
                case "comment":
                case "newline":
                    return void e.start.push(this.sourceToken);
            }
            const t = this.startBlockValue(e);
            if (t) {
                this.stack.push(t);
            } else {
                yield {
                    type: "error",
                    offset: this.offset,
                    message: `Unexpected ${this.type} token in YAML document`,
                    source: this.source
                };
            }
        }
        *scalar(e) {
            if (this.type === "map-value-ind") {
                const t = Un(jn(this.peek(2)));
                let n;
                if (e.end) {
                    n = e.end;
                    n.push(this.sourceToken);
                    delete e.end;
                } else {
                    n = [
                        this.sourceToken
                    ];
                }
                const r = {
                    type: "block-map",
                    offset: e.offset,
                    indent: e.indent,
                    items: [
                        {
                            start: t,
                            key: e,
                            sep: n
                        }
                    ]
                };
                this.onKeyLine = true;
                this.stack[this.stack.length - 1] = r;
            } else {
                yield* this.lineEnd(e);
            }
        }
        *blockScalar(e) {
            switch(this.type){
                case "space":
                case "comment":
                case "newline":
                    return void e.props.push(this.sourceToken);
                case "scalar":
                    e.source = this.source;
                    this.atNewLine = true;
                    this.indent = 0;
                    if (this.onNewLine) {
                        let e = this.source.indexOf("\n") + 1;
                        while(e !== 0){
                            this.onNewLine(this.offset + e);
                            e = this.source.indexOf("\n", e) + 1;
                        }
                    }
                    yield* this.pop();
                    break;
                default:
                    yield* this.pop();
                    yield* this.step();
            }
        }
        *blockMap(e) {
            const t = e.items[e.items.length - 1];
            switch(this.type){
                case "newline":
                    this.onKeyLine = false;
                    if (t.value) {
                        const n = "end" in t.value ? t.value.end : undefined;
                        const r = Array.isArray(n) ? n[n.length - 1] : undefined;
                        if (r?.type === "comment") {
                            n?.push(this.sourceToken);
                        } else {
                            e.items.push({
                                start: [
                                    this.sourceToken
                                ]
                            });
                        }
                    } else {
                        if (t.sep) {
                            t.sep.push(this.sourceToken);
                        } else {
                            t.start.push(this.sourceToken);
                        }
                    }
                    return;
                case "space":
                case "comment":
                    if (t.value) {
                        e.items.push({
                            start: [
                                this.sourceToken
                            ]
                        });
                    } else if (t.sep) {
                        t.sep.push(this.sourceToken);
                    } else {
                        if (this.atIndentedComment(t.start, e.indent)) {
                            const n = e.items[e.items.length - 2];
                            const r = n?.value?.end;
                            if (Array.isArray(r)) {
                                Array.prototype.push.apply(r, t.start);
                                r.push(this.sourceToken);
                                return void e.items.pop();
                            }
                        }
                        t.start.push(this.sourceToken);
                    }
                    return;
            }
            if (this.indent >= e.indent) {
                const n = !this.onKeyLine && this.indent === e.indent;
                const r = n && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
                let i = [];
                if (r && t.sep && !t.value) {
                    const n = [];
                    for(let r = 0; r < t.sep.length; ++r){
                        const i = t.sep[r];
                        switch(i.type){
                            case "newline":
                                n.push(r);
                                break;
                            case "space":
                                break;
                            case "comment":
                                if (i.indent > e.indent) {
                                    n.length = 0;
                                }
                                break;
                            default:
                                n.length = 0;
                        }
                    }
                    if (n.length >= 2) {
                        i = t.sep.splice(n[1]);
                    }
                }
                switch(this.type){
                    case "anchor":
                    case "tag":
                        return void (r || t.value ? (i.push(this.sourceToken), e.items.push({
                            start: i
                        }), this.onKeyLine = true) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken));
                    case "explicit-key-ind":
                        if (t.sep || t.explicitKey) {
                            if (r || t.value) {
                                i.push(this.sourceToken);
                                e.items.push({
                                    start: i,
                                    explicitKey: true
                                });
                            } else {
                                this.stack.push({
                                    type: "block-map",
                                    offset: this.offset,
                                    indent: this.indent,
                                    items: [
                                        {
                                            start: [
                                                this.sourceToken
                                            ],
                                            explicitKey: true
                                        }
                                    ]
                                });
                            }
                        } else {
                            t.start.push(this.sourceToken);
                            t.explicitKey = true;
                        }
                        return void (this.onKeyLine = true);
                    case "map-value-ind":
                        if (t.explicitKey) {
                            if (t.sep) {
                                if (t.value) {
                                    e.items.push({
                                        start: [],
                                        key: null,
                                        sep: [
                                            this.sourceToken
                                        ]
                                    });
                                } else if (Rn(t.sep, "map-value-ind")) {
                                    this.stack.push({
                                        type: "block-map",
                                        offset: this.offset,
                                        indent: this.indent,
                                        items: [
                                            {
                                                start: i,
                                                key: null,
                                                sep: [
                                                    this.sourceToken
                                                ]
                                            }
                                        ]
                                    });
                                } else if (Mn(t.key) && !Rn(t.sep, "newline")) {
                                    const e = Un(t.start);
                                    const { key, sep } = t;
                                    sep.push(this.sourceToken);
                                    delete t.key;
                                    delete t.sep;
                                    this.stack.push({
                                        type: "block-map",
                                        offset: this.offset,
                                        indent: this.indent,
                                        items: [
                                            {
                                                start: e,
                                                key,
                                                sep
                                            }
                                        ]
                                    });
                                } else {
                                    if (i.length > 0) {
                                        t.sep = t.sep.concat(i, this.sourceToken);
                                    } else {
                                        t.sep.push(this.sourceToken);
                                    }
                                }
                            } else if (Rn(t.start, "newline")) {
                                Object.assign(t, {
                                    key: null,
                                    sep: [
                                        this.sourceToken
                                    ]
                                });
                            } else {
                                const e = Un(t.start);
                                this.stack.push({
                                    type: "block-map",
                                    offset: this.offset,
                                    indent: this.indent,
                                    items: [
                                        {
                                            start: e,
                                            key: null,
                                            sep: [
                                                this.sourceToken
                                            ]
                                        }
                                    ]
                                });
                            }
                        } else {
                            if (t.sep) {
                                if (t.value || r) {
                                    e.items.push({
                                        start: i,
                                        key: null,
                                        sep: [
                                            this.sourceToken
                                        ]
                                    });
                                } else if (Rn(t.sep, "map-value-ind")) {
                                    this.stack.push({
                                        type: "block-map",
                                        offset: this.offset,
                                        indent: this.indent,
                                        items: [
                                            {
                                                start: [],
                                                key: null,
                                                sep: [
                                                    this.sourceToken
                                                ]
                                            }
                                        ]
                                    });
                                } else {
                                    t.sep.push(this.sourceToken);
                                }
                            } else {
                                Object.assign(t, {
                                    key: null,
                                    sep: [
                                        this.sourceToken
                                    ]
                                });
                            }
                        }
                        return void (this.onKeyLine = true);
                    case "alias":
                    case "scalar":
                    case "single-quoted-scalar":
                    case "double-quoted-scalar":
                        {
                            const n = this.flowScalar(this.type);
                            return void (r || t.value ? (e.items.push({
                                start: i,
                                key: n,
                                sep: []
                            }), this.onKeyLine = true) : t.sep ? this.stack.push(n) : (Object.assign(t, {
                                key: n,
                                sep: []
                            }), this.onKeyLine = true));
                        }
                    default:
                        {
                            const t = this.startBlockValue(e);
                            if (t) {
                                if (n && t.type !== "block-seq") {
                                    e.items.push({
                                        start: i
                                    });
                                }
                                return void this.stack.push(t);
                            }
                        }
                }
            }
            yield* this.pop();
            yield* this.step();
        }
        *blockSequence(e) {
            const t = e.items[e.items.length - 1];
            switch(this.type){
                case "newline":
                    if (t.value) {
                        const n = "end" in t.value ? t.value.end : undefined;
                        const r = Array.isArray(n) ? n[n.length - 1] : undefined;
                        if (r?.type === "comment") {
                            n?.push(this.sourceToken);
                        } else {
                            e.items.push({
                                start: [
                                    this.sourceToken
                                ]
                            });
                        }
                    } else {
                        t.start.push(this.sourceToken);
                    }
                    return;
                case "space":
                case "comment":
                    if (t.value) {
                        e.items.push({
                            start: [
                                this.sourceToken
                            ]
                        });
                    } else {
                        if (this.atIndentedComment(t.start, e.indent)) {
                            const n = e.items[e.items.length - 2];
                            const r = n?.value?.end;
                            if (Array.isArray(r)) {
                                Array.prototype.push.apply(r, t.start);
                                r.push(this.sourceToken);
                                return void e.items.pop();
                            }
                        }
                        t.start.push(this.sourceToken);
                    }
                    return;
                case "anchor":
                case "tag":
                    if (t.value || this.indent <= e.indent) {
                        break;
                    }
                    return void t.start.push(this.sourceToken);
                case "seq-item-ind":
                    if (this.indent !== e.indent) {
                        break;
                    }
                    return void (t.value || Rn(t.start, "seq-item-ind") ? e.items.push({
                        start: [
                            this.sourceToken
                        ]
                    }) : t.start.push(this.sourceToken));
            }
            if (this.indent > e.indent) {
                const t = this.startBlockValue(e);
                if (t) {
                    return void this.stack.push(t);
                }
            }
            yield* this.pop();
            yield* this.step();
        }
        *flowCollection(e) {
            const t = e.items[e.items.length - 1];
            if (this.type === "flow-error-end") {
                let e;
                do {
                    yield* this.pop();
                    e = this.peek(1);
                }while (e && e.type === "flow-collection")
            } else if (e.end.length === 0) {
                switch(this.type){
                    case "comma":
                    case "explicit-key-ind":
                        return void (!t || t.sep ? e.items.push({
                            start: [
                                this.sourceToken
                            ]
                        }) : t.start.push(this.sourceToken));
                    case "map-value-ind":
                        return void (!t || t.value ? e.items.push({
                            start: [],
                            key: null,
                            sep: [
                                this.sourceToken
                            ]
                        }) : t.sep ? t.sep.push(this.sourceToken) : Object.assign(t, {
                            key: null,
                            sep: [
                                this.sourceToken
                            ]
                        }));
                    case "space":
                    case "comment":
                    case "newline":
                    case "anchor":
                    case "tag":
                        return void (!t || t.value ? e.items.push({
                            start: [
                                this.sourceToken
                            ]
                        }) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken));
                    case "alias":
                    case "scalar":
                    case "single-quoted-scalar":
                    case "double-quoted-scalar":
                        {
                            const n = this.flowScalar(this.type);
                            return void (!t || t.value ? e.items.push({
                                start: [],
                                key: n,
                                sep: []
                            }) : t.sep ? this.stack.push(n) : Object.assign(t, {
                                key: n,
                                sep: []
                            }));
                        }
                    case "flow-map-end":
                    case "flow-seq-end":
                        return void e.end.push(this.sourceToken);
                }
                const n = this.startBlockValue(e);
                if (n) {
                    this.stack.push(n);
                } else {
                    yield* this.pop();
                    yield* this.step();
                }
            } else {
                const t = this.peek(2);
                if (t.type === "block-map" && (this.type === "map-value-ind" && t.indent === e.indent || this.type === "newline" && !t.items[t.items.length - 1].sep)) {
                    yield* this.pop();
                    yield* this.step();
                } else if (this.type === "map-value-ind" && t.type !== "flow-collection") {
                    const n = Un(jn(t));
                    _n(e);
                    const r = e.end.splice(1, e.end.length);
                    r.push(this.sourceToken);
                    const i = {
                        type: "block-map",
                        offset: e.offset,
                        indent: e.indent,
                        items: [
                            {
                                start: n,
                                key: e,
                                sep: r
                            }
                        ]
                    };
                    this.onKeyLine = true;
                    this.stack[this.stack.length - 1] = i;
                } else {
                    yield* this.lineEnd(e);
                }
            }
        }
        flowScalar(type) {
            if (this.onNewLine) {
                let e = this.source.indexOf("\n") + 1;
                while(e !== 0){
                    this.onNewLine(this.offset + e);
                    e = this.source.indexOf("\n", e) + 1;
                }
            }
            return {
                type,
                offset: this.offset,
                indent: this.indent,
                source: this.source
            };
        }
        startBlockValue(e) {
            switch(this.type){
                case "alias":
                case "scalar":
                case "single-quoted-scalar":
                case "double-quoted-scalar":
                    return this.flowScalar(this.type);
                case "block-scalar-header":
                    return {
                        type: "block-scalar",
                        offset: this.offset,
                        indent: this.indent,
                        props: [
                            this.sourceToken
                        ],
                        source: ""
                    };
                case "flow-map-start":
                case "flow-seq-start":
                    return {
                        type: "flow-collection",
                        offset: this.offset,
                        indent: this.indent,
                        start: this.sourceToken,
                        items: [],
                        end: []
                    };
                case "seq-item-ind":
                    return {
                        type: "block-seq",
                        offset: this.offset,
                        indent: this.indent,
                        items: [
                            {
                                start: [
                                    this.sourceToken
                                ]
                            }
                        ]
                    };
                case "explicit-key-ind":
                    {
                        this.onKeyLine = true;
                        const t = Un(jn(e));
                        t.push(this.sourceToken);
                        return {
                            type: "block-map",
                            offset: this.offset,
                            indent: this.indent,
                            items: [
                                {
                                    start: t,
                                    explicitKey: true
                                }
                            ]
                        };
                    }
                case "map-value-ind":
                    {
                        this.onKeyLine = true;
                        const t = Un(jn(e));
                        return {
                            type: "block-map",
                            offset: this.offset,
                            indent: this.indent,
                            items: [
                                {
                                    start: t,
                                    key: null,
                                    sep: [
                                        this.sourceToken
                                    ]
                                }
                            ]
                        };
                    }
            }
            return null;
        }
        atIndentedComment(e, t) {
            return this.type === "comment" && !(this.indent <= t) && e.every((e)=>e.type === "newline" || e.type === "space");
        }
        *documentEnd(e) {
            this.type !== "doc-mode" && (e.end ? e.end.push(this.sourceToken) : e.end = [
                this.sourceToken
            ], this.type === "newline" && (yield* this.pop()));
        }
        *lineEnd(e) {
            switch(this.type){
                case "comma":
                case "doc-start":
                case "doc-end":
                case "flow-seq-end":
                case "flow-map-end":
                case "map-value-ind":
                    yield* this.pop();
                    yield* this.step();
                    break;
                case "newline":
                    this.onKeyLine = false;
                default:
                    if (e.end) {
                        e.end.push(this.sourceToken);
                    } else {
                        e.end = [
                            this.sourceToken
                        ];
                    }
                    if (this.type === "newline") {
                        yield* this.pop();
                    }
            }
        }
    }
    class zn {
        constructor(){
            this.lineStarts = [];
            this.addNewLine = (e)=>this.lineStarts.push(e);
            this.linePos = (col)=>{
                let line = 0;
                let length = this.lineStarts.length;
                while(line < length){
                    const r = line + length >> 1;
                    if (this.lineStarts[r] < col) {
                        line = r + 1;
                    } else {
                        length = r;
                    }
                }
                if (this.lineStarts[line] === col) {
                    return {
                        line: line + 1,
                        col: 1
                    };
                }
                if (line === 0) {
                    return {
                        line: 0,
                        col
                    };
                }
                return {
                    line,
                    col: col - this.lineStarts[line - 1] + 1
                };
            };
        }
    }
    function Fn(e) {
        const t = e.prettyErrors !== false;
        return {
            lineCounter: e.lineCounter || t && new zn || null,
            prettyErrors: t
        };
    }
    function Vn(e, t, n) {
        let reviver;
        if (typeof t === "function") {
            reviver = t;
        } else if (n === undefined && t && typeof t === "object") {
            n = t;
        }
        const i = ((e, t = {})=>{
            const { lineCounter, prettyErrors } = Fn(t);
            const i = new Kn(lineCounter?.addNewLine);
            const o = new xn(t);
            let s = null;
            for (const t of o.compose(i.parse(e), true, e.length)){
                if (s) {
                    if (s.options.logLevel !== "silent") {
                        s.errors.push(new Yt(t.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
                        break;
                    }
                } else {
                    s = t;
                }
            }
            if (prettyErrors && lineCounter) {
                s.errors.forEach(Qt(e, lineCounter));
                s.warnings.forEach(Qt(e, lineCounter));
            }
            return s;
        })(e, n);
        if (!i) {
            return null;
        }
        i.warnings.forEach((e)=>De(i.options.logLevel, e));
        if (i.errors.length > 0) {
            if (i.options.logLevel !== "silent") {
                throw i.errors[0];
            }
            i.errors = [];
        }
        return i.toJS({
            reviver,
            ...n
        });
    }
    var Hn = require("./module-9650.js");
    var Gn = require("./module-6658.js");
    var Jn = require("./module-1039.js");
    var Wn = require("./module-6859.js");
    var Yn = require("./module-7497.js");
    var Xn = require("./module-7194.js");
    var Qn = require("./module-4297.js");
    var Zn = require("./module-7824.js");
    var er = require("./module-7583.js");
    var tr = require("./module-942.js");
    var hasOwnProperty = {}.hasOwnProperty;
    var rr = false;
    function ir(e, t) {
        const n = ((e, t)=>{
            const n = t || {};
            if (!(n.allowDangerousHTML === undefined || rr)) {
                rr = true;
                console.warn("mdast-util-to-hast: deprecation: `allowDangerousHTML` is nonstandard, use `allowDangerousHtml` instead");
            }
            const r = n.allowDangerousHtml || n.allowDangerousHTML;
            const i = {};
            s.dangerous = r;
            s.definition = n.definitions || Yn(e);
            s.footnoteById = i;
            s.footnoteOrder = [];
            s.augment = o;
            s.handlers = {
                ...tr,
                ...n.handlers
            };
            s.unknownHandler = n.unknownHandler;
            s.passThrough = n.passThrough;
            Gn(e, "footnoteDefinition", (e)=>{
                const t = String(e.identifier).toUpperCase();
                if (!hasOwnProperty.call(i, t)) {
                    i[t] = e;
                }
            });
            return s;
            function o(e, t) {
                let n;
                let r;
                e && e.data && ((n = e.data).hName && (t.type !== "element" && (t = {
                    type: "element",
                    tagName: "",
                    properties: {},
                    children: []
                }), t.tagName = n.hName), t.type === "element" && n.hProperties && (t.properties = {
                    ...t.properties,
                    ...n.hProperties
                }), t.children && n.hChildren && (t.children = n.hChildren));
                r = e && e.position ? e : {
                    position: e
                };
                if (!Wn(r)) {
                    t.position = {
                        start: Jn.start(r),
                        end: Jn.end(r)
                    };
                }
                return t;
            }
            function s(e, tagName, n, r) {
                if (r == null && typeof n === "object" && "length" in n) {
                    r = n;
                    n = {};
                }
                return o(e, {
                    type: "element",
                    tagName,
                    properties: n || {},
                    children: r || []
                });
            }
        })(e, t);
        const r = Xn(n, e);
        const i = er(n);
        if (i) {
            r.children = r.children.concat(Hn("text", "\n"), i);
        }
        return r;
    }
    function or(e) {
        const t = e.match(/^\s*([0-9]+)\s*(?:x\s*([0-9]+)\s*)?$/);
        if (t) {
            return {
                x: parseInt(t[1]),
                y: t[2] ? parseInt(t[2]) : 0
            };
        }
        return null;
    }
    function sr(e, t) {
        const n = or(e);
        if (!n) {
            return false;
        }
        const { x, y } = n;
        const o = t.data = t.data || {};
        const s = o.hProperties = o.hProperties || {};
        s.width = String(x);
        if (y !== 0) {
            s.height = String(y);
        }
        return true;
    }
    var ar = {
        "🔴": "red",
        "🟥": "red",
        "🟠": "orange",
        "🟧": "orange",
        "🟡": "yellow",
        "🟨": "yellow",
        "🟢": "green",
        "🟩": "green",
        "🔵": "blue",
        "🟦": "blue",
        "🟣": "purple",
        "🟪": "purple"
    };
    function lr(e, t = 0) {
        const r = e.codePointAt(t);
        const i = r === undefined ? "" : String.fromCodePoint(r);
        const color = ar[i] ?? "";
        return {
            color,
            length: color ? i.length : 0
        };
    }
    var cr = /^#[^\u2000-\u206F\u2E00-\u2E7F'!"#$%&()*+,.:;<=>?@^`{|}~\[\]\\\s]+/;
    var ur = o_Parser;
    ur.globalOptions = {
        breaks: true,
        commonmark: true
    };
    var fr = new l;
    var hr = new l;
    var pr = {};
    function dr(e) {
        const t = O()(e);
        const n = new ur(String(t), t);
        n.setOptions(ur.globalOptions);
        const r = n.parse();
        for(let i = 0, o = fr.transformers; i < o.length; i++){
            o[i](r, e);
        }
        return r;
    }
    !((e)=>{
        const t = /\s/;
        const n = (e)=>t.test(e);
        const r = "==";
        c(e, "mark", "text", function(e, t, i) {
            if (this.options.gfm && t.substr(0, 2) === r && t.substr(0, 4) !== r + r && !n(t.charAt(2))) {
                let o = "";
                let s = "";
                let a = "";
                let l = "";
                let c = 1;
                const u = t.length;
                const f = e.now();
                f.column += 2;
                for(f.offset += 2; ++c < u;){
                    if (!((o = t.charAt(c)) !== "=" || s !== "=" || a && n(a))) {
                        if (i) {
                            return true;
                        }
                        const h = lr(l);
                        const p = l.slice(h.length);
                        f.column += h.length;
                        f.offset += h.length;
                        return e(r + l + r)({
                            type: "mark",
                            children: this.tokenizeInline(p, f),
                            data: {
                                hName: "mark",
                                hProperties: h ? {
                                    "data-highlight": h.color
                                } : undefined
                            }
                        });
                    }
                    l += s;
                    a = s;
                    s = o;
                }
            }
        }, (e, t)=>e.indexOf(r, t));
    })(ur);
    ((e)=>{
        const t = /!?\[\[/g;
        const n = /^(!?)\[\[(.+?)]]/;
        c(e, "ilink", "link", (e, t, r)=>{
            const i = n.exec(t);
            if (i) {
                const o = i[2].trim();
                if (-1 !== o.indexOf("[[")) {
                    return false;
                }
                if (r) {
                    return true;
                }
                const s = `0${o}`.substring(1);
                const a = i[1] === "!";
                const l = w(s);
                const { href, title, isAlias } = l;
                if (a) {
                    return e(i[0])({
                        type: "iembed",
                        href,
                        title,
                        data: {
                            hName: "span",
                            hProperties: {
                                className: "internal-embed",
                                src: href,
                                alt: title
                            },
                            hChildren: [
                                {
                                    type: "text",
                                    value: title
                                }
                            ]
                        }
                    });
                }
                const hProperties = {
                    className: "internal-link",
                    href,
                    dataHref: href
                };
                if (isAlias) {
                    hProperties["aria-label"] = k(href);
                    hProperties["data-tooltip-position"] = "top";
                }
                return e(i[0])({
                    type: "ilink",
                    href,
                    title,
                    data: {
                        hName: "a",
                        hProperties,
                        hChildren: [
                            {
                                type: "text",
                                value: title
                            }
                        ]
                    }
                });
            }
        }, (e, n)=>{
            t.lastIndex = n;
            const r = t.exec(e);
            if (r) {
                return r.index;
            }
            return -1;
        });
    })(ur);
    ((e)=>{
        const t = /^#\d+$/;
        const n = /\s/;
        c(e, "tag", "image", (e, n, r)=>{
            const i = cr.exec(n);
            if (i) {
                const o = i[0];
                return !t.test(o) && (!!r || e(o)({
                    type: "tag",
                    tag: o,
                    data: {
                        hName: "a",
                        hProperties: {
                            className: "tag",
                            href: o
                        },
                        hChildren: [
                            {
                                type: "text",
                                value: o
                            }
                        ]
                    }
                }));
            }
        }, (e, t)=>{
            for(let r = t; -1 !== (r = e.indexOf("#", r));){
                if (r <= 0) {
                    return r;
                }
                const i = e.charAt(r - 1);
                if (n.test(i)) {
                    return r;
                }
                r++;
            }
        });
    })(ur);
    ((e)=>{
        function t(e) {
            if (typeof e.checked === "boolean") {
                let t = e;
                const n = t.data = t.data || {};
                const r = n.hProperties = n.hProperties || {};
                r.className = "task-list-item";
                if (e.checked) {
                    r.className += " is-checked";
                }
                if (e.checklist) {
                    r.dataTask = e.checklist;
                }
                const i = t.children[0];
                if (i && i.type === "paragraph") {
                    t = i;
                }
                t.children.unshift({
                    type: "checklist",
                    data: {
                        hName: "input",
                        hProperties: {
                            className: "task-list-item-checkbox",
                            type: "checkbox",
                            checked: e.checked
                        }
                    },
                    position: e.position
                });
                delete e.checked;
            }
        }
        e.addTransformer((e)=>{
            h(e, "listItem", t);
        });
    })(fr);
    ((e)=>{
        c(e, "math", "text", (e, t, n)=>{
            let r;
            let i;
            let o;
            let s;
            let a;
            let l;
            let c;
            const t_length = t.length;
            let f = false;
            let h = false;
            let p = 0;
            if (t.charCodeAt(p) === 92) {
                h = true;
                p++;
            }
            if (t.charCodeAt(p) === 36) {
                p++;
                if (h) {
                    return !!n || e(t.slice(0, p))({
                        type: "text",
                        value: "$"
                    });
                }
                if (t.charCodeAt(p) === 36) {
                    f = true;
                    p++;
                }
                o = t.charCodeAt(p);
                if (f || o !== 32 && o !== 9) {
                    for(s = p; p < t_length;){
                        i = o;
                        o = t.charCodeAt(p + 1);
                        if (i === 36) {
                            r = t.charCodeAt(p - 1);
                            if (!f && r !== 32 && r !== 9 && (o != o || o < 48 || o > 57) || f && o === 36) {
                                a = p - 1;
                                p++;
                                if (f) {
                                    for(let d = ++p; d < t_length;){
                                        const m = t.charAt(d);
                                        if (m === "\n") {
                                            p = d + 1;
                                            break;
                                        }
                                        if (!/\s/.test(m)) {
                                            break;
                                        }
                                        d++;
                                    }
                                }
                                l = p;
                                break;
                            }
                        } else {
                            if (i === 92) {
                                p++;
                                o = t.charCodeAt(p + 1);
                            }
                        }
                        p++;
                    }
                    if (l !== undefined) {
                        return !!n || (c = t.slice(s, a + 1), e(t.slice(0, l))({
                            type: "inlineMath",
                            value: c,
                            data: {
                                hName: "span",
                                hProperties: {
                                    className: f ? "math math-block" : "math math-inline"
                                },
                                hChildren: [
                                    {
                                        type: "text",
                                        value: c
                                    }
                                ]
                            }
                        }));
                    }
                }
            }
        }, (e, t)=>e.indexOf("$", t));
    })(ur);
    ((e)=>{
        u(e, "math", "fencedCode", (e, t, n)=>{
            let r;
            let i;
            let o;
            let s;
            let a;
            let l;
            let c;
            let u;
            let f;
            let h;
            let p;
            for(var d = t.length, m = 0; m < d && t.charCodeAt(m) === 32;){
                m++;
            }
            for(a = m; m < d && t.charCodeAt(m) === 36;){
                m++;
            }
            if (!((l = m - a) < 2)) {
                while(m < d && t.charCodeAt(m) === 32){
                    m++;
                }
                for(c = m; m < d;){
                    if ((r = t.charCodeAt(m)) === 36) {
                        return;
                    }
                    if (r === 10) {
                        break;
                    }
                    m++;
                }
                if (t.charCodeAt(m) === 10) {
                    if (n) {
                        return true;
                    }
                    i = [];
                    if (c !== m) {
                        i.push(t.slice(c, m));
                    }
                    m++;
                    for(o = -1 === (o = t.indexOf("\n", m + 1)) ? d : o; m < d;){
                        u = false;
                        h = m;
                        p = o;
                        s = o;
                        for(f = 0; s > h && t.charCodeAt(s - 1) === 32;){
                            s--;
                        }
                        while(s > h && t.charCodeAt(s - 1) === 36){
                            f++;
                            s--;
                        }
                        for(l <= f && t.indexOf("$", h) === s && (u = true, p = s); h <= p && h - m < a && t.charCodeAt(h) === 32;){
                            h++;
                        }
                        if (u) {
                            while(p > h && t.charCodeAt(p - 1) === 32){
                                p--;
                            }
                        }
                        if (!(u && h === p)) {
                            i.push(t.slice(h, p));
                        }
                        if (u) {
                            break;
                        }
                        m = o + 1;
                        o = -1 === (o = t.indexOf("\n", m + 1)) ? d : o;
                    }
                    i = i.join("\n");
                    return e(t.slice(0, o))({
                        type: "math",
                        value: i,
                        data: {
                            hName: "div",
                            hProperties: {
                                className: "math math-block"
                            },
                            hChildren: [
                                {
                                    type: "text",
                                    value: i
                                }
                            ]
                        }
                    });
                }
            }
        });
        const e_prototype = e.prototype;
        f(e_prototype.interruptParagraph, "fencedCode", "math");
        f(e_prototype.interruptList, "fencedCode", "math");
        f(e_prototype.interruptBlockquote, "fencedCode", "math");
    })(ur);
    ((e)=>{
        const e_prototype = e.prototype;
        for(var n = e_prototype.blockMethods, r = [], i = 0; i < n.length; i++){
            const o = n[i];
            if (o !== "newline" && o !== "indentedCode" && o !== "paragraph" && o !== "footnoteDefinition") {
                r.push([
                    o
                ]);
            }
        }
        r.push([
            "footnoteDefinition"
        ]);
        e_prototype.interruptFootnoteDefinition = r;
        c(e, "inlineNote", "reference", function(e, t, n) {
            let r;
            let i;
            let o;
            let s;
            let a;
            let l;
            let c;
            const u = t.length + 1;
            let f = 0;
            let h = 0;
            if (t.charCodeAt(f++) === 94 && t.charCodeAt(f++) === m) {
                for(o = f; f < u;){
                    if ((i = t.charCodeAt(f)) != i) {
                        return;
                    }
                    if (l === undefined) {
                        if (i === 92) {
                            f += 2;
                        } else if (i === m) {
                            h++;
                            f++;
                        } else if (i === 93) {
                            if (h === 0) {
                                s = f;
                                f++;
                                break;
                            }
                            h--;
                            f++;
                        } else if (i === 96) {
                            a = f;
                            for(l = 1; t.charCodeAt(a + l) === 96;){
                                l++;
                            }
                            f += l;
                        } else {
                            f++;
                        }
                    } else if (i === 96) {
                        a = f;
                        for(c = 1; t.charCodeAt(a + c) === 96;){
                            c++;
                        }
                        f += c;
                        if (l === c) {
                            l = undefined;
                        }
                        c = undefined;
                    } else {
                        f++;
                    }
                }
                if (s !== undefined) {
                    return !!n || ((r = e.now()).column += 2, r.offset += 2, e(t.slice(0, f))({
                        type: "footnote",
                        children: this.tokenizeInline(t.slice(o, s), r)
                    }));
                }
            }
        }, (e, t)=>e.indexOf("^[", t));
        u(e, "footnoteDefinition", "definition", function(e, t, n) {
            let r;
            let i;
            let o;
            let l;
            let c;
            let u;
            let f;
            let h;
            let p;
            let y;
            let v;
            let b;
            const k = this;
            const { interruptFootnoteDefinition, offset } = k;
            for(var a, A = t.length + 1, S = 0, E = []; S < A && ((a = t.charCodeAt(S)) === 9 || a === d);){
                S++;
            }
            if (t.charCodeAt(S++) === m && t.charCodeAt(S++) === 94) {
                for(i = S; S < A;){
                    if ((a = t.charCodeAt(S)) != a || a === 10 || a === 9 || a === d) {
                        return;
                    }
                    if (a === 93) {
                        o = S;
                        S++;
                        break;
                    }
                    S++;
                }
                if (o !== undefined && i !== o && t.charCodeAt(S++) === 58) {
                    if (n) {
                        return true;
                    }
                    r = t.slice(i, o);
                    l = e.now();
                    h = 0;
                    p = 0;
                    y = S;
                    for(v = []; S < A;){
                        if ((a = t.charCodeAt(S)) != a || a === 10) {
                            b = {
                                start: h,
                                contentStart: y || S,
                                contentEnd: S,
                                end: S
                            };
                            v.push(b);
                            if (a === 10) {
                                h = S + 1;
                                p = 0;
                                y = undefined;
                                b.end = h;
                            }
                        } else if (p !== undefined) {
                            if (a === d || a === 9) {
                                if ((p += a === d ? 1 : 4 - p % 4) > 4) {
                                    p = undefined;
                                    y = S;
                                }
                            } else {
                                if (p < 4 && b && (b.contentStart === b.contentEnd || g(interruptFootnoteDefinition, t_blockTokenizers, k, [
                                    e,
                                    t.slice(S, 1024),
                                    true
                                ]))) {
                                    break;
                                }
                                p = undefined;
                                y = S;
                            }
                        }
                        S++;
                    }
                    S = -1;
                    for(A = v.length; A > 0 && (b = v[A - 1]).contentStart === b.contentEnd;){
                        A--;
                    }
                    for(c = e(t.slice(0, b.contentEnd)); ++S < A;){
                        b = v[S];
                        offset[l.line + S] = (offset[l.line + S] || 0) + (b.contentStart - b.start);
                        E.push(t.slice(b.contentStart, b.end));
                    }
                    u = k.enterBlock();
                    f = k.tokenizeBlock(E.join(""), l);
                    u();
                    return c({
                        type: "footnoteDefinition",
                        identifier: r.toLowerCase(),
                        label: r,
                        children: f
                    });
                }
            }
        });
        c(e, "footnoteCall", "reference", (e, t, n)=>{
            let r;
            let i;
            let o;
            let s;
            const a = t.length + 1;
            let l = 0;
            if (t.charCodeAt(l++) === m && t.charCodeAt(l++) === 94) {
                for(i = l; l < a;){
                    if ((s = t.charCodeAt(l)) != s || s === 10 || s === 9 || s === d) {
                        return;
                    }
                    if (s === 93) {
                        o = l;
                        l++;
                        break;
                    }
                    l++;
                }
                if (o !== undefined && i !== o) {
                    return !!n || (r = t.slice(i, o), e(t.slice(0, l))({
                        type: "footnoteReference",
                        identifier: r.toLowerCase(),
                        label: r
                    }));
                }
            }
        }, (e, t)=>e.indexOf("[", t));
        var t_blockTokenizers = e_prototype.blockTokenizers;
        const t_inlineTokenizers = e_prototype.inlineTokenizers;
        const s_definition = t_blockTokenizers.definition;
        const a_reference = t_inlineTokenizers.reference;
        function h(e, t, n) {
            let r = 0;
            t.charCodeAt(r) === 33 && r++;
            if (t.charCodeAt(r) === m && t.charCodeAt(r + 1) !== 94) {
                return a_reference.call(this, e, t, n);
            }
        }
        t_blockTokenizers.definition = function(e, t, n) {
            let r = 0;
            for(var i = t.charCodeAt(r); i === d || i === 9;){
                i = t.charCodeAt(++r);
            }
            if (i === m && t.charCodeAt(r + 1) !== 94) {
                return s_definition.call(this, e, t, n);
            }
        };
        t_inlineTokenizers.reference = h;
        h.locator = a_reference.locator;
    })(ur);
    ((e)=>{
        const inlineTokenizers = e.prototype.inlineTokenizers;
        const t_break = inlineTokenizers.break;
        const r = function(e, t, r) {
            if (!this.options.breaks) {
                return t_break.call(this, e, t, r);
            }
            let i;
            for(let o = t.length, s = -1; ++s < o;){
                if ((i = t.charCodeAt(s)) === 10) {
                    return !!r || e(t.slice(0, s + 1))({
                        type: "break"
                    });
                }
                if (i !== 32) {
                    return;
                }
            }
        };
        r.locator = t_break.locator;
        inlineTokenizers.break = r;
    })(ur);
    ((e)=>{
        const t = "---";
        const n = (e, n, r)=>{
            if (n.slice(0, 3) === t && n.charAt(3) === "\n") {
                for(var i = n.indexOf(t, 3); -1 !== i && n.charAt(i - 1) !== "\n";){
                    i = n.indexOf(t, i + 3);
                }
                if (-1 !== i) {
                    return !!r || e(n.slice(0, i + 3))({
                        type: "yaml",
                        value: n.slice(4, i - 1)
                    });
                }
                return undefined;
            }
        };
        n.onlyAtStart = true;
        const e_prototype = e.prototype;
        e_prototype.blockMethods.unshift("frontmatter");
        e_prototype.blockTokenizers.frontmatter = n;
    })(ur);
    ((e)=>{
        const t = /^\^([a-zA-Z0-9\-]+)$/;
        const n = /\s/;
        c(e, "blockid", "text", (e, n, r)=>{
            const i = t.exec(n);
            if (i) {
                const o = i[1];
                return !!r || e(i[0])({
                    type: "blockid",
                    id: o
                });
            }
        }, (e, t)=>{
            for(let r = t; -1 !== (r = e.indexOf("^", r));){
                if (r <= 0) {
                    return -1;
                }
                const i = e.charAt(r - 1);
                if (n.test(i)) {
                    return r;
                }
                r++;
            }
        });
        const r = /^\^([a-zA-Z0-9\-]+)(?=$|\n$|\n\n)/;
        u(e, "blockid", "paragraph", (e, t, n)=>{
            const i = r.exec(t);
            if (i) {
                const o = i[1];
                return !!n || e(i[0])({
                    type: "blockid",
                    id: o
                });
            }
        });
    })(ur);
    ((e)=>{
        e.addTransformer((e)=>{
            h(e, "link", (e, t, n)=>{
                const e_url = e.url;
                if (e_url && y(e_url)) {
                    let i;
                    try {
                        i = decodeURI(e_url);
                    } catch (e) {
                        return;
                    }
                    const o = b(i);
                    n.children[t] = {
                        type: "ilink",
                        href: o,
                        title: "",
                        converted: true,
                        data: {
                            url: e_url,
                            hName: "a",
                            hProperties: {
                                href: o,
                                dataHref: o,
                                className: "internal-link",
                                title: e.title
                            }
                        },
                        children: e.children,
                        position: e.position
                    };
                }
            });
        });
    })(fr);
    ((e)=>{
        e.addTransformer((e)=>{
            h(e, "image", (e, t, n)=>{
                const e_url = e.url;
                if (e_url && y(e_url)) {
                    const i = b(((e_url_1)=>{
                        try {
                            return decodeURI(e_url_1);
                        } catch (t) {
                            return e_url_1;
                        }
                    })(e_url));
                    n.children[t] = {
                        type: "iembed",
                        href: i,
                        title: e.alt,
                        data: {
                            hName: "span",
                            hProperties: {
                                className: "internal-embed",
                                src: i,
                                alt: e.alt
                            }
                        },
                        children: e.children,
                        position: e.position
                    };
                }
            });
        });
    })(fr);
    ((e)=>{
        e.addTransformer((e)=>{
            const t = [];
            const n = {};
            const r = {};
            function i(e, t, n) {
                const a = String(t + 1);
                let l = a;
                if (n > 0) {
                    l += `-${n}`;
                }
                e.type = "fnRef";
                e.data = {
                    hName: "sup",
                    hProperties: {
                        className: "footnote-ref",
                        "data-footnote-id": `fnref-${l}`
                    }
                };
                if (!e.identifier && e.hasOwnProperty("children")) {
                    const c = e.children;
                    const u = c[0]?.position?.start;
                    const f = c[c.length - 1]?.position?.end;
                    if (u && f) {
                        e.data.contentPosition = {
                            start: u,
                            end: f
                        };
                        e.identifier = `[inline${t}`;
                    }
                }
                e.children = [
                    {
                        type: "element",
                        data: {
                            hName: "a",
                            hProperties: {
                                className: "footnote-link",
                                href: `#fn-${a}`,
                                "data-footref": e.identifier
                            },
                            hChildren: [
                                {
                                    type: "text",
                                    value: `[${l}]`
                                }
                            ]
                        }
                    }
                ];
            }
            h(e, "footnoteDefinition", (e)=>{
                const t = String(e.identifier);
                r[`:${t}`] = -1;
                n[`:${t}`] = {
                    children: e.children,
                    position: e.position
                };
            });
            h(e, [
                "footnote",
                "footnoteReference"
            ], (e)=>{
                if (e.type === "footnote") {
                    var o = t.length;
                    var identifier = String(o);
                    t.push({
                        count: 1,
                        identifier
                    });
                    n[identifier] = {
                        children: e.children,
                        position: e.position,
                        isInline: !e.identifier && e.hasOwnProperty("children")
                    };
                    i(e, o, 0);
                } else {
                    identifier = String(e.identifier);
                    if (!r.hasOwnProperty(`:${identifier}`)) {
                        e.type = "text";
                        return void (e.value = identifier);
                    }
                    if (-1 === (o = r[`:${identifier}`])) {
                        o = t.length;
                        r[`:${identifier}`] = o;
                        t.push({
                            count: 0,
                            identifier: `:${identifier}`
                        });
                    }
                    const a = t[o];
                    const l = a.count;
                    a.count++;
                    i(e, o, l);
                }
            });
            const o = [];
            for(let s = 0; s < t.length; s++){
                const a = t[s];
                const l = n[a.identifier];
                if (l) {
                    let c = l.children;
                    const u = c[c.length - 1];
                    if (u && u.type === "paragraph") {
                        c = u.children;
                    }
                    const f = String(s + 1);
                    for(let p = 0; p < a.count; p++){
                        let d = f;
                        if (p > 0) {
                            d += `-${p}`;
                        }
                        c.push({
                            type: "element",
                            data: {
                                hName: "a",
                                hProperties: {
                                    className: "footnote-backref footnote-link",
                                    href: `#fnref-${d}`
                                },
                                hChildren: [
                                    {
                                        type: "text",
                                        value: "↩︎"
                                    }
                                ]
                            }
                        });
                    }
                    o.push({
                        type: "listItem",
                        synthetic: true,
                        data: {
                            hProperties: {
                                "data-footnote-id": `fn-${f}`
                            },
                            isInline: l.isInline
                        },
                        children: [
                            {
                                type: "paragraph",
                                children: l.children
                            }
                        ],
                        position: l.position
                    });
                }
            }
            if (o.length !== 0) {
                let m;
                const g = e.children[e.children.length - 1];
                const y = {
                    start: m = g ? {
                        line: g.position.end.line + 1,
                        column: 1,
                        offset: g.position.end.offset
                    } : {
                        line: 1,
                        column: 1,
                        offset: 0
                    },
                    end: m
                };
                e.children = e.children.concat({
                    type: "text",
                    value: "\n",
                    position: y
                }, {
                    type: "element",
                    position: y,
                    data: {
                        hName: "section",
                        hProperties: {
                            className: "footnotes"
                        }
                    },
                    children: [
                        {
                            type: "thematicBreak",
                            position: y
                        },
                        {
                            type: "list",
                            position: y,
                            ordered: true,
                            start: 1,
                            spread: false,
                            children: o
                        }
                    ]
                });
            }
        });
    })(fr);
    ((e)=>{
        e.addTransformer((e)=>{
            h(e, "image", (e)=>{
                let e_alt = e.alt;
                if (e_alt) {
                    const n = e_alt.lastIndexOf("|");
                    let r = e_alt;
                    if (-1 !== n) {
                        r = e_alt.substr(n + 1);
                        e_alt = e_alt.substr(0, n);
                    }
                    if (sr(r, e)) {
                        e.alt = e_alt;
                    }
                }
            });
        });
    })(fr);
    ((e)=>{
        e.addTransformer((e)=>{
            h(e, "iembed", (e)=>{
                let e_title = e.title;
                if (e_title) {
                    const n = e_title.lastIndexOf("|");
                    if (-1 !== n) {
                        if (sr(e_title.substr(n + 1), e)) {
                            e_title = e_title.substr(0, n);
                        }
                    } else {
                        if (sr(e_title, e)) {
                            e_title = "";
                        }
                    }
                    if (!e_title) {
                        e_title = e.href;
                    }
                    e.data.hProperties.alt = e_title;
                }
            });
        });
    })(fr);
    ((e, t)=>{
        t.blockid = ()=>null;
        e.addTransformer((e)=>{
            let t;
            for(var n = e.children, r = (e)=>{
                const r = n[e];
                if (r.type === "blockid") {
                    if (e > 0) {
                        n[e - 1].id = r.id;
                    }
                    n.splice(e, 1);
                    e--;
                    t = e;
                    return "continue";
                }
                if (r.type === "list") {
                    h(r, "listItem", (e)=>{
                        let t = null;
                        h(e, [
                            "list",
                            "blockid"
                        ], (e)=>{
                            if (e.type === "list") {
                                return "skip";
                            }
                            t = e.id;
                            return false;
                        });
                        if (t) {
                            e.id = t;
                        }
                    });
                    t = e;
                    return "continue";
                }
                let i = null;
                h(r, "blockid", (e)=>{
                    i = e.id;
                });
                if (i) {
                    r.id = i;
                }
                t = e;
            }, i = 0; i < n.length; i++){
                r(i);
                i = t;
            }
        });
    })(fr, pr);
    ((e)=>{
        e.addTransformer((e, t)=>{
            h(e, "heading", (e, n, r)=>{
                const dataHeading = p(t, e);
                e.data = {
                    hProperties: {
                        dataHeading
                    }
                };
            });
        });
    })(fr);
    ((e, t)=>{
        t.callout = (e, t)=>{
            const t_callout = t.callout;
            let n_color = t_callout.color;
            let style = null;
            if (n_color) {
                n_color = n_color.replace(/^#([a-f\d])([a-f\d])([a-f\d])$/i, (e, t, n, r)=>`#${t}${t}${n}${n}${r}${r}`);
                if (/^#[a-f\d]{6}$/i.test(n_color)) {
                    style = `--callout-color: ${n_color};`;
                }
            }
            return e(t, "div", {
                className: "callout",
                dataCallout: t_callout.type,
                dataCalloutIcon: t_callout.icon,
                dataCalloutFold: t_callout.fold,
                dataCalloutMetadata: t_callout.data,
                style
            }, Qn(e, t));
        };
        t["callout-title"] = (e, t)=>e(t, "div", {
                className: "callout-title"
            }, [
                e({}, "div", {
                    className: "callout-icon"
                }),
                e({}, "div", {
                    className: "callout-title-inner"
                }, Qn(e, t))
            ]);
        t["callout-content"] = (e, t)=>e(t, "div", {
                className: "callout-content"
            }, Zn(Qn(e, t), true));
        e.addTransformer((e)=>{
            h(e, "blockquote", (e)=>{
                const e_callout = e.callout;
                if (e_callout) {
                    e.type = "callout";
                    const n = [];
                    const r = e.children;
                    const i = r && r[0];
                    if (i && i.position.start.line === e.position.start.line) {
                        if (i.type === "paragraph") {
                            for(var o = i.children, s = 0, a; s < o.length; s++){
                                if (o[s].type === "break") {
                                    a = o[s];
                                    break;
                                }
                            }
                            const l = r.slice(1);
                            if (a) {
                                n.push({
                                    type: "callout-title",
                                    position: {
                                        start: i.position.start,
                                        end: a.position.start
                                    },
                                    children: o.slice(0, s)
                                });
                                i.position.start = a.position.end;
                                i.children = o.slice(s + 1);
                                l.unshift(i);
                            } else {
                                n.push({
                                    type: "callout-title",
                                    position: i.position,
                                    children: o
                                });
                            }
                            if (l.length > 0) {
                                n.push({
                                    type: "callout-content",
                                    position: {
                                        start: l[0].position.start,
                                        end: l[l.length - 1].position.end
                                    },
                                    children: l
                                });
                            }
                        } else {
                            n.push({
                                type: "callout-title",
                                position: i.position,
                                children: [
                                    i
                                ]
                            });
                            const c = r[1];
                            if (c) {
                                const u = c.position.start;
                                const end = r[r.length - 1].position.end;
                                n.push({
                                    type: "callout-content",
                                    position: {
                                        start: u,
                                        end
                                    },
                                    children: r.slice(1)
                                });
                            }
                        }
                    } else {
                        const h = {
                            start: e.position.start,
                            end: e.position.start
                        };
                        let p = e_callout.type.trim().replace(/\-/g, " ").toLowerCase();
                        p = p.charAt(0).toUpperCase() + p.substr(1);
                        n.push({
                            type: "callout-title",
                            position: h,
                            children: [
                                {
                                    type: "text",
                                    value: p,
                                    position: h
                                }
                            ]
                        });
                        if (i) {
                            n.push({
                                type: "callout-content",
                                position: e.position,
                                children: r
                            });
                        }
                    }
                    e.children = n;
                }
            });
        });
    })(fr, pr);
    ((e)=>{
        function t(e) {
            const e_properties = e.properties;
            if (e_properties && !e_properties.className) {
                e_properties.className = "external-link";
                e_properties.target = "_blank";
                e_properties.rel = "noopener nofollow";
                let n = "";
                const r = e.children;
                if (r && r.length > 0) {
                    n = r[0].value;
                }
                if (e_properties.href !== n) {
                    e_properties["aria-label"] = e_properties.href;
                    e_properties["data-tooltip-position"] = "top";
                }
            }
        }
        e.addTransformer((e)=>{
            h(e, {
                type: "element",
                tagName: "a"
            }, t);
        });
    })(hr);
    ((t)=>{
        const e = 0;
        t.yaml = (e, t)=>{
            const n = t.value || "";
            return e(t.position, "pre", {
                className: "frontmatter"
            }, [
                e(t, "code", {
                    className: "language-yaml"
                }, [
                    s("text", n)
                ])
            ]);
        };
    })(pr);
    ((e, t)=>{
        const n = /^%%(.*?)%%/;
        c(e, "comment", "text", function(e, t, r) {
            const i = n.exec(t);
            if (i) {
                if (r) {
                    return true;
                }
                const o = e.now();
                o.column += 2;
                o.offset += 2;
                return e(i[0])({
                    type: "comment",
                    children: this.tokenizeInline(i[1], o)
                });
            }
        }, (e, t)=>e.indexOf("%%", t));
        t.comment = ()=>null;
        u(e, "comment", "fencedCode", function(e, t, n) {
            for(var r = t.length, i = 0; i < r && t.charCodeAt(i) === 32;){
                i++;
            }
            if (t.charCodeAt(i) === 37 && t.charCodeAt(i + 1) === 37) {
                const o = i += 2;
                while(i < r){
                    const s = t.charCodeAt(i);
                    if (s === 37) {
                        return;
                    }
                    if (s === 10) {
                        break;
                    }
                    i++;
                }
                if (n) {
                    return true;
                }
                let a = r;
                while(i < r){
                    if (t.charCodeAt(i) === 37 && t.charCodeAt(i + 1) === 37) {
                        a = i + 2;
                        break;
                    }
                    i++;
                }
                const l = t.substring(o, i);
                const c = e.now();
                return e(t.slice(0, a))({
                    type: "comment",
                    value: l,
                    children: this.tokenizeInline(l, c)
                });
            }
        });
        const e_prototype = e.prototype;
        f(e_prototype.interruptParagraph, "fencedCode", "comment");
        f(e_prototype.interruptList, "fencedCode", "comment");
        f(e_prototype.interruptBlockquote, "fencedCode", "comment");
    })(ur, pr);
    function mr(e) {
        const t = e.children[0];
        if (t && t.type === "yaml") {
            try {
                const n = Vn(t.value, undefined, {});
                if (n && typeof n === "object" && !Array.isArray(n)) {
                    return n || undefined;
                }
            } catch (e) {
                return null;
            }
        }
    }
    Object.prototype.hasOwnProperty;
    function gr(e) {
        return E()(e);
    }
    function yr(children) {
        const t = [];
        if (!children) {
            return t;
        }
        for (const i of children){
            t.push(vr(i));
        }
        return t;
    }
    function vr(e) {
        if (!e) {
            return "";
        }
        const e_type = e.type;
        if (e_type === "html") {
            return "";
        }
        if (e_type === "iembed") {
            return e.href;
        }
        if (e_type === "listItem") {
            const n = yr(e.children);
            if (n.length === 1) {
                return `${n[0]}
`;
            }
            return n.join("\n");
        }
        if (e_type === "tag") {
            return e.tag;
        }
        if (e_type === "comment") {
            return "";
        }
        let r = e.value || e.alt || e.title || e.hasOwnProperty("children") && yr(e.children).join("") || "";
        if (e_type === "list" && e.start !== undefined && e.start !== null) {
            r = `${e.start}. ${r}`;
        }
        if (e_type === "paragraph" || e_type === "break" || e_type === "heading" || e_type === "code" || e_type === "break") {
            r += "\n";
        } else if (r.endsWith("\n")) {
            r = r.substring(0, r.length - 1);
        }
        if (e_type === "tableCell") {
            r += " ";
        } else if (e_type === "tableRow") {
            r += "\n";
        }
        return r;
    }
    function br(e) {
        return {
            line: e.line - 1,
            col: e.column - 1,
            offset: e.offset
        };
    }
    function kr(e) {
        return {
            start: br(e.start),
            end: br(e.end)
        };
    }
    var wr = /^(!?\[)(.*?)(]\(\s*)((<[^>]*?>|[^ "]+?)(\s+([^ ]+|"[^"]+"|'[^']+'|\([^']+\)))?)?(\s*\))$/;
    function xr(e) {
        const t = [];
        const n = (e, n, i)=>{
            const o = e ? `${e}.${n}` : n;
            if (typeof i === "string") {
                if (i.startsWith("[[") && i.endsWith("]]")) {
                    const s = w(i.substring(2, i.length - 2));
                    const { title, href } = s;
                    t.push({
                        key: o,
                        link: href,
                        original: i,
                        displayText: title
                    });
                }
                if (i.startsWith("[") && i.endsWith(")")) {
                    const c = i.match(wr);
                    if (c) {
                        let u = c[5];
                        if (u.startsWith("<") && u.endsWith(">")) {
                            u = u.slice(1, -1).trim();
                        }
                        if (y(u)) {
                            let f = u;
                            try {
                                f = decodeURI(u);
                            } catch (e) {}
                            t.push({
                                key: o,
                                link: f,
                                original: i,
                                displayText: c[2]
                            });
                        }
                    }
                }
            } else {
                r(o, i);
            }
        };
        var r = (e, t)=>{
            if (Array.isArray(t)) {
                for(let r = 0; r < t.length; r++){
                    const i = t[r];
                    n(e, String(r), i);
                }
            } else if (typeof t === "object") {
                for(const o in t){
                    if (t.hasOwnProperty(o)) {
                        n(e, o, t[o]);
                    }
                }
            }
        };
        r("", e);
        return t;
    }
    function Ar(e) {
        const t = dr(e);
        const n = {
            definitions: gr(t)
        };
        const sections = [];
        const t_children = t.children;
        const frontmatter = mr(t);
        t.children = [
            null
        ];
        const s = (e)=>{
            const o = t_children[e];
            let level = 7;
            if (o.type === "heading") {
                level = o.depth || 1;
            }
            h(o, [
                "checklist",
                "listItem",
                "code"
            ], (e)=>{
                const t = e.data = e.data || {};
                (t.hProperties = t.hProperties || {})["data-line"] = String(e.position.start.line - o.position.start.line);
            });
            t.children[0] = o;
            const html = ((e, t)=>{
                t = t || {};
                t.allowDangerousHtml = true;
                t.handlers = pr;
                const n = ir(e, t);
                for(let r = 0, i = hr.transformers; r < i.length; r++){
                    i[r](n, "");
                }
                return A()(n, {
                    allowDangerousHtml: true
                });
            })(t, n);
            sections.push({
                html,
                pos: kr(o.position),
                level
            });
        };
        for(let a = 0; a < t_children.length; a++){
            s(a);
        }
        return {
            sections,
            frontmatter
        };
    }
    function Sr(e) {
        self.postMessage(e);
    }
    self.onmessage = (e)=>{
        try {
            const t = e.data;
            if (t.hasOwnProperty("metadataCache")) {
                return void ((e)=>{
                    if (!e) {
                        return void Sr({});
                    }
                    Sr(((e, t)=>{
                        const n = {
                            links: [],
                            embeds: [],
                            tags: [],
                            headings: [],
                            footnotes: [],
                            footnoteRefs: [],
                            referenceLinks: [],
                            sections: [],
                            listItems: [],
                            blocks: {}
                        };
                        const r = dr(e);
                        const i = r.children[0];
                        if (i && i.type === "yaml") {
                            const o = mr(r);
                            if (o) {
                                n.frontmatter = o;
                                n.frontmatterPosition = kr(i.position);
                                n.frontmatterLinks = xr(o);
                            }
                        }
                        for (const l of r.children){
                            const c = kr(l.position);
                            const u = {
                                type: l.type,
                                position: c
                            };
                            const f = l.id;
                            if (f && typeof f === "string") {
                                u.id = f;
                                n.blocks[f.toLowerCase()] = {
                                    position: c,
                                    id: f
                                };
                            }
                            n.sections.push(u);
                        }
                        h(r, [
                            "heading",
                            "ilink",
                            "iembed",
                            "tag",
                            "listItem",
                            "fnRef",
                            "footnoteDefinition",
                            "definition"
                        ], (r, i, o)=>{
                            if (r.type === "fnRef") {
                                const l = r.data?.contentPosition;
                                if (l) {
                                    n.footnotes.push({
                                        position: kr(l),
                                        id: r.identifier || ""
                                    });
                                } else {
                                    n.footnoteRefs.push({
                                        position: kr(r.position),
                                        id: r.identifier || ""
                                    });
                                }
                            } else if (r.type === "footnoteDefinition") {
                                n.footnotes.push({
                                    position: kr(r.position),
                                    id: r.identifier || ""
                                });
                            } else if (r.type === "definition" && r.url) {
                                var c = r.label || r.identifier;
                                n.referenceLinks.push({
                                    position: kr(r.position),
                                    id: c || "",
                                    link: r.url || ""
                                });
                            } else if (r.type === "heading" && o.type === "root") {
                                const heading = p(e, r);
                                n.headings.push({
                                    position: kr(r.position),
                                    heading,
                                    level: r.depth || 1
                                });
                            } else if (r.type === "ilink") {
                                var f = e.substring(r.position.start.offset, r.position.end.offset);
                                var h = r.href || "";
                                if (!(displayText = r.title || "") && r.converted) {
                                    displayText = vr(r);
                                }
                                var d = {
                                    position: kr(r.position),
                                    link: h,
                                    original: f,
                                    displayText
                                };
                                t && delete d.original;
                                n.links.push(d);
                            } else if (r.type === "iembed") {
                                f = e.substring(r.position.start.offset, r.position.end.offset);
                                h = r.href || "";
                                var displayText = r.title || "";
                                d = {
                                    position: kr(r.position),
                                    link: h,
                                    original: f,
                                    displayText
                                };
                                t && delete d.original;
                                n.embeds.push(d);
                            } else if (r.type === "tag") {
                                const tag = r.tag || "";
                                n.tags.push({
                                    position: kr(r.position),
                                    tag
                                });
                            } else if (r.type === "listItem") {
                                if (r.synthetic) {
                                    if (r.data?.isInline) {
                                        return;
                                    }
                                    return "skip";
                                }
                                const y = kr(r.position);
                                const v = r.children;
                                if (v && v.length > 1) {
                                    for(let b = v.length - 1; b >= 0; b--){
                                        const k = v[b];
                                        if (k.type !== "list") {
                                            y.end = br(k.position.end);
                                            break;
                                        }
                                        k.listParentPosition = r.position;
                                    }
                                }
                                let parent = 0;
                                o.type === "list" && (o.listParentPosition ? parent = o.listParentPosition.start.line - 1 : (parent = -(o.position.start.line - 1)) == 0 && (parent = -1));
                                const x = {
                                    position: y,
                                    parent
                                };
                                const A = r.checklist;
                                if (typeof A === "string") {
                                    x.task = A;
                                }
                                if ((c = r.id) && typeof c === "string") {
                                    x.id = c;
                                    n.blocks[c.toLowerCase()] = {
                                        position: y,
                                        id: c
                                    };
                                }
                                n.listItems.push(x);
                            }
                        });
                        n.links.length === 0 && delete n.links;
                        n.embeds.length === 0 && delete n.embeds;
                        n.tags.length === 0 && delete n.tags;
                        n.headings.length === 0 && delete n.headings;
                        n.footnotes.length === 0 && delete n.footnotes;
                        n.footnoteRefs.length === 0 && delete n.footnoteRefs;
                        n.referenceLinks.length === 0 && delete n.referenceLinks;
                        (n.sections.length === 0 || t) && delete n.sections;
                        n.listItems.length === 0 && delete n.listItems;
                        Object.keys(n.blocks).length === 0 && delete n.blocks;
                        return n;
                    })((new TextDecoder).decode(e)));
                })(t.metadataCache);
            }
            if (t.hasOwnProperty("parseSections")) {
                n = t.parseSections;
                r = t.options;
                ur.globalOptions = r || {};
                return void Sr(Ar(n));
            }
        } catch (error) {
            console.error("AppWorker exception", error);
        }
        var n;
        var r;
        Sr(null);
    };
})();
