import { ot } from "./chunk_Wt.js";
import { Kt } from "./chunk_Mo.js";
import co from "child_process";
import m from "fs";
import Ie from "net";
import ge from "os";
import F from "path";
import po from "url";
import ho from "util";
import l from "electron";
import eo from "crypto";
import to from "original-fs";
const hasOwnProperty = Object.prototype.hasOwnProperty;
const Do = (n, e, a, u)=>{
    if (e && typeof e === "object" || typeof e === "function") {
        for (let p of Object.getOwnPropertyNames(e)){
            if (!hasOwnProperty.call(n, p) && p !== a) {
                Object.defineProperty(n, p, {
                    get: ()=>e[p],
                    enumerable: !(u = Object.getOwnPropertyDescriptor(e, p)) || u.enumerable
                });
            }
        }
    }
    return n;
};
const ue = (n, e, a)=>{
    a = n != null ? Object.create(Object.getPrototypeOf(n)) : {};
    return Do(e || !n || !n.__esModule ? Object.defineProperty(a, "default", {
        value: n,
        enumerable: true
    }) : a, n);
};
function Et(n, e = false) {
    if (Array.isArray(n)) {
        let a = n;
        if (e) {
            a = a.filter((u)=>u != null);
        }
        return a.every((u)=>typeof u === "string");
    }
    return false;
}
function _e(n, e) {
    if (n.length <= e) {
        return n;
    }
    return `${n.slice(0, e - 1).trim()}…`;
}
function Nt(n, e) {
    let a = n.indexOf(e);
    if (a === -1) {
        return [
            n,
            null
        ];
    }
    return [
        n.substr(0, a),
        n.substr(a + e.length)
    ];
}
const tt = {
    plugins: false,
    themes: false,
    snippets: false,
    sync: false,
    publish: false,
    webViewer: false,
    devTools: false,
    insider: false
};
const Bt = {
    plugins: true,
    themes: true,
    snippets: true,
    sync: true,
    publish: true,
    webViewer: true,
    devTools: true,
    insider: true
};
function ke(n) {
    return n === true;
}
function Mt(n) {
    if (n === true) {
        return true;
    }
    if (!Et(n) || n.length === 0) {
        return false;
    }
    return n;
}
function Fo(n) {
    let e = n !== null && typeof n === "object" && !Array.isArray(n) ? n : {};
    return {
        plugins: Mt(e.plugins),
        themes: Mt(e.themes),
        snippets: ke(e.snippets),
        sync: ke(e.sync),
        publish: ke(e.publish),
        webViewer: ke(e.webViewer),
        devTools: ke(e.devTools),
        insider: ke(e.insider)
    };
}
function Vt(n) {
    try {
        return Fo(JSON.parse(n));
    } catch (e) {
        return tt;
    }
}
function Ut(n, e) {
    for (let a of e){
        let u = a.workArea;
        if (n.x < u.x + u.width - 2 && n.x + n.width > u.x + 2 && n.y < u.y + u.height - 2 && n.y + n.height > u.y + 2) {
            return true;
        }
    }
    return false;
}
class Re {
    constructor(){
        this.rawRules = [];
        this.rules = [];
    }
    addList(e) {
        for (let a of e.split(`
`)){
            this.add(a);
        }
    }
    add(e) {
        this.rawRules.push(e);
        e = e.trim();
        e = e.replace(/[\r\n]/g, "");
        if (e.length <= 3 || e[0] === "!") {
            return;
        }
        let a = {
            hasStart: false,
            hasEnd: false,
            rule: e,
            text: e,
            domain: false,
            items: []
        };
        if (e.indexOf("##") >= 0) {
            return;
        }
        if (e.indexOf("@@") === 0) {
            return;
        }
        if (e[0] === "|" && e[1] === "|") {
            a.domain = true;
            let g = e.slice(2);
            a.text = _t(g);
        } else {
            if (e[0] === "|") {
                a.hasStart = true;
                a.text = e.slice(1);
            } else if (e[e.length - 1] === "|") {
                a.hasEnd = true;
                a.text = e.slice(0, -1);
            }
        }
        let u = a.text.lastIndexOf("$");
        if (u >= 0) {
            a.text = a.text.slice(0, u);
            return;
        }
        if (a.text[0] === "/" && a.text[a.text.length - 1] === "/" || a.text.length <= 3) {
            return;
        }
        let p = a.text.split(/\*+/).filter((g)=>g);
        for (const S of p){
            let T = S.split("^");
            if (T.length > 0) {
                for(let A = 0; A < T.length; A++){
                    let N = T[A];
                    if (N === "") {
                        continue;
                    }
                    let O = T[A - 1];
                    let M = T[A + 1];
                    a.items.push({
                        text: N,
                        before: O !== undefined,
                        after: M !== undefined
                    });
                }
            } else {
                a.items.push({
                    text: S,
                    before: false,
                    after: false
                });
            }
        }
        this.rules.push(a);
    }
    clearRules() {
        this.rules = [];
        this.rawRules = [];
    }
    matches(e) {
        let a = {};
        for(let u = 0; u < this.rules.length; u++){
            let rule = this.rules[u];
            if (xo(rule, e, a)) {
                return true;
            }
        }
        return false;
    }
}
function xo(rule, e, a) {
    let n_items = rule.items;
    rule.domain && (a.domainUrl ? e = a.domainUrl : (e = _t(e), a.domainUrl = e));
    let p = -1;
    for(let g = 0; g < n_items.length; g++){
        let item = n_items[g];
        let T = e.indexOf(item.text, p + 1);
        if (T <= p || (p = T, rule.hasStart && g === 0 && T !== 0)) {
            return false;
        }
        if (rule.hasEnd && g === n_items.length - 1) {
            let A = e.length - item.text.length;
            if (T !== A) {
                return false;
            }
        }
        if (item.before && !Ht(e[p - 1])) {
            return false;
        }
        if (item.after) {
            let A = p + item.text.length;
            if (e[A] !== undefined && !Ht(e[A])) {
                return false;
            }
        }
    }
    return true;
}
function Ht(n) {
    return n === "/" || n === ":" || n === "?" || n === "=" || n === "&";
}
function _t(n) {
    if (n.indexOf("https://") === 0) {
        n = n.slice(8);
    }
    if (n.indexOf("http://") === 0) {
        n = n.slice(7);
    }
    if (n.indexOf("www.") === 0) {
        n = n.slice(4);
    }
    return n;
}
const P = {
    reset: "\x1B[0m",
    bold: "\x1B[1m",
    faint: "\x1B[2m",
    muted: "\x1B[38;5;102m",
    green: "\x1B[32m",
    yellow: "\x1B[33m",
    blue: "\x1B[34m",
    purple: "\x1B[38;5;135m",
    cyan: "\x1B[36m",
    red: "\x1B[31m",
    clearLine: "\x1B[2K\r"
};
const De = 10;
const Ao = 54;
function Po(n) {
    return `       \u2597\u2584\u259F\u2588\u2588
       \u2584\u2588\u2588\u2588\u2588\u2588\u259B \u2588\u2584
      \u2590\u2588\u2588\u2588\u2588\u2588\u259B \u259F\u2588\u2588\u2588
      \u2590\u2588\u2588\u2588\u2588\u259B \u259F\u2588\u2588\u2588\u2588\u258C
     \u2597 \u259C\u2588\u2588\u2588\u258E\u2590\u2588\u2588\u2588\u2588\u2588\u258C
    \u2597\u2588\u2599 \u259C\u2588\u2588\u258E\u2590\u2588\u2588\u2588\u2588\u2588\u2588
   \u2597\u2588\u2588\u2588\u2599 \u259C\u2588\u2599 \u259C\u2588\u2588\u2588\u2588\u2588\u2599
  \u2597\u2588\u2588\u2588\u2588\u2588\u2599 \u2584\u2584\u2584\u2584\u2583\u2594\u2580\u2588\u2588\u2588\u2599
  \u259D\u2588\u2588\u2588\u2588\u2588\u2588 \u2588\u2588\u2588\u2588\u2588\u2588\u2584 \u259C\u2588\u2598
   \u2580\u2588\u2588\u2588\u2588\u259B \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2599 \u2598
     \u2580\u2588\u259B \u259F\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u258C  Obsidian ${n}
        \u259D\u2580\u2580\u2580\u2580\u2588\u2588\u2588\u2588\u2580`;
}
function Ro(n) {
    let e = n.toString();
    if (e === "\x1B[A") {
        return {
            name: "up"
        };
    }
    if (e === "\x1B[B") {
        return {
            name: "down"
        };
    }
    if (e === "\x1B[C") {
        return {
            name: "right"
        };
    }
    if (e === "\x1B[D") {
        return {
            name: "left"
        };
    }
    if (e === "\x1B[3~") {
        return {
            name: "delete"
        };
    }
    if (e === "\x1B[Z") {
        return {
            name: "shift-tab"
        };
    }
    if (e === "\r") {
        return {
            name: "return"
        };
    }
    if (e === "	") {
        return {
            name: "tab"
        };
    }
    if (e === "\x7F" || e === "\b") {
        return {
            name: "backspace"
        };
    }
    if (e === "") {
        return {
            name: "a",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "b",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "c",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "d",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "e",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "f",
            ctrl: true
        };
    }
    if (e === "\v") {
        return {
            name: "k",
            ctrl: true
        };
    }
    if (e === "\f") {
        return {
            name: "l",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "n",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "p",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "r",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "u",
            ctrl: true
        };
    }
    if (e === "") {
        return {
            name: "w",
            ctrl: true
        };
    }
    if (e === "\x1Bb") {
        return {
            name: "b",
            alt: true
        };
    }
    if (e === "\x1Bf") {
        return {
            name: "f",
            alt: true
        };
    }
    if (e === "\x1B\x7F" || e === "\x1B\b") {
        return {
            name: "backspace",
            alt: true
        };
    }
    if (e === "\x1B" || e === "\x1B\x1B" || e === "\x1B[") {
        return {
            name: "escape"
        };
    }
    return {
        name: e
    };
}
function Lo(n) {
    let e = [];
    let a = "";
    let u = null;
    let p = false;
    for (let g of n){
        if (p) {
            a += g;
            p = false;
            continue;
        }
        if (g === "\\") {
            p = true;
            continue;
        }
        if (u) {
            if (g === u) {
                u = null;
            } else {
                a += g;
            }
            continue;
        }
        if (g === '"' || g === "'") {
            u = g;
            continue;
        }
        if (g === " " || g === "	") {
            if (a) {
                e.push(a);
                a = "";
            }
            continue;
        }
        a += g;
    }
    if (a) {
        e.push(a);
    }
    return e;
}
function Io(usage) {
    if (!usage) {
        return [];
    }
    let e = [];
    let a = Array.from(usage.matchAll(/\[?(\w+(?:=(?:<[^>]+>)?)?)\]?/g));
    for (let u of a){
        let p = u[1];
        if (!p.startsWith("<")) {
            if (p.includes("=")) {
                p = p.replace(/<[^>]+>/, "");
            }
            e.push(p);
        }
    }
    return e;
}
class nt {
    constructor(e, a){
        this.currentVaultName = "";
        this.inputBuffer = "";
        this.cursorPos = 0;
        this.history = [];
        this.historyIndex = -1;
        this.isProcessing = false;
        this.inputBeforeAutocomplete = "";
        this.suggestions = [];
        this.suggestionIndex = -1;
        this.suggestionWindowStart = 0;
        this.suggestionLines = 0;
        this.isSearchMode = false;
        this.searchQuery = "";
        this.searchMatchIndex = 0;
        this.searchMatches = [];
        this.inputBeforeSearch = "";
        this.getCompletions = ()=>[];
        this.maxCommandLen = 0;
        this.totalLines = 2 + De + 2;
        this.socket = e;
        this.currentVaultId = a;
    }
    async initCompletions(e) {
        this.currentVaultName = e.getNameForVault(this.currentVaultId) || "";
        let a = {};
        let u = [];
        let p = [];
        let g = [];
        try {
            let v = await e.executeCliRequest(this.currentVaultId, [
                "__completions"
            ]);
            if (v && v.startsWith("{")) {
                a = JSON.parse(v);
            }
        } catch (v) {}
        try {
            u = (await e.executeCliRequest(this.currentVaultId, [
                "vaults"
            ])).split(`
`).filter((V)=>V.trim());
        } catch (v) {}
        try {
            let v = await e.executeCliRequest(this.currentVaultId, [
                "__files",
                "limit=1000"
            ]);
            if (v && v.startsWith("[")) {
                p = JSON.parse(v);
            }
        } catch (v) {}
        try {
            let v = await e.executeCliRequest(this.currentVaultId, [
                "__commands"
            ]);
            if (v && v.startsWith("[")) {
                g = JSON.parse(v);
            }
        } catch (v) {}
        let S = {};
        let T = {};
        let A = {};
        let N = {};
        let O = {};
        for (let [v, V] of Object.entries(a)){
            O[v] = V.description;
            if (V.flags) {
                let Z = [];
                let ne = {};
                let J = {};
                let X = {};
                for (let [ae, ee] of Object.entries(V.flags)){
                    let ce = ee.value ? `${ae}=` : ae;
                    Z.push(ce);
                    ne[ce] = ee.description;
                    if (ee.value) {
                        X[ae] = ee.value;
                        if (ee.value.includes("|")) {
                            J[ae] = ee.value.split("|");
                        }
                    }
                }
                S[v] = Z;
                T[v] = ne;
                A[v] = J;
                N[v] = X;
            } else {
                S[v] = Io(V.usage);
            }
        }
        O.exit = "Exit the CLI";
        O.quit = "Exit the CLI";
        O["vault:open"] = "Switch to a different vault";
        let M = Object.keys(a).concat([
            "exit",
            "quit",
            "vault:open"
        ]).sort();
        this.maxCommandLen = Math.max(...M.map((v)=>v.length));
        this.getCompletions = (v)=>{
            let V = v.trim();
            let Z = V.split(/\s+/);
            let ne = v.length > 0 && v[v.length - 1] === " ";
            let J = ne ? "" : Z[Z.length - 1] || "";
            if (Z.length <= 1 && !ne) {
                let q = J.toLowerCase();
                let I = M.filter((H)=>H.toLowerCase().startsWith(q));
                let K = q.length > 0 ? M.filter((H)=>!H.toLowerCase().startsWith(q) && O[H]?.toLowerCase().includes(q)) : [];
                return [
                    ...I,
                    ...K
                ].map((H)=>({
                        text: H,
                        description: O[H]
                    }));
            }
            let X = Z[0];
            let ae = ne ? V : Z.slice(0, -1).join(" ");
            if (X === "vault:open" && Z.length <= 2) {
                return u.filter((q)=>q.toLowerCase().startsWith(J.toLowerCase())).map((q)=>({
                        text: `vault:open ${q.includes(" ") ? `"${q}"` : q}`,
                        description: "Open vault"
                    }));
            }
            let ee = S[X];
            let ce = T[X] || {};
            let Ae = A[X] || {};
            let we = N[X] || {};
            if (J.includes("=")) {
                let q = J.indexOf("=");
                let I = J.substring(0, q);
                let K = J.substring(q + 1).toLowerCase();
                let H = ne ? V : Z.slice(0, -1).join(" ");
                if (I === "file" || I === "path") {
                    let te = X.startsWith("base:") ? ".base" : null;
                    return p.filter((G)=>(!te || G.endsWith(te)) && G.toLowerCase().includes(K)).slice(0, 20).map((G)=>{
                        let fe = I === "file" && G.endsWith(".md") ? G.slice(0, -3) : G;
                        return {
                            text: H + (H ? " " : "") + I + `="${fe}"`,
                            description: ""
                        };
                    });
                }
                if (I === "folder") {
                    let te = new Set;
                    for (let G of p){
                        let fe = G.lastIndexOf("/");
                        if (fe > 0) {
                            te.add(G.substring(0, fe));
                        }
                    }
                    return Array.from(te).filter((G)=>G.toLowerCase().includes(K)).slice(0, 20).map((G)=>({
                            text: H + (H ? " " : "") + I + `="${G}"`,
                            description: ""
                        }));
                }
                if (we[I] === "<command-id>") {
                    return g.filter((ie)=>ie.id.toLowerCase().includes(K) || ie.name.toLowerCase().includes(K)).slice(0, 20).map((ie)=>({
                            text: `${H + (H ? " " : "") + I}=${ie.id}`,
                            description: ie.name
                        }));
                }
                let de = Ae[I];
                if (de) {
                    return de.filter((te)=>te.toLowerCase().startsWith(K)).map((te)=>({
                            text: `${H + (H ? " " : "") + I}=${te}`,
                            description: ce[`${I}=`]
                        }));
                }
            }
            if (ee && ee.length > 0) {
                let q = Z.slice(1).map((I)=>{
                    let K = I.indexOf("=");
                    if (K >= 0) {
                        return I.substring(0, K + 1);
                    }
                    return I;
                });
                return ee.filter((I)=>{
                    let K = I.indexOf("=") >= 0 ? I.substring(0, I.indexOf("=") + 1) : I;
                    return I.startsWith(J) && !q.includes(K);
                }).map((I)=>({
                        text: `${ae} ${I}`,
                        description: ce[I]
                    }));
            }
            return [];
        };
    }
    writeWelcome(e) {
        this.socket.write("\x1B[2J\x1B[H");
        this.socket.write(`${ge.EOL}  ${P.bold}${P.purple}${Po(e)}
${P.reset}${ge.EOL}`);
        if (this.currentVaultName) {
            this.socket.write(`  ${P.bold}${this.currentVaultName}${P.reset}${ge.EOL}`);
        }
        this.socket.write(`  ${P.faint}Tab to autocomplete, \u2191/\u2193 for history, Ctrl+C to quit${P.reset}${ge.EOL}${ge.EOL}`);
    }
    writeDivider() {
        this.socket.write(`${ge.EOL}${P.clearLine}${P.faint}${"─".repeat(Ao)}${P.reset}${ge.EOL}`);
    }
    writePrompt(e) {
        if (this.isSearchMode) {
            let a = this.searchMatches[this.searchMatchIndex] || "";
            let u = a;
            if (a && this.searchQuery) {
                let p = a.toLowerCase().indexOf(this.searchQuery.toLowerCase());
                if (p >= 0) {
                    let g = a.slice(0, p);
                    let S = a.slice(p, p + this.searchQuery.length);
                    let T = a.slice(p + this.searchQuery.length);
                    u = `${g}${P.yellow}${S}${P.reset}${T}`;
                }
            }
            this.socket.write(`${P.clearLine}${P.purple}>${P.reset} ${u || e}`);
            this.socket.write(`${ge.EOL}${P.clearLine}${P.purple}search:${P.reset} ${this.searchQuery}${this.searchMatches.length === 0 && this.searchQuery ? `${P.faint} (no match)${P.reset}` : ""}`);
        } else {
            this.socket.write(`${P.clearLine}${P.purple}>${P.reset} ${e}`);
        }
    }
    writeSuggestions() {
        let { suggestions, suggestionIndex, suggestionWindowStart, maxCommandLen } = this;
        suggestionIndex >= 0 && (suggestionIndex < suggestionWindowStart ? this.suggestionWindowStart = suggestionIndex : suggestionIndex >= suggestionWindowStart + De && (this.suggestionWindowStart = suggestionIndex - De + 1));
        let g = Math.min(this.suggestionWindowStart + De, suggestions.length);
        let S = Math.max(maxCommandLen, ...suggestions.map((A)=>A.text.length));
        for(let A = 0; A < De; A++){
            this.socket.write(ge.EOL);
            let N = this.suggestionWindowStart + A;
            if (N < suggestions.length) {
                let { text, description } = suggestions[N];
                let v = description ? text.padEnd(S + 2) : text;
                let V = description ? `${P.faint}${description}${P.reset}` : "";
                if (N === suggestionIndex) {
                    this.socket.write(`  ${P.bold}${P.purple}> ${v}${P.reset}${V}`);
                } else {
                    this.socket.write(`    ${P.muted}${v}${P.reset}${V}`);
                }
            }
            this.socket.write("\x1B[K");
        }
        let T = suggestions.length - g;
        this.socket.write(ge.EOL);
        if (T > 0) {
            this.socket.write(`    ${P.faint}${T} more${P.reset}`);
        }
        this.socket.write("\x1B[K");
        this.socket.write(`${ge.EOL}[K`);
        this.suggestionLines = De + 2;
    }
    writeOutput(e, a) {
        let u = a ? `${a}${e}${P.reset}` : e;
        this.socket.write(`${ge.EOL}${ge.EOL}${u}${ge.EOL}`);
    }
    clearSuggestionDisplay() {
        if (this.suggestionLines > 0) {
            for(let e = 0; e < this.suggestionLines; e++){
                this.socket.write("\x1B[B");
            }
            for(let e = 0; e < this.suggestionLines; e++){
                this.socket.write("\x1B[2K\x1B[A");
            }
            this.suggestionLines = 0;
        }
    }
    reserveSpace() {
        for(let e = 0; e < this.totalLines; e++){
            this.socket.write(ge.EOL);
        }
        this.socket.write(`\x1B[${this.totalLines}A`);
    }
    moveCursorLeft() {
        this.socket.write("\x1B[D");
    }
    moveCursorRight() {
        this.socket.write("\x1B[C");
    }
    positionCursor() {
        let e = this.isSearchMode ? 8 + this.searchQuery.length : 2 + this.cursorPos;
        let a = this.isSearchMode ? this.suggestionLines : this.suggestionLines;
        if (a > 0) {
            this.socket.write(`\x1B[${a}A`);
        }
        this.socket.write(`\r\x1B[${e}C`);
    }
    clearAndEnd() {
        this.socket.write(ge.EOL);
        this.socket.end();
    }
    prepareForOutput() {
        this.socket.write("\x1B[A\x1B[2K\x1B[A\x1B[2K");
        this.socket.write(ge.EOL + ge.EOL);
    }
    clearSuggestions() {
        this.clearSuggestionDisplay();
        this.suggestions = [];
        this.suggestionIndex = -1;
        this.suggestionWindowStart = 0;
    }
    updateSuggestions() {
        this.suggestions = this.getCompletions(this.inputBuffer);
        this.suggestionIndex = -1;
        this.suggestionWindowStart = 0;
        this.clearSuggestionDisplay();
        this.writePrompt(this.inputBuffer);
        this.writeSuggestions();
        this.positionCursor();
    }
    updateSearchMatches() {
        let e = this.searchQuery.toLowerCase();
        this.searchMatches = this.history.filter((a)=>a.toLowerCase().includes(e));
        this.searchMatchIndex = 0;
    }
    redraw() {
        if (this.isSearchMode) {
            this.socket.write("\x1B[A\x1B[2K\r");
            this.writePrompt(this.inputBuffer);
            this.socket.write(`\r\x1B[${8 + this.searchQuery.length}C`);
        } else {
            this.clearSuggestionDisplay();
            this.writePrompt(this.inputBuffer);
            this.writeSuggestions();
            this.positionCursor();
        }
    }
    resetPrompt() {
        this.inputBuffer = "";
        this.cursorPos = 0;
        this.historyIndex = -1;
        this.reserveSpace();
        this.writeDivider();
        this.updateSuggestions();
    }
    handleKeyInput(e) {
        if (e.ctrl && (e.name === "c" || e.name === "d")) {
            this.clearSuggestionDisplay();
            this.suggestions = [];
            this.suggestionIndex = -1;
            this.suggestionWindowStart = 0;
            return {
                type: "exit"
            };
        }
        if (e.ctrl && e.name === "l") {
            this.socket.write("\x1B[2J\x1B[H");
            this.reserveSpace();
            this.writeDivider();
            this.redraw();
            return {
                type: "continue"
            };
        }
        if (e.ctrl && e.name === "r") {
            if (this.isSearchMode) {
                if (this.searchMatches.length > 0) {
                    this.searchMatchIndex = (this.searchMatchIndex + 1) % this.searchMatches.length;
                }
                this.redraw();
            } else {
                this.isSearchMode = true;
                this.inputBeforeSearch = this.inputBuffer;
                this.searchQuery = "";
                this.searchMatchIndex = 0;
                this.searchMatches = this.history.slice();
                this.clearSuggestionDisplay();
                this.writePrompt(this.inputBuffer);
                this.socket.write(`\r\x1B[${8 + this.searchQuery.length}C`);
            }
            return {
                type: "continue"
            };
        }
        if (this.isSearchMode) {
            if (e.name === "escape") {
                this.isSearchMode = false;
                this.inputBuffer = this.inputBeforeSearch;
                this.cursorPos = this.inputBuffer.length;
                this.socket.write("\x1B[2K\x1B[A\x1B[2K\r");
                this.updateSuggestions();
                return {
                    type: "continue"
                };
            }
            if (e.name === "return") {
                this.isSearchMode = false;
                let a = this.searchMatches[this.searchMatchIndex];
                if (a) {
                    this.inputBuffer = a.endsWith(" ") ? a : `${a} `;
                    this.cursorPos = this.inputBuffer.length;
                } else {
                    this.inputBuffer = this.inputBeforeSearch;
                    this.cursorPos = this.inputBuffer.length;
                }
                this.socket.write("\x1B[2K\x1B[A\x1B[2K\r");
                this.updateSuggestions();
                return {
                    type: "continue"
                };
            }
            if (e.name === "backspace") {
                if (this.searchQuery.length > 0) {
                    this.searchQuery = this.searchQuery.slice(0, -1);
                    this.updateSearchMatches();
                    this.redraw();
                }
                return {
                    type: "continue"
                };
            }
            if (e.name.length === 1 && !e.ctrl) {
                this.searchQuery += e.name;
                this.updateSearchMatches();
                this.redraw();
                return {
                    type: "continue"
                };
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "escape") {
            if (this.inputBeforeAutocomplete) {
                this.inputBuffer = this.inputBeforeAutocomplete;
                this.cursorPos = this.inputBuffer.length;
                this.inputBeforeAutocomplete = "";
                this.updateSuggestions();
            } else if (this.suggestionIndex >= 0) {
                this.suggestionIndex = -1;
                this.redraw();
            } else if (this.inputBuffer) {
                this.inputBuffer = "";
                this.cursorPos = 0;
                this.historyIndex = -1;
                this.updateSuggestions();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "return") {
            if (!this.inputBuffer.trim() && this.suggestionIndex < 0) {
                return {
                    type: "continue"
                };
            }
            if (this.suggestionIndex >= 0 && this.suggestions[this.suggestionIndex]) {
                let u = this.suggestions[this.suggestionIndex].text;
                if (u !== this.inputBuffer.trim() || !this.inputBuffer.endsWith(" ")) {
                    this.inputBeforeAutocomplete = this.inputBuffer;
                    this.inputBuffer = u.endsWith("=") ? u : `${u} `;
                    this.cursorPos = this.inputBuffer.length;
                    this.updateSuggestions();
                    return {
                        type: "continue"
                    };
                }
            }
            let command = this.inputBuffer.trim();
            this.clearSuggestions();
            this.prepareForOutput();
            return {
                type: "execute",
                command
            };
        }
        if (e.name === "tab") {
            if (this.suggestions.length > 0) {
                if (this.suggestionIndex < 0) {
                    this.inputBeforeAutocomplete = this.inputBuffer;
                    this.suggestionIndex = 0;
                    this.redraw();
                } else {
                    let a = this.suggestions[this.suggestionIndex].text;
                    this.inputBeforeAutocomplete = this.inputBuffer;
                    this.inputBuffer = a.endsWith("=") ? a : `${a} `;
                    this.cursorPos = this.inputBuffer.length;
                    this.updateSuggestions();
                }
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "shift-tab") {
            if (this.suggestionIndex >= 0) {
                if (this.inputBeforeAutocomplete) {
                    this.inputBuffer = this.inputBeforeAutocomplete;
                    this.cursorPos = this.inputBuffer.length;
                    this.inputBeforeAutocomplete = "";
                }
                this.suggestionIndex = -1;
                this.updateSuggestions();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "up" || e.ctrl && e.name === "p") {
            if (this.suggestionIndex >= 0) {
                this.suggestionIndex = this.suggestionIndex <= 0 ? this.suggestions.length - 1 : this.suggestionIndex - 1;
                this.redraw();
            } else if (this.history.length > 0 && this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                this.inputBuffer = this.history[this.historyIndex];
                this.cursorPos = this.inputBuffer.length;
                this.updateSuggestions();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "down" || e.ctrl && e.name === "n") {
            if (this.suggestionIndex >= 0) {
                this.suggestionIndex = (this.suggestionIndex + 1) % this.suggestions.length;
                this.redraw();
            } else if (this.historyIndex > 0) {
                this.historyIndex--;
                this.inputBuffer = this.history[this.historyIndex];
                this.cursorPos = this.inputBuffer.length;
                this.updateSuggestions();
            } else if (this.historyIndex === 0) {
                this.historyIndex = -1;
                this.inputBuffer = "";
                this.cursorPos = 0;
                this.updateSuggestions();
            } else if (this.suggestions.length > 0) {
                this.inputBeforeAutocomplete = this.inputBuffer;
                this.suggestionIndex = 0;
                this.redraw();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "backspace") {
            if (this.cursorPos > 0) {
                this.inputBuffer = this.inputBuffer.slice(0, this.cursorPos - 1) + this.inputBuffer.slice(this.cursorPos);
                this.cursorPos--;
                this.updateSuggestions();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "delete") {
            if (this.cursorPos < this.inputBuffer.length) {
                this.inputBuffer = this.inputBuffer.slice(0, this.cursorPos) + this.inputBuffer.slice(this.cursorPos + 1);
                this.updateSuggestions();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "left" || e.ctrl && e.name === "b") {
            if (this.cursorPos > 0) {
                this.cursorPos--;
                this.moveCursorLeft();
            }
            return {
                type: "continue"
            };
        }
        if (e.name === "right" || e.ctrl && e.name === "f") {
            if (this.cursorPos === this.inputBuffer.length && this.suggestions.length > 0) {
                let a = this.suggestionIndex >= 0 ? this.suggestionIndex : 0;
                let u = this.suggestions[a].text;
                this.inputBeforeAutocomplete = "";
                this.suggestionIndex = -1;
                this.inputBuffer = u.endsWith("=") ? u : `${u} `;
                this.cursorPos = this.inputBuffer.length;
                this.updateSuggestions();
            } else {
                if (this.cursorPos < this.inputBuffer.length) {
                    this.cursorPos++;
                    this.moveCursorRight();
                }
            }
            return {
                type: "continue"
            };
        }
        if (e.ctrl && e.name === "a") {
            this.cursorPos = 0;
            this.redraw();
            return {
                type: "continue"
            };
        }
        if (e.ctrl && e.name === "e") {
            this.cursorPos = this.inputBuffer.length;
            this.redraw();
            return {
                type: "continue"
            };
        }
        if (e.ctrl && e.name === "u") {
            this.inputBuffer = this.inputBuffer.slice(this.cursorPos);
            this.cursorPos = 0;
            this.updateSuggestions();
            return {
                type: "continue"
            };
        }
        if (e.ctrl && e.name === "k") {
            this.inputBuffer = this.inputBuffer.slice(0, this.cursorPos);
            this.updateSuggestions();
            return {
                type: "continue"
            };
        }
        if (e.ctrl && e.name === "w" || e.alt && e.name === "backspace") {
            if (this.cursorPos > 0) {
                let a = this.inputBuffer.slice(0, this.cursorPos);
                let u = this.inputBuffer.slice(this.cursorPos);
                let p = a.trimEnd();
                let g = p.lastIndexOf(" ");
                let S = g >= 0 ? p.slice(0, g + 1) : "";
                this.inputBuffer = S + u;
                this.cursorPos = S.length;
                this.updateSuggestions();
            }
            return {
                type: "continue"
            };
        }
        if (e.alt && e.name === "b") {
            if (this.cursorPos > 0) {
                let p = this.inputBuffer.slice(0, this.cursorPos).trimEnd().lastIndexOf(" ");
                this.cursorPos = p >= 0 ? p + 1 : 0;
                this.redraw();
            }
            return {
                type: "continue"
            };
        }
        if (e.alt && e.name === "f") {
            if (this.cursorPos < this.inputBuffer.length) {
                let u = this.inputBuffer.slice(this.cursorPos).match(/^\s*\S+/);
                if (u) {
                    this.cursorPos += u[0].length;
                } else {
                    this.cursorPos = this.inputBuffer.length;
                }
                this.redraw();
            }
            return {
                type: "continue"
            };
        }
        if (!e.ctrl && !e.alt && !e.name.startsWith("\x1B")) {
            this.inputBuffer = this.inputBuffer.slice(0, this.cursorPos) + e.name + this.inputBuffer.slice(this.cursorPos);
            this.cursorPos += e.name.length;
            this.updateSuggestions();
            return {
                type: "continue"
            };
        }
        return {
            type: "continue"
        };
    }
    async executeCommand(e, { executeCliRequest, getIdForVault, openVaultById }) {
        let M;
        if (e === "exit" || e === "quit") {
            this.clearAndEnd();
            return;
        }
        if (this.history[0] !== e) {
            this.history.unshift(e);
        }
        let S = Lo(e);
        if (S[0] === "obsidian") {
            let v = 'You are already in the Obsidian TUI. Commands can be typed directly, e.g. "help"';
            if (S.length > 1) {
                v += `
Did you mean: ${S.slice(1).join(" ")}`;
            }
            this.writeOutput(v, P.yellow);
            return;
        }
        if (S[0] === "vault:open") {
            if (!S[1]) {
                this.writeOutput("Missing vault name: vault:open <vault-name>", P.red);
                return;
            }
            let v = S[1];
            let V = getIdForVault(v);
            if (!V) {
                this.writeOutput(`Vault not found: ${v}`, P.red);
                return;
            }
            openVaultById(V);
            this.currentVaultId = V;
            this.currentVaultName = v;
            this.writeOutput(`Opened vault: ${v}`);
            return;
        }
        let T = (M = S[0]) != null && M.startsWith("vault=") ? S[0] : null;
        let A = T ? getIdForVault(T.slice(6)) : this.currentVaultId;
        let N = T ? S.slice(1) : S;
        let O = await executeCliRequest(A, N);
        if (O) {
            this.writeOutput(O);
        }
    }
}
async function zt(n, e, a) {
    let u = new nt(n, e);
    await u.initCompletions(a);
    u.writeWelcome(a.version);
    u.reserveSpace();
    u.writeDivider();
    u.updateSuggestions();
    let p = ()=>{
        n.removeListener("data", T);
        n.removeListener("error", S);
        n.removeListener("close", g);
    };
    let g = ()=>{
        p();
    };
    let S = ()=>{
        p();
        n.destroy();
    };
    let T = async (A)=>{
        if (u.isProcessing) {
            return;
        }
        let N = Ro(A);
        let O = u.handleKeyInput(N);
        if (O.type === "exit") {
            p();
            u.clearAndEnd();
            return;
        }
        if (O.type === "execute") {
            u.isProcessing = true;
            try {
                await u.executeCommand(O.command, a);
            } catch (error) {
                u.writeOutput(`Error: ${error instanceof Error ? error.message : String(error)}`, P.red);
            } finally{
                u.isProcessing = false;
            }
            if (n.destroyed) {
                p();
                return;
            }
            u.resetPrompt();
        }
    };
    n.on("data", T);
    n.on("error", S);
    n.on("close", g);
}
const it = {
    setting: {
        options: "Options",
        plugin: "Plugin",
        builtinPlugins: "Core plugins",
        actionRevealPluginInList: "Reveal in plugin list",
        pluginOptions: "Plugin options",
        folderPathExamplePlaceholder: "Example: folder 1/folder 2",
        filePathExamplePlaceholder: "Example: folder/note",
        noFilePlaceholder: "No file selected",
        msgRestartRequired: "Changing this option requires a restart to take effect.",
        msgInvalidNumber: "Invalid number",
        msgValueAtLeast: "Value must be at least {{min}}",
        msgValueAtMost: "Value must be at most {{max}}",
        msgFileNotFound: "File not found.",
        searchSettings: "Search settings...",
        noSearchResults: "No settings found.",
        searchShowMore: "{{count}} more",
        editor: {
            name: "Editor",
            sectionBehavior: "Behavior",
            sectionDisplay: "Display",
            optionSpellcheck: "Spellcheck",
            optionSpellcheckDescription: "Turn on the spellchecker.",
            spellcheckLanguages: "Spellcheck languages",
            spellcheckLanguagesDescription: "Choose the languages for the spellchecker to use.",
            spellcheckLanguagesMacDescription: "The native spellchecker will automatically detect the language being used for you on macOS.",
            spellcheckDict: "Spellcheck dictionary",
            spellcheckDictEmpty: "The spellcheck dictionary is empty.",
            optionShowInlineTitle: "Inline title",
            optionShowInlineTitleDescription: "Display the filename as an editable title inline with the file contents.",
            optionReadableLineLength: "Readable line length",
            optionReadableLineDescription: "Limit maximum line length. Less content fits onscreen, but long blocks of text are more readable.",
            optionStrictLineBreak: "Strict line breaks",
            optionStrictLineBreakDescription: "Markdown specs ignore single line breaks in reading view. Turn this off to make single line breaks visible.",
            optionPropertiesInDocument: "Properties in document",
            optionPropertiesInDocumentDescription: "Choose how properties are displayed at the top of notes. Select “source” to show properties as raw YAML.",
            optionPropertiesHidden: "Hidden",
            optionPropertiesVisible: "Visible",
            optionPropertiesSource: "Source",
            optionAutoPairBrackets: "Auto-pair brackets",
            optionAutoPairBracketsDescription: "Pair brackets and quotes automatically.",
            optionAutoPairMarkdown: "Auto-pair Markdown syntax",
            optionAutoPairMarkdownDescription: "Pair symbols automatically for bold, italic, code, and more.",
            optionSmartIndentLists: "Smart lists",
            optionSmartIndentListsDescription: "Automatically set indentation and place list items correctly.",
            optionFoldHeading: "Fold heading",
            optionFoldHeadingDescription: "Lets you fold all content under a heading.",
            optionFoldIndent: "Fold indent",
            optionFoldIndentDescription: "Lets you fold part of an indentation, such as lists.",
            optionDefaultNewTabView: "Default view for new tabs",
            optionDefaultNewTabViewDescription: "The default view that a new Markdown tab gets opened in.",
            optionDefaultNewTabViewEditing: "Editing view",
            optionDefaultNewTabViewReading: "Reading view",
            optionOpenTabInForeground: "Always focus new tabs",
            optionOpenTabInForegroundDescription: "When you open a link in a new tab, switch to it immediately.",
            optionDefaultEditingMode: "Default editing mode",
            optionDefaultEditingModeDescription: "The default editing mode a new tab will start with.",
            optionDefaultEditingModeSource: "Source mode",
            optionDefaultEditingModeLivePreview: "Live Preview",
            optionShowLineNumber: "Line numbers",
            optionShowLineNumberDescription: "Show line numbers in the gutter.",
            optionIndentationGuide: "Indentation guides",
            optionIndentationGuideDescription: "Show vertical relationship lines between list items.",
            optionUseTabs: "Indent using tabs",
            optionUseTabsDescription: "Use tabs to indent by pressing the “Tab” key. Turn this off to indent using 4 spaces.",
            optionTabSize: "Indent visual width",
            optionTabSizeDescription: "Number of spaces a tab character will render as.",
            optionRtl: "Right-to-left (RTL)",
            optionRtlDescription: "Sets the default text direction of notes to right-to-left.",
            optionMermaidAllow: "Show Mermaid diagrams in notes",
            optionMermaidAllowDescription: "Render flowcharts, sequence diagrams, and other diagrams from “mermaid” code blocks.",
            optionAutoConvertHtml: "Convert pasted HTML to Markdown",
            optionAutoConvertHtmlDescription: "Automatically convert HTML to Markdown when pasting and drag-and-drop from web pages. Use Ctrl/Cmd+Shift+V to paste HTML without converting.",
            optionVimKeyBindings: "Vim key bindings",
            optionVimKeyBindingsDescription: "Use Vim key bindings when editing.",
            optionVimKeyBindingsMobile: "On mobile devices, this setting is per-device and is not synchronized through the config file.",
            optionReindexVault: "Rebuild vault cache",
            optionReindexVaultDescription: "Rebuilding the cache could take a few seconds to a few minutes depending on the size of your vault.",
            labelReindex: "Rebuild",
            labelConfirmEnableVim: "Confirm entering Vim mode",
            labelVimWarning: "Vim mode is for efficient text editing but can be quite counter-intuitive. If you're not familiar with Vim, this option might make it look like Obsidian has stopped working.",
            labelVimTest: "To verify that you know your way around Vim, please enter the command to quit Vim without saving below:",
            labelVimYourAnswer: "Your answer",
            placeholderEnterCommand: "Enter command...",
            buttonConfirmEnableVim: "Let me enable Vim",
            msgVimModeEnabled: "Command is correct. Vim mode now enabled.",
            msgVimModeNotEnabled: "Command is incorrect. Vim mode remains disabled to protect you.",
            msgVimModePleaseEnterCommand: "Please enter the command to enable Vim mode"
        },
        file: {
            name: "Files and links",
            optionConfirmFileDeletion: "Confirm before deleting files",
            optionConfirmFileDeletionDescription: "Avoid accidentally deleting files.",
            optionTrash: "Trash",
            optionDeleteDestination: "Deleted files",
            optionDeleteDestinationDescription: "What happens to a file after you delete it.",
            optionChoiceSystemTrash: "Move to system trash",
            optionChoiceVaultTrash: "Move to Obsidian trash (.trash folder)",
            optionChoicePermanentDelete: "Permanently delete",
            optionDeleteUnlinkedAttachments: "Delete attachments when deleting files",
            optionDeleteUnlinkedAttachmentsDescription: "Automatically remove attachments linked to the deleted file if they're not used elsewhere.",
            optionChoiceAlways: "Always",
            optionChoiceAskEveryTime: "Ask each time",
            optionChoiceNever: "Never",
            optionDefaultOpenAction: "Default file to open",
            optionDefaultOpenActionDescription: "Choose which file to open when the app starts.",
            optionChoiceLastOpened: "Last opened",
            optionChoiceNewNote: "New note",
            optionChoiceSpecificFile: "Specific file",
            optionChoiceDailyNote: "Daily note",
            optionDefaultOpenFilePath: "File to open",
            optionDefaultOpenFilePathDescription: "Select a specific file to open by default.",
            optionAlwaysUpdateLinks: "Automatically update internal links",
            optionAlwaysUpdateLinksDescription: "Turn off to be prompted to update links after renaming a file.",
            optionNewNoteLocation: "Default location for new notes",
            optionNewNoteLocationDescription: "Where newly created notes are placed.",
            optionChoiceVaultRoot: "Vault folder",
            optionChoiceCurrentFolder: "Same folder as current file",
            optionChoiceSpecifiedFolder: "In the folder specified below",
            optionNewFileFolderPath: "Folder to create new notes in",
            optionNewFileFolderPathDescription: "Newly created notes will appear in this folder.",
            optionUseWikiLinks: "Use [[Wikilinks]]",
            optionUseWikiLinksDescription: "Auto-generate Wikilinks for [[links]] and ![[images]] instead of Markdown links and images. Disable this option to generate Markdown links instead.",
            optionShowUnsupportedFiles: "Show all file types",
            optionShowUnsupportedFilesDescription: "Show files with any extension even if Obsidian can't open them natively, so you can link to them and see them in File Explorer and Quick Switcher.",
            optionLinks: "Links",
            optionLinkAutocompletedFormat: "New link format",
            optionLinkAutocompletedFormatDescription: "What links to insert when auto-generating internal links.",
            optionChoiceShortestLinktext: "Shortest path when possible",
            optionChoiceRelativePath: "Path from current file",
            optionChoiceAbsolutePath: "Path from vault folder",
            optionNewAttachmentLocation: "Default location for new attachments",
            optionNewAttachmentLocationDescription: "Where newly added attachments are placed.",
            optionNewAttachmentLocationDefault: "Attachments",
            optionChoiceSubdirectory: "In subfolder under current folder",
            optionAttachmentFolderPath: "Attachment folder path",
            optionAttachmentFolderPathDescription: "Place newly created attachment files, such as images created via drag-and-drop or audio recordings, in this folder.",
            optionAttachmentSubfolderPath: "Subfolder name",
            optionAttachmentSubfolderPathDescription: "If your file is in “vault/folder”, and you set subfolder name to “attachments”, attachments will be saved to “vault/folder/attachments”.",
            optionExcludedFiles: "Excluded files",
            optionExcludedFilesDesc: "Excluded files will be hidden in Search, Graph View, and Unlinked Mentions, less noticeable in Quick Switcher and link suggestions.",
            labelAddExcludedFilter: "Add exclusion...",
            labelNoExcludedFilters: "No exclusions added.",
            labelExcludedFilesCount: "{{count}} rule",
            labelExcludedFilesCount_plural: "{{count}} rules",
            titleAddExcludedFilter: "Add exclusion",
            helpExcludedFilter: "Enter a path or a regular expression, e.g. /daily-.*/",
            messageEmptyFilter: "Filter cannot be empty",
            optionUriCallbacks: "Allow URI callbacks",
            optionUriCallbacksDesc: "Enable the use of x-callback-url through x-success or x-error when handling Obsidian URIs."
        },
        appearance: {
            name: "Appearance",
            optionBaseTheme: "Base color scheme",
            optionBaseThemeDescription: "Choose Obsidian's default color scheme.",
            aliasBaseTheme: "dark light system night mode color scheme",
            optionAccentColor: "Accent color",
            optionAccentColorDescription: "Choose the accent color used throughout the app.",
            aliasAccentColor: "highlight brand primary color",
            darkTheme: "Dark",
            lightTheme: "Light",
            systemTheme: "Adapt to system",
            optionFont: "Font",
            optionAdvanced: "Advanced",
            optionInterface: "Interface",
            optionInterfaceFont: "Interface font",
            optionInterfaceFontDescription: "Set base font for all of Obsidian.",
            optionZoomLevel: "Zoom level",
            optionZoomLevelDescription: "Controls the overall zoom level of the app.",
            optionTextFont: "Text font",
            optionTextFontDescription: "Set font for editing and reading views.",
            optionMonospaceFont: "Monospace font",
            optionMonospaceFontDescription: "Set font for places like code blocks and frontmatter.",
            labelFontCount: "{{count}} font",
            labelFontCount_plural: "{{count}} fonts",
            optionFontPlaceholder: "Enter font name...",
            labelNoCustomFontSet: "No custom font is applied right now. Add one below.",
            labelFontApplied: "The first font from this list that is available on your system will be applied.",
            msgFontNotFound: "This font is not detected on your system.",
            msgFontFound: "This font is detected on your system.",
            labelFontName: "Font name",
            optionCommunityThemes: "Community themes",
            optionCommunityThemesDescription: "Preview and use amazing themes created by the community.",
            buttonBrowseCommunityThemes: "Browse",
            optionFontSize: "Font size",
            optionFontSizeDescription: "Font size in pixels that affects editing and reading views.",
            aliasFontSize: "text size zoom",
            optionFontSizeAction: "Quick font size adjustment",
            optionFontSizeActionDescription: "Adjust the font size using Ctrl + Scroll, or using the trackpad pinch-zoom gesture.",
            optionThemes: "Themes",
            optionManageThemesDescription: "Manage installed themes and browse community themes.",
            aliasThemes: "community browse install download",
            optionThemeButtonManage: "Manage",
            optionChoiceNone: "None",
            optionNativeMenus: "Native menus",
            optionNativeMenusDesc: "Menus throughout the app will match the operating system. They will not be affected by your theme.",
            buttonOpenThemesFolder: "Open themes folder",
            optionCssSnippets: "CSS snippets",
            optionCssSnippetsDescription: "Manage your collection of CSS files for tweaking the app's appearance.",
            labelNoCssSnippetsFound: "No CSS snippets found.",
            labelEnabledSnippetsCount: "{{count}} enabled",
            noSnippetDescription: "CSS snippets let you customize the appearance of Obsidian. Place CSS files in “{{path}}” for them to appear here.",
            buttonReloadSnippets: "Reload snippets",
            buttonOpenSnippetsFolder: "Open snippets folder",
            msgReloadedSnippets: "Reloaded CSS snippets.",
            placeholderSearchSnippet: "Search snippets...",
            labelInstalledThemes: "Installed themes",
            labelScreenshotUnavailable: "Screenshot unavailable",
            labelDefaultTheme: "Default",
            tooltipClickToEnlarge: "Click to enlarge",
            buttonUpdate: "Update",
            labelCurrentlyActive: "Active",
            optionFrameStyle: "Window frame style",
            optionFrameDescription: "Determines the styling of the title bar of Obsidian windows. Requires a full restart to take effect.",
            optionFrameHidden: "Hidden (default)",
            optionFrameObsidian: "Obsidian frame",
            optionFrameNative: "Native frame",
            optionCustomIcon: "Custom app icon",
            optionCustomIconDesc: "Set a custom icon for the app",
            buttonChooseCustomIcon: "Choose custom icon",
            optionConfigureRibbon: "Ribbon menu configuration",
            optionConfigureRibbonDesc: "Configure what commands appear in the ribbon menu.",
            optionMobileQuickRibbonItem: "Quick access ribbon item",
            optionMobileQuickRibbonItemDesc: "Choose the behavior of tapping the ribbon button in the navigation menu. By default, this will open a menu showing all your ribbon items.",
            optionMobileQuickRibbonDefault: "Open ribbon menu",
            buttonConfigure: "Configure",
            optionShowRibbon: "Show ribbon",
            optionShowRibbonDesc: "Display vertical toolbar on the side of the window.",
            labelAdditionalRibbonItems: "Other ribbon items",
            labelModalConfiguration: "Ribbon menu",
            labelModalConfigurationDesc: "Choose what items you want to be active in the ribbon. Drag and drop to change the order.",
            optionShowViewHeader: "Show tab title bar",
            optionShowViewHeaderDesc: "Display the header at the top of every tab.",
            optionFloatingNavigation: "Floating navigation",
            optionFloatingNavigationDesc: "Navigation buttons float over the content instead of being anchored.",
            optionSlidingSidebar: "Sliding sidebars",
            optionSlidingSidebarDesc: "Sidebars slide to the side of the content instead of floating above.",
            optionAutoFullScreen: "Full screen",
            optionAutoFullScreenDesc: "Automatically hide interface elements while reading.",
            msgUpdatesFound: "Found {{count}} theme to update.",
            msgUpdatesFound_plural: "Found {{count}} themes to update.",
            buttonCheckForUpdates: "Check for updates",
            buttonViewUpdates: "View updates",
            buttonUpdateAllThemes: "Update all",
            labelCurrentThemes: "Current community themes",
            labelCurrentlyInstalled: "You currently have {{count}} theme installed.",
            labelCurrentlyInstalled_plural: "You currently have {{count}} themes installed.",
            optionOpenSettingsInWindow: "Open settings in new window",
            optionOpenSettingsInWindowDescription: "Open settings in its own window instead of embedded in the app."
        },
        interface: {
            name: "Interface",
            optionMobile: "Mobile",
            optionAdvanced: "Advanced"
        },
        hotkeys: {
            name: "Hotkeys",
            optionSearch: "Search hotkeys",
            optionSearchDesc: "Showing {{count}} hotkey. ",
            optionSearchDesc_plural: "Showing {{count}} hotkeys. ",
            promptFilter: "Filter...",
            tooltipDeleteHotkey: "Delete hotkey",
            labelWaitingForHotkeyPress: "Press hotkey...",
            labelShowAll: "All",
            labelShowConflicts: "Conflicts",
            labelShowUnassigned: "Unassigned",
            labelShowAssigned: "Assigned",
            labelShowUserAssigned: "Assigned by me",
            labelNoResultsFound: "No results found.",
            tooltipRestoreDefault: "Restore default",
            tooltipCustomizeCommand: "Customize this command",
            tooltipHotkeySingleConflict: "This hotkey conflicts with “{{command}}”",
            tooltipHotkeyMultipleConflicts: "This hotkey conflicts with {{count}} other commands",
            labelBlankHotkey: "Blank"
        },
        keychain: {
            name: "Keychain",
            secrets: "Secrets",
            actionAddSecret: "Add secret",
            actionEditSecret: "Edit secret",
            actionShowSecretValue: "Show secret",
            actionHideSecretValue: "Hide secret",
            labelSecretId: "ID",
            labelSecretValue: "Secret",
            placeholderSecretId: "secret-name",
            optionSecretIdDescription: "Lowercase letters, numbers and dashes only.",
            optionSecretValueDescription: "Enter your secret.",
            msgNeverAccessed: "Never accessed",
            msgErrorUpdateSecret: "Failed to update secret.",
            msgErrorAddSecret: "Failed to add secret.",
            msgErrorSecretIdExists: "A secret with this ID already exists.",
            msgErrorSecretValueEmpty: "Secret value cannot be empty.",
            msgErrorSecretIdInvalid: "Secret ID is invalid. Use only lowercase letters, numbers and dashes. 64 characters max.",
            keychainEmptyState: "No secrets have been added. Secrets are used to store information like API keys and passwords that plugins can use.",
            labelSelectSecret: "Select secret",
            placeholderSearchSecret: "Find secret...",
            buttonAddSecret: "Add secret...",
            buttonLink: "Link...",
            msgSecretsNotEncrypted: "Secrets are stored without encryption because no secret store is available on this system.",
            msgSecretsNotEncryptedShort: "Secrets are not encrypted",
            buttonDismissWarning: "Don't show again",
            labelEncryptionNotAvailable: "Encryption not available",
            msgEncryptionProvidedByOS: "Encryption is provided by your operating system's secret store. Without a secret store, your secrets will be stored without encryption.",
            msgLinuxSecretStores: "On Linux, supported secret stores include:"
        },
        about: {
            name: "General",
            labelCommercialLicense: "Commercial license",
            labelLicenseKey: "License key",
            licenseKeyPlaceholder: "Your license key...",
            labelActivateLicense: "Activate license",
            buttonActivate: "Activate",
            labelUnknownVersion: "Unknown",
            labelVersion: "Version {{version}}",
            labelInstallVersion: "Installer version: {{version}}",
            labelReadChangelog: "Read the changelog.",
            labelManualUpdateRequired: "To support the latest features and to receive the latest security patches, Obsidian needs a major installer update. You need to manually download and reinstall Obsidian.",
            labelNewVersionReady: "A new version is ready to be installed. ",
            labelDisabledUpdates: "Updates are disabled.",
            buttonRelaunch: "Relaunch",
            buttonCheckForUpdates: "Check for updates",
            optionAutoUpdate: "Automatic updates",
            optionAutoUpdateDescription: "Turn this off to prevent the app from checking for updates.",
            optionCheckSlowStartup: "Notify if startup takes longer than expected",
            optionCheckSlowStartupDescription: "Diagnose issues with your app by seeing what is causing the app to load slowly.",
            buttonCheckStartup: "Check now",
            optionCli: "Command line interface",
            optionCliDescription: "Allow interactions with Obsidian from the command line.",
            optionRegisterPath: "Set up CLI to work in the terminal",
            optionRegisterPathDescription: 'Register "obsidian" in PATH to enable accessing the "obsidian" command anywhere from your terminal.',
            buttonRegister: "Register",
            optionGetHelp: "Help",
            optionGetHelpDescription: "Learn how to use Obsidian and get help from the community.",
            buttonOpen: "Open",
            optionLanguage: "Language",
            optionLanguageDescription: "Change the display language.",
            optionInsiderBuild: "Receive early access versions",
            optionInsiderBuildDescription: "Auto-update to the latest early access version. These versions include new features but may be less stable.",
            optionAdvanced: "Advanced",
            optionHwAcceleration: "Hardware acceleration",
            optionHwAccelerationDescription: "Turns on Hardware Acceleration, which uses your GPU to make Obsidian smoother.",
            optionHwAccelerationWarning: "If you turn this off, app performance will be severely degraded.",
            optionConfigLocation: "Override config folder",
            optionConfigLocationDescription: "Use a different config folder than the default one. Must start with a dot.",
            optionConfigLocationWarning: "Config location must be a valid folder name that starts with a dot.",
            labelLicense: "License",
            labelYourCommercialLicenseKey: "Your commercial license key is “{{key}}”.",
            labelCommercialLicenseInfo: "Registered to “{{company}}” for {{seats}} users. Valid until {{expiry}}.",
            labelValidatingCommercialLicense: "Validating...",
            labelInvalidCommercialLicense: "License invalid: ",
            buttonRemoveCommercialLicense: "Remove",
            optionCatalyst: "Catalyst license",
            optionCatalystDesc: "You currently have the {{tier}} Catalyst license. Thanks for your support!",
            optionCatalystDescNoLicense: "You don't have a Catalyst license. Catalyst is a one-time donation that helps Obsidian remain 100% user-supported and gives you early access to new features.",
            labelApp: "App",
            labelAddOwnLanguage: "Learn how to add a new language to Obsidian."
        },
        account: {
            name: "Account",
            optionYourAccount: "Your account",
            optionYourAccountDesc: "You're currently signed in as {{name}} ({{email}}).",
            optionYourAccountDescNoLogin: "You're not logged in right now. An account is only needed for Obsidian Sync, Obsidian Publish, and early access versions.",
            buttonUpgradeCatalyst: "Upgrade",
            optionCommercialLicense: "Commercial license",
            optionCommercialLicenseDesc: "Help keep Obsidian 100% user-supported.",
            buttonPurchase: "Purchase",
            buttonLogOut: "Log out",
            labelLogIn: "Log in",
            titleLogIn: "Log in to Obsidian",
            labelSignUp: "Sign up",
            labelEmail: "Email",
            placeholderEmail: "Your email...",
            labelName: "Full name",
            labelPassword: "Password",
            placeholderPassword: "Your password...",
            labelForgotPassword: "Forgot password?",
            buttonLogin: "Log in",
            messageEmptyEmail: "Email cannot be empty.",
            messageInvalidEmail: "Email is not valid.",
            messageEmptyPassword: "Password cannot be empty.",
            messageLoginFailed: "Login failed, please double check your email and password.",
            messageSignupFailed: "Failed to sign up",
            labelNoAccount: "Don't have an account? ",
            linkSignUpNow: "Sign up now",
            labelMfaCode: "6-digit 2FA code",
            mfaWrongFormat: "The 2FA authenticator code must be 6 digits.",
            mfaVerificationFailed: "2FA code is incorrect, please double check your authenticator app."
        },
        corePlugin: {
            pluginList: "Plugin list",
            optionSearchPlugin: "Search core plugins",
            optionSearchPluginDescription: "Filter plugins by name or description.",
            placeholderSearchPlugin: "Search plugins..."
        },
        thirdPartyPlugin: {
            name: "Community plugins",
            optionRestrictedMode: "Restricted mode",
            optionRestrictedModeDescription: "Turn on Restricted mode to use the app without community plugins.",
            buttonTurnOn: "Turn on and reload",
            optionAutomaticUpdateCheck: "Automatically check for plugin updates",
            optionAutomaticUpdateCheckDesc: "Periodically check for plugin updates.",
            optionBrowseCommunityPlugins: "Community plugins",
            optionBrowseCommunityPluginsDescription: "Browse and install community plugins made by the community.",
            buttonBrowse: "Browse",
            labelExitRestrictedMode: "Exit Restricted mode",
            labelExitRestrictedModeDescription_1: "Community plugins, like any other software you install, could potentially cause data integrity and security issues.",
            labelExitRestrictedModeDescription_2: "Plugin security is important to us. Here's what we do:",
            labelExitRestrictedModeDescription_3: "Despite our efforts, there is still a small chance that a community plugin might misbehave.",
            labelCodeReview: "Code review",
            labelCodeReviewDesc: "Plugins in the official community directory are automatically reviewed after every update.",
            labelOpenSource: "Open source",
            labelOpenSourceDesc: "Most plugins are open source on GitHub, so you can inspect the code yourself.",
            labelPeerAudit: "Peer audit",
            labelPeerAuditDesc: "We have a large community of developers who watch out for each other.",
            labelReportMechanism: "Report mechanism",
            labelReportMechanismDesc: "We follow up and remove faulty plugins upon user report.",
            labelLearnMore: "Learn more about plugin security",
            labelAllowCommunityPlugins: "Allow community plugins",
            labelEnableCommunityPluginsDesc: "Plugins can execute arbitrary code on your device. We recommend backing up your data before enabling them.",
            labelReenablePlugins: "Re-enable installed plugins",
            labelReenablePluginsDesc: "Restore {{count}} previously installed plugin.",
            labelReenablePluginsDesc_plural: "Restore {{count}} previously installed plugins.",
            tooltipDebugInstalledPlugins: "Show plugin info",
            titleEnabledPluginsDebug: "Enabled plugins",
            descEnabledPluginsDebug: "These plugins will be enabled when leaving Restricted Mode.",
            labelTrustAuthor: "Do you trust the author of this vault?",
            labelTrustAuthorDescription_1: "You're opening this vault for the first time, and it comes with some plugins.",
            labelTrustAuthorDescription_2: "If you obtained this vault from someone else, please note that plugins of unknown origin might pose security risks.",
            labelTrustAuthorDescription_3: "If you do not fully trust the author of this vault, we recommend staying in Restricted Mode, so the plugins in this vault do not run.",
            buttonEnablePlugins: "Trust author and enable plugins",
            buttonDontTrustAuthor: "Browse vault in Restricted Mode",
            placeholderCommunityPlugins: "Search community plugins...",
            msgFailedLoadPlugins: "Failed to load community plugins.",
            labelInstalled: "Installed",
            buttonInstall: "Install",
            buttonEnable: "Enable",
            buttonDisable: "Disable",
            buttonCopyShareLink: "Copy share link",
            actionViewDetails: "View details",
            actionOpenCommunityPage: "Open community page",
            actionSettings: "Settings",
            buttonDonate: "Donate",
            labelNoResultsFound: "No results found.",
            labelNoRecentFilesFound: "No recent files found. Type to search...",
            msgFailedToLoadManifest: "Failed to load plugin manifest.",
            labelVersion: "Version: {{version}}",
            labelCurrentlyInstalledVersion: " (currently installed: {{version}})",
            labelByAuthor: "By ",
            labelRepository: "Repository: ",
            labelLastUpdate: "Last update: ",
            tooltipViewLastUpdate: "View the latest update",
            labelUnsupported: "This plugin does not support your device.",
            buttonUpdate: "Update",
            labelNoReadme: "This plugin did not provide a README file.",
            msgInstallingPlugin: "Installing plugin “{{name}}”...",
            msgFailedToInstallPlugin: "Failed to install plugin “{{name}}”.",
            msgSuccessfullyInstalledPlugin: "Successfully installed plugin “{{name}}”.",
            msgFailedToUninstallPlugin: "Failed to uninstall plugin “{{id}}”.",
            msgFailedToDisablePlugin: "Failed to disable plugin “{{id}}”.",
            labelInstalledPlugins: "Installed plugins",
            buttonReloadPlugins: "Reload plugins",
            msgReloadedThirdPartyPlugins: "Reloaded third-party plugins.",
            labelUninstall: "Uninstall",
            labelUninstallPlugin: "Uninstall plugin",
            labelUninstallPluginConfirmation: "Are you sure you want to uninstall this plugin? This will delete the folder of the plugin.",
            buttonOpenPluginsFolder: "Open plugins folder",
            buttonCheckForUpdates: "Check for updates",
            buttonUpdateAllPlugins: "Update all",
            labelCurrentPlugins: "Current plugins",
            msgCheckingForUpdates: "Checking for updates...",
            labelCurrentlyInstalled: "You currently have {{count}} plugin installed.",
            labelCurrentlyInstalled_plural: "You currently have {{count}} plugins installed.",
            msgNoUpdatesFound: "No plugin updates found.",
            msgUpdatesFound: "Found {{count}} plugin to update.",
            msgUpdatesFound_plural: "Found {{count}} plugins to update.",
            msgUpdatePlugin: "Update to version {{version}}",
            optionSearchInstalledPlugin: "Search installed plugins",
            optionSearchInstalledPluginDescription: "Filter installed plugins by name or description.",
            placeholderSearchInstalledPlugin: "Search installed plugins...",
            showInstalledOnly: "Show installed only",
            labelNoInstalledPlugins: "No plugins installed.",
            labelDonateModalTitle: "Donate to support {{name}}",
            labelDonateModalText1: "Plugin developers are community volunteers who make amazing things out of passion. If you find this plugin useful, please consider funding its development.",
            labelDonateModalText2: "100% of your contribution will go to the plugin developer; Obsidian does not take a cut. The funding platform they choose might charge a fee.",
            labelDonateModalText3: "Thanks for your generous support!",
            labelSupportThisPlugin: "Support this plugin:",
            labelSearchSummary: "Showing {{pluginCount}}",
            labelByPopularity: "Most downloaded",
            labelByReleased: "Recently released",
            labelByUpdated: "Recently updated",
            labelAlphabetical: "Alphabetical",
            labelLastUpdated: "Updated {{time}}"
        },
        mobileToolbar: {
            name: "Toolbar",
            optionConfigureQuickAction: "Configure mobile Quick Action",
            optionConfigureQuickActionDescription: "Configure which command to trigger when pulling down from the top. The current command is set to “{{command}}”.",
            msgMissingQuickAction: "Action not configured",
            buttonConfigure: "Configure",
            placeholderSelectQuickAction: "Select Quick Action...",
            quickActionDisabled: "None",
            manageToolbarOptions: "Manage toolbar options",
            optionInternalLink: "Add internal link",
            optionInternalEmbed: "Add embed",
            optionTag: "Add tag",
            optionHeading: "Toggle heading",
            optionStrikethrough: "Toggle strikethrough",
            optionHighlight: "Toggle highlight",
            optionCode: "Toggle code",
            optionBlockquote: "Toggle blockquote",
            optionInlineMath: "Toggle inline math",
            optionMathBlock: "Toggle math block",
            optionMarkdownLink: "Add Markdown link",
            optionBulletList: "Toggle bullet list",
            optionNumberedList: "Toggle numbered list",
            optionIndentList: "Indent list item",
            optionUnindentList: "Unindent list item",
            optionUndo: "Undo",
            optionRedo: "Redo",
            optionMoveCaretUp: "Move caret up",
            optionMoveCaretDown: "Move caret down",
            optionMoveCaretLeft: "Move caret left",
            optionMoveCaretRight: "Move caret right",
            optionFirstLine: "Go to first line",
            optionLastLine: "Go to last line",
            optionToggleKeyboard: "Toggle keyboard",
            optionConfigureToolbar: "Configure mobile toolbar",
            optionAddedOptions: "Added options",
            optionMoreToolbarOptions: "More toolbar options",
            optionAttach: "Insert attachment",
            optionAttachCamera: "Take photo",
            optionAttachFile: "Choose file"
        }
    },
    editor: {
        search: {
            placeholderFind: "Find...",
            placeholderReplace: "Replace...",
            labelExitSearch: "Exit search",
            labelNext: "Next",
            labelPrevious: "Previous",
            labelFindAll: "Find all",
            labelReplace: "Replace",
            labelReplaceAll: "Replace all"
        },
        linkSuggestion: {
            labelTypeHash: "Type #",
            labelLinkHeading: "to link heading",
            labelTypeBlock: "Type ^",
            labelLinkBlock: "to link blocks",
            labelTypePipe: "Type |",
            labelChangeDisplayText: "to change display text",
            labelNoAlias: "Display text",
            labelNoHeading: "Heading",
            labelNoMatchFound: "No match found",
            labelImageSize: "Image size: {{size}}px wide",
            labelAccept: "to accept",
            labelNewFootnote: "New footnote..."
        },
        spellcheck: {
            noSuggestion: "No suggestions...",
            addToDictionary: "Add to dictionary"
        },
        menu: {
            editLink: "Edit link",
            editTag: "Edit tag",
            labelEditBlock: "Edit this block",
            labelDeleteFootrefAndNote: "Delete footnote and reference",
            resetSize: "Reset size",
            removeImage: "Remove image",
            deleteImage: "Delete image"
        },
        headingSuggestion: {
            labelNoHeading: "No heading",
            labelHeadingLevel: "Heading {{level}}"
        },
        printModal: {
            title: "Export to PDF",
            caption: "Export “{{filename}}” to PDF with the settings below.",
            settingPageSize: "Page size",
            settingIncludeFileName: "Include file name as title",
            settingLandscape: "Landscape",
            settingMargin: "Margin",
            settingMarginDefault: "Default",
            settingMarginMinimal: "Minimal",
            settingMarginNone: "None",
            settingDownscalePercent: "Downscale percent",
            buttonExportToPdf: "Export to PDF"
        },
        linkPopover: {
            tooltipFollowLink: "Follow link",
            tooltipOpenLink: "Open link",
            tooltipSearchTag: "Search tag"
        }
    },
    interface: {
        embedCannotFind: "Cannot find:",
        labelUnableToFindSection: "Unable to find “{{subpath}}” in {{file}}",
        embedOpenInDefaultAppTooltip: "Open in default app",
        emptySidebar: "The sidebar is empty, try dragging a tab here.",
        sidebarExpand: "Expand",
        sidebarCollapse: "Collapse",
        msgFailToSaveFile: "Failed to save file “{{filepath}}”. {{message}}. Make a backup of the contents of this file now to avoid losing data.",
        msgFailedToLoadPlugin: "Failed to load plugin “{{plugin}}”",
        msgPluginError: "Plugin “{{plugin}}” encountered an error while loading",
        msgPluginIncompatible: "{{plugin}} was not loaded. This plugin is not compatible with Obsidian v{{version}}.",
        msgPluginNonfunctional: "{{plugin}} is no longer functional. We recommend uninstalling it.",
        msgPluginVersionIssues: "Unable to load plugin {{plugin}} v{{version}}. This version has been reported to cause issues. Please check for a newer version of the plugin.",
        msgFailedToLoadFile: "Failed to open “{{filepath}}”",
        msgFailedToExport: "Failed to export “{{filename}}”",
        msgFailedToCloseView: "The “{{name}}” view encountered an error while closing",
        msgFailedToOpenHref: "Cannot open location “{{href}}”",
        noFile: "No file",
        msgFileChanged: "“{{file}}” has been modified externally, merging changes automatically.",
        manageVaults: "Manage vaults...",
        help: "Help",
        settings: "Settings",
        dragToRearrange: "Drag to rearrange",
        msgSwitchedToRead: "Switched default view mode to reading view.",
        msgSwitchedToEdit: "Switched default view mode to editing view.",
        msgUpgradeInstaller: "To use this feature, please re-install with latest installer available from our website.",
        msgSlowBoot: "Slow startup time detected.",
        msgDesktopOnlyFeature: "This feature is only available in the desktop app.",
        tooltipRestoreDefaultSettings: "Restore default settings",
        labelCopy: "Copy to clipboard",
        labelCopyShort: "Copy",
        copied_generic: "Copied to your clipboard",
        copied: "{{item}} copied to your clipboard",
        copy_failed: "Unable to copy to your clipboard",
        promptFilter: "Filter...",
        msgCodeblockRenderError: "Encountered an error while rendering code block.",
        msgOpenFileThroughUri: "Opened file “{{path}}”",
        msgFileNotFoundThroughUri: "File “{{name}}” not found.",
        msgInvalidUriAction: "Unrecognized URI action: {{action}}",
        deleteActionShortName: "Delete",
        msgIndexing: "Indexing vault...",
        msgIndexingDesc: "Some functionality may not be available until this is complete.",
        msgIndexingComplete: "Indexing complete.",
        msgSandboxVault: `This is a sandbox vault.
Changes you make in this vault will be lost.`,
        msgIndexedDbNotSupported: "IndexedDB is required for this feature, but it is currently disabled.",
        msgIndexedDbIOS: 'If you are using iOS in Lockdown Mode, please exclude Obsidian from the "Configure Web Browsing" setting of Lockdown Mode.',
        labelEnterToCreate: "Enter to create",
        labelUpdateAvailable: "Update Available",
        labelDebugInfo: "Debug info",
        buttonLearnMore: "Learn more",
        buttonNotNow: "Not now",
        buttonAdd: "Add",
        buttonManage: "Manage",
        labelNewTab: "New tab",
        optionHideRibbon: "Hide ribbon",
        msgTabBusy: "This tab is currently busy, please try again later",
        formatting: {
            labelFormatting: "Format",
            labelParagraph: "Paragraph",
            labelInsert: "Insert",
            highlightColorDefault: "Default",
            highlightColor: {
                red: "Red",
                orange: "Orange",
                yellow: "Yellow",
                green: "Green",
                blue: "Blue",
                purple: "Purple"
            },
            insertLink: "Add link",
            insertExternalLink: "Add external link",
            insertCallout: "Callout",
            insertHorizontalRule: "Horizontal rule",
            insertCodeBlock: "Code block",
            insertMathBlock: "Math block",
            insertTable: "Table",
            insertFootnote: "Footnote",
            toggleBold: "Bold",
            toggleCode: "Code",
            toggleComments: "Comment",
            toggleHighlight: "Highlight",
            toggleItalics: "Italic",
            toggleStrikethrough: "Strikethrough",
            toggleMath: "Math",
            toggleBulletList: "Bullet list",
            toggleChecklist: "Task list",
            toggleNumberedList: "Numbered list",
            setHeading: "Heading {{level}}",
            noHeading: "Body",
            clear: "Clear formatting",
            toggleQuote: "Quote"
        },
        emptyState: {
            empty: "Empty",
            noFileOpen: "No file is open",
            goToFile: "Go to file",
            seeRecentFiles: "See recent files",
            close: "Close",
            closeAll: "Close all “{{id}}” tabs ({{count}})",
            unknownPaneTitle: "Plugin no longer active",
            unknownPaneDesc: "The plugin that created this tab ({{type}}) has gone away."
        },
        releaseNotes: {
            tabTitle: "Release Notes {{version}}",
            msgMissingReleaseNotes: "No release notes available for {{version}}.",
            msgFailedToLoad: "Could not load release notes for {{version}}.",
            msgReleaseDate: "Released on {{date}}",
            labelRelease: "What's new in {{version}}"
        },
        menu: {
            editView: "Current view: editing",
            readView: "Current view: reading",
            ribbon: "Ribbon",
            leftSidebar: "Left sidebar",
            rightSidebar: "Right sidebar",
            switchToEditView: "Click to edit",
            switchToReadView: "Click to read",
            modClickOpenNewTab: "{{key}}+Click to open to the right",
            msgMarkdownCopyInstructions: "Press {{key}}+C to copy source",
            find: "Find...",
            replace: "Replace...",
            edit: "Edit",
            remove: "Remove",
            removeFromList: "Remove from list",
            rename: "Rename",
            preview: "Preview",
            moreOptions: "More options",
            close: "Close",
            closeAll: "Close all",
            closeTabsWithCount: "Close {{count}} tab",
            closeTabsWithCount_plural: "Close {{count}} tabs",
            closeOthers: "Close others",
            closeAfter: "Close tabs after",
            pin: "Pin",
            unpin: "Unpin",
            unlinkTab: "Unlink tab",
            linkTab: "Link with tab...",
            toggleSourceMode: "Source mode",
            toggleReadingView: "Reading view",
            addProperty: "Add file property",
            delete: "Delete",
            deleteFile: "Delete file",
            createFile: "Create this file",
            openLink: "Open link",
            openInNewTab: "Open in new tab",
            openToTheRight: "Open to the right",
            copyUrl: "Copy URL",
            copy: "Copy",
            cut: "Cut",
            paste: "Paste",
            copyPath: "Copy path",
            copyImage: "Copy image",
            copyObsidianUrl: "as Obsidian URL",
            copyFullPath: "from system root",
            copyVaultPath: "from vault folder",
            pasteAsPlainText: "Paste as plain text",
            lookupSelection: "Look up “{{selection}}”",
            selectAll: "Select all",
            renameHeading: "Rename this heading...",
            renameBlockid: "Rename this block ID...",
            openInNewWindow: "Open in new window",
            moveToNewWindow: "Move to new window",
            openInBrowser: "Open external link",
            stackTabs: "Stack tabs",
            unstackTabs: "Unstack tabs",
            openLinkedView: "Open linked view"
        },
        tooltip: {
            clickToExpand: "Click to expand",
            clickToCollapse: "Click to collapse",
            alias: "Alias",
            notCreatedYet: "Not created yet, select to create"
        },
        startScreen: {
            labelVersion: "Version",
            labelCreateLocalVault: "Create local vault",
            optionOpenFolderAsVault: "Open folder as vault",
            optionOpenFolderAsVaultDescription: "Choose an existing folder of Markdown files.",
            optionCreateVault: "Create new vault",
            optionCreateVaultDescription: "Create a new Obsidian vault under a folder.",
            optionConnectObsidianSync: "Open vault from Obsidian Sync",
            optionConnectObsidianSyncDescription: "Set up a synced vault with existing remote vault.",
            optionNewVaultName: "Vault name",
            optionNewVaultNameDescription: "Pick a name for your awesome vault.",
            optionNewVaultLocation: "Location",
            optionNewVaultLocationDescription: "Pick a place to put your new vault.",
            labelNewVaultLocationPreview: "Your new vault will be placed in: ",
            optionRevealVaultInExplorer: "Reveal vault in system explorer",
            optionRevealVaultInExplorerMac: "Reveal vault in Finder",
            optionRenameVault: "Rename vault...",
            optionCopyVaultID: "Copy vault ID",
            msgErrorRenameExists: "There is already a vault with this name.",
            msgErrorNested: "Cannot move vault into a subfolder of itself.",
            msgErrorRenameOpen: "Can't rename a currently open vault.",
            msgRenameFailed: "Failed to rename vault.",
            msgRenameSuccess: "Successfully renamed vault.",
            optionMoveVault: "Move vault...",
            msgMoveSelectDest: "Select destination folder",
            msgErrorMoveExists: "There is already a vault at the destination.",
            msgErrorMoveOpen: "Can't move a currently open vault.",
            msgMoveFailed: "Failed to move vault.",
            msgMoveSuccess: "Successfully moved vault.",
            optionRemove: "Remove from list",
            buttonQuickStart: "Quick start",
            buttonOpen: "Open",
            buttonBrowse: "Browse",
            buttonConnect: "Connect",
            buttonCreateVault: "Create",
            buttonBack: "Back",
            msgEmptyVaultName: "Vault name cannot be empty.",
            msgTrailingDotVaultName: "Vault name cannot end with a dot.",
            msgInvalidFolder: "Please pick a valid folder.",
            msgFailedToCreateVault: "Failed to create vault.",
            msgFailedToCreateVaultAtLocation: "Could not create vault at the given location. Please double check the location and permission.",
            msgErrorFailedToOpenVault: "Failed to open.",
            msgErrorRemoveCurrentOpenVault: "Can't remove a currently open vault.",
            optionGetHelp: "Get Help",
            optionUserEmail: "Email",
            placeholderYourEmail: "Your email...",
            optionUserPassword: "Password",
            placeholderYourPassword: "Your password...",
            buttonSignIn: "Sign in",
            buttonSetup: "Setup",
            optionConnectVaultDesc: "Create a synced vault on this device.",
            tooltipOwnVault: "This is a remote vault owned by you.",
            tooltipSharedVault: "This is a remote vault shared with you.",
            mobile: {
                labelStartScreen: "Your thoughts are\xA0yours.",
                labelSynced: "synced",
                labelNotSynced: "not synced",
                labelNone: "None",
                labelRecommended: "Recommended",
                labelStartScreenDesc: `Obsidian stores notes on your device, so you can access them quickly and privately, even offline.
Your data is stored in a secure local folder called a **vault**.`,
                optionCreate: "Create a vault",
                optionUseExisting: "Use my existing vault",
                labelSyncIntro: "To access your notes on other devices you need to set up sync.",
                labelSyncIntroDesc: `Because Obsidian stores your notes on your devices, you'll need to set up sync if you want to access your notes on another phone or computer.
You can set up sync now, or just start writing and set it up later.`,
                optionSetupSync: "Set up sync",
                optionSkip: "Continue without sync",
                optionSkipShort: "Skip",
                labelVaultCreate: "Configure your new vault.",
                buttonCreate: "Create vault",
                labelSyncSetup: "Sync setup",
                labelSyncSetupDesc: "Create a synced vault on your Obsidian account so you can access your data from other devices.",
                labelRemoteVaultCreate: "Sync encryption",
                optionEncryptionCustom: "End-to-end encryption",
                optionEncryptionCustomDesc: "Offers the strongest security but requires you to safely store your encryption password",
                optionEncryptionManaged: "Standard encryption",
                optionEncryptionManagedDesc: "Uses a key managed by Obsidian to protect your data in transit and on our servers.",
                labelSyncSettings: "Sync Settings",
                labelSyncSettingsDesc: "Do you want to exclude any folders or files when syncing to this device?",
                buttonStart: "Start syncing",
                labelSignInOrSignUp: "Create an Obsidian account or sign\xA0in",
                optionSignUp: "Sign up",
                optionSignIn: "Sign in",
                buttonResendEmail: "Re-send email",
                labelRemoteVaultOptions: "You have existing Sync vaults",
                labelRemoteVaultOptionsDesc: "Do you want to create a new vault or connect to an existing synced vault?",
                optionRemoteCreate: "Create new Sync vault",
                optionRemoteChoose: "Choose an existing vault",
                buttonLogout: "Log out",
                buttonForgotPassword: "Forgot password",
                labelVaultName: "Vault name",
                labelVaultLocation: "Vault location",
                labelDeviceStorage: "Device storage",
                labelDeviceStorageDesc: "Allows Obsidian data to be accessed by other apps.",
                labelRequiresAdditionalPermissions: "Requires additional permissions.",
                labelAppStorage: "App storage",
                labelAppStorageDesc1: "Your data will not be accessible to other apps.",
                labelAppStorageDesc2: "Android will delete your data if you uninstall Obsidian.",
                labelVaultLocationDesc: "Your new vault will be placed in {{vaultLocation}}",
                labelRegionSelection: "Region",
                labelRegionSelectionHelp: "Choose a server region near you to make syncing faster.",
                labelEncryptionKey: "Encryption key",
                labelEncryptionKeyHelp: "This password cannot be changed later. If you forget your password, any remote data on Sync servers will be inaccessible forever.",
                placeholderVaultName: "My vault",
                optRegionSelectionAutomatic: "Automatic",
                labelRemoteVaultSelection: "Choose a vault",
                labelRemoteVaultSelectionDesc: "Your account **{{email}}** has existing vaults you can connect to.",
                labelSignIn: "Sign in to your Obsidian\xA0account",
                labelForgotPassword: "Forgot password",
                buttonResetPassword: "Reset password",
                msgPasswordReset: "We have sent an email to {{email}} to reset your password.",
                labelSyncMethodSelection: "Choose how to sync your notes",
                labelSyncMethodSelectionDesc: "To use Obsidian on your devices you will need to sync your data.",
                labelSyncPro1: "Seamless across every device and OS.",
                labelSyncPro2: "Secured with the strongest end-to-end encryption standard.",
                labelSyncPro3: "Requires a paid subscription.",
                labelIcloudCon1: "Only for iOS and macOS.",
                labelIcloudCon2: "Not encrypted by default.",
                labelThirdPartyDesc1: "Requires third-party plugins or tools.",
                labelThirdPartyDesc2: "May not be encrypted by default.",
                optUseObsidianSync: "Use Obsidian Sync",
                optUseIcloud: "Use iCloud",
                optUseOther: "Use third-party sync",
                optLearnOtherSync: "Other sync methods",
                optUseSupported: "Use supported sync methods",
                labelSyncRestore: "Where is your vault located?",
                labelOther: "Other",
                labelOtherSync: "Third-party sync",
                labelLocalFolder: "On this device",
                optionConnectIcloud: "Connect to iCloud",
                optionConnectOther: "Connect to other sync service",
                optionConnectSync: "Connect to Obsidian Sync",
                optionConnectLocalFolder: "Choose folder",
                labelSyncOther: "Other syncing methods",
                labelSyncOtherDesc: `Obsidian officially supports two syncing methods: **Obsidian Sync** and **iCloud**.
However, because Obsidian gives you control over your data there are other sync options you can use.
These options include third-party plugins and other tools which may require more advanced set up.
To use an alternate syncing method, **create a vault** and follow the instructions provided by the plugin or third-party sync provider.`,
                labelEmailEntry: "Enter your email",
                labelEmailEntryDesc: "Your email is required to create an Obsidian account.",
                labelSignup: "Enter your name and password",
                emailVerification: "Connect to Obsidian Sync",
                emailVerificationDesc: "You should receive an email shortly to **{{email}}** with instructions to connect to Obsidian Sync.",
                icloudMissingDesc: "Your iCloud vault was not detected. This could be due to any of the following reasons:",
                icloudMissingReason1: "Your vault is on a different iCloud account than the one you are currently signed into on this device.",
                icloudMissingReason2: "Your vault is not stored on the top-level Obsidian folder of your iCloud Drive.",
                iCloudUnsupported: "iCloud not supported",
                iCloudUnsupportedDesc: "iCloud syncing is only available on Apple devices. If your vault is currently syncing via iCloud, learn how to migrate your vault to a different sync service.",
                allowFileAccess: "Allow file access",
                msgLoginPending: "Logging you in...",
                msgNameRequired: "Vault name is required",
                msgNewEmailSuccess: "New confirmation email sent.",
                msgNewEmailFailure: "Failed to resend email.",
                msgInvalidVault: "Vault location must be a folder."
            }
        },
        starterContent: {
            welcomeFilename: "Welcome",
            welcomeFileContent: `This is your new *vault*.

Make a note of something, [[create a link]], or try [the Importer](obsidian://show-plugin?id=obsidian-importer)!

When you're ready, delete this note and make the vault your own.`
        },
        dragAndDrop: {
            insertLinkHere: "Insert link here",
            insertLinksHere: "Insert links here",
            moveIntoFolder: "Move into “{{folder}}”",
            starThisFile: "Star this file",
            starTheseFiles: "Star these files",
            openInThisTab: "Open in this tab",
            openAsTab: "Open as new tab"
        },
        window: {
            maximize: "Maximize",
            minimize: "Minimize",
            restoreDown: "Restore down",
            closeWindow: "Close window"
        },
        startUp: {
            loadingObsidian: "Loading Obsidian...",
            obsidianLoadError: "An error occurred while loading Obsidian.",
            buttonReloadApp: "Reload app",
            buttonReloadAppInSafeMode: "Reload app in Restricted Mode",
            buttonOpenAnotherVault: "Open another vault",
            loadingPlugins: "Loading plugins...",
            msgPluginHang: "Plugin “{{plugin}}” is taking long to load. ",
            loadingVault: "Loading vault...",
            msgFailedToLoadVault: "Failed to load vault: ",
            loadingCache: "Loading cache...",
            loadingWorkspace: "Loading workspace..."
        },
        mobile: {
            actionImport: "Import into vault",
            actionInsertTextDesc: "Add text to file:",
            actionChooseFileToInsert: "Choose a file...",
            actionInsertTextIntoFile: "{{filename}}",
            actionInsertLinkIntoFile: "Insert link into “{{filename}}”",
            actionShowSwitcher: "Show tab overview",
            msgImporting: "Importing...",
            msgImportSuccess: "Import success",
            msgFailedToImportFile: "Failed to import file “{{filename}}”",
            msgBackAgainToExit: "Press back again to exit.",
            feedback: {
                labelFeedback: "Feedback",
                labelFeedbackDesc: "Are you enjoying Obsidian? Help us by giving it a rating.",
                actionRate: "Rate the app",
                actionDismiss: "Dismiss"
            },
            icloudStartup: {
                msgReloadNeeded: "Configuration files updated from iCloud, reload required",
                actionReload: "Reload"
            }
        },
        helpScreen: {
            labelOfficialHelpSite: "Official help site",
            labelOfficialHelpSiteDesc: "Read the official help documentation of Obsidian, available in multiple languages.",
            actionVisit: "Visit",
            labelDiscordChat: "Discord chat",
            labelDiscordChatDesc: "Discord is the best place to chat with other experienced Obsidian users from around the world.",
            actionJoin: "Join",
            labelForum: "Official forum",
            labelForumDesc: "Help each other, post feature requests, report bugs, and have in-depth discussions about knowledge management.",
            labelSandboxVault: "Sandbox vault",
            labelSandboxVaultDesc: "Play around and experiment with various features. Please note your changes will not be saved."
        }
    },
    commands: {
        saveFile: "Save current file",
        downloadAttachments: "Download attachments for current file",
        followCursorLink: "Follow link under cursor",
        openCursorLinkInNewTab: "Open link under cursor in new tab",
        openCursorLinkToTheRight: "Open link under cursor to the right",
        openCursorLinkInNewWindow: "Open link under cursor in new window",
        navigateTabAbove: "Focus on tab group above",
        navigateTabBelow: "Focus on tab group below",
        navigateTabLeft: "Focus on tab group to the left",
        navigateTabRight: "Focus on tab group to the right",
        togglePin: "Toggle pin",
        splitRight: "Split right",
        splitDown: "Split down",
        toggleStackedTabs: "Toggle stacked tabs",
        toggleReadableLineLength: "Toggle readable line length",
        toggleLineNumbers: "Toggle line numbers",
        navigateBack: "Navigate back",
        navigateForward: "Navigate forward",
        toggleLightDarkMode: "Toggle light/dark mode",
        changeTheme: "Change theme...",
        changeVault: "Change vault...",
        openVault: "Open vault...",
        openFile: "Open file from outside the vault...",
        manageVaults: "Manage vaults",
        searchCurrentFile: "Search current file",
        searchReplaceCurrentFile: "Search & replace in current file",
        addProperty: "Add file property",
        labelSortPropertyAToZ: "Name (A to Z)",
        labelSortPropertyZToA: "Name (Z to A)",
        addAlias: "Add alias",
        clearProperties: "Clear file properties",
        openSettings: "Open settings",
        openHelp: "Open help",
        toggleEdit: "Toggle editing/reading view",
        toggleSourceMode: "Toggle Live Preview/Source mode",
        deleteCurrentFile: "Delete current file",
        newTab: "New tab",
        newWindow: "New window",
        showTrash: "Show trash",
        closeAllTabs: "Close all tabs",
        closeActiveTab: "Close current tab",
        closeOthersInTabGroup: "Close others in tab group",
        closeOtherTabs: "Close all other tabs",
        closeTabGroup: "Close this tab group",
        toggleLeftSidebar: "Toggle left sidebar",
        toggleRibbon: "Toggle ribbon",
        toggleRightSidebar: "Toggle right sidebar",
        toggleDefaultNewTabMode: "Toggle default mode for new tabs",
        addCursorAbove: "Add cursor above",
        addCursorBelow: "Add cursor below",
        focusEditor: "Focus on last note",
        toggleFoldProperties: "Toggle fold properties in current file",
        toggleFold: "Toggle fold on the current line",
        foldAll: "Fold all headings and lists",
        unfoldAll: "Unfold all headings and lists",
        foldMore: "Fold more",
        foldLess: "Fold less",
        swapLineUp: "Move line up",
        swapLineDown: "Move line down",
        removeHeading: "Remove heading",
        toggleHeading: "Set as heading {{level}}",
        toggleBold: "Toggle bold",
        toggleItalics: "Toggle italic",
        toggleHighlight: "Toggle highlight",
        toggleHighlightColor: "Toggle {{color, lowercase}} highlight",
        toggleComments: "Toggle comment",
        clearFormatting: "Clear formatting",
        insertLink: "Insert Markdown link",
        toggleSpellcheck: "Toggle spellcheck",
        deleteParagraph: "Delete paragraph",
        toggleChecklist: "Toggle checkbox status",
        cycleListChecklist: "Cycle bullet/checkbox",
        insertCallout: "Insert callout",
        insertCodeBlock: "Insert code block",
        insertMathBlock: "Insert math block",
        insertHorizontalRule: "Insert horizontal rule",
        insertTable: "Insert table",
        insertFootnote: "Insert footnote",
        editFileTitle: "Rename file",
        copyPath: "Copy current file path from vault folder",
        copyFullPath: "Copy current file path from system root",
        copyUrl: "Copy Obsidian URL for current file",
        exportPdf: "Export to PDF...",
        reload: "Reload app without saving",
        undoCloseTab: "Undo close tab",
        contextMenu: "Show context menu under cursor",
        showDebugInfo: "Show debug info",
        openSandboxVault: "Open sandbox vault",
        alwaysOnTop: "Toggle window always on top",
        increaseFontSize: "Increase font size",
        decreaseFontSize: "Decrease font size",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        resetZoom: "Reset zoom",
        togglePreview: "Toggle reading view",
        moveToNewWindow: "Move current tab to new window",
        openInNewWindow: "Open current tab in new window",
        renameCurrentFile: "Rename current file",
        goToPrevTab: "Go to previous tab",
        goToNextTab: "Go to next tab",
        goToLastTab: "Go to last tab",
        goToNthTab: "Go to tab #{{n}}",
        showReleaseNotes: "Show release notes"
    },
    dialogue: {
        labelLinkAffected: "This will affect {{links}} in {{files}}.",
        msgUpdatedLinks: "Updated {{links}} in {{files}}.",
        labelUpdateLinks: "Update links",
        labelConfirmUpdateLinkToFile: "Do you want to update internal links that link to this file?",
        buttonAlwaysUpdate: "Always update",
        buttonJustOnce: "Just once",
        buttonDoNotUpdate: "Do not update",
        labelConfirmDeletion: "Are you sure you want to delete “{{filename}}”?",
        labelMoveToSystemTrash: "It will be moved to your system trash.",
        labelMoveToVaultTrash: "It will be moved to your Obsidian trash, which is located in the “.trash” hidden folder in your vault.",
        labelPermanentDelete: "The file will be permanently deleted.",
        labelNonEmptyFolder: "This folder is not empty.",
        labelDeleteFolderWarning: "If you continue, all files inside this folder will be deleted.",
        labelDeleteFolder: "Delete folder",
        buttonDelete: "Delete",
        labelDoNotAskAgain: "Don't ask again",
        labelExistingBacklink: "There is currently {{count}} link pointing to this file.",
        labelExistingBacklink_plural: "There are currently {{count}} links pointing to this file.",
        labelDeleteFile: "Delete file",
        labelDownloadAttachments: "Download attachments",
        labelNoAttachments: "There are no external attachments in this note.",
        labelDownloadedAttachments: "Downloaded {{count}} attachment.",
        labelDownloadedAttachments_plural: "Downloaded {{count}} attachments.",
        msgFilesUpdated: "Updated {{count}} file.",
        msgFilesUpdated_plural: "Updated {{count}} files.",
        msgFilesReverted: "Reverted changes to {{count}} file.",
        msgFilesReverted_plural: "Reverted changes to {{count}} files.",
        msgOffline: "No internet connection",
        msgLoading: "Loading...",
        buttonManage: "Manage",
        buttonView: "View",
        buttonConfirm: "Confirm",
        buttonCancel: "Cancel",
        buttonAllow: "Allow",
        buttonSkip: "Skip",
        buttonDownload: "Download",
        buttonDone: "Done",
        buttonSave: "Save",
        buttonStop: "Stop",
        buttonChange: "Change",
        buttonContinue: "Continue",
        buttonChoose: "Choose",
        buttonRetry: "Retry",
        buttonUpdate: "Update",
        buttonUndo: "Undo",
        preparingPdf: "Preparing PDF...",
        labelRenameFile: "Note title",
        labelRenameFileGeneric: "File name",
        labelNewName: "New name",
        labelError: "Error",
        labelSelected: "Selected",
        msgRenameSuccess: "Successfully renamed file.",
        msgMergeFailed: "Failed to merge notes: {{message}}",
        msgFileOrFolderNotFound: "The file or folder “{{path}}” does not exist.",
        msgUnsupportedFileType: "Obsidian can’t open “.{{extension}}” files.",
        msgHeadingEmpty: "Heading cannot be empty",
        msgBlockIdEmpty: "Block ID cannot be empty",
        msgBlockIdInvalid: "Block ID can only contain alphanumeric characters or dash",
        labelRenameHeading: "Rename heading",
        labelRenameBlockid: "Rename block ID",
        orphanAttachmentsTitle: "Delete file attachments?",
        orphanAttachmentsDesc: "This attachment is no longer used in any notes. Would you like to delete it?",
        orphanAttachmentsDesc_plural: "These {{count}} attachments are no longer used in any notes. Would you like to delete them?",
        tooltipFileTree: "File tree",
        tooltipGallery: "Gallery"
    },
    menuItems: {
        newFile: "New Note",
        newFileToTheRight: "New Note to the Right",
        newTab: "New Tab",
        newWindow: "New Window",
        openSwitcher: "Open Quickly...",
        openFile: "Open File...",
        openVault: "Open Vault...",
        closeTab: "Close Tab",
        closeWindow: "Close Window",
        find: "Find",
        replace: "Replace",
        insertCallout: "Callout",
        insertMarkdownLink: "Markdown Link",
        insertWikilink: "Link",
        setHeading: "Heading {{level}}",
        noHeading: "Body",
        insertQuote: "Quote",
        exportPdf: "Export To PDF...",
        insertAttachment: "Insert Attachment...",
        insertCodeblock: "Code Block",
        insertMathBlock: "Math Block",
        insertTable: "Table",
        insertFootnote: "Footnote",
        inlineTitle: "Inline title",
        lineNumbers: "Line numbers",
        toggleBulletList: "Bullet List",
        toggleNumberedList: "Numbered List",
        toggleChecklist: "Task List",
        toggleBold: "Bold",
        toggleCode: "Code",
        toggleComment: "Comment",
        toggleItalics: "Italics",
        toggleInlineMath: "Math",
        toggleHighlight: "Highlight",
        toggleStrikethrough: "Strikethrough",
        toggleComments: "Comment",
        foldingMenu: "Folding",
        foldAll: "Fold All",
        unfoldAll: "Unfold All",
        foldMore: "Fold More",
        foldLess: "Fold Less",
        sourceMode: "Source Mode",
        readingView: "Reading View",
        showDebugInfo: "Show Debug Info",
        openSandbox: "Open Sandbox Vault",
        moveToNewWindow: "Move To New Window",
        navigateBack: "Navigate Back",
        navigateForward: "Navigate Forward",
        toggleLeftSidebar: "Left Sidebar",
        toggleRightSidebar: "Right Sidebar",
        toggleRibbon: "Ribbon",
        splitRight: "Split Right",
        splitDown: "Split Down",
        releaseNotes: "Release Notes"
    },
    plugins: {
        name: "Plugins",
        fileExplorer: {
            name: "Files",
            desc: "Browse the files and folders in your vault.",
            actionOpen: "Open file explorer",
            actionShow: "Show file explorer",
            actionCreateNote: "Create new note",
            actionCreateFolder: "Create new folder",
            actionCreateNoteInCurrentTab: "Create new note in current tab",
            actionCreateNoteToTheRight: "Create note to the right",
            actionAutoReveal: "Auto-reveal current file",
            actionCollapseAll: "Collapse all",
            actionExpandAll: "Expand all",
            actionNewNote: "New note",
            actionNewFolder: "New folder",
            actionChangeSort: "Change sort order",
            actionRevealFile: "Reveal file in navigation",
            actionRevealActiveFile: "Reveal current file in navigation",
            commandMakeACopy: "Make a copy of the current file",
            commandMakeACopyMac: "Duplicate current file",
            commandMoveFile: "Move current file to another folder",
            actionNewFolderWithCount: "New folder with selection ({{count}} item)",
            actionNewFolderWithCount_plural: "New folder with selection ({{count}} items)",
            actionMoveFile: "Move file to...",
            actionMoveFolder: "Move folder to...",
            actionMoveItems: "Move {{count}} items to...",
            promptTypeFolder: "Type a folder",
            labelNoFolders: "No existing folders found.",
            instructionNavigate: "to navigate",
            instructionMove: "to move",
            instructionCreate: "to create",
            instructionDismiss: "to dismiss",
            labelSortAToZ: "File name (A to Z)",
            labelSortZToA: "File name (Z to A)",
            labelSortNewToOld: "Modified time (new to old)",
            labelSortOldToNew: "Modified time (old to new)",
            labelSortCreatedOldToNew: "Created time (old to new)",
            labelSortCreatedNewToOld: "Created time (new to old)",
            menuOptNewNote: "New note",
            menuOptNewFolder: "New folder",
            menuOptRename: "Rename...",
            menuOptDelete: "Delete",
            menuOptMakeCopy: "Make a copy",
            menuOptMakeCopyMac: "Duplicate",
            msgInvalidCharacters: "File name cannot contain any of these characters: ",
            msgUnsafeCharacters: "Links will not work with file names containing any of these characters: ",
            msgFileAlreadyExists: "There's already a file with the same name",
            msgEmptyFileName: "File name cannot be empty.",
            msgBadDotfile: "File name must not start with a dot.",
            tooltipModifiedTime: "Last modified at {{time}}",
            tooltipCreatedTime: "Created at {{time}}",
            labelUntitledFile: "Untitled",
            labelUntitledFolder: "Untitled",
            msgSetAttachmentFolder: "Attachments will be saved to “{{path}}” from now on."
        },
        search: {
            name: "Search",
            desc: "Search for a keyword in all the notes.",
            actionOpenSearch: "Search in all files",
            labelCollapseResults: "Collapse results",
            labelMatchCase: "Match case",
            labelExplainSearchTerm: "Explain search terms",
            labelMoreContext: "Show more context",
            labelResultCount: "{{count}} result",
            labelResultCount_plural: "{{count}} results",
            labelToggleSearchSettings: "Search settings",
            promptStartSearch: "Search...",
            labelMatchText: "Matches text: ",
            labelMatchRegex: "Matches regex: ",
            labelMatchExactText: "Contains exact text: ",
            labelMatchGreaterThan: "Greater than: ",
            labelMatchLessThan: "Less than: ",
            labelMatchTrue: "Is true",
            labelMatchFalse: "Is false",
            labelMatchEmpty: "Is empty",
            labelMatchProperty: "Contains property:",
            labelMatchAll: "Match all of: ",
            labelMatchAny: "Match any of: ",
            labelExcluding: "Excluding: ",
            labelCaseSensitive: "Case sensitive",
            labelCaseInsensitive: "Case insensitive",
            labelMatchFilePath: "Match file path: ",
            labelMatchFileName: "Match file name: ",
            labelMatchContent: "Match file content: ",
            labelMatchTask: "Match task: ",
            labelMatchTaskTodo: "Match task (todo): ",
            labelMatchTaskDone: "Match task (done): ",
            labelMatchLine: "Match line: ",
            labelMatchBlock: "Match block: ",
            labelMatchSection: "Match section: ",
            labelMatchTag: "Match tag: ",
            labelNoMatches: "No matches found.",
            matchesWithCount: "... and {{count}} more match.",
            matchesWithCount_plural: "... and {{count}} more matches.",
            labelCopySearchResults: "Copy search results",
            buttonCopyResults: "Copy results",
            msgSuccessfullyCopied: "Results copied to your clipboard.",
            optionShowPath: "Show path",
            optionShowPathDescription: "Display full path of the file rather than just the file name.",
            optionLinkStyle: "Link style",
            optionLinkStyleDescription: "Optionally turn each file result in to a link.",
            optionChoiceLinkStyleNone: "None",
            optionChoiceLinkStyleWikilink: "Wikilink",
            optionChoiceLinkStyleMarkdownLink: "Markdown link",
            optionListPrefix: "List prefix",
            optionListPrefixDescription: "Optionally add a list item prefix to each file result.",
            optionChoiceListStyleNone: "None",
            optionChoiceListStyleDash: "Dash (-)",
            optionChoiceListStyleAsterisk: "Asterisk (*)",
            optionChoiceListStyleNumbered: "Numbered",
            tooltipClearSearch: "Clear search",
            labelSearchOptions: "Search options",
            labelPropertiesGroup: "Properties",
            labelTagsGroup: "Tags",
            tooltipReadMore: "Read more",
            labelHistory: "History",
            tooltipClearHistory: "Clear search history",
            labelPathOptionDescription: "match path of the file",
            labelFileNameOptionDescription: "match file name",
            labelTagOptionDescription: "search for tags",
            labelLineOptionDescription: "search keywords on same line",
            labelSectionOptionDescription: "search keywords under same heading",
            labelPropertyOptionDescription: "match property",
            menuOptSearchFor: "Search for “{{keyword}}”",
            menuOptSearchInFolder: "Search in folder"
        },
        quickSwitcher: {
            name: "Quick switcher",
            desc: "Jump to other files with your keyboard.",
            shortName: "Switcher",
            actionOpen: "Open quick switcher",
            instructionNavigate: "to navigate",
            instructionOpen: "to open",
            instructionOpenInNewTab: "to open in new tab",
            instructionOpenToTheRight: "to open to the right",
            instructionCreate: "to create",
            instructionDismiss: "to dismiss",
            instructionSelect: "to select",
            labelNoNoteCreateNew: "No notes found. Enter to create a new one.",
            promptTypeFileName: "Find or create a note...",
            labelEnterToCreate: "Enter to create",
            tooltipNotCreatedYet: "Not created yet, select to create",
            optionShowExistingOnly: "Show existing only",
            optionShowExistingOnlyDescription: "Only show results from existing files. Links to files that are not yet created will be hidden.",
            optionShowAttachments: "Show attachments",
            optionShowAttachmentsDesc: "Show attachment files like images, videos, and PDFs.",
            optionShowAllFileTypes: "Show all file types",
            optionShowAllFileTypesDesc: "Show all files including ones that Obsidian can't open. The file will be opened with the default app for that file type."
        },
        graphView: {
            name: "Graph view",
            localName: "Local graph",
            desc: "Visualize the relationships between your notes.",
            actionOpen: "Open graph view",
            actionOpenLocal: "Open local graph",
            actionCopyScreenshot: "Copy screenshot",
            tabTitle: "Graph of {{displayText}}",
            labelFilters: "Filters",
            promptFilterNodes: "Search files...",
            optionDepth: "Depth",
            optionDepthDescription: "Show nodes this number of links away",
            optionNeighborLinks: "Neighbor links",
            optionNeighborLinksDescription: "Show links between neighbors",
            optionForelinks: "Outgoing links",
            optionForelinksDescription: "Show links to other files",
            optionBacklinks: "Incoming links",
            optionBacklinksDescription: "Show links from other files",
            optionShowTags: "Tags",
            optionShowTagsDescription: "Tags are linked to the files that contain them",
            optionShowAttachments: "Attachments",
            optionShowAttachmentsDescription: "Show attachments",
            optionShowExistingFilesOnly: "Existing files only",
            optionShowExistingFilesOnlyDescription: "When enabled, links to nonexistent files are not shown",
            optionShowOrphans: "Orphans",
            optionShowOrphansDescription: "Show files that are not linked to any other file",
            labelDisplay: "Display",
            optionShowArrows: "Arrows",
            optionShowArrowsDescription: "Show arrows when zoomed in",
            optionTextFade: "Text fade threshold",
            optionNodeSize: "Node size",
            optionLinkThickness: "Link thickness",
            labelForces: "Forces",
            optionCenterForce: "Center force",
            optionLinkForce: "Link force",
            optionLinkDistance: "Link distance",
            optionRepelForce: "Repel force",
            tooltipOpenGraphSettings: "Open graph settings",
            msgScreenshotCopied: "Screenshot copied to the clipboard.",
            labelGroups: "Groups",
            placeholderEnterQuery: "Enter query...",
            tooltipDeleteGraph: "Delete group",
            buttonNewGroup: "New group",
            tooltipClickToChangeDragToReorder: `Click to change color
Drag to reorder groups`,
            actionTimelapse: "Start graph timelapse animation",
            tooltipStartTimelapseAnimation: "Start timelapse animation",
            buttonAnimateTimelapse: "Animate"
        },
        backlinks: {
            name: "Backlinks",
            desc: "Show links from other files to the current file. Backlinks can be shown in a separate view or at the bottom of the note.",
            actionOpen: "Open backlinks",
            actionShow: "Show backlinks",
            actionOpenForCurrent: "Open backlinks for the current note",
            actionToggleBacklinksInDocument: "Toggle backlinks in document",
            menuOptBacklinksInDocument: "Backlinks in document",
            labelLinkedMentions: "Linked mentions",
            labelNoBacklinks: "No backlinks found.",
            labelUnlinkedMentions: "Unlinked mentions",
            labelShowSearch: "Show search filter",
            labelLinkButtonText: "Link",
            tabTitle: "Backlinks for {{displayText}}",
            labelNoUnlinkedMentions: "No unlinked mentions found.",
            ellipsis: "...",
            optionBacklinkInDocument: "Show backlinks at the bottom of notes",
            optionBacklinkInDocumentDesc: "Make backlinks visible in new tabs by default."
        },
        outgoingLinks: {
            name: "Outgoing links",
            desc: "Show outgoing links and detect unlinked mentions of other notes in the current note.",
            actionOpen: "Open outgoing links",
            actionShow: "Show outgoing links",
            actionOpenForCurrent: "Open outgoing links for the current file",
            tabTitle: "Outgoing links from {{displayText}}",
            labelLinks: "Links",
            labelNoLinks: "No links found.",
            labelUnlinkedMentions: "Unlinked mentions",
            tooltipLinkFile: "Link this file",
            tooltipNotCreated: "Not created yet"
        },
        tagPane: {
            name: "Tags view",
            shortName: "Tags",
            desc: "Show a list of all tags and their number of occurrences.",
            actionShow: "Show tags",
            labelNoTags: "No tags found.",
            labelSortByNameAToZ: "Tag name (A to Z)",
            labelSortByNameZToA: "Tag name (Z to A)",
            labelSortByFrequencyHighToLow: "Frequency (high to low)",
            labelSortByFrequencyLowToHigh: "Frequency (low to high)",
            actionShowNestedTags: "Show nested tags",
            actionCollapseAll: "Collapse all",
            actionExpandAll: "Expand all"
        },
        footnotesPane: {
            name: "Footnotes view",
            shortName: "Footnotes",
            desc: "Show a list of footnotes from the current note.",
            actionShow: "Show footnotes",
            labelNoFootnotes: "No footnotes found."
        },
        properties: {
            name: "Properties view",
            desc: "Show the metadata for your files in the sidebar.",
            nameGlobal: "All properties",
            nameLocal: "File properties",
            tabTitle: "File properties for {{displayText}}",
            actionShow: "Show all properties",
            actionShowLocal: "Show file properties",
            optDeleteProperties: "Delete property",
            optDeleteProperties_plural: "Delete properties",
            optAutomatic: "Automatic",
            optAutomaticWithType: "Automatic ({{type}})",
            labelNoProperties: "No properties found.",
            labelInvalidProperties: "Invalid properties.",
            labelSortByNameAToZ: "Property name (A to Z)",
            labelSortByNameZToA: "Property name (Z to A)",
            labelSortByFrequencyHighToLow: "Frequency (high to low)",
            labelSortByFrequencyLowToHigh: "Frequency (low to high)",
            msgMergePropertiesWarning: "Merge property “{{oldKey}}” with “{{newKey}}”?",
            msgMergePropertiesWarningDesc: "In case of conflicts, the values will be merged or the value from “{{oldKey}}” will be used.",
            actionCollapseAll: "Collapse all",
            actionExpandAll: "Expand all",
            actionOpenLocal: "Open file properties",
            actionOpenDailyNote: "Open daily note"
        },
        pagePreview: {
            name: "Page preview",
            desc: "Hover an internal link to preview its content. In editor mode, press Ctrl/Cmd while hovering.",
            labelEmptyAttachment: "“{{linktext}}” could not be found.",
            labelEmptyNote: "“{{linktext}}” is not created yet. Click to create.",
            labelMissingFootote: "Footnote {{id}} not found. Click to create.",
            labelSourceEditor: "Editing view",
            labelSourcePreview: "Reading view",
            labelSourceSearch: "Search, Backlinks, and Outgoing links",
            labelSourceTabHeader: "Tab header",
            labelRequireMod: "Require {{key}} to trigger page preview on hover"
        },
        bookmarks: {
            name: "Bookmarks",
            desc: "Save shortcuts to files, searches, headings, and graphs.",
            actionShow: "Show bookmarks",
            actionCollapseAll: "Collapse all",
            actionNewBookmark: "Bookmark the active tab...",
            actionNewGroup: "New group",
            actionBookmark: "Bookmark...",
            actionAddBookmark: "Add bookmark",
            actionEditBookmark: "Edit bookmark",
            actionBookmarkBlock: "Bookmark block under cursor...",
            actionBookmarkHeading: "Bookmark heading under cursor...",
            actionBookmarkSearch: "Bookmark current search...",
            actionRemoveBookmark: "Remove bookmark for the current file",
            actionBookmarkTabGroup: "Bookmark {{count}} tab...",
            actionBookmarkTabGroup_plural: "Bookmark {{count}} tabs...",
            actionBookmarkAllTabs: "Bookmark all tabs...",
            actionBookmarkGraph: "Bookmark this graph...",
            labelBookmark: "Bookmark",
            labelBookmarked: "Bookmarked",
            labelBookmarkWithCount: "{{count}} bookmark",
            labelBookmarkWithCount_plural: "{{count}} bookmarks",
            labelNoBookmarks: "No bookmarks found",
            labelInvalidData: "Failed to load bookmarks.",
            labelInvalidDataDesc: "The data file is corrupted.",
            labelUntitledGroup: "Untitled group",
            labelUntitledGraph: "Untitled Graph",
            menuOptEdit: "Edit...",
            menuOptRemove: "Remove",
            menuOptRename: "Rename",
            menuOptBookmarkBlock: "Bookmark this block...",
            menuOptBookmarkHeading: "Bookmark this heading...",
            msgNoSearchQuery: "No search query to bookmark.",
            optionPath: "Path",
            optionQuery: "Query",
            optionTitle: "Title",
            optionGroup: "Bookmark group",
            placeholderBookmarkGroup: "Bookmarks"
        },
        customCss: {
            name: "Custom CSS",
            desc: "Read and apply “obsidian.css” in the vault folder.",
            settingCommunityThemes: "Community themes",
            msgFetchingThemes: "Fetching community theme data...",
            promptFilter: "Filter...",
            labelDarkThemeOnly: "Dark themes only",
            labelLightThemeOnly: "Light themes only",
            labelUse: "Use this theme",
            labelStopUse: "Stop using this theme",
            labelInstallAndUse: "Install and use",
            labelUpdate: "Update",
            labelNoReadme: "This theme did not provide a README file.",
            tooltipRemoveTheme: "Remove theme",
            labelVisitOnGithub: "Visit on GitHub",
            msgLoadError: "Could not load community themes, please check your network.",
            msgNowUsingTheme: "You're now using {{title}} as your CSS theme.",
            msgDeletedTheme: "The theme {{title}} has been deleted.",
            msgUpdatedTheme: "The theme {{title}} has been updated.",
            labelInstalled: "Installed",
            labelLegacy: "Legacy",
            buttonUpdateAllThemes: "Update all",
            msgFailedLoadThemes: "Failed to load community themes.",
            msgNoUpdatesFound: "No theme updates found.",
            msgUpdatesFound: "Found {{count}} theme to update.",
            msgUpdatesFound_plural: "Found {{count}} themes to update.",
            msgFailedToInstallTheme: "Failed to install theme “{{name}}”.",
            msgSuccessfullyInstalledTheme: "Successfully installed theme “{{name}}”.",
            msgInstallingTheme: "Installing theme “{{name}}”...",
            labelSearchSummary: "Showing {{themeCount}}",
            labelUpdateAvailable: "Update available"
        },
        commandPalette: {
            name: "Command palette",
            desc: "Use Cmd/Ctrl+P and begin typing to invoke a command.",
            actionOpen: "Open command palette",
            instructionNavigate: "to navigate",
            instructionUse: "to use",
            instructionDismiss: "to dismiss",
            labelNoCommands: "No commands found.",
            actionAddCommand: "Add a command...",
            promptAddCommand: "Select a command...",
            labelPinnedCommands: "Pinned commands"
        },
        markdownFormatImporter: {
            name: "Format converter",
            frontmatterMigration: "Frontmatter migration",
            frontmatterMigrationDescription: "Migrate frontmatter tags, aliases, and cssclasses to the strict format required by Obsidian v1.9+",
            msgAllFilesWarning: "Warning: the converter will convert all the files in your vault, not just the current file.",
            msgOverrideFilesWarning: "Your files will be overwritten. Back up all your files before attempting conversion.",
            labelStartConversion: "Start conversion",
            labelStop: "Stop",
            labelGoBack: "Go back",
            labelDone: "Done",
            labelProcessing: "Processing...",
            labelCancelling: "Cancelling...",
            labelFinished: "Finished!",
            labelProcessedFiles: "Processed files",
            labelModifiedFiles: "Modified files",
            labelFailed: "Failed"
        },
        dailyNotes: {
            name: "Daily notes",
            desc: "Create or open today's daily note.",
            shortName: "Today",
            actionOpen: "Open today's daily note",
            actionOpenPrevious: "Open previous daily note",
            actionOpenNext: "Open next daily note",
            actionInsertText: "Today's daily note",
            actionInsertLink: "Insert link into daily note",
            msgFailFormat: "Failed to create daily note. “{{format}}” is not a valid format.",
            msgFailFolder: "Failed to create daily note. Folder “{{folderOption}}” not found.",
            msgFailTemplateFile: "Failed to create daily note. Template file “{{template}}” not found.",
            msgNoPrevious: "There's no daily note before this one.",
            msgNoNext: "There's no daily note after this one.",
            optionDateFormat: "Date format",
            optionDateFormatDesc: "Choose how daily note are named in your vault.",
            optionCustomDateFormat: "Custom format",
            optionCustom: "Custom",
            msgInvalidDateFormat: "Invalid date format",
            msgMissingFolder: "Daily note folder not found.",
            labelReferToSyntax: "For more syntax, refer to ",
            labelSyntaxLink: "format reference",
            labelSyntaxLivePreview: "Your current syntax looks like this: ",
            optionNewFileLocation: "New file location",
            optionNewFileLocationDescription: "New daily notes will be placed here.",
            optionTemplate: "Template file location",
            optionTemplateDescription: "Choose the file to use as a template."
        },
        uniqueNoteCreator: {
            name: "Unique note creator",
            desc: "Create notes with unique timestamp prefixes, for workflows like zettelkasten or slip box.",
            shortName: "Unique",
            actionCreateNote: "Create new unique note",
            labelQuickAction: "New unique note",
            actionAddLink: "Add unique internal link",
            optionNewFileLocation: "New file location",
            optionNewFileLocationDescription: "The folder path to create the new unique note in.",
            msgFolderNotFound: "Failed to create unique note. Folder “{{folderOption}}” not found.",
            optionTemplateFile: "Template file location",
            optionTemplateFileDescription: "The file path to use as template.",
            optionTemplateFilePlaceholder: "Example: folder1/note",
            optionIdFormat: "Unique prefix format",
            msgTemplateFileNotFound: "Failed to create unique note. Template file “{{template}}” not found.",
            msgFailedToGenerate: "Failed to generate a unique note with the format “{{format}}”"
        },
        randomNote: {
            name: "Random note",
            desc: "Open a random note to rediscover or review.",
            shortName: "Random",
            actionOpen: "Open random note"
        },
        outline: {
            name: "Outline",
            desc: "Show the table of contents for the current note.",
            actionOpen: "Open outline",
            actionShow: "Show outline",
            actionOpenForCurrent: "Open outline of the current file",
            tabTitle: "Outline of {{displayText}}",
            labelNoHeadings: "No headings found.",
            labelFollowCursor: "Auto-scroll to current section"
        },
        wordCount: {
            name: "Word count",
            desc: "Show word count in the status bar."
        },
        mermaid: {
            labelGuardTitle: "Display Mermaid diagrams in this vault?",
            labelGuardDesc: "Only allow if you trust this vault's contents."
        },
        slides: {
            name: "Slides",
            desc: "Create a presentation by using “---” to separate slides.",
            actionStart: "Start presentation"
        },
        audioRecorder: {
            name: "Audio recorder",
            desc: "Record audio notes and save them as attachments.",
            actionStart: "Start recording audio",
            actionStop: "Stop recording audio",
            actionToggle: "Start/stop recording",
            msgAccessDenied: "Microphone access was denied, please enable it from the preference pane.",
            msgPendingGrant: "Please grant microphone permission to start recording.",
            msgNoMicrophone: "No microphone is connected."
        },
        openWithDefaultApp: {
            name: "Open in default app",
            desc: "Add a button to open the current file in its default app.",
            actionOpenFile: "Open in default app",
            actionOpenFileMobile: "Share",
            actionShowInFolder: "Show in system explorer",
            actionShowInFolderMac: "Reveal in Finder"
        },
        templates: {
            name: "Templates",
            desc: "Insert template content from a folder of template files.",
            actionInsert: "Insert template",
            actionInsertCurrentDate: "Insert current date",
            actionInsertCurrentTime: "Insert current time",
            optionTemplateFolderLocation: "Template folder location",
            optionTemplateFolderLocationDescription: "Files in this folder will be available as templates.",
            optionTemplateDateFormat: "Date format",
            optionTemplateDateFormatDescription: "{{date}} in the template file will be replaced with this value.",
            optionTemplateDateFormatDescription2: "You can also use {{date:YYYY-MM-DD}} to override the format once.",
            optionTemplateTimeFormat: "Time format",
            optionTemplateTimeFormatDescription: "{{time}} in the template file will be replaced with this value.",
            optionTemplateTimeFormatDescription2: "You can also use {{time:HH:mm}} to override the format once.",
            instructionNavigate: "to navigate",
            instructionInsert: "to insert template",
            instructionDismiss: "to dismiss",
            msgNoTemplatesFound: "No templates found",
            msgFailInvalidFolder: "Failed to list templates. Template folder is invalid.",
            msgFailFolderNotFound: "Failed to list templates. Folder “{{folderOption}}” not found.",
            msgFailInvalidTemplateProperties: "Unable to insert template, the properties in the template file could not be read.",
            msgNoFolderSet: "Failed to list templates. No template folder configured.",
            promptTypeTemplate: "Type name of a template..."
        },
        translucency: {
            name: "Translucent window",
            desc: "Turn on translucency effect to enhance a sense of depth. Best used with dark mode. Not supported on Linux."
        },
        slashCommand: {
            name: "Slash commands",
            desc: "Trigger commands in the editor by using the forward slash key."
        },
        editorStatus: {
            name: "Show editing mode in status bar",
            desc: "Show the editing mode toggle in the status bar.",
            read: "Reading",
            editSource: "Source mode",
            editLivePreview: "Live Preview"
        },
        publish: {
            name: "Publish",
            desc: "Host your notes online as a website, wiki or documentation.",
            actionPublishChanges: "Publish changes...",
            actionPublishFile: "Publish current file",
            labelNoInternetAccess: "You need access to the internet to publish changes.",
            labelPublishServiceDescription: "Obsidian Publish is an add-on paid service that lets you publish your notes online directly from Obsidian.",
            labelPleaseLogin: "To start publishing, please log in or create a new Obsidian account.",
            labelNoPublishSubscription: "You do not have an Obsidian Publish subscription yet.",
            buttonPurchase: "Purchase",
            labelManageSites: "Manage sites",
            labelNoSites: "You don't have any sites.",
            buttonChoose: "Choose",
            tooltipEditSiteId: "Edit site ID",
            tooltipDeleteSite: "Delete site",
            labelDeleteSiteConfirmation: "Are you sure you want to delete this site?",
            labelDeleteSiteDetails: "This will immediately and permanently delete your site.",
            labelConfirmDeleteSite: "Confirm delete site “{{site}}”",
            optionSiteId: "Site ID",
            optionSiteIdDescription: "Your site will be at https://publish.obsidian.md/{site id}. You can change this later. Only lower case letters, numbers, and dashes are allowed.",
            optionSiteIdPlaceholder: "Pick a site ID",
            buttonCreate: "Create",
            msgInvalidSiteId: "Site ID can only contain lowercase letters, numbers, and dashes.",
            msgSiteIdInUse: "This site ID is in use, please try another one.",
            msgCreateSiteIssue: "There was an issue when creating your site.",
            labelSiteOptions: "Site options",
            optionSiteGeneral: "General",
            optionSiteComponents: "Components",
            optionSiteAppearance: "Appearance",
            optionSiteReadingExperience: "Reading experience",
            optionSiteMisc: "Other site settings",
            optionSiteName: "Site name",
            optionSiteNameDescription: "Name of your published site. It will show up in the page title of your site.",
            optionSiteNamePlaceholder: "Name of your site",
            optionHomePageFile: "Homepage file",
            optionHomePageFileDescription: "The first page the user sees when landing on your published site",
            optionHomePageFilePlaceholder: "Pick a published file",
            optionLogo: "Logo",
            optionLogoDescription: "Pick an image file as your site logo.",
            optionLogoPlaceholder: "Any uploaded image in your vault...",
            optionSiteCollaboration: "Site collaboration",
            optionSiteCollaborationDesc: "Manage collaborators for this site.",
            optionCustomizeNavigation: "Customize navigation",
            optionCustomizeNavigationDesc: "Override the order of navigation items and hide pages or folders from showing.",
            optionNavigationOrder: "Navigation item display order",
            optionHideItemsInNavigation: "Hide pages or folders from navigation",
            optionHideItemsInNavigationDesc: "Right click and select “Hide” to prevent specific pages from appearing in the site navigation. The pages will still be accessible via links or accessing the URL directly.",
            optionShowHiddenItems: "Show hidden",
            buttonCustomizeSidebar: "Manage",
            labelNavigationModalTitle: "Navigation",
            labelNavigationModalDesc: "Drag and drop to customize the order in which navigation items appear on your Publish site.",
            optionHideInNavigation: "Hide in navigation",
            buttonManageCollaborators: "Manage",
            optionTheme: "Theme",
            optionThemeDescription: "Choose default color scheme for your site.",
            optionThemeSystem: "Adapt to system",
            optionShowThemeToggle: "Light/dark toggle",
            optionShowThemeToggleDescription: "Let visitors toggle between light and dark theme on their own.",
            optionShowNavigation: "Show navigation",
            optionShowNavigationDescription: "Display a list of all published pages on the left side of your published site.",
            optionShowSearch: "Show search bar",
            optionShowSearchDescription: "Display a search bar that lets the visitors search pages, aliases, and headings on your site.",
            optionShowGraph: "Show graph view",
            optionShowGraphDescription: "Display a small local graph on each page.",
            optionShowOutline: "Show table of contents",
            optionShowOutlineDescription: "Display the outline of headings on each page.",
            optionShowBacklinks: "Show backlinks",
            optionShowBacklinksDescription: "Show backlink section at the end of each page.",
            optionSlidingWindowMode: "Stack pages",
            optionSlidingWindowModeDescription: "Links will open next to the current page in the same window. Scroll horizontally to see stacked pages.",
            optionHoverPreviewFile: "Show hover preview",
            optionHoverPreviewFileDescription: "Display page preview when hovering links.",
            optionHideTitle: "Hide page title",
            optionHideTitleDescription: "Hide the page title heading. Useful when you have your own headings at the beginning of each page.",
            optionReadableLineLength: "Readable line length",
            optionReadableLineLengthDescription: "Limit maximum line length. Fits less content on the screen, but makes long paragraphs more readable.",
            optionSitePassword: "Passwords",
            optionSitePasswordDescription: "Restrict access to your site with passwords.",
            optionGoogleAnalytics: "Google Analytics tracking code",
            optionGoogleAnalyticsDescription: "Configure Google Analytics for your site. Only available for visitors from your custom domain URL. Please check with your local laws and regulations first.",
            buttonManagePasswords: "Manage",
            buttonSaveSiteSettings: "Save site settings",
            msgUpdatedOptions: "Updated options for your site.",
            buttonGoBack: "Back",
            labelPublishingTo: "Publishing to",
            tooltipSwitchSite: "Switch site",
            buttonAddLinked: "Add linked",
            tooltipAddLinked: "Add all files that are linked by currently selected items",
            msgAddedLinkedFiles: "{{count}} linked file has been added.",
            msgAddedLinkedFiles_plural: "{{count}} linked files have been added.",
            tooltipOpenSiteOptions: "Change site options",
            labelNoChangesDetected: "No changes were detected.",
            labelChangedFilesToBePublished: "Changed",
            labelUnchangedFilesAlreadyPublished: "Unchanged (select to unpublish)",
            labelFileSelected: " selected",
            buttonSelectAllFiles: "Select all",
            labelCustomNavigationTitle: "Navigation items",
            buttonDeselectAllFiles: "Deselect all",
            labelNewFilesToBePublished: "New",
            buttonPublish: "Publish",
            msgNoPermissionToPublishToSite: "You do not have permissions to publish to the current site.",
            msgSelectAtLeastOneFile: "Please select at least one file.",
            labelUploadChanges: "Upload changes",
            buttonDone: "Done",
            buttonStop: "Stop",
            labelStatusUploading: "Uploading",
            labelStatusToPublish: "To publish",
            labelStatusToDelete: "To delete",
            labelStatusPublished: "Published",
            labelStatusDeleted: "Deleted",
            labelStatusFailed: "Failed",
            labelStatusCancelled: "Cancelled",
            buttonChange: "Change",
            labelClearCache: "It takes up to a few minutes for the changes to show up on your site. If you do not see your latest changes, try clearing the cache in your browser.",
            labelVisitSite: "You can visit your site here: ",
            msgSomethingWentWrong: "Something went wrong.",
            msgNetworkError: "A network error occurred.",
            labelManagePasswords: "Manage passwords",
            labelAddPassword: "Add password",
            actionNewPassword: "New password",
            labelNoPassword: "Your site currently does not have any passwords. Anyone can visit it.",
            labelHavePassword: "Your site is password protected. If you have multiple passwords, visitors can access your site by entering any of them.",
            optionPasswordName: "Password",
            optionPasswordDesc: "A hash of your password will be stored securely. Once the password is set, it cannot be revealed in plaintext.",
            optionPasswordPlaceholder: "Your password",
            optionNicknameName: "Nickname (optional)",
            optionNicknameDesc: "Set a nickname to remind yourself what or who the password is for.",
            actionAddPassword: "Add this password",
            labelUntitledPassword: "Untitled password",
            labelPasswordCreatedTime: "Created {{time}}",
            msgAddedNewPassword: "Added new password.",
            optionCustomDomain: "Custom domain",
            optionCustomDomainDesc: "Use your own domain rather than the https://publish.obsidian.md/{site id} URL.",
            optionNoindex: "Disallow search engine indexing",
            optionNoindexDesc: "Prevent search engines from indexing your site.",
            buttonConfigure: "Configure",
            labelConfigureCustomDomain: "Configure custom domain",
            optionCustomUrlName: "Custom URL",
            optionCustomUrlDesc: "Enter the URL of your custom site, do not include “www.”",
            optionCustomUrlRedirect: "Redirect to your custom domain",
            optionCustomUrlRedirectDesc: "Redirect visitors on publish.obsidian.md/id to your custom domain.",
            buttonUpdateCustomDomain: "Update domain setting",
            labelCustomDomainInstructions: "Please refer to our {{link}} on our help site for more information.",
            labelCustomDomainLinkName: "custom domain setup guide",
            labelSiteUsage: "You're using {{site}} out of your {{limit}}.",
            buttonAddMoreSites: "Add more sites",
            labelNoSitesBought: "You haven't bought any sites.",
            buttonGetSite: "Get a site",
            labelManageSharing: "Manage sharing for “{{name}}”",
            labelSharingWithUsers: "This site is currently shared with the following people:",
            labelNotSharing: "This site is not currently shared with anyone.",
            labelInvitePending: "Pending",
            tooltipRemoveUser: "Remove user",
            optionInviteUser: "Invite user",
            placeholderInviteUser: "Enter their email...",
            errorEmailMustBeValid: "Please enter a valid email to invite someone.",
            labelYourSites: "Your sites",
            labelSitesSharedWithYou: "Sites shared with you",
            tooltipLeaveSiteSharing: "Stop collaborating on this site",
            labelLeaveSiteConfirmation: "Confirm stop site collaboration",
            labelLeaveSiteConfirmationDetails: "This will remove this site from the list of sites shared with you. This action cannot be reverted.",
            labelLeaveSiteConfirmationDetails_2: "Please contact the owner of the site if you wish to collaborate on this site again.",
            buttonLeave: "Leave",
            labelCompareWithLive: "Compare with live version",
            buttonUseLiveVersion: "Use live version",
            labelConfirmOverride: "Confirm overriding local version",
            labelConfirmOverride_1: "Are you sure you want to override the local version?",
            labelConfirmOverride_2: "The live version will be used and your local version will be discarded. Please make backups if necessary.",
            buttonProceed: "Proceed",
            messageSuccessfullyUsedLiveVersion: "Successfully used live version to override your local version.",
            labelOpenInLiveSite: "Open in live site",
            labelOpenFile: "Open file",
            tooltipManagePublishFilters: "Manage publish filters",
            optionIncludedFolders: "Included folders",
            optionIncludedFoldersDesc: "Files under these folders will automatically be selected when you review changes to publish.",
            optionCurrentlyIncludedFolders: " These folders are currently included:",
            optionExcludedFolders: "Excluded folders",
            optionExcludedFoldersDesc: "Files under these folders won't show up when you review changes to publish. This setting takes priority over included folders above.",
            labelNumberOfFoldersIncluded: "Obsidian Publish is currently including {{folders}}.",
            labelNumberOfFoldersExcluded: "Obsidian Publish is currently excluding {{folders}}.",
            labelManageIncludedFolders: "Manage included folders",
            labelManageExcludedFolders: "Manage excluded folders",
            labelAddIncludedFolder: "Include a folder",
            labelAddIncludedFolderDesc: "You can include both existing folders and folders that have not been created yet.",
            tooltipContactSupport: "Contact support",
            labelNavigationPreview: "Navigation preview"
        },
        workspaces: {
            name: "Workspaces",
            desc: "Save and load workspace layouts.",
            actionLoadLayout: "Load workspace layout",
            actionManageLayouts: "Manage workspace layouts",
            actionSave: "Save layout",
            actionSaveAndLoadLayout: "Save and load another layout",
            placeholderSaveCurrentLayoutAs: "Save current workspace layout as...",
            buttonSave: "Save",
            buttonLoad: "Load",
            tooltipDeleteLayout: "Delete layout",
            msgEnterName: "Please enter a name for the new layout.",
            msgSaveLayoutSuccess: "Successfully saved layout “{{name}}”",
            labelNoLayoutFound: "No saved layout found.",
            labelWorkspaceModifiedTime: "Modified {{time}}",
            placeholderTypeToSearchLayouts: "Type layout name..."
        },
        sync: {
            name: "Sync",
            desc: "Synchronize your files through Obsidian Sync.",
            actionViewVersionHistory: "Open version history for the current file",
            actionSetupSync: "Set up Sync",
            menuOptViewVersionHistory: "Open version history",
            actionViewSyncSidebar: "Show Sync history",
            actionActivityLog: "Open activity log",
            labelLoadMore: "Load more",
            labelShowDiff: "Show changes",
            labelCopyToClipboard: "Copy to clipboard",
            labelRestoreThisVersion: "Restore",
            msgAlreadyLatestVersion: "This version is already the latest version.",
            msgRestoredVersion: "Successfully restored version from {{time}}",
            labelFileDeleted: "This file was deleted",
            labelFileDeletedVia: "Deleted via {{ device }}",
            labelFileRenamedFrom: "Renamed from “{{from}}”",
            labelFileRenamedFromTo: "Renamed from “{{from}}” to “{{to}}”",
            labelFileMovedFrom: "Moved from “{{from}}”",
            labelFileMovedFromTo: "Moved from “{{from}}” to “{{to}}”",
            labelRevision: "{{count}} revision",
            labelRevision_plural: "{{count}} revisions",
            labelViaDevice: "via {{device}}",
            labelNoHistory: "No sync history for this file.",
            labelEmptyFile: "Empty content",
            labelUnableToRetrieve: "Unable to retrieve version history",
            labelSettingFiles: "Setting files",
            labelDeletedFiles: "Deleted files",
            labelVersionHistory: "Version history",
            labelClickToSeeHistory: "Click on a file to see its history.",
            labelCreateRemoteVault: "Create remote vault",
            msgPleaseEnterPassword: "Please enter a password.",
            msgVaultNameCannotBeEmpty: "Vault name cannot be empty.",
            msgSuccessfullyCreatedVault: "Successfully created remote vault “{{name}}”.",
            labelRemoteVaultExplanation: "Remote vaults securely synchronize your vault between devices.",
            optionVaultName: "Vault name",
            optionVaultNameDesc: "Helps you remember what this vault is for.",
            optionVaultRegion: "Region",
            optVaultRegionAutomatic: "Automatic",
            optionVaultRegionDesc: "Select the server region closest to you to store the remote vault. This cannot be changed in the future.",
            optionVaultNamePlaceholder: "My awesome vault",
            optionEncryption: "Encryption",
            optionEncryptionDesc: "End-to-end encryption offers the strongest security but requires you to safely store your encryption password. Standard encryption uses a key managed by Obsidian to protect your data in transit and on our servers.",
            optionEncryptionWarning: "This option cannot be changed later.",
            optionEncryptionEndToEnd: "End-to-end encryption",
            optionEncryptionStandard: "Standard encryption",
            optionEncryptionPassword: "Encryption password",
            optionEncryptionPasswordDesc: "This password cannot be changed later.",
            optionEncryptionPasswordDescWarning: "If you forget this password, any remote data will remain unusable forever.",
            optionEncryptionPasswordDesc_2: "This does not affect your local data.",
            labelEncryptionPasswordExplanation: "The remote vault “{{name}}” is currently encrypted. Enter your password to unlock.",
            optionEncryptionPasswordPlaceholder: "Your password",
            labelUnlockEncryptedVault: "Unlock your remote vault",
            buttonUnlockVault: "Unlock vault",
            labelRemoteVaults: "Your remote vaults",
            labelVaultCreatedTime: "Created {{time}}",
            tooltipDeleteRemoteVault: "Delete",
            tooltipRenameRemoteVault: "Rename",
            labelRenameRemoteVault: "Rename remote vault “{{name}}”",
            labelRenameRemoteVaultDesc: "Enter a new name for this remote vault.",
            tooltipManageSharing: "Manage sharing",
            labelConfirmDeleteRemoteVault: "Confirm delete vault",
            labelConfirmDeleteRemoteVaultQuestion: 'Are you sure you want to delete the remote vault "{{name}}"?',
            labelConfirmDeleteRemoteVaultResult: "All data on our server, including version history, will be deleted. Your local files will stay intact.",
            labelConfirmDeleteRemoteVaultWarning: "This action is permanent and irreversible.",
            msgRemoteVaultDeleted: "{{name}} has been deleted.",
            msgDisconnectFromDeletedVault: "Obsidian Sync: The connected remote vault no longer exists.",
            buttonConnectToRemoteVault: "Connect",
            buttonDisconnectFromRemoteVault: "Disconnect",
            labelSyncStatus: "Sync: {{status}}",
            labelNotRemoteVaults: "You don't have any remote vaults.",
            labelNoSubscription: "You don't have an active Obsidian Sync subscription.",
            labelPleaseVisit: "Please visit",
            labelPreviewUnsupportedFileType: "Unable to preview {{type}} files.",
            buttonCreateNewRemoteVault: "Create new vault",
            labelSyncLog: "Sync log",
            optionEventTypeAll: "All",
            optionEventTypeErrors: "Errors",
            optionEventTypeSkipped: "Skipped",
            optionEventTypeMergeConflicts: "Merge conflicts",
            buttonCopySyncLog: "Copy sync log",
            msgSuccessfullyCopiedSyncLog: "Successfully copied sync log.",
            buttonRetry: "Retry",
            buttonPurchaseSubscription: "Purchase",
            labelThirdPartySyncWarning: "Conflicting file sync service detected",
            labelThirdPartySyncWarningDesc: "Warning: Your vault seems to be using {{service}} as a third party sync service. If you use Obsidian Sync with this vault, you may run into conflicts, file corruption, or data loss.",
            labelIcloudDriveWarning: "If you are using iCloud Drive, your Documents and Desktop folders might be synced by iCloud. This could cause conflicts with Obsidian Sync.",
            optionRemoteVault: "Remote vault",
            buttonChooseRemoteVault: "Choose",
            buttonManageRemoteVault: "Manage",
            optionRemoteVaultDescConnected: "Currently connected to the “{{name}}” remote vault.",
            optionRemoteVaultDescNotConnected: "Currently not connected to any remote vault.",
            optionSyncStatus: "Sync status",
            optionSyncStatusDescPaused: "Obsidian Sync is currently paused.",
            optionSyncStatusDescRunning: "Obsidian Sync is currently running.",
            optionDeviceName: "Device name",
            optionDeviceNameDesc: "This name will be displayed in the activity log. Leave empty to use the default name.",
            buttonResume: "Resume",
            buttonPause: "Pause",
            optionViewDeletedFiles: "Deleted files",
            optionViewDeletedFilesDesc: "View and restore deleted files.",
            optionSyncLog: "Activity log",
            optionSyncLogDesc: "View recent sync activities for debugging.",
            buttonView: "View",
            buttonBulkRestore: "Bulk restore",
            buttonRestoreFiles_zero: "Restore files",
            buttonRestoreFiles: "Restore {{count}} file",
            buttonRestoreFiles_plural: "Restore {{count}} files",
            msgRestoring: "Restoring...",
            msgRestoringComplete: "Restore complete: {{succeeded}} succeeded and {{failed}} failed.",
            optionVaultSize: "Storage usage",
            optionVaultSizeDesc: "You are using {{size}} out of {{limit}}",
            optionVaultSizeUnknown: "Unable to retrieve your vault size.",
            optionVaultSizeLoading: "Retrieving your vault size...",
            optionOverSize: "Vault size over limit",
            optionAlmostOverSize: "Vault size approaching limit",
            msgLargestFiles: "View largest files",
            msgLargestFilesDesc: "These are the remote files that are taking the most space. After deleting attachments, use the purge button to free up remote vault space.",
            buttonUpgradeStorage: "Upgrade storage",
            buttonPurgeRemote: "Purge",
            buttonHideMyChanges: "Hide my changes",
            tooltipPurgeRemote: "Permanently purge deleted attachments from remote vault to save space.",
            msgPurgeComplete: "Purge complete.",
            optionPreventSleep: "Prevent device sleep",
            optionPreventSleepDesc: "Prevents the device from going to sleep when there are still files to be synced.",
            optionSelectiveSync: "Selective sync",
            optionExcludedFolders: "Excluded folders",
            optionExcludedFolderDesc: "Prevent certain folders from being synced.",
            optionCurrentlyExcludedFolders: " These folders are currently excluded:",
            buttonManageExcludedFolders: "Manage",
            optionSyncImage: "Sync images",
            optionSyncImageDesc: "Sync image files with these extensions: {{extensions}}.",
            optionSyncAudio: "Sync audio",
            optionSyncAudioDesc: "Sync audio files with these extensions: {{extensions}}.",
            optionSyncVideo: "Sync videos",
            optionSyncVideoDesc: "Sync video files with these extensions: {{extensions}}.",
            optionSyncPdf: "Sync PDFs",
            optionSyncPdfDesc: "Sync PDF files.",
            optionSyncUnsupported: "Sync all other types",
            optionSyncUnsupportedDesc: "Sync unsupported file types.",
            optionVaultConfigSync: "Vault configuration sync",
            optionViewConfigFiles: "Settings version history",
            optionViewConfigFilesDesc: "View and restore version history of setting files.",
            optionSyncApp: "Main settings",
            optionSyncAppDesc: "Enable to sync editor settings, files & links settings, etc.",
            optionSyncAppearance: "Appearance settings",
            optionSyncAppearanceDesc: "Sync appearance settings like dark mode, active theme, and enabled snippets.",
            optionSyncAppearanceData: "Themes and snippets",
            optionSyncAppearanceDataDesc: "Sync downloaded themes and snippets. Whether they are enabled depends on the previous setting.",
            optionSyncHotkey: "Hotkeys",
            optionSyncHotkeyDesc: "Sync custom hotkeys.",
            optionSyncCorePlugin: "Active core plugin list",
            optionSyncCorePluginDesc: "Sync which core plugins are enabled.",
            optionSyncCorePluginData: "Core plugin settings",
            optionSyncCorePluginDataDesc: "Sync core plugin settings.",
            optionSyncCommunityPlugin: "Active community plugin list",
            optionSyncCommunityPluginDesc: "Sync which community plugins are enabled.",
            optionSyncCommunityPluginData: "Installed community plugins",
            optionSyncCommunityPluginDataDesc: "Sync installed community plugins (.js, .css, and manifest.json files) and their settings.",
            labelCommunityPluginDataWarningTitle: "Allow synced plugins to run on this device?",
            labelCommunityPluginDataWarning_1: "Obsidian Sync cannot verify the contents of plugins synced to this device, and they may differ from plugins published in the community directory.",
            labelCommunityPluginDataWarning_2: "Only enable this if the vault and connected devices are trusted.",
            buttonConfirmCommunityPluginDataWarning: "Yes, turn on plugin sync",
            labelSyncLoading: "Sync is still loading, please refresh this page later.",
            labelSyncIntroduction: "Obsidian Sync is Obsidian's add-on sync service with end-to-end encryption and version history.",
            labelAccountRequired: "To start syncing, please log in or create a new Obsidian account.",
            labelCurrentFile: "Current file",
            labelSyncChanges: "Sync changes",
            labelToday: "Today",
            labelYesterday: "Yesterday",
            labelThisWeek: "This week",
            labelOlder: "Older",
            labelLastSync: "Last sync",
            labelMore: "{{count}} more",
            buttonSignUp: "Sign up",
            buttonLogIn: "Log in",
            labelManageExcludedFolders: "Manage excluded folders",
            labelNumberOfFoldersExcluded: "Obsidian Sync is currently excluding {{folders}}.",
            labelAddExcludedFolder: "Exclude a folder",
            labelAddExcludedFolderDesc: "You can exclude both existing folders and folders that have not been created yet.",
            tooltipRemoveExcludedFolder: "Remove from excluded list",
            labelSetupConnection: "Setup connection",
            labelConnectingToVault: "Connecting...",
            labelConnectionFailed: "Connection failed",
            labelConnectionFailedDesc: "Failed to connect to remote vault.",
            labelNowConnectedToVault: "You're now connected to “{{name}}”.",
            buttonStartSyncing: "Start syncing",
            labelConfirmMergeVault: "Confirm Merge Vault",
            msgVaultHasNotes: "Your local vault already contains some notes.",
            msgVaultMergeWarning: "If you connect to the remote vault “{{name}}”, notes in your local vault will be merged with notes from your remote vault. In case of conflicts, the most recent version of the note will be preserved.",
            tooltipUpdateSettingOnAllDevices: "Please update this option and restart app on all the devices where you want it to take effect.",
            labelSharingWithUsers: "This remote vault is currently shared with the following people:",
            labelNotSharing: "This remote vault is not currently shared with anyone.",
            labelVaultsSharedWithYou: "Vaults shared with you",
            tooltipLeaveVaultSharing: "Stop collaborating on this vault",
            labelLeaveVaultConfirmation: "Confirm stop vault collaboration",
            labelLeaveVaultConfirmationDetails: "This will remove this vault from the list of vaults shared with you. This action cannot be reverted.",
            labelLeaveVaultConfirmationDetails_2: "Please contact the owner of the vault if you wish to collaborate on this vault again.",
            buttonLeave: "Leave",
            msgErrorFailedToFetch: "Failed to load remote vaults.",
            labelRequireSubscriptionToConnect: "You need an Obsidian Sync subscription to connect to this vault.",
            optionContactSupport: "Contact support",
            optionContactSupportDesc: "If you run into any issues with Obsidian Sync, please contact us so we can help you out! You can reach us at support@obsidian.md.",
            buttonCopyDebug: "Copy debug info",
            buttonEmailSupport: "Email support",
            labelSyncDisconnected: "Sync is not connected to a remote vault.",
            msgRemoteVaultLimitHit: "You have created the maximum number of remote vaults. In order to create a new remote vault, please upgrade your account or remove an existing one.",
            labelUpgradeVault: "Upgrade vault",
            labelUpgradeVaultEncryption: "Upgrade vault encryption",
            labelUpgradeVaultEncryptionDesc: "There is a new encryption version available for remote vaults.",
            labelMigrateRemoteVault: "Migrate remote vault",
            labelRemoteVaultConfiguration: "Remote vault configuration",
            buttonMigrate: "Migrate",
            msgRecreateRemoteVault: "This will delete your remote vault and recreate it with the latest encryption. Local files will not be affected, however your version history will be lost.",
            labelConfirmMigrate: "Confirm vault migration",
            msgMigratePreConfirmationPart1: "To upgrade your encryption, all data in the vault will be re-uploaded to the Obsidian Sync servers using the new encryption method. This process will permanently delete all data encrypted with the old encryption, including the version history for your vault.",
            msgMigratePreConfirmationPart2: "Important: we strongly recommend creating a backup of your vault before proceeding to prevent any potential data loss.",
            msgMigratePreConfirmationPart3: "After completing the upgrade, you will need to reconnect all your devices to the updated remote vault.",
            msgMigrateConfirmation: "Migrating your vault may take some time. You will need to keep Obsidian active on this device to re-upload all your notes and attachments. It is best to do this on your primary device.",
            msgProceedPrompt: "Do you want to proceed?",
            msgVaultMigrationStarted: "Vault migration in progress.",
            msgVaultMigrationCompleted: "Vault migration complete.",
            labelResolveConflicts: "Conflict resolution",
            labelResolveConflictsDesc: "Choose how conflicts are resolved when a note is independently modified on multiple devices.",
            optionAutomaticMerge: "Automatically merge",
            optionConflictFile: "Create conflict file"
        },
        fileRecovery: {
            name: "File recovery",
            desc: "Restore recent snapshots to recover from accidental data loss. Snapshots are only saved for Markdown files.",
            actionOpen: "Open local history",
            optionInterval: "Snapshot interval",
            optionIntervalDescription: "Minimal interval in minutes between two snapshots.",
            optionKeep: "History length",
            optionKeepDescription: "Number of days the snapshots are kept for.",
            optionOpenHistory: "Snapshots",
            optionOpenHistoryDescription: "View and restore saved snapshots.",
            buttonViewHistory: "View",
            optionClear: "Clear history",
            optionClearDescription: "Delete all snapshots.",
            buttonClearHistory: "Clear",
            labelClearWarning: "Are you sure you want to delete all snapshots? Files inside your vault will not be affected.",
            msgClearComplete: "Local history cleared.",
            labelNoHistoryFound: "Snapshots found.",
            placeholderChooseFile: "Choose a file...",
            labelSelectFile: "Please select a file on the left to view snapshots."
        },
        noteComposer: {
            name: "Note composer",
            desc: "Merge two notes or split one into two.",
            optionConfirmFileMerge: "Confirm file merge",
            optionConfirmFileMergeDescription: "Prompt before merge two files.",
            optionSplitReplacementText: "Text after extraction",
            optionSplitReplacementTextDescription: "What to show in place of the selected text after extracting it.",
            optionChoiceSplitReplacementTextLink: "Link to new file",
            optionChoiceSplitReplacementTextEmbed: "Embed new file",
            optionChoiceSplitReplacementTextNone: "None",
            optionTemplateFile: "Template file location",
            optionTemplateFileDescription: "Template file to use when merging or extracting. Available variables: {{content}}, {{fromTitle}}, {{newTitle}}, {{date:FORMAT}}, e.g. {{date:YYYY-MM-DD}}.",
            commandMergeFile: "Merge current file with another file...",
            actionMergeFile: "Merge entire file with...",
            labelNoFiles: "No files found.",
            instructionNavigate: "to navigate",
            instructionMerge: "to merge",
            instructionCreateNew: "to create new",
            instructionMergeAtTop: "to merge at top",
            instructionDismiss: "to dismiss",
            promptSelectFileToMerge: "Select file to merge into...",
            labelMergeFile: "Merge file",
            labelConfirmFileMerge: "Are you sure you want to merge “{{file}}” into “{{destination}}”? “{{file}}” will be deleted.",
            buttonMerge: "Merge",
            commandSplitFile: "Extract current selection...",
            commandExtractHeading: "Extract this heading...",
            instructionAppend: "to move to bottom",
            instructionPrepend: "to move to top",
            msgFailToFetchTemplate: "Failed to fetch template file: “{{template}}” not found.",
            msgFailToFindHeading: "Failed to find heading"
        },
        webViewer: {
            name: "Web viewer",
            historyName: "Web history",
            desc: "Open external links to web pages inside Obsidian.",
            actionOpen: "Open web viewer",
            actionShowHistory: "Show history",
            actionToggleReaderMode: "Toggle reader mode",
            actionCopyURL: "Copy URL",
            actionRemoveFromHistory: "Remove from history",
            actionClearHistory: "Clear history",
            actionOpenLink: "Open link",
            actionOpenLinkNewTab: "Open link in new tab",
            actionOpenLinkNewSplit: "Open link to the right",
            actionOpenLinkNewWindow: "Open link in new window",
            actionOpenLinkDefaultBrowser: "Open link in default browser",
            actionOpenLinkWebViewer: "Open link in web viewer",
            actionCopyLinkAddress: "Copy link address",
            actionBookmarkLink: "Bookmark link",
            actionSearchForQuery: "Search for “{{query}}”",
            actionExtractSelection: "Extract selection to new note",
            actionCopySelection: "Copy",
            actionCut: "Cut",
            actionPaste: "Paste",
            actionDelete: "Delete",
            actionSelectAll: "Select all",
            actionSaveToVault: "Save to vault",
            actionSaveImage: "Save image to vault",
            actionCopyImageLink: "Copy image link",
            actionBackward: "Backward",
            actionForward: "Forward",
            actionReload: "Reload",
            actionBookmarkPage: "Bookmark page",
            actionOpenDefaultBrowser: "Open in default browser",
            actionFocusAddressBar: "Focus address bar",
            actionSearchTheWeb: "Search the web",
            actionClearData: "Clear data",
            actionClearDataCookies: "Cookies",
            actionClearDataCookiesDesc: "May sign you out of websites.",
            actionClearDataCache: "Cached data",
            actionClearDataHistory: "History",
            actionClearDataAll: "All web viewer data",
            actionClearDataAllDesc: "Removes all of the above as well as local storage and active sessions.",
            labelNewWebViewer: "New web viewer",
            labelFailToLoad: "Unable to load site.",
            labelFailToLoadDesc: "Make sure you have the correct address.",
            actionReaderView: "Reader view",
            labelSearchTheWeb: "Search the web",
            labelWebViewerData: "Web viewer data",
            labelClearData: "Clear web viewer data",
            optionOpenExternalLinks: "Open external links",
            optionOpenExternalLinksDesc: "Open links in Obsidian rather than the system default.",
            optionHomepage: "Homepage",
            optionHomepageDesc: "What page to view when a web viewer is opened",
            optionSavedMarkdown: "Saved page folder",
            optionSavedMarkdownDesc: "Websites saved as markdown will be placed here.",
            optionSearchEngine: "Search engine",
            optionSearchEngineDesc: "Search engine used when searching from the address bar.",
            optionSearchEngineCustom: "Custom search engine",
            optionSearchEngineCustomDesc: "Use %s in place of the query.",
            optionSearchEngineCustomDropDown: "Custom",
            optionEnableAdblock: "Enable ad blocker",
            optionEnableAdblockDesc: "If enabled, the filter lists below will be applied to all web viewer tabs.",
            optionAdblockLists: "Ad blocking rules",
            optionAdblockListsDesc: "One ad block list URL per line. Shared by all vaults.",
            optionAdblockFrequency: "Ad block update frequency",
            optionAdblockFrequencyDesc: "Days between updating filter lists. 0 indicates disabled. Shared by all vaults.",
            titleClearDataModal: "Clear web viewer data",
            msgErrorExtractingContent: "Unexpected error extracting content.",
            msgErrorFindingContent: "Unable to find content to extract."
        },
        canvas: {
            name: "Canvas",
            desc: "Arrange and connect notes on an infinite canvas.",
            actionAddNote: "Add note from vault",
            actionAddMedia: "Add media from vault",
            actionAddCard: "Add card",
            actionAddWebsite: "Add web page",
            actionCreateGroup: "Create group",
            actionCreateWithSize: "Create a card with specific size",
            actionConvertToFile: "Convert to file...",
            actionDragToAddNote: "Drag to add note from vault",
            actionDragToAddMedia: "Drag to add media from vault",
            actionDragToAddCard: "Drag to add card",
            actionEditLabel: "Edit label",
            actionRemoveLabel: "Remove label",
            actionSearchFile: "Search for file",
            actionSetColor: "Set color",
            actionAlign: "Align",
            actionAlignLeft: "Align left",
            actionAlignCenter: "Align center",
            actionAlignRight: "Align right",
            actionAlignTop: "Align top",
            actionAlignMiddle: "Align middle",
            actionAlignBottom: "Align bottom",
            actionDistributeHorizontalSpacing: "Distribute horizontal spacing",
            actionDistributeVerticalSpacing: "Distribute vertical spacing",
            actionJustifyHorizontally: "Justify horizontally",
            actionJustifyVertically: "Justify vertically",
            actionArrangeHorizontally: "Arrange in a row",
            actionArrangeVertically: "Arrange in a column",
            actionArrangeGrid: "Arrange in a grid",
            actionExportPng: "Export as image",
            actionJumpToGroup: "Jump to group",
            actionSetBackground: "Set background",
            actionEditBackground: "Edit background",
            actionReplaceBackground: "Replace background",
            actionRemoveBackground: "Remove background",
            labelNoImages: "No images found.",
            labelNoMedia: "No media found.",
            labelExportPngDesc: "Export “{{title}}” as a PNG file with the settings below.",
            labelExportPngDimensions: "Estimated image dimensions: {{dimensions}}",
            labelDistribute: "Distribute",
            labelJustify: "Justify",
            labelArrange: "Arrange",
            labelAlways: "Always",
            labelHover: "On hover",
            labelNever: "Never",
            labelNoSectionFound: "No section found",
            optionWheelBehavior: "Default mouse wheel behavior",
            optionModDragBehavior: "Default {{key}} behavior",
            optionShowMenu: "Show menu",
            optionNewCanvasLocation: "Default location for new canvas files",
            optionNewCanvasLocationDescription: "Where newly created canvas files are placed.",
            optionNewCanvasFolderPath: "Folder to create new canvas files in",
            optionNewCanvasFolderPathDescription: "Newly created canvas files will appear under this folder.",
            optionNodeLabel: "Show card names",
            optionSnapToGrid: "Snap to grid",
            optionSnapToGridDesc: "Snap cards to the background grid when moving and resizing.",
            optionSnapToObjects: "Snap to objects",
            optionSnapToObjectsDesc: "Snap cards to nearby objects when moving and resizing.",
            optionZoomBreakpoint: "Zoom threshold for hiding card content",
            optionZoomBreakpointDesc: "Lower values will increase performance but hide card content sooner when zooming out.",
            optionExportPngShowLogo: "Show logo",
            optionExportPngShowLogoDesc: "This will add an Obsidian logo to the bottom left.",
            optionExportPngPrivacyMode: "Privacy mode",
            optionExportPngPrivacyModeDesc: "This will obscure any text on your canvas.",
            optionExportPngZoom: "Zoom",
            optionExportPngZoomDesc: "A higher zoom will generate a higher resolution image.",
            optionExportPngFrame: "Viewport",
            optionExportPngFrameDesc: "Choose to render the entire canvas or just the current visible viewport.",
            optionExportPngFrameFull: "Full canvas",
            optionExportPngFrameViewport: "Viewport only",
            optionBackgroundCover: "Cover",
            optionBackgroundRatio: "Keep aspect ratio",
            optionBackgroundRepeat: "Repeat",
            actionNewCanvas: "New canvas",
            actionDuplicate: "Duplicate",
            actionRemove: "Remove",
            actionNarrowHeading: "Narrow to heading...",
            actionNarrowBlock: "Narrow to block...",
            actionNarrowBasesView: "Pin view...",
            actionSwapFile: "Swap file...",
            actionChangeUrl: "Change URL...",
            actionZoomToFit: "Zoom to fit",
            actionZoomToSelection: "Zoom to selection",
            actionReloadPage: "Reload page",
            actionFollowConnection: "Follow connection",
            commandCreateNewCanvas: "Create new canvas",
            commandConvertToFile: "Convert to file...",
            instructionNarrowHeading: "to embed heading",
            instructionNarrowBlock: "to embed block",
            instructionJumpToGroup: "to navigate to group",
            promptToNarrow: "Type to find file, heading, or block",
            labelEnterUrl: "Enter URL",
            labelEmptyEmbed: "“{{linktext}}” could not be found.",
            promptAddText: "Add text...",
            promptStartSearch: "Type to search...",
            labelCanvasHelp: "Canvas help",
            labelCanvasSettings: "Canvas settings",
            labelNoNarrow: "Show entire file",
            labelShowDefaultView: "Show default view",
            labelReadonly: "Read-only",
            labelDisableReadonly: "Disable read-only",
            labelPan: "Pan",
            labelPanHorizontal: "Pan horizontally",
            labelZoom: "Zoom",
            labelSelectAll: "Select all",
            labelAddRemoveSelection: "Add to / remove from selection",
            labelCloneCard: "Clone card",
            labelConstrainMovementAxis: "Constrain card movement to axis",
            labelDisableDragSnapping: "Disable snapping while dragging",
            labelRemoveCard: "Remove card",
            labelDragFromBelow: "Drag from below or double click",
            labelLongpress: "Touch and hold to add / move / select",
            labelDragPan: "Drag to pan",
            labelPinchZoom: "Pinch to zoom",
            labelSpaceDragPan: "Space + Drag to pan",
            labelScrollToZoom: "Scroll to zoom",
            labelUntitledGroup: "Untitled group",
            labelLineDirection: "Line direction",
            labelNondirectional: "Nondirectional",
            labelUnidirectional: "Unidirectional",
            labelBidirectional: "Bidirectional",
            labelImage: "Image",
            labelStyle: "Style",
            msgNoGroupsFound: "No groups found",
            msgExportFailedEmptyCanvas: "Cannot export an empty canvas",
            msgUpdatingLinks: "Canvas detected file renames affecting {{count}} canvas file, updating...",
            msgUpdatingLinks_plural: "Canvas detected file renames affecting {{count}} canvas files, updating...",
            msgUpdatedLinks: "Canvas updated {{count}} embed card",
            msgUpdatedLinks_plural: "Canvas updated {{count}} embed cards"
        },
        bases: {
            name: "Bases",
            desc: "Create custom views that let you edit, sort, and filter files using their properties.",
            actionNewBase: "New base",
            actionAddProperty: 'Add "{{name}}" property',
            actionAddSummary: 'Add "{{name}}" summary',
            actionAddFormula: "Add formula",
            actionHideAll: "Hide all",
            actionToggleVisibility: "Toggle visibility",
            actionDeleteFormula: "Delete formula",
            actionSetDefaultView: "Default view",
            actionDuplicateView: "Duplicate view",
            actionDeleteView: "Delete view",
            actionDeleteSummary: "Delete summary",
            actionExportCSV: "Export CSV...",
            commandCreateNew: "Create new base",
            commandInsertNew: "Insert new base",
            commandCopyTable: "Copy table to clipboard",
            commandChangeView: "Switch view...",
            commandAddView: "Add view",
            commandAddItem: "Add item",
            buttonAddView: "Add view",
            buttonAddFilter: "Add filter",
            buttonAddFilterGroup: "Add filter group",
            buttonShowAll: "Show all",
            buttonShowAllCount: "Show all ({{count}})",
            buttonAddSummary: "Add summary",
            buttonHideSummary: "Hide summary",
            labelAllViews: "All views",
            labelCurrentView: "This view",
            placeholderSearchProperty: "Find or create...",
            labelComputedProperties: "Computed properties",
            labelPropertyType: "Property type",
            labelHideProperty: "Hide property",
            labelShowProperty: "Show property",
            labelEditProperty: "Edit property",
            titleEditProperty: "Edit {{name}}",
            labelConfigureView: "Configure view",
            labelViewLayout: "Layout",
            labelGlobalFilters: "Global filters",
            labelViewFilters: "View filters",
            labelViewName: "View name",
            labelDefaultView: "View",
            labelDisplayName: "Display name",
            labelSummaryName: "Summary name",
            labelFormula: "Formula",
            labelViews: "Views",
            labelSort: "Sort",
            labelFilter: "Filter",
            labelSearch: "Search",
            labelProperties: "Properties",
            labelNewItem: "New",
            labelSearchResults: "Showing {{count}}",
            labelNewItemTemplateFile: "New item template file",
            labelNewItemFolder: "New item folder",
            labelAnyOfTheFollowing: "Any of the following are true",
            labelAllTheFollowing: "All the following are true",
            labelNoneOfTheFollowing: "None of the following are true",
            labelWhere: "where",
            labelOr: "or",
            labelAnd: "and",
            labelPropertyKey: "Property",
            labelUntitledProperty: "Untitled",
            labelFilePropFile: "file",
            labelFilePropName: "file name",
            labelFilePropBaseName: "file base name",
            labelFilePropFullName: "file full name",
            labelFilePropPath: "file path",
            labelFilePropFolder: "folder",
            labelFilePropExt: "file extension",
            labelFilePropCtime: "created time",
            labelFilePropMtime: "modified time",
            labelFilePropSize: "file size",
            labelFilePropBacklinks: "file backlinks",
            labelFilePropLinks: "file links",
            labelFilePropEmbeds: "file embeds",
            labelFilePropTags: "file tags",
            labelAddSort: "Add sort",
            labelGroupBy: "Group by",
            labelGroup: "Group",
            labelDisplay: "Display",
            labelResults: "Results",
            labelSortManual: "Manual",
            actionAddGroup: "Add group",
            labelSortBy: "Sort by",
            labelLimit: "Limit number of results",
            labelSortAZ: "A → Z",
            labelSortZA: "Z → A",
            labelSortOldNew: "Old to new",
            labelSortNewOld: "New to old",
            labelSort01: "0 → 1",
            labelSort10: "1 → 0",
            msgInvalidViewName: "View name cannot contain: ",
            msgDuplicateViewName: "View name already exists.",
            msgEmptyViewName: "View name cannot be empty.",
            msgFilterSimpleUnavailable: "This filter cannot be represented by the simple filter builder.",
            msgFilterCannotParse: "Filter cannot be parsed. Basic filter builder cannot be used.",
            msgErrorInvalidPropertiesSection: "Invalid properties configuration.",
            msgErrorInvalidPropertyConfig: 'Invalid property config for "{{ name }}".',
            msgErrorRegisterView: 'Unable to add new Bases view "{{ viewId }}". A view with this ID already exists.',
            msgErrorUnableToParse: "Unable to parse your base file:",
            msgErrorViewNotFound: 'View "{{ view }}" not found',
            msgErrorUnknownViewType: "Unknown view type: {{ viewtype }}",
            msgErrorUnknownPropertyType: "Unknown property type: {{ type }}",
            msgErrorViewType: "Views must be an array",
            msgErrorDisplayValues: "Display values must be strings. Value for property {{ key }} is not.",
            msgErrorMustBeAType: '"{{ key }}" must be a {{ type }}',
            msgErrorFilterType: '"filters" must be a string or an object',
            msgErrorFilterMustBeArray: '"{{ conjunction }}" filter must be an array',
            msgErrorFilterAllowedKeys: '"filters" may only have one of an "and", "or", or "not" keys.',
            msgErrorFilterFailedToEvaluate: "Failed to evaluate a filter: {{ message }}",
            msgErrorFormulaValues: "Formula values must be strings. Value for property {{ key }} is not.",
            msgErrorComputedFailedToCompute: 'Failed to compute value of property "{{ key }}": {{ message }}',
            msgErrorInvalidQueryFormat: "Query is an invalid format. It should be a YAML object.",
            msgErrorViewInvalidFormat: '"view" items must be a YAML object, however item {{ index }} is not',
            msgErrorViewNameInvalid: 'Missing or invalid "name" in view {{ index }}',
            msgErrorViewMissingRequiredKey: '"{{ key }}" is required in view "{{ viewName }}"',
            msgErrorViewIncorrectType: '"{{ key }}" must be a {{ type }} in view "{{ viewName }}"',
            msgErrorViewIncorrectValueType: '"{{ key }}" values must all be of type {{ type }} in view "{{ viewName }}"',
            msgErrorViewParsingFilters: 'Unable to parse filters in view "{{ viewName }}": {{ message }}',
            msgErrorInfiniteLoop: "Infinite loop detected in formula",
            msgErrorInvalidProperty: "Invalid property",
            msgNewItemFiltered: "This note will be filtered out because it doesn't match your criteria",
            placeholderFilterAdvancedMode: "Advanced filter",
            placeholderLimit: "e.g. 10",
            tooltipFilterAdvancedMode: "Advanced filter",
            tooltipFilterSimpleMode: "Simple filter",
            tooltipRemoveFilter: "Remove filter",
            labelGroupKeyNone: "None",
            list: {
                name: "List",
                labelMarkers: "Markers",
                labelIndentProperties: "Indent properties",
                labelPropertySeparator: "Property separator",
                optionBullet: "Bullet",
                optionNumber: "Number",
                optionNone: "None"
            },
            cards: {
                name: "Cards",
                labelCardSize: "Card size",
                labelImageProperty: "Image property",
                labelImageFit: "Image fit",
                optionImageFitCover: "Cover",
                optionImageFitContain: "Contain",
                labelImageAspectRatio: "Image aspect ratio"
            },
            kanban: {
                name: "Kanban",
                actionEditColumns: "Edit groups...",
                actionHideColumn: "Hide column",
                labelColumnWidth: "Column width",
                titleNoGroupBy: "Add columns",
                textNoGroupBy: "Choose a property to group by.",
                actionChooseProperty: "Choose property",
                titleNoColumns: "No columns",
                textNoColumns: "Select groups to show as columns."
            },
            table: {
                name: "Table",
                actionHideColumn: "Hide column",
                actionEditProperty: "Edit property...",
                actionEditFormula: "Edit formula...",
                actionSortDefault: "Clear sort",
                actionSortAZ: "Sort A → Z",
                actionSortZA: "Sort Z → A",
                labelRowHeight: "Row height",
                optionShort: "Short",
                optionMedium: "Medium",
                optionTall: "Tall",
                optionExtraTall: "Extra tall",
                actionSelectSummary: "Summarize...",
                actionGroupBy: "Group by this property",
                actionResizeColumn: "Resize column...",
                actionResetColumnSize: "Reset column size",
                tooltipDragToResize: "Drag to resize",
                actionClearSelection: "Clear values",
                labelSummary: "Summary"
            }
        }
    },
    formulas: {
        msgErrorParseFormula: 'Failed to parse formula "{{ formula }}"',
        msgErrorInvalidFunction: 'Cannot find function "{{ function }}"',
        msgErrorInvalidInstanceFunction: 'Cannot find function "{{ function }}" on type {{ type }}',
        msgErrorNotEnoughArguments: 'Cannot call function "{{ function }}", not enough arguments.',
        msgErrorTooManyArguments: 'Cannot call function "{{ function }}", too many arguments.',
        msgErrorTypeError: 'Type error in "{{ function }}", parameter "{{ parameter }}". Expected {{ expected }}, given {{ given }}.',
        msgErrorInvalidArrayAccess: 'Cannot access index "{{ index }}" of non-array value',
        msgErrorInvalidObjectAccess: 'Cannot find "{{ index }}" on type {{ type }}',
        funcs: {
            labelGlobalNow: "Returns a date object representing the current moment.",
            labelGlobalToday: "Returns a date object representing the current date. The time portion is set to zero.",
            labelGlobalDate: "Returns a date object representing the parsed input timestamp or date object.",
            labelGlobalIf: "Returns the `trueResult` if `condition` is true, or is a truthy value, or `falseResult` otherwise.",
            labelGlobalMin: "Returns the smallest of all the provided numbers.",
            labelGlobalMax: "Returns the largest of all the provided numbers.",
            labelGlobalRandom: "Returns a random number between 0 and 1.",
            labelGlobalList: "Wrap the provided `element` in a list, creating a list with a single element. If the `element` is a list, return it unmodified.",
            labelGlobalLink: "Parses a string `path` and returns a Link object that renders as a link to the path given.",
            labelGlobalNumber: "Attempt to return the provided value as a number.",
            labelGlobalDuration: "Parse a string as a duration.",
            labelGlobalImage: "Returns an image object which will render the image in the view.",
            labelGlobalIcon: "Returns a string that represents the icon name to be rendered using Lucide. The icon name must match a supported Lucide icon.",
            labelGlobalFile: "Attempt to locate a file for a given path or link.",
            labelGlobalHtml: "Converts a string into a code snippet that renders as HTML.",
            labelGlobalEscapeHtml: "Escapes special characters in a string to make it safe for inclusion in HTML.",
            labelGlobalMarkdown: "Converts a string into a code snippet that renders as Markdown.",
            labelValueToString: "Returns the string representation of any value.",
            labelValueIsTruthy: "Return the value coerced into a boolean.",
            labelValueIsType: "Returns true if the value is of the provided type.",
            labelNullIsEmpty: "Returns true.",
            labelStringStartsWith: "Returns true if this string starts with `query`.",
            labelStringEndsWith: "Returns true if this string ends with `query`.",
            labelStringTrim: "Removes whitespace from both ends of the string.",
            labelStringTitle: "Converts the string to title case (first letter of each word capitalized).",
            labelStringIsEmpty: "Returns true if the string has no characters, or is not present.",
            labelStringReplace: "Returns a string with occurrences of `pattern` replaced with the `replacement`.",
            labelStringLower: "Returns the string converted to lower case.",
            labelStringSplit: "Returns an list of `n` substrings by splitting on `separator`.",
            labelStringContains: "Returns true if the string contains `value`.",
            labelStringContainsAny: "Returns true if the string contains at least one of the `values`.",
            labelStringContainsAll: "Returns true if the string contains all of the `values`.",
            labelStringSlice: "Returns a substring from `start` (inclusive) to `end` (exclusive).",
            labelStringRepeat: "Returns a string that is constructed from repeating this string the specified times.",
            labelNumberAbs: "Returns the absolute value of the number.",
            labelNumberFloor: "Rounds the number down to the nearest integer.",
            labelNumberCeil: "Rounds the number up to the nearest integer.",
            labelNumberRound: "Rounds the number to the nearest integer.",
            labelNumberToFixed: "Returns a string with the number in fixed-point notation.",
            labelNumberIsEmpty: "Returns true if the number is not present.",
            labelListIsEmpty: "Returns true if the list has no elements.",
            labelListEarliestLatest: "Returns the earliest/latest date value in the list.",
            labelListMedian: "Returns the median of the number values in the list.",
            labelListMean: "Returns the mean of the number values in the list.",
            labelListMinMax: "Returns the minimum/maximum of the number values in the list.",
            labelListSum: "Returns the sum of the number values in the list.",
            labelListStdDev: "Returns the standard deviation of the number values in the list.",
            labelListJoin: "Joins all list elements into a single string.",
            labelListReverse: "Reverses the list in place.",
            labelListFlat: "Flattens nested list into a single list.",
            labelListUnique: "Removes duplicate elements.",
            labelListContains: "Returns true if the list contains `value`.",
            labelListContainsAny: "Returns true if the list contains at least one of the `values`.",
            labelListContainsAll: "Returns true if the list contains all of the `values`.",
            labelListSlice: "Returns a shallow copy of a portion of the list from `start` (inclusive) to `end` (exclusive).",
            labelListSort: "Sorts list elements from smallest to largest.",
            labelListMap: "Transform each element of this list by calling a conversion function, which uses the variables `index` and `value`, and returns the new value to be placed in the list.",
            labelListFilter: "Filter the elements of this list by calling a filter function, which uses the variables `index` and `value`, and returns a boolean value for whether the element should be kept.",
            labelListReduce: "Reduce the elements of this list by calling a reduce function, which uses the variables `value` and `acc`, and returns a value which will become `acc` when calling the function for the following element of the list.",
            labelObjectIsEmpty: "Returns true if the object has no own properties.",
            labelObjectKeys: "Returns a list containing the keys of the object.",
            labelObjectValues: "Returns a list containing the values of the object.",
            labelObjectMap: "Transform each key value pair of this object into a list by calling a conversion function, which uses the variables `key` and `value`, and returns the new value to be placed in the list.",
            labelObjectFilter: "Filter the elements of this object by calling a filter function, which uses the variables `key` and `value`, and returns a boolean value for whether the element should be kept.",
            labelRegExpMatches: "Returns true if the regular expression matches `value`.",
            labelDateFormat: "Returns the date formatted as specified by a Moment.js format string.",
            labelDateDate: "Returns a date object with the time removed.",
            labelDateTime: "Returns the time.",
            labelDateRelative: "Returns a readable comparison of the date to the current datetime.",
            labelDateIsEmpty: "Returns false.",
            labelFileAsLink: "Returns a Link object that renders as a functioning link.",
            labelFileHasLink: "Returns true if `file` links to `otherFile`.",
            labelFileInFolder: "Returns true if the file is in the specified folder.",
            labelFileHasTag: "Returns true if the file has any of the tags in `values`.",
            labelFileHasProperty: "Returns true if the note has the given file property.",
            labelLinkLinksTo: "Returns whether the file represented by the `link` has a link to `file`.",
            labelLinkAsFile: "Returns a file object if this links resolves to one.",
            labelTagMatches: "Returns if the given string matches the current tag."
        }
    },
    pdf: {
        actionHighlightAll: "Highlight all",
        actionMatchDiacritics: "Match diacritics",
        actionWholeWords: "Whole words",
        actionShowThumbnails: "Thumbnails",
        actionShowOutline: "Table of contents",
        actionRevealInOutline: "Reveal page in table of contents",
        actionToggleSidebar: "Toggle sidebar",
        actionPreviousPage: "Previous page",
        actionNextPage: "Next page",
        actionFitWidth: "Fit width",
        actionFitHeight: "Fit height",
        actionSavePDFLocation: "Save current position in document",
        actionCopyAnnotation: "Copy annotation",
        actionCopyQuote: "Copy as quote",
        actionCopySelectionLink: "Copy link to selection",
        actionCopyAnnotLink: "Copy link to annotation",
        actionCopySectionLink: "Copy link to section",
        actionCopySectionLinkTitle: "Copy link to “{{title}}”",
        actionCopyPageLink: "Copy link to page {{page}}",
        msgMaxSearchResults: "{{current}} of over {{limit}} matches",
        msgSearchCount: "{{current}} of {{total}} match",
        msgSearchCount_plural: "{{current}} of {{total}} matches",
        msgPasswordProtected: "This PDF is password protected",
        msgInvalidPassword: "Invalid password",
        msgEnterPassword: "Enter the password below",
        labelOfPages: "of {{count}}",
        labelPageOfPages: "({{current}} of {{count}})",
        labelSpreadSingle: "Single page",
        labelSpreadOdd: "Two-page (odd)",
        labelSpreadEven: "Two-page (even)",
        tooltipSidebarOptions: "Sidebar options",
        tooltipDisplayOptions: "Display options",
        labelAdaptToTheme: "Adapt to theme",
        labelPage: "page {{page}}",
        page_landmark: "Page {{page}}",
        thumb_page_title: "Page {{page}}",
        thumb_page_canvas: "Page {{page}}",
        text_annotation_type: "[{{type}} Annotation]",
        annotation_date_string: "{{date}}, {{time}}"
    },
    properties: {
        types: {
            optionMultitext: "List",
            optionUnknown: "Unknown",
            optionText: "Text",
            optionAliases: "Aliases",
            optionTags: "Tags",
            optionFolder: "Folder",
            optionFile: "File",
            optionPropertyName: "Property",
            optionDate: "Date",
            optionDatetime: "Date & time",
            optionNumber: "Number",
            optionCheckbox: "Checkbox"
        },
        valueSuggestion: {
            keyLinkNote: "Type [[",
            instructionLinkNote: "to link note",
            instructionDismiss: "to dismiss"
        },
        optionPropertyType: "Property type",
        optionSort: "Sort",
        msgEmptyPropertyName: "Property name cannot be empty.",
        msgDuplicatePropertyName: "Property already exists",
        msgInvalidTag: "Invalid tag name",
        msgInvalidNumber: "Invalid number",
        msgInvalidProperties: "Failed to read properties.",
        labelNoValue: "Empty",
        labelHeading: "Properties",
        labelInvalidHeading: "Invalid properties",
        labelShowSource: "Show source",
        labelInvalidYamlMarker: "Syntax error. Your frontmatter is invalid.",
        labelAddPropertyButton: "Add property",
        labelTypeMismatchWarning: "Type mismatch, expected {{type}}",
        labelTypeMismatchWarningGeneric: "Type mismatch",
        labelChangePropertyType: "Display as {{type}}?",
        labelChangePropertyTypeDesc: "Your {{oldType}} data is not compatible. It will be adapted to fit the new format."
    },
    table: {
        labelColumn: "Column",
        labelRow: "Row",
        actionRowAfter: "Add row below",
        actionColumnAfter: "Add column to the right",
        actionRowBefore: "Add row above",
        actionRowUp: "Move row up",
        actionRowDown: "Move row down",
        actionColumnBefore: "Add column to the left",
        actionColumnLeft: "Move column left",
        actionColumnRight: "Move column right",
        actionDuplicateRow: "Duplicate row",
        actionDuplicateColumn: "Duplicate column",
        actionDeleteRow: "Delete row",
        actionDeleteColumn: "Delete column",
        actionAlignLeft: "Align left",
        actionAlignCenter: "Align center",
        actionAlignRight: "Align right",
        actionDeleteSelection: "Delete cells",
        actionClearSelection: "Clear cells",
        actionSortAZ: "Sort by column (A to Z)",
        actionSortZA: "Sort by column (Z to A)",
        labelCommand: "Table: {{command}}"
    },
    callout: {
        optionType: "Callout type",
        type: {
            info: "Info",
            important: "Important",
            tip: "Tip",
            success: "Success",
            question: "Question",
            warning: "Warning",
            quote: "Quote",
            example: "Example",
            none: "None"
        },
        optionOther: "Other...",
        optionOtherPlaceholder: "Callout type..."
    },
    nouns: {
        count: "{{count}}",
        wordWithCount: "{{count}} word",
        wordWithCount_plural: "{{count}} words",
        resultWithCount: "{{count}} result",
        resultWithCount_plural: "{{count}} results",
        characterWithCount: "{{count}} character",
        characterWithCount_plural: "{{count}} characters",
        linkWithCount: "{{count}} link",
        linkWithCount_plural: "{{count}} links",
        fileWithCount: "{{count}} file",
        fileWithCount_plural: "{{count}} files",
        folderWithCount: "{{count}} folder",
        folderWithCount_plural: "{{count}} folders",
        backlinkWithCount: "{{count}} backlink",
        backlinkWithCount_plural: "{{count}} backlinks",
        tabsWithCount: "{{count}} tab",
        tabsWithCount_plural: "{{count}} tabs",
        propertiesWithCount: "{{count}} property",
        propertiesWithCount_plural: "{{count}} properties",
        siteWithCount: "{{count}} site",
        siteWithCount_plural: "{{count}} sites",
        pluginWithCount: "{{count}} plugin",
        pluginWithCount_plural: "{{count}} plugins",
        pluginActiveWithCount: "{{count}} active",
        snippetActiveWithCount: "{{count}} snippet",
        snippetActiveWithCount_plural: "{{count}} snippets",
        themeWithCount: "{{count}} theme",
        themeWithCount_plural: "{{count}} themes"
    },
    main: {
        buttonCancel: "Cancel",
        buttonOk: "OK",
        buttonCopy: "Copy",
        buttonOpenLink: "Open Link",
        buttonOpenFile: "Open this file",
        buttonRunFile: "Run File",
        externalLinkTitle: "Open external link?",
        externalLinkMessage: "This link will open an external application outside of Obsidian. Only proceed if you trust the source of this link.",
        externalLinkAlwaysOpen: "Always open {{scheme}}:// links",
        remoteFileTitle: "Remote file warning",
        remoteFileMessage: `This file is located on a remote server, and may be dangerous.
Are you sure you want to open it?`,
        remoteFileLocation: "Location: {{location}}",
        networkDriveTitle: "Network drive access",
        networkDriveMessage: "This content is requesting data from a network drive. Allowing this may expose your login credentials or other sensitive information to the remote host.",
        networkDriveHost: "Host: {{host}}",
        buttonAllow: "Allow",
        executableFileTitle: "Run executable file?",
        executableFileMessage: "This link points to an executable file. Running it could harm your computer.",
        executableFileLocation: "File: {{path}}",
        vaultNotFoundTitle: "Vault not found.",
        vaultNotFoundMessage: "Unable to find a vault for the URL {{url}}",
        supportedFiles: "Supported files"
    }
};
if (typeof window !== "undefined") {
    window.OBSIDIAN_DEFAULT_I18N = it;
}
const Oo = {
    am: "አማርኛ",
    ar: "اَلْعَرَبِيَّةُ",
    be: "беларуская мова",
    bg: "български език",
    bn: "বাংলা",
    ca: "català",
    cs: "čeština",
    da: "Dansk",
    de: "Deutsch",
    el: "Ελληνικά",
    en: "English",
    "en-GB": "English (GB)",
    es: "Español",
    fa: "فارسی",
    fi: "suomi",
    fr: "Français",
    ga: "Gaeilge",
    gl: "Galego",
    he: "עברית",
    hu: "Magyar",
    id: "Bahasa Indonesia",
    it: "Italiano",
    ja: "日本語",
    ka: "ქართული",
    kab: "Taqbaylit",
    km: "ខ្មែរ",
    ko: "한국어",
    lv: "Latviešu",
    ms: "Bahasa Melayu",
    ne: "नेपाली",
    nl: "Nederlands",
    no: "Norsk",
    pl: "Polski",
    pt: "Português",
    "pt-BR": "Português do Brasil",
    ro: "Română",
    ru: "Pусский",
    sa: "संस्कृतम्",
    si: "සිංහල",
    sk: "Slovenčina",
    sq: "Shqip",
    sr: "српски језик",
    sv: "Svenska",
    ta: "தமிழ்",
    th: "ไทย",
    tr: "Türkçe",
    uk: "Українська",
    uz: "oʻzbekcha",
    vi: "Tiếng Việt",
    zh: "简体中文",
    "zh-TW": "繁體中文"
};
const $t = Object.keys(Oo).sort();
const Eo = [
    "ar",
    "bn",
    "de",
    "en",
    "es",
    "fr",
    "it",
    "ja",
    "ko",
    "pl",
    "pt-BR",
    "ro",
    "ru",
    "sv",
    "zh"
];
const No = [
    "ar",
    "bn",
    "ca",
    "cs",
    "da",
    "de",
    "el",
    "en",
    "es",
    "fa",
    "fi",
    "fr",
    "he",
    "hu",
    "id",
    "it",
    "ja",
    "km",
    "ko",
    "nl",
    "no",
    "pl",
    "pt",
    "pt-BR",
    "ro",
    "ru",
    "sk",
    "sv",
    "th",
    "tr",
    "uk",
    "vi",
    "zh",
    "zh-TW"
];
function jt(n, e) {
    if (e.includes(n)) {
        return n;
    }
    let a = n.split("-")[0];
    if (e.includes(a)) {
        return a;
    }
    return "en";
}
function Fe(n, e = "") {
    let a = jt(n, Eo);
    let u = a === "en" ? "https://obsidian.md" : `https://obsidian.md/${a}`;
    let p = e.replace(/^\/+/, "");
    if (p) {
        return `${u}/${p}`;
    }
    return u;
}
function qt(n, e = "") {
    let a = jt(n, No);
    let u = a === "en" ? "https://obsidian.md/help" : `https://obsidian.md/${a}/help`;
    let p = e.replace(/^\/+/, "");
    if (p) {
        return `${u}/${p}`;
    }
    return u;
}
function format(n, e, a) {
    if (typeof n === "number") {
        return n.toLocaleString(a);
    }
    if (e === "lowercase" && typeof n === "string") {
        return n.toLocaleLowerCase(a);
    }
    if (e === "capitalize" && typeof n === "string") {
        return n.charAt(0).toLocaleUpperCase(a) + n.slice(1);
    }
    return n;
}
function at(n, e) {
    let a = {};
    for(let u in n){
        if (Object.hasOwn(n, u)) {
            let p = e(u);
            let g = n[u];
            if (typeof g === "string") {
                a[p] = g;
            } else {
                a[p] = at(g, e);
            }
        }
    }
    return a;
}
function lt(n) {
    return n.replace(/[A-Z]/g, (e)=>`-${e.toLowerCase()}`).replace(/_[0-9]/g, (e)=>`-${e.substring(1)}`);
}
function Yt(n) {
    let e = {};
    for(let a in n){
        if (!Object.hasOwn(n, a)) {
            continue;
        }
        let u = n[a];
        if (!u) {
            continue;
        }
        let p = a.split(".");
        let g = e;
        for(let S = 0; S < p.length - 1; S++){
            let T = p[S];
            if (!Object.hasOwn(g, T)) {
                g[T] = {};
            }
            g = g[T];
        }
        g[p[p.length - 1]] = u;
    }
    return e;
}
function Qt(n) {
    function e(a) {
        let u = {};
        let p = (g, S)=>{
            if (typeof g === "string") {
                return n(a + g, S);
            }
            if (a) {
                return n(a.slice(0, -1), g);
            }
            return "";
        };
        return new Proxy(p, {
            get (g, S) {
                if (typeof S !== "symbol") {
                    if (Object.hasOwn(u, S)) {
                        return u[S];
                    }
                    return u[S] = e(`${a + lt(S)}.`);
                }
            }
        });
    }
    return e("");
}
const defaultNS = "default";
const fallbackLng = "en";
let Te;
function Xt(n, language) {
    Te = require(F.join(n, "lib", "i18next.min.js"));
    Te.init({
        fallbackLng,
        ns: [
            defaultNS
        ],
        defaultNS,
        initImmediate: false,
        interpolation: {
            alwaysFormat: true,
            escapeValue: false,
            format
        }
    });
    let a = {
        main: at(it.main, lt)
    };
    Te.addResourceBundle(fallbackLng, defaultNS, a);
    let u = F.join(n, "i18n");
    let p = F.join(u, "mapping.txt");
    if (!m.existsSync(p)) {
        return;
    }
    let g = m.readFileSync(p, "utf8");
    let S = language || l.app.getLocale();
    let T = [
        S,
        S.split("-")[0]
    ].filter((A)=>$t.includes(A));
    for (let A of T){
        let N = F.join(u, `${A}.txt`);
        if (!m.existsSync(N)) {
            continue;
        }
        let O = m.readFileSync(N, "utf8");
        let M = Yt(Kt(g, O));
        Te.addResourceBundle(A, defaultNS, {
            main: M.main
        });
        Te.changeLanguage(A);
        break;
    }
}
const E = Qt((n, e)=>Te.t(n, e));
async function st(n, e) {
    let a = await to.promises.stat(n);
    if (!n.endsWith(".asar") || !a.isFile()) {
        return;
    }
    let u = F.join(n, "quicklook");
    let p = Bo(n, a);
    let g = F.join(e, p);
    await m.promises.mkdir(e, {
        recursive: true
    });
    try {
        await m.promises.access(g);
    } catch (error) {
        if (error.code !== "ENOENT") {
            throw error;
        }
        await Vo(u, n, g);
    }
    await Uo(e, p);
    await Wo(e, p);
}
function Bo(n, e) {
    return eo.createHash("sha256").update(`${n}:${e.ino}:${e.size}:${e.mtimeMs}`).digest("hex");
}
async function Vo(n, e, a) {
    let u = [
        "quicklook.js",
        "quicklook.css",
        "lib/prism.min.js",
        "lib/mathjax",
        "lib/mermaid.min.js",
        "public"
    ];
    let p = await m.promises.mkdtemp(F.join(F.dirname(a), ".extract-"));
    try {
        await rt(n, p);
        await Promise.all(u.map((g)=>rt(F.join(e, g), F.join(p, g))));
        await m.promises.rename(p, a);
    } finally{
        await m.promises.rm(p, {
            recursive: true,
            force: true
        });
    }
}
async function Uo(n, e) {
    let a = F.join(n, `current-${process.pid}`);
    try {
        await m.promises.rm(a, {
            force: true
        });
        await m.promises.symlink(e, a);
        await m.promises.rename(a, F.join(n, "current"));
    } finally{
        await m.promises.rm(a, {
            force: true
        });
    }
}
async function Wo(n, e) {
    let a = await m.promises.readdir(n, {
        withFileTypes: true
    });
    await Promise.all(a.filter((u)=>u.isDirectory() && u.name !== e && /^(?:[a-f0-9]{64}|\.extract-.+)$/.test(u.name)).map((u)=>m.promises.rm(F.join(n, u.name), {
            recursive: true,
            force: true
        })));
}
async function rt(n, e) {
    let a = await m.promises.lstat(n);
    if (a.isDirectory()) {
        await m.promises.mkdir(e, {
            recursive: true
        });
        let u = await m.promises.readdir(n);
        await Promise.all(u.map((p)=>rt(F.join(n, p), F.join(e, p))));
    } else if (a.isFile()) {
        await m.promises.mkdir(F.dirname(e), {
            recursive: true
        });
        await m.promises.writeFile(e, await m.promises.readFile(n));
    } else {
        throw new Error(`Unsupported Quick Look resource: ${n}`);
    }
}
const oo = "I understand and agree that I am not allowed to distribute the Obsidian application, in any form, without explicit approval from the Obsidian team. I also understand that Obsidian is a registered trademark, and I cannot use it without explicit permission granted by the Obsidian team.";
function no(n) {
    let queryData = {};
    let a = n.indexOf("?");
    let u = n.indexOf("#", Math.max(0, a));
    if (u >= 0) {
        queryData.hash = n.substr(u + 1);
        n = n.substr(0, u);
    }
    let p = "";
    if (a >= 0) {
        p = n.substr(a + 1);
        n = n.substr(0, a);
    }
    for (let g of p.split("&")){
        let [S, T] = Nt(g, "=");
        if (!S) {
            continue;
        }
        let A = T !== null ? decodeURIComponent(T) : "true";
        queryData[decodeURIComponent(S)] = A;
    }
    return {
        action: n.replace(/\/+$/g, ""),
        queryData
    };
}
const W = process.platform === "darwin";
const oe = process.platform === "win32";
const electron = process.versions.electron;
const _o = parseInt(electron.split(".")[0]);
function me(n, e) {
    if (n) {
        return e();
    }
    return [];
}
function io(n) {
    let e = [];
    for(let a = 0; a < n; a++){
        e.push((Math.random() * 16 | 0).toString(16));
    }
    return e.join("");
}
function ao(n) {
    return typeof n === "string" && /^[\\\/]{2,}[^\\\/]+[\\\/]+[^\\\/]+/.test(n);
}
function lo(url) {
    if (typeof url !== "string") {
        return null;
    }
    let e = url.match(/^[\\\/]{2,}([^\\\/]+)[\\\/]+[^\\\/]+/);
    if (e) {
        return e[1].toLowerCase();
    }
    return null;
}
const ro = new Set;
const ut = new Map;
function so(host) {
    if (ro.has(host)) {
        return Promise.resolve(true);
    }
    let e = ut.get(host);
    if (!(e !== undefined)) {
        e = (async ()=>{
            try {
                if ((await l.dialog.showMessageBox({
                    title: E.main.networkDriveTitle(),
                    message: E.main.networkDriveMessage(),
                    detail: E.main.networkDriveHost({
                        host
                    }),
                    type: "warning",
                    buttons: [
                        E.main.buttonAllow(),
                        E.main.buttonCancel()
                    ],
                    defaultId: 1,
                    cancelId: 1
                })).response === 0) {
                    ro.add(host);
                    return true;
                }
                return false;
            } finally{
                ut.delete(host);
            }
        })();
        ut.set(host, e);
    }
    return e;
}
async function zo(n) {
    try {
        let e = await m.promises.stat(n);
        if (e.isDirectory()) {
            return false;
        }
        let a = F.extname(n).toLowerCase();
        if (oe) {
            return [
                ".exe",
                ".bat",
                ".cmd",
                ".ps1",
                ".com",
                ".msi",
                ".vbs",
                ".js",
                ".jse",
                ".wsf",
                ".wsh",
                ".py",
                ".pyw",
                ".scr"
            ].includes(a);
        }
        if ([
            ".sh",
            ".command",
            ".csh",
            ".ksh",
            ".bash",
            ".zsh",
            ".fish",
            ".desktop",
            ".action",
            ".workflow"
        ].includes(a)) {
            return true;
        }
        if (!a && (e.mode & 73) !== 0) {
            let p = Buffer.alloc(4);
            let g = await m.promises.open(n, "r");
            await g.read(p, 0, 4, 0);
            await g.close();
            if (p.toString("ascii", 0, 2) === "#!" || p.toString("hex", 0, 4) === "7f454c46" || p.toString("hex", 0, 4) === "cffaedfe" || p.toString("hex", 0, 4) === "feedface") {
                return true;
            }
        }
        return false;
    } catch (e) {
        return false;
    }
}
function uo(window, e, a) {
    let { editFlags, misspelledWord, dictionarySuggestions } = a;
    let S = a.selectionText.trim();
    let T = S.length > 0;
    let A = !!a.linkURL;
    let N = (v)=>editFlags[`can${v}`] && T;
    let O = a.isEditable || T;
    let M = [
        ...me(W, ()=>[
                {
                    label: `Look up \u201C${S.length <= 40 ? S : `${S.slice(0, 39).trim()}…`}\u201D`,
                    visible: T && !A,
                    click () {
                        e.showDefinitionForSelection();
                    }
                },
                {
                    type: "separator"
                }
            ]),
        {
            accelerator: "CmdOrCtrl+X",
            label: "Cut",
            role: N("Cut") ? "cut" : undefined,
            enabled: N("Cut"),
            visible: a.isEditable
        },
        {
            accelerator: "CmdOrCtrl+C",
            label: "Copy",
            role: N("Copy") ? "copy" : undefined,
            enabled: N("Copy"),
            visible: a.isEditable || T
        },
        {
            accelerator: "CmdOrCtrl+V",
            label: "Paste",
            role: editFlags.canPaste ? "paste" : undefined,
            enabled: editFlags.canPaste,
            visible: a.isEditable
        },
        {
            accelerator: "CmdOrCtrl+Shift+V",
            label: "Paste as text",
            role: editFlags.canPaste ? "pasteAndMatchStyle" : undefined,
            enabled: editFlags.canPaste,
            visible: a.isEditable
        }
    ];
    if (misspelledWord && misspelledWord.length >= 1) {
        let v = [];
        if (dictionarySuggestions && dictionarySuggestions.length > 0) {
            dictionarySuggestions.slice(0, 5).forEach((label)=>{
                v.push({
                    label,
                    click: ()=>{
                        e.replaceMisspelling(label);
                    }
                });
            });
        } else {
            v.push({
                label: "No suggestion",
                enabled: false
            });
        }
        v.push({
            label: "Add to Dictionary",
            click: ()=>{
                e.session.addWordToSpellCheckerDictionary(misspelledWord);
                e.replaceMisspelling(misspelledWord);
            }
        });
        v.push({
            type: "separator"
        });
        M = v.concat(M);
        O = true;
    }
    if (O) {
        l.Menu.buildFromTemplate(M).popup({
            window
        });
    }
}
function he(n, e) {
    try {
        return n();
    } catch (error) {
        console.log("Ignored:", error.toString());
        return e;
    }
}
function $o(platform, name) {
    let a = name === "obsidian-work" ? "ObsidianWork" : "Obsidian";
    switch(platform){
        case "darwin":
            return F.join("/Library/Application Support", a, "policy.json");
        case "win32":
            return F.join("C:\\Program Files", a, "policy.json");
        default:
            return F.join("/etc", name, "policy.json");
    }
}
const jo = $o(process.platform, l.app.name);
function qo() {
    try {
        return Vt(m.readFileSync(jo, "utf8"));
    } catch (n) {
        return tt;
    }
}
export default function(n, e) {
    let It;
    if (_o < 18) {
        let t = Fe(l.app.getLocale());
        l.dialog.showErrorBox("Manual update required", `This version of Obsidian is no longer supported. Please download and install the latest version from ${t}`);
        l.shell.openExternal(Fe(l.app.getLocale(), "download"));
        l.app.quit();
        return;
    }
    l.app.commandLine.appendSwitch("log-level", "3");
    let a = (t)=>{
        let r = t.shift();
        t = t.filter((s)=>!s.startsWith("--") || s === "--copy" || s === "--help" || s === "--json" || s === "--md" || s === "--tsv" || s === "--csv");
        if (F.basename(r).toLowerCase().includes("electron")) {
            t.shift();
        }
        return t;
    };
    let u = F.basename(process.argv0);
    let p = u.toLowerCase().includes("obsidian");
    let argv = a(process.argv);
    let tty = !!process.stdin.isTTY && !!process.stdout.isTTY;
    let T = oe ? `\\\\.\\pipe\\obsidian-cli-${ge.userInfo().username}` : F.join(!W && process.env.XDG_RUNTIME_DIR || ge.homedir(), ".obsidian-cli.sock");
    if (!l.app.requestSingleInstanceLock()) {
        if (oe && (It = argv[0]) != null && It.startsWith("session=")) {
            process.exit(0);
            return;
        }
        if (ot(l.app.getVersion(), "1.11.7")) {
            console.log(`Your Obsidian installer is out of date. Please download the latest installer which includes better CLI support: ${Fe(l.app.getLocale(), "download")}`);
        }
        if (W) {
            l.app.dock.hide();
        }
        e.emit("disable", true);
        e.emit("silence", true);
        process.removeAllListeners("uncaughtException");
        process.on("uncaughtException", (t)=>{
            console.error("Uncaught Exception", t);
            process.exit(1);
        });
        (async ()=>{
            let t = await new Promise((resolve)=>{
                let s = Ie.createConnection(T);
                s.setNoDelay(true);
                s.once("connect", ()=>resolve(s));
                s.once("error", ()=>{
                    s.destroy();
                    resolve(null);
                });
            });
            if (!t) {
                console.error("Unable to connect to main process");
                process.exit(1);
                return;
            }
            t.write(JSON.stringify({
                argv,
                tty,
                cwd: process.cwd()
            }) + `
`);
            if (tty) {
                process.stdin.setRawMode(true);
            }
            process.stdin.pipe(t);
            t.pipe(process.stdout);
            t.on("end", async ()=>{
                await new Promise((resolve)=>{
                    if (process.stdout.writableLength > 0) {
                        process.stdout.once("drain", resolve);
                    } else {
                        process.nextTick(resolve);
                    }
                });
                process.exit(0);
            });
            t.on("error", ()=>{
                process.exit(1);
            });
        })();
        return;
    }
    if (W && !process.mas && ot("1.14.2", l.app.getVersion())) {
        st(n, F.join(l.app.getPath("userData"), "quicklook")).catch((t)=>{
            console.error("Could not update Quick Look resources", t);
        });
    }
    let A = [
        "SharedArrayBuffer"
    ];
    for (let t of process.argv){
        if (t.startsWith("--enable-features=")) {
            A = A.concat(t.substring(18).split(",").map((r)=>r.trim()));
        }
    }
    l.app.commandLine.appendSwitch("enable-features", A.join(","));
    process.removeAllListeners("uncaughtException");
    process.on("uncaughtException", (t)=>{
        console.error("Uncaught Exception", t);
        if (t.message.includes("Render frame was disposed before WebFrameMain could be accessed") || t.message.indexOf("net::ERR") !== -1) {
            return;
        }
        let s = `Uncaught Exception:
` + (t.stack ? t.stack : `${t.name}: ${t.message}`);
        l.dialog.showErrorBox("A JavaScript error occurred in the main process", s);
    });
    let N = "";
    let O = false;
    let M = "";
    e.on("latest-public-version", (t)=>M = t);
    e.on("update-manual-required", ()=>N = "update-manual-required");
    e.on("update-downloaded", ()=>N = "update-downloaded");
    e.on("check-start", ()=>O = true);
    e.on("check-end", ()=>O = false);
    let v = l.app.getPath("userData");
    let V = (()=>{
        try {
            return l.app.getPath("documents");
        } catch (t) {}
        try {
            let t = F.join(l.app.getPath("home"), "Documents");
            if (t && m.existsSync(t)) {
                return t;
            }
        } catch (t) {}
        return v;
    })();
    let Z = (()=>{
        try {
            return l.app.getPath("desktop");
        } catch (t) {}
        try {
            let t = F.join(l.app.getPath("home"), "Desktop");
            if (t && m.existsSync(t)) {
                return t;
            }
        } catch (t) {}
        return v;
    })();
    let ne = {};
    let J = new Re;
    let X = (t)=>F.join(v, `${t}.json`);
    function ae(t, r) {
        he(()=>m.writeFileSync(X(t), JSON.stringify(r)));
    }
    function ee(t) {
        return he(()=>JSON.parse(m.readFileSync(X(t), "utf8")) || {}, {});
    }
    function ce(t) {
        he(()=>m.unlinkSync(X(t)));
    }
    let Ae = null;
    async function we() {
        let t = F.join(v, "adblock");
        if (!m.existsSync(t)) {
            m.mkdirSync(t);
        }
        let r = C.hasOwnProperty("adblockFrequency") ? C.adblockFrequency : gt;
        let s = new Re;
        let h = C.adblock || mt;
        for (let f of h){
            let y = F.basename(f);
            let w = F.join(t, y);
            let o = true;
            try {
                let i = await m.promises.stat(w);
                let c = (new Date().getTime() - i.mtime.getTime()) / 86400000;
                o = r === 0 ? false : c >= r;
            } catch (i) {}
            if (!o) {
                let i = F.join(t, F.basename(f));
                let c = await m.promises.readFile(i, "utf8");
                s.addList(c);
                continue;
            }
            console.log(`Retrieving newer version of ${f}`);
            try {
                let c = await (await l.net.fetch(f)).text();
                await m.promises.writeFile(w, c);
                s.addList(c);
            } catch (error) {
                console.log(`Failed to retrieve adblock list: ${error}`);
            }
        }
        J = s;
        if (Ae !== null) {
            clearTimeout(Ae);
        }
        if (r !== 0) {
            r = Math.min(r, 24);
            Ae = setTimeout(we, r * 86400000);
        }
    }
    function q(path) {
        try {
            m.accessSync(path, m.constants.R_OK | m.constants.W_OK);
            return true;
        } catch (r) {
            return false;
        }
    }
    let version = (()=>{
        let t = F.join(n, "package.json");
        try {
            if (m.existsSync(t)) {
                return JSON.parse(m.readFileSync(t, "utf8")).version;
            }
        } catch (r) {}
        return l.app.getVersion();
    })();
    function K(t) {
        let r = t.replace(/^file:(\/\/)?/, "");
        if (oe && r.startsWith("/")) {
            r = r.substring(1);
        }
        let s = t.lastIndexOf("#");
        let h = "";
        if (s !== -1) {
            h = t.substring(s);
            t = t.substring(0, s);
        }
        r = decodeURIComponent(r);
        return F.normalize(r) + h;
    }
    async function H(t, r, s, h) {
        let f = r.match(/^([a-z][a-z0-9+\-.]*):/i);
        let scheme = f ? f[1].toLowerCase() : "";
        if (!scheme || scheme === pt || scheme === "about") {
            return;
        }
        let w = scheme === "file" ? K(r) : "";
        if (!(w && Ft(w)) && scheme !== "http" && scheme !== "https" && scheme !== "obsidian" && !(C.openSchemes && C.openSchemes[scheme])) {
            let i = await l.dialog.showMessageBox(t, {
                message: E.main.externalLinkMessage() + `

Link: ` + _e(r, 200),
                type: "warning",
                buttons: [
                    E.main.buttonOpenLink(),
                    E.main.buttonCancel()
                ],
                defaultId: 1,
                cancelId: 1,
                title: E.main.externalLinkTitle(),
                checkboxLabel: E.main.externalLinkAlwaysOpen({
                    scheme
                })
            });
            if (i.response !== 0) {
                return;
            }
            if (scheme && i.checkboxChecked) {
                C.openSchemes = C.openSchemes || {};
                C.openSchemes[scheme] = true;
                _();
            }
        }
        if (h !== "_external" && (scheme === "http" || scheme === "https")) {
            let leaf = "tab";
            let active = false;
            if (s === "new-window") {
                leaf = "window";
                active = true;
            } else if (h === "split") {
                leaf = "split";
                active = true;
            } else if (s === "background-tab") {
                leaf = "tab";
                active = false;
            } else if (s === "foreground-tab") {
                leaf = "tab";
                active = true;
            }
            let b = `(() => {let e = new CustomEvent('open-url', ${JSON.stringify({
                cancelable: true,
                detail: {
                    url: r,
                    leaf,
                    active
                }
            })}); window.dispatchEvent(e); return e.defaultPrevented;})()`;
            if (await t.webContents.executeJavaScript(b)) {
                return;
            }
        }
        if (scheme !== "file") {
            console.log(`Opening URL: ${r}`);
            return l.shell.openExternal(r);
        }
        if (!((ao(w) || oe && !/^[a-z]:/i.test(w)) && (await l.dialog.showMessageBox(t, {
            message: E.main.remoteFileMessage() + `

` + E.main.remoteFileLocation({
                location: _e(w, 200)
            }),
            type: "warning",
            buttons: [
                E.main.buttonOpenFile(),
                E.main.buttonCancel()
            ],
            defaultId: 1,
            cancelId: 1,
            title: E.main.remoteFileTitle()
        })).response !== 0 || await zo(w) && (await l.dialog.showMessageBox(t, {
            message: E.main.executableFileMessage() + `

` + E.main.executableFileLocation({
                path: _e(w, 200)
            }),
            type: "warning",
            buttons: [
                E.main.buttonRunFile(),
                E.main.buttonCancel()
            ],
            defaultId: 1,
            cancelId: 1,
            title: E.main.executableFileTitle()
        })).response !== 0)) {
            console.log(`Opening file: ${w}`);
            de(w);
        }
    }
    function de(t) {
        if (!oe && !W) {
            l.shell.openExternal(po.pathToFileURL(t).href);
        } else {
            l.shell.openPath(t);
        }
    }
    function te(t) {
        if (l.remote) {
            try {
                l.remote.enable(t);
            } catch (error) {
                console.error(error);
            }
        }
    }
    function ie(t) {
        let t_webContents = t.webContents;
        let r_zoomLevel = t_webContents.zoomLevel;
        t.setFrameZoomLevel = (h)=>{
            h = Math.max(-2.5, Math.min(3, h));
            r_zoomLevel = h;
            t_webContents.executeJavaScript(`require('electron').webFrame.setZoomLevel(${h})`);
        };
        t_webContents.on("did-finish-load", ()=>t.setFrameZoomLevel(r_zoomLevel));
    }
    function G(t, r) {
        let t_webContents = t.webContents;
        ie(t);
        fe(t_webContents);
        te(t_webContents);
        t.on("app-command", (y, w)=>{
            if (w === "browser-backward") {
                t_webContents.executeJavaScript("history.back()");
            } else if (w === "browser-forward") {
                t_webContents.executeJavaScript("history.forward()");
            }
        });
        t.on("swipe", (y, w)=>{
            if (w === "left") {
                t_webContents.executeJavaScript("history.back()");
            } else if (w === "right") {
                t_webContents.executeJavaScript("history.forward()");
            }
        });
        t.on("focus", ()=>{
            t.focusTime = Date.now();
            Me();
            Ke(Pe(t), "window-always-on-top", {
                checked: t.isAlwaysOnTop(),
                enabled: !r
            });
        });
        t.on("always-on-top-changed", ()=>{
            if (t === l.BrowserWindow.getFocusedWindow()) {
                Ke(Pe(t), "window-always-on-top", {
                    checked: t.isAlwaysOnTop()
                });
            }
        });
        t.on("maximize", ()=>{
            if (t.isAlwaysOnTop()) {
                t.setAlwaysOnTop(false);
            }
        });
        t.on("enter-full-screen", ()=>{
            if (t.isAlwaysOnTop()) {
                t.setAlwaysOnTop(false);
            }
        });
        t.on("leave-full-screen", ()=>{
            for (let y of t.getChildWindows()){
                y.setParentWindow(null);
                y.setFullScreenable(true);
            }
        });
        let h = ()=>t.webContents.executeJavaScript("window.dispatchEvent(new Event('focuschange'));");
        t.on("focus", h);
        t.on("blur", h);
        let f = ()=>t_webContents.executeJavaScript("window.dispatchEvent(new Event('fullscreenchange'));");
        t.on("enter-full-screen", f);
        t.on("leave-full-screen", f);
    }
    function fe(t) {
        if (t.isSecured) {
            return;
        }
        t.isSecured = true;
        if (!t.hostWebContents) {
            t.on("will-navigate", (s, h)=>{
                if (h.indexOf(ht) !== 0 && h !== "about:blank") {
                    s.preventDefault();
                    if (h.indexOf(le) !== 0) {
                        H(l.BrowserWindow.fromWebContents(t) || l.BrowserWindow.getFocusedWindow(), h);
                    }
                }
            });
        }
        t.setWindowOpenHandler((s)=>{
            if (s.url === "about:blank" && s.features && s.features.startsWith("popup")) {
                let h = s.features.split(",");
                let f = {};
                let backgroundColor = "";
                let w = false;
                for (let i of h){
                    let [c, d] = i.split("=");
                    if (c === "x" || c === "y" || c === "width" || c === "height") {
                        f[c] = parseInt(d);
                    }
                    if (c === "background") {
                        backgroundColor = d;
                    }
                    if (c === "parented") {
                        w = d === "1";
                    }
                }
                let parent = w ? l.BrowserWindow.fromWebContents(t) : null;
                return {
                    action: "allow",
                    overrideBrowserWindowOptions: {
                        ...parent ? {
                            parent,
                            fullscreen: false
                        } : null,
                        trafficLightPosition: {
                            x: 19,
                            y: 12
                        },
                        autoHideMenuBar: true,
                        frame: Oe,
                        titleBarStyle,
                        ...ct(f),
                        webPreferences: {
                            contextIsolation: false,
                            nodeIntegration: true,
                            nodeIntegrationInWorker: true,
                            spellcheck: true,
                            webviewTag: true,
                            affinity: "main-window",
                            devTools: be.devTools
                        },
                        show: false,
                        backgroundColor
                    }
                };
            }
            try {
                let { url, disposition, frameName } = s;
                H(l.BrowserWindow.fromWebContents(t), url, disposition, frameName);
            } catch (error) {
                console.error(error);
            }
            return {
                action: "deny"
            };
        });
        t.on("will-attach-webview", (s, h)=>{
            delete h.preload;
            delete h.preloadURL;
            h.sandbox = true;
            h.nodeIntegration = false;
            h.nodeIntegrationInWorker = false;
            h.nodeIntegrationInSubFrames = false;
            h.webSecurity = true;
            h.plugins = false;
            h.experimentalFeatures = false;
            h.webviewTag = false;
        });
        let r = true;
        t.on("did-attach-webview", (s, h)=>{
            h.setWindowOpenHandler(({ url, disposition, frameName })=>{
                if (disposition === "foreground-tab") {
                    if (!r) {
                        return {
                            action: "deny"
                        };
                    }
                    r = false;
                }
                if (/^https?:\/\//.test(url)) {
                    try {
                        H(l.BrowserWindow.fromWebContents(h), url, disposition, frameName);
                    } catch (error) {
                        console.error(error);
                    }
                }
                return {
                    action: "deny"
                };
            });
            h.on("will-navigate", (f, y)=>{
                if (!/^https?:\/\//.test(y)) {
                    f.preventDefault();
                }
            });
            h.on("will-frame-navigate", (f)=>{
                if (!/^https?:\/\//.test(f.url)) {
                    f.preventDefault();
                }
            });
            h.on("will-attach-webview", (f)=>{
                f.preventDefault();
            });
            h.on("did-navigate", ()=>{
                r = true;
            });
        });
    }
    function ct(t) {
        let r = {
            width: 800,
            height: 600
        };
        he(()=>{
            let workArea = l.screen.getPrimaryDisplay().workArea;
            r.width = Math.min(1024, workArea.width);
            r.height = Math.min(800, workArea.height - 1);
        });
        let s = false;
        if (t.x !== undefined && t.y !== undefined && t.width !== undefined && t.height !== undefined) {
            try {
                let h = l.screen.getAllDisplays();
                s = Ut(t, h);
            } catch (error) {
                console.error(error);
            }
        } else {
            if (t.x === undefined && t.y === undefined && t.width !== undefined && t.height !== undefined) {
                s = true;
            }
        }
        if (s) {
            r.x = t.x;
            r.y = t.y;
            r.width = t.width;
            r.height = t.height;
        }
        if (r.width < 300) {
            r.width = 300;
        }
        if (r.height < 200) {
            r.height = 200;
        }
        return r;
    }
    let go = F.join(V, "Obsidian Vault");
    let dt = F.join(v, "Obsidian Sandbox");
    let fo = F.join(v, "Obsidian Help");
    let pt = "app";
    let $e = `${pt}://`;
    let le = `${$e}obsidian.md/`;
    let je = `${$e + io(36)}/`;
    let ht = `${le}index.html`;
    let mt = [
        "https://easylist.to/easylist/easylist.txt",
        "https://easylist.to/easylist/easyprivacy.txt"
    ];
    let gt = 4;
    let ft = [
        "clipboard-read",
        "clipboard-sanitized-write"
    ];
    let C = ee("obsidian");
    if (!C || typeof C !== "object") {
        C = {};
    }
    let bt = l.app.name === "obsidian-work" || C.isWork === true;
    let be = bt ? qo() : Bt;
    Xt(n, C.language);
    let R = C.vaults || {};
    bo();
    for(let t in R){
        let r = R[t];
        r.path = F.resolve(r.path);
        if (!r.path || r.path === fo || !m.existsSync(r.path)) {
            delete R[t];
            ce(t);
        }
    }
    C.vaults = R;
    if (!be.insider && C.insider) {
        delete C.insider;
        _();
    }
    if (C.insider) {
        e.emit("insider", true);
    }
    let Oe = C.frame === "native";
    let titleBarStyle = Oe ? "default" : "hidden";
    if (bt || C.updateDisabled) {
        e.emit("disable", true);
        console.log("Updates disabled.");
    }
    if (C.disableGpu && !l.app.isReady()) {
        try {
            l.app.disableHardwareAcceleration();
            console.log("GPU Acceleration disabled.");
        } catch (error) {
            console.error(error);
        }
    }
    let re;
    if (C.icon && m.existsSync(F.join(v, C.icon))) {
        re = F.join(v, C.icon);
    }
    function _() {
        ae("obsidian", C);
    }
    function yt(t, r) {
        let s = R[t];
        if (s) {
            if (r) {
                s.open = true;
            } else {
                delete s.open;
            }
            _();
        }
    }
    async function bo() {
        let t = F.join(v, "Partitions");
        try {
            let r = await m.promises.readdir(t);
            if (!r) {
                return;
            }
            for (let s of r){
                let h = s.replace(/^vault-/, "");
                if (!R[h]) {
                    await wt(h);
                }
            }
        } catch (error) {
            if (error.code !== "ENOENT") {
                console.error(`ERROR: ${error}`);
            }
        }
    }
    async function wt(t) {
        console.log(`Removing partition for vault ${t}`);
        let r = F.join(v, "Partitions", `vault-${t}`);
        return m.promises.rm(r, {
            recursive: true,
            force: true
        });
    }
    let Y = {};
    let Ge = new WeakMap;
    let Se = false;
    let Ee = null;
    let Ne = kt([], true);
    function St(t) {
        if (!t) {
            return null;
        }
        while(Ge.has(t)){
            t = Ge.get(t);
        }
        return t;
    }
    function Pe(t) {
        return St(t)?.appMenu || Ne;
    }
    let vt = Ne;
    function Me(t = false) {
        let r = l.BrowserWindow.getFocusedWindow();
        if (!r || !W) {
            return;
        }
        let s = Pe(r);
        if (!(!t && s === vt)) {
            vt = s;
            l.Menu.setApplicationMenu(s);
        }
    }
    function Ct(t) {
        return !t.triggeredByAccelerator || !t.shiftKey && !t.ctrlKey && !t.metaKey && !t.altKey;
    }
    function kt(t, r = false) {
        let s = [];
        for(let w = t.length - 1; w >= 0; w--){
            let o = t[w];
            if (o.label === "&Window" || o.label === "&Help") {
                s.push(o);
                t.splice(w, 1);
            }
        }
        function h(w) {
            w.forEach((o)=>{
                if (o.appCommand) {
                    let i = o.appCommand;
                    o.id = i;
                    o.click = (c, d, b)=>{
                        if (d instanceof l.BrowserWindow) {
                            if (!d) {
                                let k = ve();
                                if (k) {
                                    d = Y[k];
                                    if (d && d.isMinimized()) {
                                        d.restore();
                                    } else {
                                        return;
                                    }
                                }
                            }
                            if (d && Ct(b)) {
                                d.webContents.executeJavaScript(`app.commands.executeCommandById(${JSON.stringify(i)})`);
                            }
                        }
                    };
                    delete o.appCommand;
                }
                if ("submenu" in o) {
                    h(o.submenu);
                }
            });
        }
        function f(w) {
            let o = [];
            for (let i of w){
                let c = o.find((d)=>d.id && d.id === i.id || d.label === i.label);
                if (c) {
                    for (let d of i.submenu){
                        let b = d.before && c.submenu.findIndex((k)=>k.id === d.before[0]);
                        if (b != null) {
                            c.submenu.splice(b, 0, d);
                        } else {
                            c.submenu.push(d);
                        }
                    }
                } else {
                    o.push(i);
                }
            }
            return o;
        }
        let y = f([
            ...me(W, ()=>[
                    {
                        label: "Obsidian",
                        submenu: [
                            {
                                label: "About Obsidian",
                                async click (w, o) {
                                    let i = `Version ${version} (Installer ${l.app.getVersion()})`;
                                    if ((await l.dialog.showMessageBox(o, {
                                        message: "Obsidian",
                                        icon: F.join(n, "icon.png"),
                                        detail: `${i}

Copyright \xA9 Dynalist Inc.`,
                                        type: "info",
                                        buttons: [
                                            E.main.buttonOk(),
                                            E.main.buttonCopy()
                                        ],
                                        defaultId: 0,
                                        cancelId: 0
                                    })).response === 1) {
                                        l.clipboard.writeText(`About Obsidian
${i}`);
                                    }
                                }
                            },
                            {
                                type: "separator"
                            },
                            {
                                id: "preferences-section",
                                visible: false,
                                label: ""
                            },
                            {
                                type: "separator"
                            },
                            {
                                role: "services"
                            },
                            {
                                type: "separator"
                            },
                            {
                                label: "Hide Obsidian",
                                click: ()=>l.app.hide(),
                                accelerator: "Cmd+H"
                            },
                            {
                                role: "hideOthers"
                            },
                            {
                                role: "unhide"
                            },
                            {
                                type: "separator"
                            },
                            {
                                label: "Quit Obsidian",
                                click: ()=>l.app.quit(),
                                accelerator: "Cmd+Q"
                            }
                        ]
                    }
                ]),
            {
                label: "&File",
                submenu: [
                    {
                        id: "open-section",
                        type: "separator"
                    },
                    {
                        id: "open-vault",
                        click,
                        label: "Open Vault..."
                    },
                    ...me(W || oe, ()=>[
                            {
                                role: "recentDocuments",
                                submenu: [
                                    {
                                        label: "Clear Recent",
                                        role: "clearRecentDocuments"
                                    }
                                ]
                            }
                        ]),
                    {
                        type: "separator"
                    },
                    ...me(r, ()=>[
                            {
                                id: "close-window",
                                role: "close"
                            }
                        ]),
                    ...me(!W, ()=>[
                            {
                                type: "separator"
                            },
                            {
                                id: "quit",
                                role: "quit"
                            }
                        ])
                ]
            },
            {
                label: "&Edit",
                submenu: [
                    {
                        type: "separator",
                        id: "undo-section"
                    },
                    {
                        role: "undo"
                    },
                    {
                        label: "Redo",
                        accelerator: "CmdOrCtrl+Shift+Z",
                        click (w, o, i) {
                            if (o instanceof l.BrowserWindow) {
                                if (Ct(i)) {
                                    let c = W ? "metaKey" : "ctrlKey";
                                    o.webContents.executeJavaScript(`
									activeDocument.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
										keyCode: 90,
										which: 90,
										code: 'KeyZ',
										key: 'z',
										${c}: true,
										shiftKey: true,
										bubbles: true,
										cancelable: true,
									}));
								`);
                                } else {
                                    o.webContents.redo();
                                }
                            }
                        }
                    },
                    {
                        type: "separator",
                        id: "copy-section"
                    },
                    {
                        role: "cut"
                    },
                    {
                        role: "copy"
                    },
                    {
                        role: "paste"
                    },
                    {
                        role: "pasteAndMatchStyle",
                        accelerator: W ? "Cmd+Shift+V" : "Shift+CommandOrControl+V"
                    },
                    {
                        label: "Paste and Match Style",
                        accelerator: W ? "Cmd+Option+Shift+V" : "Shift+CommandOrControl+Alt+V",
                        click: (w, o)=>{
                            if (o instanceof l.BrowserWindow) {
                                o.webContents.pasteAndMatchStyle();
                            }
                        },
                        visible: false
                    },
                    {
                        role: "delete"
                    },
                    {
                        role: "selectAll"
                    },
                    ...me(W, ()=>[
                            {
                                type: "separator",
                                id: "speech-section"
                            },
                            {
                                label: "Substitutions",
                                submenu: [
                                    {
                                        role: "showSubstitutions"
                                    },
                                    {
                                        type: "separator"
                                    },
                                    {
                                        role: "toggleSmartQuotes"
                                    },
                                    {
                                        role: "toggleSmartDashes"
                                    },
                                    {
                                        role: "toggleTextReplacement"
                                    }
                                ]
                            },
                            {
                                label: "Speech",
                                submenu: [
                                    {
                                        role: "startSpeaking"
                                    },
                                    {
                                        role: "stopSpeaking"
                                    }
                                ]
                            }
                        ])
                ]
            },
            ...t,
            {
                label: "&View",
                submenu: [
                    ...me(false, ()=>[
                            {
                                role: "reload"
                            }
                        ]),
                    {
                        id: "actual-size",
                        label: "Actual Size",
                        accelerator: "CommandOrControl+0",
                        click (w, o) {
                            if (o && o instanceof l.BrowserWindow) {
                                o.setFrameZoomLevel(0);
                            }
                        }
                    },
                    {
                        label: "Zoom In",
                        accelerator: "CommandOrControl+=",
                        click (w, o) {
                            if (o && o instanceof l.BrowserWindow) {
                                o.setFrameZoomLevel(o.webContents.zoomLevel + 0.5);
                            }
                        }
                    },
                    {
                        label: "Zoom Out",
                        accelerator: "CommandOrControl+-",
                        click (w, o) {
                            if (o && o instanceof l.BrowserWindow) {
                                o.setFrameZoomLevel(o.webContents.zoomLevel - 0.5);
                            }
                        }
                    },
                    {
                        id: "developer-section",
                        type: "separator"
                    },
                    {
                        role: "forceReload",
                        accelerator: ""
                    },
                    {
                        label: "Toggle Developer Tools",
                        accelerator: W ? "Alt+Command+I" : "Ctrl+Shift+I",
                        click (w, o) {
                            if (o instanceof l.BrowserWindow) {
                                o.webContents.toggleDevTools();
                            }
                        }
                    },
                    {
                        type: "separator"
                    },
                    {
                        role: "togglefullscreen"
                    }
                ]
            },
            {
                label: "&Window",
                role: "window",
                submenu: [
                    {
                        role: "minimize",
                        accelerator: W ? "CommandOrControl+M" : ""
                    },
                    ...me(W, ()=>[
                            {
                                role: "zoom"
                            }
                        ]),
                    {
                        type: "separator"
                    },
                    {
                        type: "separator",
                        id: "tab-management"
                    },
                    {
                        id: "window-always-on-top",
                        checked: false,
                        enabled: false,
                        type: "checkbox",
                        label: "Always on Top",
                        click (w, o) {
                            if (o) {
                                let i = o.isAlwaysOnTop();
                                o.setAlwaysOnTop(!i);
                            }
                        }
                    },
                    {
                        role: "front"
                    }
                ]
            },
            {
                label: "&Help",
                role: "help",
                submenu: [
                    {
                        label: "Open Help",
                        click: ()=>xt()
                    },
                    {
                        type: "separator",
                        id: "help-links"
                    },
                    {
                        label: "Homepage",
                        click: ()=>l.shell.openExternal(Fe(C.language || "en"))
                    },
                    {
                        label: "Community",
                        click: ()=>l.shell.openExternal(Fe(C.language || "en", "community"))
                    },
                    {
                        label: "Help Center",
                        click: ()=>l.shell.openExternal(qt(C.language || "en"))
                    },
                    {
                        type: "separator"
                    }
                ]
            },
            ...s
        ]);
        h(y);
        return l.Menu.buildFromTemplate(y);
    }
    function ve() {
        let t = null;
        let r = null;
        for(let s in Y){
            let h = Y[s];
            h.isDestroyed() || (!t || h.focusTime > t.focusTime) && (t = h, r = s);
        }
        return r;
    }
    function getIdForVault(t) {
        for(let r in R){
            let s = R[r].path;
            if (r === t || F.basename(s).toUpperCase() === t.toUpperCase()) {
                return r;
            }
        }
        return null;
    }
    function getNameForVault(t) {
        if (R[t]) {
            return F.basename(R[t].path);
        }
        return null;
    }
    function Be(t, r) {
        let path = R[t].path;
        return r === path || r.startsWith(path + F.sep);
    }
    function Dt(t) {
        let r = St(t);
        for(let s in Y){
            if (Y[s] === r) {
                return s;
            }
        }
        return null;
    }
    function Ft(t) {
        let r = F.resolve(t);
        for(let s in R){
            if (Be(s, r)) {
                return s;
            }
        }
        return null;
    }
    function openVaultById(t, r = true) {
        if (Y[t]) {
            let D = Y[t];
            if (r) {
                if (D.isMinimized()) {
                    D.restore();
                }
                D.focus();
            }
            return D;
        }
        let s = ee(t);
        let h = {
            width: 800,
            height: 600,
            minWidth: 200,
            minHeight: 150,
            backgroundColor: "#00000000",
            trafficLightPosition: {
                x: 19,
                y: 12
            },
            show: false,
            frame: Oe,
            titleBarStyle,
            webPreferences: {
                contextIsolation: false,
                nodeIntegration: true,
                nodeIntegrationInWorker: true,
                spellcheck: true,
                webviewTag: true,
                devTools: be.devTools
            },
            ...ct(s)
        };
        let f = new l.BrowserWindow(h);
        Y[t] = f;
        let f_webContents = f.webContents;
        let w = false;
        let o = ()=>{
            if (w) {
                return;
            }
            w = true;
            if (s.isMaximized) {
                f.maximize();
            }
            if (s.devTools && be.devTools) {
                f_webContents.openDevTools();
            }
            f.show();
            let s_zoom = s.zoom;
            if (s_zoom && typeof s_zoom === "number") {
                f.setFrameZoomLevel(s_zoom);
            }
        };
        f.menuBarVisible = false;
        if (re && !W) {
            he(()=>f.setIcon(re));
        }
        function i() {
            return !f.isMaximized() && !f.isMinimized() && !f.isFullScreen();
        }
        function c() {
            try {
                let D = f.getBounds();
                if (i()) {
                    s.x = D.x;
                    s.y = D.y;
                    s.width = D.width;
                    s.height = D.height;
                }
                s.isMaximized = f.isMaximized();
                s.devTools = f_webContents.isDevToolsOpened();
                s.zoom = f_webContents.zoomLevel;
            } catch (D) {}
        }
        f_webContents.on("did-finish-load", ()=>{
            f.loaded = true;
        });
        G(f, true);
        let d = (D, x)=>{
            x.on("context-menu", (L, U)=>{
                if (Ee && Ee === f_webContents.id) {
                    Ee = null;
                    try {
                        let { editFlags, misspelledWord, dictionarySuggestions } = U;
                        f_webContents.send("context-menu", {
                            editFlags,
                            misspelledWord,
                            dictionarySuggestions,
                            webContentsId: x.id
                        });
                        return;
                    } catch (error) {
                        console.error(error);
                    }
                }
                uo(D, x, U);
            });
        };
        d(f, f_webContents);
        f.on("close", (D)=>{
            f.closing = true;
            c();
            ae(t, s);
            setTimeout(()=>{
                if (!D.defaultPrevented && !f.isDestroyed()) {
                    f.destroy();
                }
            }, 3000);
        });
        f.on("closed", ()=>{
            delete Y[t];
            if (!Se && (pe || Object.keys(Y).length > 0)) {
                yt(t, false);
            }
        });
        let b;
        function k() {
            clearTimeout(b);
            b = setTimeout(c, 100);
        }
        f.on("resize", k);
        f.on("move", k);
        f.on("ready-to-show", o);
        f_webContents.on("did-create-window", (D)=>{
            let D_webContents = D.webContents;
            Ge.set(D, f);
            if (re && !W) {
                he(()=>D.setIcon(re));
            }
            G(D, false);
            d(D, D_webContents);
        });
        f.loadURL(ht).then(o, o);
        yt(t, true);
        return f;
    }
    function Tt(t) {
        let r = new l.BrowserWindow({
            width: 800,
            height: 600,
            resizable: false,
            maximizable: false,
            fullscreenable: false,
            show: false,
            frame: Oe,
            titleBarStyle,
            backgroundColor: "#1e1e1e",
            webPreferences: {
                contextIsolation: false,
                nodeIntegration: true,
                devTools: be.devTools
            },
            ...t
        });
        if (re && !W) {
            he(()=>r.setIcon(re));
        }
        ie(r);
        te(r.webContents);
        r.menuBarVisible = false;
        r.on("focus", ()=>{
            Me();
        });
        return r;
    }
    let pe;
    function click() {
        if (pe) {
            if (pe.isMinimized()) {
                pe.restore();
            }
            pe.focus();
            return;
        }
        let t = pe = Tt({
            width: 800,
            height: 650
        });
        t.on("closed", ()=>{
            pe = null;
        });
        let r = ()=>t.show();
        t.loadURL(`${le}starter.html`).then(r, r);
    }
    let Ce;
    function xt() {
        if (Ce) {
            if (Ce.isMinimized()) {
                Ce.restore();
            }
            Ce.focus();
            return;
        }
        let t = Ce = Tt({
            width: 600,
            height: 680
        });
        t.on("closed", ()=>{
            Ce = null;
        });
        let r = ()=>t.show();
        t.loadURL(`${le}help.html`).then(r, r);
    }
    let Ve = null;
    let Ue = null;
    l.app.on("will-finish-launching", ()=>{
        l.app.once("open-url", (t, r)=>{
            t.preventDefault();
            Ve = r;
        });
        l.app.once("open-file", (t, r)=>{
            t.preventDefault();
            Ue = r;
        });
    });
    let We = ()=>{
        for(let t in R){
            if (R[t].open) {
                openVaultById(t);
            }
        }
        if (Object.keys(Y).length === 0) {
            click();
        }
    };
    function Ke(t, r, s) {
        let h = t.getMenuItemById(r);
        if (h) {
            for(let f in s){
                h[f] = s[f];
            }
        }
    }
    async function executeCliRequest(t, r) {
        if (!C.cli) {
            return "Command line interface is not enabled. Please turn it on in Settings > General > Advanced.";
        }
        if (!t || !R[t]) {
            return "Vault not found.";
        }
        let s = openVaultById(t, false);
        try {
            return await s.webContents.executeJavaScript(`
				new Promise((resolve, reject) => {
					let argv = ${JSON.stringify(r)};
					if (window.handleCli) {
						Promise.resolve(window.handleCli(argv)).then(resolve, reject);
					} else {
						window.cliQueue = window.cliQueue || [];
						window.cliQueue.push({ argv, resolve, reject });
					}
				})
			`);
        } catch (error) {
            if (typeof error === "string") {
                return `Error: ${error}`;
            }
            return String(error);
        }
    }
    let Qe = Ie.createServer(async (t)=>{
        t.setNoDelay(true);
        let r = "";
        let s;
        try {
            s = await new Promise((resolve, reject)=>{
                let i = (c)=>{
                    r += c.toString();
                    let d = r.indexOf(`
`);
                    if (d !== -1) {
                        t.removeListener("data", i);
                        let b = r.slice(0, d);
                        let k = r.slice(d + 1);
                        if (k.length > 0) {
                            t.unshift(Buffer.from(k));
                        }
                        console.log(b);
                        resolve(JSON.parse(b));
                    }
                };
                t.on("data", i);
                t.once("error", reject);
                setTimeout(()=>reject(new Error("Header timeout")), 5000);
            });
        } catch (w) {
            t.destroy();
            return;
        }
        let { argv, tty, cwd } = s;
        await Pt(t, argv, tty, cwd);
    });
    if (!oe) {
        try {
            m.unlinkSync(T);
        } catch (t) {}
    }
    Qe.on("error", (t)=>{
        console.error("CLI server error:", t);
    });
    Qe.listen(T);
    async function Pt(t, r, s, h) {
        let c;
        if (!r) {
            t.destroy();
            return;
        }
        console.log("Received command line", r);
        let f = (d)=>{
            t.write(d);
            if (!d.endsWith(`
`)) {
                t.write(`
`);
            }
        };
        if (!s && r.length === 0) {
            click();
        }
        let y = r.at(-1);
        if (y && y.startsWith("obsidian://")) {
            Ze(y);
            f(`Processed URI ${y}`);
            return t.end();
        }
        if (y && m.existsSync(y)) {
            He(y);
            f(`Opened ${y}`);
            return t.end();
        }
        if (!C.cli) {
            f("Command line interface is not enabled. Please turn it on in Settings > General > Advanced.");
            return t.end();
        }
        let w = (c = r[0]) != null && c.startsWith("vault=") ? r.shift() : "";
        let o = w ? getIdForVault(w.slice(6)) : Ft(h || "") || ve() || "";
        if (!(s && r.length === 0)) {
            let d = await executeCliRequest(o, r);
            if (d) {
                f(d);
            }
            return t.end();
        }
        zt(t, o, {
            executeCliRequest,
            getIdForVault,
            getNameForVault,
            openVaultById,
            version
        });
    }
    l.app.on("second-instance", (t, r, s)=>{
        var i;
        r = a(r);
        if (!oe || !((i = r[0]) != null && i.startsWith("session="))) {
            return;
        }
        let h = r.shift().slice(8);
        let f = false;
        if (r[0] === "tty") {
            f = true;
            r.shift();
        }
        let y = `\\\\.\\pipe\\${h}`;
        let w = Date.now() + 2000;
        let o = ()=>{
            let c = Ie.createConnection(y);
            c.setNoDelay(true);
            c.once("connect", ()=>{
                Pt(c, r, f, s);
            });
            c.once("error", ()=>{
                c.destroy();
                if (Date.now() < w) {
                    setTimeout(o, 10);
                }
            });
        };
        o();
    });
    l.app.whenReady().then(()=>{
        let t = (o)=>{
            let noframe = false;
            if (o.indexOf("?") > 0) {
                o = o.substring(0, o.indexOf("?"));
            }
            if (o.indexOf("#") > 0) {
                o = o.substring(0, o.indexOf("#"));
            }
            if (o.indexOf(le) === 0) {
                o = decodeURIComponent(o.substring(le.length));
                o = F.resolve(F.join(n, o));
                if (o.indexOf(F.resolve(n)) !== 0) {
                    o = "";
                }
                noframe = true;
            } else if (o.indexOf(je) === 0) {
                o = decodeURIComponent(o.substring(je.length));
                if (!oe) {
                    o = `/${o}`;
                }
                o = F.resolve(o);
                if (ao(o)) {
                    noframe = true;
                }
            } else {
                o = "";
            }
            return {
                url: o,
                noframe
            };
        };
        if (l.protocol.registerFileProtocol) {
            l.protocol.registerFileProtocol("app", (o, i)=>{
                (async ()=>{
                    let { url, noframe } = t(o.url);
                    let b = lo(url);
                    if (b && !await so(b)) {
                        i({
                            path: ""
                        });
                        return;
                    }
                    let k = {};
                    if (noframe) {
                        k["X-Frame-Options"] = "DENY";
                    }
                    i({
                        path: url,
                        headers: k
                    });
                })();
            });
        } else {
            l.protocol.handle("app", async (o)=>{
                let { url, noframe } = t(o.url);
                if (!url) {
                    return new Response("Not Found", {
                        status: 400
                    });
                }
                let d = lo(url);
                if (d && !await so(d)) {
                    return new Response("Forbidden", {
                        status: 403
                    });
                }
                try {
                    let b = await m.promises.stat(url);
                    let status = 200;
                    let D;
                    let x = new Headers;
                    let L = o.headers.get("Range");
                    if (L) {
                        let U = L.match(/^bytes=(\d*)-(\d*)/);
                        if (!U) {
                            return new Response("Range Not Satisfiable", {
                                status: 416
                            });
                        }
                        let start = Number(U[1] || 0);
                        let end = Number(U[2] || b.size - 1);
                        if (isNaN(start) || isNaN(end) || start < 0 || end > b.size - 1 || end < start) {
                            return new Response("Range Not Satisfiable", {
                                status: 416
                            });
                        }
                        x.set("Accept-Ranges", "bytes");
                        x.set("Content-Length", `${end - start + 1}`);
                        x.set("Content-Range", `bytes ${start}-${end}/${b.size}`);
                        status = 206;
                        D = m.createReadStream(url, {
                            start,
                            end
                        });
                    } else {
                        x.set("Content-Length", `${b.size}`);
                        D = m.createReadStream(url);
                    }
                    x.set("Access-Control-Allow-Origin", "*");
                    x.set("Last-Modified", b.mtime.toUTCString());
                    if (noframe) {
                        x.set("X-Frame-Options", "DENY");
                    }
                    return new Response(D, {
                        status,
                        headers: x
                    });
                } catch (error) {
                    console.error(error);
                    return new Response("Not Found", {
                        status: 400
                    });
                }
            });
        }
        l.ipcMain.on("terms", (o)=>{
            o.returnValue = oo;
        });
        l.ipcMain.on("is-quitting", (o)=>{
            o.returnValue = Se;
        });
        l.ipcMain.on("is-closing", (o)=>{
            let i = l.BrowserWindow.fromWebContents(o.sender);
            o.returnValue = Se || !!(i != null && i.closing);
        });
        l.ipcMain.on("desktop-dir", (o)=>{
            o.returnValue = Z;
        });
        l.ipcMain.on("documents-dir", (o)=>{
            o.returnValue = V;
        });
        l.ipcMain.on("resources", (o)=>{
            o.returnValue = n;
        });
        l.ipcMain.on("version", (o)=>{
            o.returnValue = version;
        });
        l.ipcMain.on("policy", (o)=>{
            o.returnValue = be;
        });
        l.ipcMain.on("set-language", (o, i)=>{
            if (i) {
                C.language = i;
            } else {
                delete C.language;
            }
            _();
            o.returnValue = null;
        });
        l.ipcMain.on("file-url", (o)=>{
            o.returnValue = je;
        });
        l.ipcMain.on("relaunch", (o)=>{
            o.returnValue = "";
            console.log("Relaunching!");
            Se = true;
            l.app.relaunch();
            l.app.quit();
        });
        l.ipcMain.on("update", (o)=>{
            o.returnValue = N;
        });
        l.ipcMain.on("latest-public-version", (o)=>{
            o.returnValue = M;
        });
        l.ipcMain.on("check-update", (o, i)=>{
            if (i) {
                if (C.updateDisabled) {
                    e.emit("disable", false);
                }
                e.emit("check");
                if (C.updateDisabled) {
                    setTimeout(()=>e.emit("disable", true), 50);
                }
            }
            o.returnValue = O;
        });
        l.ipcMain.on("disable-update", (o, i)=>{
            if (i === true) {
                C.updateDisabled = true;
                e.emit("disable", true);
                _();
                console.log("Updates disabled.");
            } else if (i === false) {
                delete C.updateDisabled;
                e.emit("disable", false);
                _();
                console.log("Updates enabled.");
            }
            o.returnValue = C.updateDisabled;
        });
        l.ipcMain.on("copy-asar", (o, i)=>{
            try {
                let c = F.basename(i);
                let d = /^obsidian-(\d+\.\d+\.\d+)/.exec(c);
                let b = F.join(v, `${d[0]}.asar`);
                to.copyFileSync(i, b);
                o.returnValue = true;
            } catch (error) {
                console.error("Failed to copy asar", error);
                o.returnValue = false;
            }
        });
        l.ipcMain.on("disable-gpu", (o, i)=>{
            if (i === true) {
                C.disableGpu = true;
                _();
            } else if (i === false) {
                delete C.disableGpu;
                _();
            }
            o.returnValue = C.disableGpu;
        });
        l.ipcMain.on("insider-build", (o, i)=>{
            if (i === true && be.insider && !C.insider) {
                C.insider = true;
                e.emit("insider", true);
                _();
            } else if (i === false && C.insider) {
                delete C.insider;
                e.emit("insider", false);
                _();
            }
            o.returnValue = !!C.insider;
        });
        l.ipcMain.on("cli", (o, i)=>{
            if (i === true && !C.cli) {
                C.cli = true;
                e.emit("cli", true);
                _();
            } else if (i === false && C.cli) {
                delete C.cli;
                e.emit("cli", false);
                _();
            }
            o.returnValue = !!C.cli;
        });
        l.ipcMain.on("frame", (o, i)=>{
            if (typeof i === "string") {
                C.frame = i;
                i || delete C.frame;
                _();
            }
            o.returnValue = C.frame;
        });
        l.ipcMain.on("adblock-lists", (o, i)=>{
            if (Array.isArray(i)) {
                C.adblock = i;
                _();
                we();
            }
            o.returnValue = C.adblock || mt;
        });
        l.ipcMain.on("adblock-frequency", (o, i)=>{
            if (typeof i === "number") {
                C.adblockFrequency = i;
                _();
                we();
            }
            o.returnValue = C.adblockFrequency || gt;
        });
        l.ipcMain.on("print-to-pdf", async (o, i)=>{
            console.log("Saving PDF...");
            let o_sender = o.sender;
            try {
                let { filepath } = i;
                let b = await o_sender.printToPDF(i);
                await m.promises.writeFile(filepath, b);
                if (i.open) {
                    de(filepath);
                }
            } finally{
                console.log("Done.");
                o_sender.send("print-to-pdf", {});
            }
        });
        l.ipcMain.on("vault", (o)=>{
            let id = Dt(l.BrowserWindow.fromWebContents(o.sender));
            if (id) {
                o.returnValue = {
                    id,
                    path: F.resolve(R[id].path)
                };
                return;
            }
            o.returnValue = {};
        });
        l.ipcMain.on("vault-list", (o)=>{
            o.returnValue = R;
        });
        l.ipcMain.on("vault-remove", (o, i)=>{
            if (i && typeof i === "string") {
                for(let c in R){
                    if (R[c].path === i) {
                        if (Y[c]) {
                            o.returnValue = false;
                            return;
                        }
                        o.returnValue = true;
                        delete R[c];
                        _();
                        ce(c);
                        wt(c);
                        return;
                    }
                }
            }
            o.returnValue = false;
        });
        l.ipcMain.on("vault-move", (o, i, c)=>{
            if (i && typeof i === "string") {
                for(let d in R){
                    let b = R[d];
                    if (b.path === i) {
                        if (Y[d]) {
                            o.returnValue = "EVAULTOPEN";
                            return;
                        }
                        try {
                            m.renameSync(i, c);
                        } catch (error) {
                            o.returnValue = error.toString();
                            return;
                        }
                        o.returnValue = "";
                        b.path = c;
                        _();
                        return;
                    }
                }
            }
            o.returnValue = false;
        });
        l.ipcMain.on("vault-open", (o, i, c)=>{
            if (c) {
                if (m.existsSync(i)) {
                    o.returnValue = "Vault already exists";
                    return;
                }
                try {
                    m.mkdirSync(i, {
                        recursive: true
                    });
                } catch (error) {
                    o.returnValue = error.toString();
                    return;
                }
            }
            o.returnValue = h(i);
        });
        l.ipcMain.on("vault-message", (o, i, c)=>{
            i = F.resolve(i);
            for(let d in R){
                if (R[d].path === i) {
                    Lt(d, c);
                    break;
                }
            }
            o.returnValue = "";
        });
        l.ipcMain.on("starter", (o)=>{
            o.returnValue = null;
            click();
        });
        l.ipcMain.on("help", (o)=>{
            o.returnValue = null;
            xt();
        });
        l.ipcMain.on("sandbox", (o)=>{
            o.returnValue = null;
            f();
        });
        l.ipcMain.on("context-menu", (o)=>{
            Ee = o.sender.id;
        });
        l.ipcMain.on("request-url", async (o, i, c)=>{
            try {
                let { url, method, contentType, body, headers } = c;
                let L = l.net.request({
                    url,
                    method,
                    redirect: "follow"
                });
                if (contentType) {
                    L.setHeader("Content-Type", contentType);
                }
                if (headers) {
                    for(let U in headers){
                        try {
                            L.setHeader(U, headers[U]);
                        } catch (error) {
                            console.error(error);
                        }
                    }
                }
                L.on("login", (U, B)=>B());
                L.on("error", (error)=>{
                    o.reply(i, {
                        error
                    });
                });
                L.on("response", (U)=>{
                    let B = [];
                    U.on("data", ($)=>B.push($));
                    U.on("end", ()=>{
                        let $ = Buffer.concat(B);
                        let body_1 = $.buffer.slice($.byteOffset, $.byteOffset + $.byteLength);
                        o.reply(i, {
                            status: U.statusCode,
                            headers: U.headers,
                            body: body_1
                        });
                    });
                });
                if (typeof body === "string") {
                    L.write(body);
                } else if (body instanceof ArrayBuffer) {
                    L.write(Buffer.from(new Uint8Array(body)));
                }
                L.end();
            } catch (error) {
                o.reply(i, {
                    error
                });
            }
        });
        l.ipcMain.on("open-url", (o, i)=>{
            let c = l.BrowserWindow.fromWebContents(o.sender);
            if (c && typeof i === "string") {
                H(c, i);
            }
        });
        l.ipcMain.on("open-file", async (o, extensions)=>{
            let c = l.BrowserWindow.fromWebContents(o.sender);
            let d = Dt(c);
            if (!d || !Array.isArray(extensions)) {
                return;
            }
            let b = await l.dialog.showOpenDialog(c, {
                properties: [
                    "openFile",
                    "dontAddToRecent"
                ],
                filters: [
                    {
                        name: E.main.supportedFiles(),
                        extensions
                    }
                ]
            });
            let k = b.filePaths[0];
            if (!(b.canceled || !k)) {
                Je(d, F.resolve(k));
            }
        });
        l.ipcMain.on("trash", async (o, i)=>{
            try {
                await l.shell.trashItem(i);
                o.returnValue = true;
            } catch (error) {
                console.log(error);
                o.returnValue = false;
            }
        });
        l.ipcMain.on("get-documents-path", (o)=>{
            o.returnValue = V;
        });
        l.ipcMain.on("get-sandbox-vault-path", (o)=>{
            o.returnValue = dt;
        });
        l.ipcMain.on("get-default-vault-path", (o)=>{
            o.returnValue = go;
        });
        l.ipcMain.on("set-menu", (o, { template })=>{
            let c = l.BrowserWindow.fromWebContents(o.sender);
            if (!c) {
                return;
            }
            let d = kt(template);
            c.appMenu = d;
            if (W) {
                Me();
            } else {
                c.setMenu(d);
            }
        });
        l.ipcMain.on("update-menu-items", (o, i, c)=>{
            let d = l.BrowserWindow.fromWebContents(o.sender);
            let b = Pe(d);
            if (b !== Ne) {
                for (let { itemId, eState } of i){
                    Ke(b, itemId, eState);
                }
                if (c) {
                    Me(true);
                }
            }
        });
        l.ipcMain.on("render-menu", (o)=>{
            let window = l.BrowserWindow.fromWebContents(o.sender);
            Pe(window).popup({
                window
            });
        });
        l.ipcMain.on("set-icon", (o, i, c)=>{
            if (C.icon) {
                m.rmSync(F.join(v, C.icon), {
                    force: true
                });
            }
            if (i && c) {
                m.writeFileSync(F.join(v, i), c);
            } else {
                i = null;
            }
            if ((C.icon || "") !== (i || "")) {
                if (i) {
                    C.icon = i;
                } else {
                    delete C.icon;
                }
                _();
            }
            o.returnValue = null;
        });
        l.ipcMain.on("get-icon", (o)=>{
            o.returnValue = C.icon;
        });
        l.ipcMain.on("create-browser-session", async (o, i, c)=>{
            let d = ne[i];
            if (!d) {
                if (c === true) {
                    we();
                }
                d = {
                    session: l.session.fromPartition(i),
                    adblock: !!c
                };
                ne[i] = d;
                d.session.setUserAgent(d.session.getUserAgent().split(" ").filter((b)=>!/^(obsidian|electron)/i.test(b)).join(" "));
                d.session.webRequest.onBeforeRequest({
                    urls: [
                        "https://*/*",
                        "http://*/*"
                    ]
                }, (b, k)=>{
                    let cancel = d.adblock && J.matches(b.url);
                    k({
                        cancel
                    });
                });
                d.session.webRequest.onBeforeSendHeaders({
                    urls: [
                        "https://*/*",
                        "http://*/*"
                    ]
                }, (b, k)=>{
                    let { requestHeaders } = b;
                    for(let x in requestHeaders){
                        if (x.toLowerCase() === "user-agent" && b.url.startsWith("https://accounts.google.com/")) {
                            requestHeaders[x] = "Chrome";
                        }
                    }
                    k({
                        requestHeaders
                    });
                });
                d.session.setPermissionCheckHandler((b, k, D)=>ft.includes(k));
                d.session.setPermissionRequestHandler((b, k, D, x)=>{
                    D(ft.includes(k));
                });
                d.session.setDevicePermissionHandler((b)=>false);
            }
            if (c === true || c === false) {
                d.adblock = c;
            }
        });
        l.ipcMain.handle("register-cli", async (o)=>{
            if (!p) {
                return {
                    success: false,
                    message: `Unable to add to command line because the executable is "${u}" instead of "obsidian".`
                };
            }
            try {
                let i = ho.promisify(co.exec);
                let c = process.execPath;
                let d = F.dirname(c);
                if (oe) {
                    let { stdout } = await i(`powershell -Command "[Environment]::GetEnvironmentVariable('Path', 'User')"`);
                    if (stdout.trim().split(";").some((D)=>D.trim().toLowerCase() === d.toLowerCase())) {
                        return {
                            success: true,
                            message: "Already registered in PATH"
                        };
                    }
                    await i(`powershell -Command "[Environment]::SetEnvironmentVariable('Path', ([Environment]::GetEnvironmentVariable('Path', 'User') + ';${d}'), 'User')"`);
                    return {
                        success: true,
                        message: "Successfully registered to PATH. Please restart your terminal."
                    };
                } else if (W) {
                    let b = F.join(d, "obsidian-cli");
                    if (m.existsSync(b)) {
                        let k = "/usr/local/bin/obsidian";
                        if (m.existsSync(k)) {
                            try {
                                if (m.readlinkSync(k) === b) {
                                    return {
                                        success: true,
                                        message: "Already registered in PATH"
                                    };
                                }
                            } catch (B) {}
                        }
                        let x = `mkdir -p '${F.dirname(k)}' && ln -sf '${b}' '${k}'`;
                        let L = `Obsidian wants to install the command line tool to ${k}.`;
                        await i(`osascript -e "do shell script \\"${x}\\" with administrator privileges with prompt \\"${L}\\""`);
                        let U = F.join(ge.homedir(), ".zprofile");
                        try {
                            let B = m.readFileSync(U, "utf8");
                            let $ = B.replace(/\n# Added by Obsidian\nexport PATH="\$PATH:[^\n"]*"\n/g, "");
                            if ($ !== B) {
                                m.writeFileSync(U, $);
                            }
                        } catch (B) {}
                        return {
                            success: true,
                            message: "Successfully registered to PATH."
                        };
                    } else {
                        let k = F.join(ge.homedir(), ".zprofile");
                        if (m.existsSync(k) && m.readFileSync(k, "utf8").includes(d)) {
                            return {
                                success: true,
                                message: "Already registered in PATH"
                            };
                        }
                        m.appendFileSync(k, `
# Added by Obsidian
export PATH="$PATH:${d}"
`);
                        return {
                            success: true,
                            message: "Successfully registered to PATH. Please restart your terminal."
                        };
                    }
                } else {
                    let b = F.join(d, "obsidian-cli");
                    let k = F.join(ge.homedir(), ".local", "bin");
                    let D = F.join(k, "obsidian");
                    if (m.existsSync(b)) {
                        if (!m.existsSync(k)) {
                            m.mkdirSync(k, {
                                recursive: true
                            });
                        }
                        try {
                            m.unlinkSync(D);
                        } catch (x) {}
                        m.copyFileSync(b, D);
                        m.chmodSync(D, 493);
                        return {
                            success: true,
                            message: `Successfully registered to ${k}. Make sure this directory is in your PATH.`
                        };
                    } else {
                        let x = c;
                        let L = process.env.FLATPAK_ID;
                        if (L) {
                            let U = F.join(ge.homedir(), `.local/share/flatpak/exports/bin/${L}`);
                            let B = `/var/lib/flatpak/exports/bin/${L}`;
                            x = m.existsSync(U) ? U : B;
                        }
                        if (process.env.APPIMAGE) {
                            x = process.env.APPIMAGE;
                        }
                        if (m.existsSync(D)) {
                            if (m.readlinkSync(D) === x) {
                                return {
                                    success: true,
                                    message: "Already registered in PATH"
                                };
                            }
                            m.unlinkSync(D);
                        }
                        if (!m.existsSync(k)) {
                            m.mkdirSync(k, {
                                recursive: true
                            });
                        }
                        m.symlinkSync(x, D);
                        return {
                            success: true,
                            message: `Successfully registered to ${k}. Make sure this directory is in your PATH.`
                        };
                    }
                }
            } catch (error) {
                return {
                    success: false,
                    message: error.toString()
                };
            }
        });
        let webRequest = l.session.defaultSession.webRequest;
        webRequest.onBeforeRequest({
            urls: [
                `${$e}*/*`
            ]
        }, ({ frame, url }, i)=>{
            let frame_origin = frame.origin;
            let cancel = true;
            if (`${frame_origin}/` === le) {
                cancel = false;
            }
            if (frame_origin === "null" && frame === frame.top && url.startsWith(le)) {
                cancel = false;
            }
            i({
                cancel
            });
        });
        webRequest.onBeforeSendHeaders({
            urls: [
                "https://*/*",
                "http://*/*"
            ]
        }, (o, i)=>{
            let { requestHeaders } = o;
            (o.url.startsWith("https://www.youtube.com/embed/") || o.url.startsWith("https://www.youtube-nocookie.com/embed/")) && (requestHeaders.Referer || (requestHeaders.Referer = "md.obsidian"));
            i({
                requestHeaders
            });
        });
        webRequest.onHeadersReceived({
            urls: [
                "https://*/*",
                "http://*/*"
            ]
        }, ({ responseHeaders, resourceType, frame, webContents }, i)=>{
            let D = resourceType === "subFrame";
            try {
                if (!D) {
                    let x = webContents.mainFrame;
                    D = x.framesInSubtree.filter((L)=>L !== x).some((L)=>(L.routingId && L.routingId === frame.routingId || L.frameToken && L.frameToken === frame.frameToken) && L.processId === frame.processId);
                }
            } catch (x) {}
            for(let x in responseHeaders){
                x.toLowerCase() === "x-frame-options" && delete responseHeaders[x];
                x.toLowerCase() === "cross-origin-opener-policy" && delete responseHeaders[x];
                if (x.toLowerCase() === "content-security-policy") {
                    responseHeaders[x] = responseHeaders[x].map((L)=>L.replace(/\s*frame-ancestors [^;]*(;|$)/g, ""));
                }
                if (x.toLowerCase() === "set-cookie" && D) {
                    responseHeaders[x] = responseHeaders[x].map((L)=>{
                        if (/Secure;/i.test(L)) {
                            return L.replace(/SameSite=Lax/i, "SameSite=None");
                        }
                        return L;
                    });
                }
            }
            i({
                responseHeaders
            });
        });
        let s = ()=>false;
        webRequest.onBeforeRequest = s;
        webRequest.onBeforeSendHeaders = s;
        webRequest.onHeadersReceived = s;
        for (let o of [
            l.protocol,
            l.session.defaultSession.protocol
        ]){
            o.interceptBufferProtocol = s;
            o.interceptStreamProtocol = s;
            o.interceptStringProtocol = s;
            o.interceptFileProtocol = s;
            o.interceptHttpProtocol = s;
            o.handle = s;
        }
        l.session.defaultSession.setPermissionRequestHandler((o, i, c, d)=>{
            let b = o.getURL().startsWith(le);
            if (d.isMainFrame && d.requestingUrl === "about:blank" && i.startsWith("clipboard-")) {
                b = true;
            }
            if (i === "openExternal") {
                b = false;
            } else if (i === "fullscreen") {
                b = true;
            }
            if (!b) {
                console.log("Blocked permission request", o.getURL(), i, d);
            }
            c(b);
        });
        function h(path) {
            if (path && typeof path === "string") {
                path = F.resolve(path);
                if (!m.existsSync(path)) {
                    return "folder not found";
                }
                if (!q(path)) {
                    return "no permission to access folder";
                }
                for(let c in R){
                    let d = R[c];
                    if (d.path === path) {
                        d.ts = Date.now();
                        openVaultById(c);
                        l.app.addRecentDocument(path);
                        return true;
                    }
                }
                let i = io(16);
                R[i] = {
                    path,
                    ts: Date.now()
                };
                openVaultById(i);
                l.app.addRecentDocument(path);
                return true;
            }
            return "folder not found";
        }
        function f() {
            let o = F.join(n, "sandbox");
            let i = dt;
            for(let c in Y){
                let d = R[c];
                if (d.path === i) {
                    d.ts = Date.now();
                    openVaultById(c);
                    return;
                }
            }
            try {
                if (m.rmSync) {
                    m.rmSync(i, {
                        recursive: true
                    });
                } else {
                    m.rmdirSync(i, {
                        recursive: true
                    });
                }
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error(error);
                }
            }
            y(o, i);
            h(i);
        }
        function y(o, i) {
            m.mkdirSync(i, {
                recursive: true
            });
            let c = m.readdirSync(o);
            for (let d of c){
                let b = F.join(o, d);
                let k = m.statSync(b);
                let D = `${i}/${d}`;
                if (k.isFile()) {
                    m.writeFileSync(D, m.readFileSync(b));
                }
                if (k.isDirectory()) {
                    y(b, D);
                }
            }
        }
        l.app.setAboutPanelOptions({
            applicationName: "Obsidian",
            applicationVersion: `${version} (installer ${l.app.getVersion()})`,
            version: "",
            copyright: "Copyright © Dynalist Inc.",
            website: "https://obsidian.md"
        });
        if (W) {
            he(()=>l.app.dock.setIcon(re));
        }
        l.Menu.setApplicationMenu(Ne);
        l.app.on("web-contents-created", (o, i)=>{
            fe(i);
            i.noContextMenu = false;
            if (i.hostWebContents) {
                i.on("context-menu", (c, d)=>{
                    if (!i.noContextMenu) {
                        uo(l.BrowserWindow.fromWebContents(i), i, d);
                    }
                });
            }
        });
        l.app.on("open-file", (o, i)=>{
            o.preventDefault();
            if (m.existsSync(i)) {
                He(i);
            }
        });
        l.app.on("window-all-closed", ()=>{
            if (!W) {
                l.app.quit();
            }
        });
        l.app.on("before-quit", ()=>{
            Se = true;
        });
        l.app.on("will-quit", ()=>{
            Qe.close();
            if (!oe) {
                try {
                    m.unlinkSync(T);
                } catch (o) {}
            }
        });
        l.app.on("activate", ()=>{
            Se = false;
            if (l.BrowserWindow.getAllWindows().length === 0) {
                We();
            }
        });
        let w = argv.at(-1);
        if (w && w.startsWith("obsidian://")) {
            Ve = w;
        }
        if (Ve) {
            Ze(Ve);
        } else if (Ue && m.existsSync(Ue)) {
            He(Ue);
        } else if (argv.length > 0 && argv.every(m.existsSync)) {
            for (let o of argv){
                He(o);
            }
        }
        l.app.on("open-url", (o, i)=>{
            o.preventDefault();
            Ze(i);
        });
        if (!pe && Object.keys(Y).length === 0) {
            We();
        } else {
            for(let o in R){
                Y[o] || delete R[o].open;
            }
            _();
        }
    });
    if (!l.app.isDefaultProtocolClient("obsidian")) {
        l.app.setAsDefaultProtocolClient("obsidian");
    }
    let Rt = "obsidian://";
    function Ze(t) {
        if (!t.startsWith(Rt)) {
            return;
        }
        let url = t;
        console.log("Received callback URL", t);
        t = t.substr(Rt.length);
        let s = {};
        if (t.startsWith("/")) {
            let w = t;
            if (oe) {
                w = t.substr(1);
            }
            s.action = "open";
            s.path = decodeURI(w);
        } else if (t.startsWith("sync-setup")) {
            click();
            return;
        } else if (t.startsWith("choose-vault")) {
            click();
            return;
        } else if (t.startsWith("vault/")) {
            t = t.substr(6);
            let w = t.split("/").map((o)=>decodeURIComponent(o));
            s.action = "open";
            s.vault = w[0];
            s.file = w.slice(1).join("/");
        } else {
            let { action, queryData } = no(t);
            s = queryData;
            s.action = action;
        }
        let h = null;
        let s_path = s.path;
        let s_vault = s.vault;
        if (s_path && typeof s_path === "string") {
            let w = F.resolve(s_path);
            let o = "";
            for(let i in R){
                let c = R[i].path;
                if (Be(i, w) && o.length < c.length) {
                    o = c;
                    h = i;
                }
            }
            if (h) {
                s.file = w.substr(o.length);
            }
        } else {
            if (s_vault && typeof s_vault === "string") {
                h = getIdForVault(s_vault);
                delete s.vault;
            } else {
                h = ve();
                if (!h) {
                    We();
                }
                h = ve();
            }
        }
        if (h) {
            Lt(h, s);
        } else {
            l.dialog.showErrorBox(E.main.vaultNotFoundTitle(), E.main.vaultNotFoundMessage({
                url
            }));
        }
    }
    function He(t) {
        console.log("Received file path", t);
        t = F.resolve(t);
        let r = false;
        try {
            r = m.statSync(t).isFile();
        } catch (y) {}
        let s = "";
        let h = null;
        for(let y in R){
            let w = R[y].path;
            if (Be(y, t) && s.length < w.length) {
                s = w;
                h = y;
            }
        }
        if (!r) {
            if (h) {
                openVaultById(h);
            }
            return;
        }
        if (h) {
            Je(h, t);
            return;
        }
        let f = ve();
        if (!f) {
            We();
        }
        f = ve();
        if (!f) {
            click();
            return;
        }
        Je(f, t);
    }
    function Je(t, r) {
        let s = openVaultById(t);
        if (Be(t, r)) {
            Xe("OBS_ACT", s, {
                action: "open",
                file: r.substring(R[t].path.length)
            });
        } else {
            Xe("OBS_OPEN_FILE", s, r);
        }
    }
    function Lt(t, r) {
        let s = openVaultById(t, false);
        Xe("OBS_ACT", s, r);
    }
    function Xe(t, r, s) {
        let f = `(function(){var w=window,o=${JSON.stringify(s)};if(typeof w.${t} === "function"){w.${t}(o)}else{w.${t}=o}})()`;
        let r_webContents = r.webContents;
        if (r.loaded) {
            r_webContents.executeJavaScript(f);
        } else {
            r_webContents.once("did-finish-load", ()=>r_webContents.executeJavaScript(f));
        }
    }
};
