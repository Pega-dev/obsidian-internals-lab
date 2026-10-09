import i from "./module-1900.js";
import r from "./module-2356.js";
export default m;
m.locator = r;
var o = "\n";
var a = "!";
var s = '"';
var l = "'";
var c = "(";
var u = ")";
var h = "<";
var p = ">";
var d = "[";
var f = "\\";
var v = "]";
var g = "`";
function m(e, t, n) {
    let r;
    let m;
    let y;
    let b;
    let w;
    let k;
    let C;
    let E;
    let M;
    let S;
    let x;
    let T;
    let D;
    let A;
    let url;
    let I;
    let L;
    let O;
    const F = this;
    let R = "";
    let B = 0;
    let N = t.charAt(0);
    const pedantic = F.options.pedantic;
    const commonmark = F.options.commonmark;
    const gfm = F.options.gfm;
    if (N === a) {
        E = true;
        R = N;
        N = t.charAt(++B);
    }
    if (N === d && (E || !F.inLink)) {
        R += N;
        A = "";
        B++;
        x = t.length;
        D = 0;
        I = e.now();
        I.column += B;
        for(I.offset += B; B < x;){
            k = N = t.charAt(B);
            if (N === g) {
                for(m = 1; t.charAt(B + 1) === g;){
                    k += N;
                    B++;
                    m++;
                }
                if (y) {
                    if (m >= y) {
                        y = 0;
                    }
                } else {
                    y = m;
                }
            } else if (N === f) {
                B++;
                k += t.charAt(B);
            } else if (y && !gfm || N !== d) {
                if ((!y || gfm) && N === v) {
                    if (!D) {
                        if (t.charAt(B + 1) !== c) {
                            return;
                        }
                        k += c;
                        r = true;
                        B++;
                        break;
                    }
                    D--;
                }
            } else {
                D++;
            }
            A += k;
            k = "";
            B++;
        }
        if (r) {
            M = A;
            R += A + k;
            B++;
            while(B < x && (N = t.charAt(B), i(N))){
                R += N;
                B++;
            }
            A = "";
            b = R;
            if ((N = t.charAt(B)) === h) {
                B++;
                for(b += h; B < x && (N = t.charAt(B)) !== p;){
                    if (commonmark && N === o) {
                        return;
                    }
                    A += N;
                    B++;
                }
                if (t.charAt(B) !== p) {
                    return;
                }
                R += h + A + p;
                url = A;
                B++;
            } else {
                N = null;
                for(k = ""; B < x && (N = t.charAt(B), !k || !(N === s || N === l || commonmark && N === c));){
                    if (i(N)) {
                        if (!pedantic) {
                            break;
                        }
                        k += N;
                    } else {
                        if (N === c) {
                            D++;
                        } else if (N === u) {
                            if (D === 0) {
                                break;
                            }
                            D--;
                        }
                        A += k;
                        k = "";
                        if (N === f) {
                            A += f;
                            N = t.charAt(++B);
                        }
                        A += N;
                    }
                    B++;
                }
                url = A;
                B = (R += A).length;
            }
            for(A = ""; B < x && (N = t.charAt(B), i(N));){
                A += N;
                B++;
            }
            N = t.charAt(B);
            R += A;
            if (A && (N === s || N === l || commonmark && N === c)) {
                B++;
                A = "";
                S = N === c ? u : N;
                w = R += N;
                if (commonmark) {
                    while(B < x && (N = t.charAt(B)) !== S){
                        if (N === f) {
                            A += f;
                            N = t.charAt(++B);
                        }
                        B++;
                        A += N;
                    }
                    if ((N = t.charAt(B)) !== S) {
                        return;
                    }
                    T = A;
                    R += A + N;
                    B++;
                    while(B < x && (N = t.charAt(B), i(N))){
                        R += N;
                        B++;
                    }
                } else {
                    for(k = ""; B < x;){
                        if ((N = t.charAt(B)) === S) {
                            if (C) {
                                A += S + k;
                                k = "";
                            }
                            C = true;
                        } else if (C) {
                            if (N === u) {
                                R += A + S + k;
                                T = A;
                                break;
                            }
                            if (i(N)) {
                                k += N;
                            } else {
                                A += S + k + N;
                                k = "";
                                C = false;
                            }
                        } else {
                            A += N;
                        }
                        B++;
                    }
                }
            }
            if (t.charAt(B) === u) {
                return !!n || (R += u, url = F.decode.raw(F.unescape(url), e(b).test().end, {
                    nonTerminated: false
                }), T && (w = e(w).test().end, T = F.decode.raw(F.unescape(T), w)), O = {
                    type: E ? "image" : "link",
                    title: T || null,
                    url
                }, E ? O.alt = F.decode.raw(F.unescape(M), I) || null : (L = F.enterLink(), O.children = F.tokenizeInline(M, I), L()), e(R)(O));
            }
        }
    }
}
