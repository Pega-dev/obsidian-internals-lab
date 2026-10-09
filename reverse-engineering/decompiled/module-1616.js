import i from "./module-1900.js";
import r from "./module-2115.js";
export default function(e, t, n) {
    let i;
    let m;
    let w;
    let k;
    let C;
    let label;
    let url;
    let S;
    const x = this;
    const commonmark = x.options.commonmark;
    let D = 0;
    const t_length = t.length;
    let P = "";
    while(D < t_length && ((k = t.charAt(D)) === u || k === c)){
        P += k;
        D++;
    }
    if ((k = t.charAt(D)) !== h) {
        return;
    }
    D++;
    P += k;
    w = "";
    while(D < t_length && (k = t.charAt(D)) !== p){
        if (k === s) {
            w += k;
            D++;
            k = t.charAt(D);
        }
        w += k;
        D++;
    }
    if (!w || t.charAt(D) !== p || t.charAt(D + 1) !== v) {
        return;
    }
    label = w;
    D = (P += w + p + v).length;
    w = "";
    while(D < t_length && ((k = t.charAt(D)) === c || k === u || k === l)){
        P += k;
        D++;
    }
    k = t.charAt(D);
    w = "";
    i = P;
    if (k === g) {
        for(D++; D < t_length && y(k = t.charAt(D));){
            w += k;
            D++;
        }
        if ((k = t.charAt(D)) === y.delimiter) {
            P += g + w + k;
            D++;
        } else {
            if (commonmark) {
                return;
            }
            D -= w.length + 1;
            w = "";
        }
    }
    if (!w) {
        while(D < t_length && b(k = t.charAt(D))){
            w += k;
            D++;
        }
        P += w;
    }
    if (!w) {
        return;
    }
    url = w;
    w = "";
    while(D < t_length && ((k = t.charAt(D)) === c || k === u || k === l)){
        w += k;
        D++;
    }
    k = t.charAt(D);
    C = null;
    if (k === o) {
        C = o;
    } else if (k === a) {
        C = a;
    } else if (k === d) {
        C = f;
    }
    if (C) {
        if (!w) {
            return;
        }
        D = (P += w + k).length;
        for(w = ""; D < t_length && (k = t.charAt(D)) !== C;){
            if (k === l) {
                D++;
                if ((k = t.charAt(D)) === l || k === C) {
                    return;
                }
                w += l;
            }
            w += k;
            D++;
        }
        if ((k = t.charAt(D)) !== C) {
            return;
        }
        m = P;
        P += w + k;
        D++;
        S = w;
        w = "";
    } else {
        w = "";
        D = P.length;
    }
    while(D < t_length && ((k = t.charAt(D)) === c || k === u)){
        P += k;
        D++;
    }
    if (!(k = t.charAt(D)) || k === l) {
        return !!n || (i = e(i).test().end, url = x.decode.raw(x.unescape(url), i, {
            nonTerminated: false
        }), S && (m = e(m).test().end, S = x.decode.raw(x.unescape(S), m)), e(P)({
            type: "definition",
            identifier: r(label),
            label,
            title: S || null,
            url
        }));
    }
};
var o = '"';
var a = "'";
var s = "\\";
var l = "\n";
var c = "\t";
var u = " ";
var h = "[";
var p = "]";
var d = "(";
var f = ")";
var v = ":";
var g = "<";
var m = ">";
function y(e) {
    return e !== m && e !== h && e !== p;
}
function b(e) {
    return e !== h && e !== p && !i(e);
}
y.delimiter = m;
