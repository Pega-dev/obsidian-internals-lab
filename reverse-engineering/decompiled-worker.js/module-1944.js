import { LC } from "./module-5759.js";
import i from "./module-7122.js";
import o from "./module-7092.js";
import s from "./module-741.js";
import a from "./module-1900.js";
import l from "./module-4307.js";
export default S;
S.locator = l;
S.notInLink = true;
var c = 33;
var u = 38;
var f = 41;
var h = 42;
var p = 44;
var d = 45;
var m = 46;
var g = 58;
var y = 59;
var v = 63;
var b = 60;
var k = 95;
var w = 126;
var x = "(";
var A = ")";
function S(e, t, n) {
    let l;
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
    let children;
    let url;
    let R;
    const $ = this;
    const gfm = $.options.gfm;
    const $_inlineTokenizers = $.inlineTokenizers;
    const t_length = t.length;
    let _ = -1;
    let K = false;
    if (gfm) {
        if (t.slice(0, 4) === "www.") {
            K = true;
            C = 4;
        } else if (t.slice(0, 7).toLowerCase() === "http://") {
            C = 7;
        } else {
            if (t.slice(0, 8).toLowerCase() !== "https://") {
                return;
            }
            C = 8;
        }
        _ = C - 1;
        E = C;
        for(l = []; C < t_length;){
            if ((T = t.charCodeAt(C)) !== m) {
                if (!o(T) && !s(T) && T !== d && T !== k) {
                    break;
                }
                C++;
            } else {
                if (_ === C - 1) {
                    break;
                }
                l.push(C);
                _ = C;
                C++;
            }
        }
        if (T === m) {
            l.pop();
            C--;
        }
        if (l[0] !== undefined && (S = l.length < 2 ? E : l[l.length - 2] + 1, -1 === t.slice(S, C).indexOf("_"))) {
            if (n) {
                return true;
            }
            L = C;
            for(O = C; C < t_length && (T = t.charCodeAt(C), !a(T) && T !== b);){
                C++;
                if (!(T === c || T === h || T === p || T === m || T === g || T === v || T === k || T === w)) {
                    L = C;
                }
            }
            C = L;
            if (t.charCodeAt(C - 1) === f) {
                N = t.slice(O, C);
                I = i(N, x);
                for(q = i(N, A); q > I;){
                    C = O + N.lastIndexOf(A);
                    N = t.slice(O, C);
                    q--;
                }
            }
            if (t.charCodeAt(C - 1) === y && (C--, s(t.charCodeAt(C - 1)))) {
                for(L = C - 2; s(t.charCodeAt(L));){
                    L--;
                }
                if (t.charCodeAt(L) === u) {
                    C = L;
                }
            }
            D = t.slice(0, C);
            url = LC(D, {
                nonTerminated: false
            });
            if (K) {
                url = `http://${url}`;
            }
            R = $.enterLink();
            $.inlineTokenizers = {
                text: $_inlineTokenizers.text
            };
            children = $.tokenizeInline(D, e.now());
            $.inlineTokenizers = $_inlineTokenizers;
            R();
            return e(D)({
                type: "link",
                title: null,
                url,
                children
            });
        }
    }
}
