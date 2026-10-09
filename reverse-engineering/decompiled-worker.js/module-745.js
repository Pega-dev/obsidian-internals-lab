import r from "./module-7092.js";
import i from "./module-6058.js";
import o from "./module-5540.js";
import s from "./module-6047.js";
export default function(e, t, n) {
    let indent;
    let o;
    let ordered;
    let v;
    let b;
    let k;
    let w;
    let A;
    let S;
    let E;
    let C;
    let O;
    let N;
    let T;
    let L;
    let I;
    let q;
    let D;
    let P;
    let B;
    let R;
    let $;
    let M;
    const j = this;
    const commonmark = j.options.commonmark;
    const pedantic = j.options.pedantic;
    const { blockTokenizers, interruptList } = j;
    let F = 0;
    let t_length = t.length;
    let start = null;
    let spread = false;
    while(F < t_length && ((v = t.charAt(F)) === d || v === h)){
        F++;
    }
    if ((v = t.charAt(F)) === a || v === c || v === u) {
        b = v;
        ordered = false;
    } else {
        ordered = true;
        for(o = ""; F < t_length && (v = t.charAt(F), r(v));){
            o += v;
            F++;
        }
        v = t.charAt(F);
        if (!o || !(v === f || commonmark && v === m)) {
            return;
        }
        if (n && o !== "1") {
            return;
        }
        start = parseInt(o, 10);
        b = v;
    }
    if ((v = t.charAt(++F)) !== h && v !== d && (pedantic || v !== p && v !== "")) {
        return;
    }
    if (n) {
        return true;
    }
    F = 0;
    T = [];
    L = [];
    I = [];
    while(F < t_length){
        w = F;
        A = false;
        M = false;
        if (-1 === (k = t.indexOf(p, F))) {
            k = t_length;
        }
        for(indent = 0; F < t_length;){
            if ((v = t.charAt(F)) === d) {
                indent += g - indent % g;
            } else {
                if (v !== h) {
                    break;
                }
                indent++;
            }
            F++;
        }
        if (q && indent >= q.indent) {
            M = true;
        }
        v = t.charAt(F);
        S = null;
        if (!M) {
            if (v === a || v === c || v === u) {
                S = v;
                F++;
                indent++;
            } else {
                for(o = ""; F < t_length && (v = t.charAt(F), r(v));){
                    o += v;
                    F++;
                }
                v = t.charAt(F);
                F++;
                if (o && (v === f || commonmark && v === m)) {
                    S = v;
                    indent += o.length + 1;
                }
            }
            if (S) {
                if ((v = t.charAt(F)) === d) {
                    indent += g - indent % g;
                    F++;
                } else if (v === h) {
                    for($ = F + g; F < $ && t.charAt(F) === h;){
                        F++;
                        indent++;
                    }
                    if (F === $ && t.charAt(F) === h) {
                        F -= g - 1;
                        indent -= g - 1;
                    }
                } else {
                    if (v !== p && v !== "") {
                        S = null;
                    }
                }
            }
        }
        if (S) {
            if (!pedantic && b !== S) {
                break;
            }
            A = true;
        } else {
            if (commonmark || M || t.charAt(w) !== h) {
                if (commonmark && q) {
                    M = indent >= q.indent || indent > g;
                }
            } else {
                M = true;
            }
            A = false;
            F = w;
        }
        C = t.slice(w, k);
        E = w === F ? C : t.slice(F, k);
        if ((S === a || S === l || S === u) && blockTokenizers.thematicBreak.call(j, e, C, true)) {
            break;
        }
        O = N;
        N = !A && !E.trim();
        if (M && q) {
            q.value = q.value.concat(I, C);
            L = L.concat(I, C);
            I = [];
        } else if (A) {
            if (I.length !== 0) {
                spread = true;
                q.value.push("");
                q.trail = I.concat();
            }
            q = {
                value: [
                    C
                ],
                indent,
                trail: []
            };
            T.push(q);
            L = L.concat(I, C);
            I = [];
        } else if (N) {
            if (O && !commonmark) {
                break;
            }
            I.push(C);
        } else {
            if (O) {
                break;
            }
            if (s(interruptList, blockTokenizers, j, [
                e,
                C,
                true
            ])) {
                break;
            }
            q.value = q.value.concat(I, C);
            L = L.concat(I, C);
            I = [];
        }
        F = k + 1;
    }
    B = e(L.join(p)).reset({
        type: "list",
        ordered,
        start,
        spread,
        children: []
    });
    D = j.enterList();
    P = j.enterBlock();
    F = -1;
    t_length = T.length;
    while(++F < t_length){
        q = T[F].value.join(p);
        R = e.now();
        e(q)(x(j, q, R), B);
        q = T[F].trail.join(p);
        if (F !== t_length - 1) {
            q += p;
        }
        e(q);
    }
    D();
    P();
    return B;
};
var a = "*";
var l = "_";
var c = "+";
var u = "-";
var f = ".";
var h = " ";
var p = "\n";
var d = "\t";
var m = ")";
var g = 4;
var y = /\n\n(?!\s*$)/;
var v = /^\[(.)][ \t]/;
var b = /^([ \t]*)([*+-]|\d+[.)])( {1,4}(?! )| |\t|$|(?=\n))([^\n]*)/;
var k = /^([ \t]*)([*+-]|\d+[.)])([ \t]+)/;
var w = /^( {1,4}|\t)?/gm;
function x(e, t, n) {
    let r;
    let i;
    const e_offset = e.offset;
    let checked = null;
    let checklist = null;
    t = (e.options.pedantic ? A : S)(...arguments);
    if (e.options.gfm && (r = t.match(v))) {
        i = r[0].length;
        checked = r[1] !== " ";
        checklist = r[1];
        e_offset[n.line] += i;
        t = t.slice(i);
    }
    return {
        type: "listItem",
        spread: y.test(t),
        checked,
        checklist,
        children: e.tokenizeBlock(t, n)
    };
}
function A({ offset }, t, n) {
    let n_line = n.line;
    t = t.replace(k, o);
    n_line = n.line;
    return t.replace(w, o);
    function o(e) {
        offset[n_line] = (offset[n_line] || 0) + e.length;
        n_line++;
        return "";
    }
}
function S(e, t, n) {
    let r;
    let s;
    let a;
    let l;
    let c;
    let u;
    let f;
    const e_offset = e.offset;
    let n_line = n.line;
    l = (t = t.replace(b, (e, t, n, i, o)=>{
        s = t + n + i;
        a = o;
        if (Number(n) < 10 && s.length % 2 == 1) {
            n = h + n;
        }
        return (r = t + h.repeat(n.length) + i) + a;
    })).split(p);
    c = o(t, i(r).indent, false).split(p);
    c[0] = a;
    e_offset[n_line] = (e_offset[n_line] || 0) + s.length;
    n_line++;
    u = 0;
    for(f = l.length; ++u < f;){
        e_offset[n_line] = (e_offset[n_line] || 0) + l[u].length - c[u].length;
        n_line++;
    }
    return c.join(p);
}
