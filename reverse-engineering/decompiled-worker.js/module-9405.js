import r from "./module-1900.js";
import i from "./module-2356.js";
export default y;
y.locator = i;
var o = "\n";
var s = "!";
var a = '"';
var l = "'";
var c = "(";
var u = ")";
var f = "<";
var h = ">";
var p = "[";
var d = "\\";
var m = "]";
var g = "`";
function y(e, t, n) {
    let i;
    let y;
    let v;
    let b;
    let k;
    let w;
    let x;
    let A;
    let S;
    let E;
    let C;
    let O;
    let N;
    let T;
    let url;
    let I;
    let q;
    let D;
    const P = this;
    let B = "";
    let R = 0;
    let $ = t.charAt(0);
    const pedantic = P.options.pedantic;
    const commonmark = P.options.commonmark;
    const gfm = P.options.gfm;
    if ($ === s) {
        A = true;
        B = $;
        $ = t.charAt(++R);
    }
    if ($ === p && (A || !P.inLink)) {
        B += $;
        T = "";
        R++;
        C = t.length;
        N = 0;
        I = e.now();
        I.column += R;
        for(I.offset += R; R < C;){
            w = $ = t.charAt(R);
            if ($ === g) {
                for(y = 1; t.charAt(R + 1) === g;){
                    w += $;
                    R++;
                    y++;
                }
                if (v) {
                    if (y >= v) {
                        v = 0;
                    }
                } else {
                    v = y;
                }
            } else if ($ === d) {
                R++;
                w += t.charAt(R);
            } else if (v && !gfm || $ !== p) {
                if ((!v || gfm) && $ === m) {
                    if (!N) {
                        if (t.charAt(R + 1) !== c) {
                            return;
                        }
                        w += c;
                        i = true;
                        R++;
                        break;
                    }
                    N--;
                }
            } else {
                N++;
            }
            T += w;
            w = "";
            R++;
        }
        if (i) {
            S = T;
            B += T + w;
            R++;
            while(R < C && ($ = t.charAt(R), r($))){
                B += $;
                R++;
            }
            T = "";
            b = B;
            if (($ = t.charAt(R)) === f) {
                R++;
                for(b += f; R < C && ($ = t.charAt(R)) !== h;){
                    if (commonmark && $ === o) {
                        return;
                    }
                    T += $;
                    R++;
                }
                if (t.charAt(R) !== h) {
                    return;
                }
                B += f + T + h;
                url = T;
                R++;
            } else {
                $ = null;
                for(w = ""; R < C && ($ = t.charAt(R), !w || !($ === a || $ === l || commonmark && $ === c));){
                    if (r($)) {
                        if (!pedantic) {
                            break;
                        }
                        w += $;
                    } else {
                        if ($ === c) {
                            N++;
                        } else if ($ === u) {
                            if (N === 0) {
                                break;
                            }
                            N--;
                        }
                        T += w;
                        w = "";
                        if ($ === d) {
                            T += d;
                            $ = t.charAt(++R);
                        }
                        T += $;
                    }
                    R++;
                }
                url = T;
                R = (B += T).length;
            }
            for(T = ""; R < C && ($ = t.charAt(R), r($));){
                T += $;
                R++;
            }
            $ = t.charAt(R);
            B += T;
            if (T && ($ === a || $ === l || commonmark && $ === c)) {
                R++;
                T = "";
                E = $ === c ? u : $;
                k = B += $;
                if (commonmark) {
                    while(R < C && ($ = t.charAt(R)) !== E){
                        if ($ === d) {
                            T += d;
                            $ = t.charAt(++R);
                        }
                        R++;
                        T += $;
                    }
                    if (($ = t.charAt(R)) !== E) {
                        return;
                    }
                    O = T;
                    B += T + $;
                    R++;
                    while(R < C && ($ = t.charAt(R), r($))){
                        B += $;
                        R++;
                    }
                } else {
                    for(w = ""; R < C;){
                        if (($ = t.charAt(R)) === E) {
                            if (x) {
                                T += E + w;
                                w = "";
                            }
                            x = true;
                        } else if (x) {
                            if ($ === u) {
                                B += T + E + w;
                                O = T;
                                break;
                            }
                            if (r($)) {
                                w += $;
                            } else {
                                T += E + w + $;
                                w = "";
                                x = false;
                            }
                        } else {
                            T += $;
                        }
                        R++;
                    }
                }
            }
            if (t.charAt(R) === u) {
                return !!n || (B += u, url = P.decode.raw(P.unescape(url), e(b).test().end, {
                    nonTerminated: false
                }), O && (k = e(k).test().end, O = P.decode.raw(P.unescape(O), k)), D = {
                    type: A ? "image" : "link",
                    title: O || null,
                    url
                }, A ? D.alt = P.decode.raw(P.unescape(S), I) || null : (q = P.enterLink(), D.children = P.tokenizeInline(S, I), q()), e(B)(D));
            }
        }
    }
}
