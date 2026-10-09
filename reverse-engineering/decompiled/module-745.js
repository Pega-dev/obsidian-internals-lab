import i from "./module-7092.js";
import r from "./module-6058.js";
import o from "./module-5540.js";
import a from "./module-6047.js";
export default function(e, t, n) {
    let indent;
    let o;
    let ordered;
    let y;
    let b;
    let w;
    let k;
    let E;
    let M;
    let S;
    let x;
    let T;
    let D;
    let A;
    let P;
    let I;
    let L;
    let O;
    let F;
    let R;
    let B;
    let N;
    let V;
    const H = this;
    const commonmark = H.options.commonmark;
    const pedantic = H.options.pedantic;
    const { blockTokenizers, interruptList } = H;
    let U = 0;
    let t_length = t.length;
    let start = null;
    let spread = false;
    while(U < t_length && ((y = t.charAt(U)) === f || y === p)){
        U++;
    }
    if ((y = t.charAt(U)) === s || y === c || y === u) {
        b = y;
        ordered = false;
    } else {
        ordered = true;
        for(o = ""; U < t_length && (y = t.charAt(U), i(y));){
            o += y;
            U++;
        }
        y = t.charAt(U);
        if (!o || !(y === h || commonmark && y === v)) {
            return;
        }
        if (n && o !== "1") {
            return;
        }
        start = parseInt(o, 10);
        b = y;
    }
    if ((y = t.charAt(++U)) !== p && y !== f && (pedantic || y !== d && y !== "")) {
        return;
    }
    if (n) {
        return true;
    }
    U = 0;
    A = [];
    P = [];
    I = [];
    while(U < t_length){
        k = U;
        E = false;
        V = false;
        if (-1 === (w = t.indexOf(d, U))) {
            w = t_length;
        }
        for(indent = 0; U < t_length;){
            if ((y = t.charAt(U)) === f) {
                indent += g - indent % g;
            } else {
                if (y !== p) {
                    break;
                }
                indent++;
            }
            U++;
        }
        if (L && indent >= L.indent) {
            V = true;
        }
        y = t.charAt(U);
        M = null;
        if (!V) {
            if (y === s || y === c || y === u) {
                M = y;
                U++;
                indent++;
            } else {
                for(o = ""; U < t_length && (y = t.charAt(U), i(y));){
                    o += y;
                    U++;
                }
                y = t.charAt(U);
                U++;
                if (o && (y === h || commonmark && y === v)) {
                    M = y;
                    indent += o.length + 1;
                }
            }
            if (M) {
                if ((y = t.charAt(U)) === f) {
                    indent += g - indent % g;
                    U++;
                } else if (y === p) {
                    for(N = U + g; U < N && t.charAt(U) === p;){
                        U++;
                        indent++;
                    }
                    if (U === N && t.charAt(U) === p) {
                        U -= g - 1;
                        indent -= g - 1;
                    }
                } else {
                    if (y !== d && y !== "") {
                        M = null;
                    }
                }
            }
        }
        if (M) {
            if (!pedantic && b !== M) {
                break;
            }
            E = true;
        } else {
            if (commonmark || V || t.charAt(k) !== p) {
                if (commonmark && L) {
                    V = indent >= L.indent || indent > g;
                }
            } else {
                V = true;
            }
            E = false;
            U = k;
        }
        x = t.slice(k, w);
        S = k === U ? x : t.slice(U, w);
        if ((M === s || M === l || M === u) && blockTokenizers.thematicBreak.call(H, e, x, true)) {
            break;
        }
        T = D;
        D = !E && !S.trim();
        if (V && L) {
            L.value = L.value.concat(I, x);
            P = P.concat(I, x);
            I = [];
        } else if (E) {
            if (I.length !== 0) {
                spread = true;
                L.value.push("");
                L.trail = I.concat();
            }
            L = {
                value: [
                    x
                ],
                indent,
                trail: []
            };
            A.push(L);
            P = P.concat(I, x);
            I = [];
        } else if (D) {
            if (T && !commonmark) {
                break;
            }
            I.push(x);
        } else {
            if (T) {
                break;
            }
            if (a(interruptList, blockTokenizers, H, [
                e,
                x,
                true
            ])) {
                break;
            }
            L.value = L.value.concat(I, x);
            P = P.concat(I, x);
            I = [];
        }
        U = w + 1;
    }
    R = e(P.join(d)).reset({
        type: "list",
        ordered,
        start,
        spread,
        children: []
    });
    O = H.enterList();
    F = H.enterBlock();
    U = -1;
    t_length = A.length;
    while(++U < t_length){
        L = A[U].value.join(d);
        B = e.now();
        e(L)(C(H, L, B), R);
        L = A[U].trail.join(d);
        if (U !== t_length - 1) {
            L += d;
        }
        e(L);
    }
    O();
    F();
    return R;
};
var s = "*";
var l = "_";
var c = "+";
var u = "-";
var h = ".";
var p = " ";
var d = "\n";
var f = "\t";
var v = ")";
var g = 4;
var m = /\n\n(?!\s*$)/;
var y = /^\[(.)][ \t]/;
var b = /^([ \t]*)([*+-]|\d+[.)])( {1,4}(?! )| |\t|$|(?=\n))([^\n]*)/;
var w = /^([ \t]*)([*+-]|\d+[.)])([ \t]+)/;
var k = /^( {1,4}|\t)?/gm;
function C(e, t, n) {
    let i;
    let r;
    const e_offset = e.offset;
    let checked = null;
    let checklist = null;
    t = (e.options.pedantic ? E : M)(...arguments);
    if (e.options.gfm && (i = t.match(y))) {
        r = i[0].length;
        checked = i[1] !== " ";
        checklist = i[1];
        e_offset[n.line] += r;
        t = t.slice(r);
    }
    return {
        type: "listItem",
        spread: m.test(t),
        checked,
        checklist,
        children: e.tokenizeBlock(t, n)
    };
}
function E({ offset }, t, n) {
    let n_line = n.line;
    t = t.replace(w, o);
    n_line = n.line;
    return t.replace(k, o);
    function o(e) {
        offset[n_line] = (offset[n_line] || 0) + e.length;
        n_line++;
        return "";
    }
}
function M(e, t, n) {
    let i;
    let a;
    let s;
    let l;
    let c;
    let u;
    let h;
    const e_offset = e.offset;
    let n_line = n.line;
    l = (t = t.replace(b, (e, t, n, r, o)=>{
        a = t + n + r;
        s = o;
        if (Number(n) < 10 && a.length % 2 == 1) {
            n = p + n;
        }
        return (i = t + p.repeat(n.length) + r) + s;
    })).split(d);
    c = o(t, r(i).indent, false).split(d);
    c[0] = s;
    e_offset[n_line] = (e_offset[n_line] || 0) + a.length;
    n_line++;
    u = 0;
    for(h = l.length; ++u < h;){
        e_offset[n_line] = (e_offset[n_line] || 0) + l[u].length - c[u].length;
        n_line++;
    }
    return c.join(d);
}
