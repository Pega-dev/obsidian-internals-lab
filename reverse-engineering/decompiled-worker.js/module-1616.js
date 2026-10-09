import r from "./module-1900.js";
import i from "./module-2115.js";
export default function(e, t, n) {
    let r;
    let y;
    let k;
    let w;
    let x;
    let label;
    let url;
    let E;
    const C = this;
    const commonmark = C.options.commonmark;
    let N = 0;
    const t_length = t.length;
    let L = "";
    while(N < t_length && ((w = t.charAt(N)) === u || w === c)){
        L += w;
        N++;
    }
    if ((w = t.charAt(N)) !== f) {
        return;
    }
    N++;
    L += w;
    k = "";
    while(N < t_length && (w = t.charAt(N)) !== h){
        if (w === a) {
            k += w;
            N++;
            w = t.charAt(N);
        }
        k += w;
        N++;
    }
    if (!k || t.charAt(N) !== h || t.charAt(N + 1) !== m) {
        return;
    }
    label = k;
    N = (L += k + h + m).length;
    k = "";
    while(N < t_length && ((w = t.charAt(N)) === c || w === u || w === l)){
        L += w;
        N++;
    }
    w = t.charAt(N);
    k = "";
    r = L;
    if (w === g) {
        for(N++; N < t_length && v(w = t.charAt(N));){
            k += w;
            N++;
        }
        if ((w = t.charAt(N)) === v.delimiter) {
            L += g + k + w;
            N++;
        } else {
            if (commonmark) {
                return;
            }
            N -= k.length + 1;
            k = "";
        }
    }
    if (!k) {
        while(N < t_length && b(w = t.charAt(N))){
            k += w;
            N++;
        }
        L += k;
    }
    if (!k) {
        return;
    }
    url = k;
    k = "";
    while(N < t_length && ((w = t.charAt(N)) === c || w === u || w === l)){
        k += w;
        N++;
    }
    w = t.charAt(N);
    x = null;
    if (w === o) {
        x = o;
    } else if (w === s) {
        x = s;
    } else if (w === p) {
        x = d;
    }
    if (x) {
        if (!k) {
            return;
        }
        N = (L += k + w).length;
        for(k = ""; N < t_length && (w = t.charAt(N)) !== x;){
            if (w === l) {
                N++;
                if ((w = t.charAt(N)) === l || w === x) {
                    return;
                }
                k += l;
            }
            k += w;
            N++;
        }
        if ((w = t.charAt(N)) !== x) {
            return;
        }
        y = L;
        L += k + w;
        N++;
        E = k;
        k = "";
    } else {
        k = "";
        N = L.length;
    }
    while(N < t_length && ((w = t.charAt(N)) === c || w === u)){
        L += w;
        N++;
    }
    if (!(w = t.charAt(N)) || w === l) {
        return !!n || (r = e(r).test().end, url = C.decode.raw(C.unescape(url), r, {
            nonTerminated: false
        }), E && (y = e(y).test().end, E = C.decode.raw(C.unescape(E), y)), e(L)({
            type: "definition",
            identifier: i(label),
            label,
            title: E || null,
            url
        }));
    }
};
var o = '"';
var s = "'";
var a = "\\";
var l = "\n";
var c = "\t";
var u = " ";
var f = "[";
var h = "]";
var p = "(";
var d = ")";
var m = ":";
var g = "<";
var y = ">";
function v(e) {
    return e !== y && e !== f && e !== h;
}
function b(e) {
    return e !== f && e !== h && !r(e);
}
v.delimiter = y;
