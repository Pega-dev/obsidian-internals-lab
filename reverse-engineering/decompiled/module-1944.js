import { LC } from "./module-5759.js";
import r from "./module-7122.js";
import o from "./module-7092.js";
import a from "./module-741.js";
import s from "./module-1900.js";
import l from "./module-4307.js";
export default M;
M.locator = l;
M.notInLink = true;
var c = 33;
var u = 38;
var h = 41;
var p = 42;
var d = 44;
var f = 45;
var v = 46;
var g = 58;
var m = 59;
var y = 63;
var b = 60;
var w = 95;
var k = 126;
var C = "(";
var E = ")";
function M(e, t, n) {
    let l;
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
    let children;
    let url;
    let B;
    const N = this;
    const gfm = N.options.gfm;
    const N_inlineTokenizers = N.inlineTokenizers;
    const t_length = t.length;
    let q = -1;
    let W = false;
    if (gfm) {
        if (t.slice(0, 4) === "www.") {
            W = true;
            x = 4;
        } else if (t.slice(0, 7).toLowerCase() === "http://") {
            x = 7;
        } else {
            if (t.slice(0, 8).toLowerCase() !== "https://") {
                return;
            }
            x = 8;
        }
        q = x - 1;
        S = x;
        for(l = []; x < t_length;){
            if ((A = t.charCodeAt(x)) !== v) {
                if (!o(A) && !a(A) && A !== f && A !== w) {
                    break;
                }
                x++;
            } else {
                if (q === x - 1) {
                    break;
                }
                l.push(x);
                q = x;
                x++;
            }
        }
        if (A === v) {
            l.pop();
            x--;
        }
        if (l[0] !== undefined && (M = l.length < 2 ? S : l[l.length - 2] + 1, -1 === t.slice(M, x).indexOf("_"))) {
            if (n) {
                return true;
            }
            P = x;
            for(T = x; x < t_length && (A = t.charCodeAt(x), !s(A) && A !== b);){
                x++;
                if (!(A === c || A === p || A === d || A === v || A === g || A === y || A === w || A === k)) {
                    P = x;
                }
            }
            x = P;
            if (t.charCodeAt(x - 1) === h) {
                D = t.slice(T, x);
                I = r(D, C);
                for(L = r(D, E); L > I;){
                    x = T + D.lastIndexOf(E);
                    D = t.slice(T, x);
                    L--;
                }
            }
            if (t.charCodeAt(x - 1) === m && (x--, a(t.charCodeAt(x - 1)))) {
                for(P = x - 2; a(t.charCodeAt(P));){
                    P--;
                }
                if (t.charCodeAt(P) === u) {
                    x = P;
                }
            }
            O = t.slice(0, x);
            url = LC(O, {
                nonTerminated: false
            });
            if (W) {
                url = `http://${url}`;
            }
            B = N.enterLink();
            N.inlineTokenizers = {
                text: N_inlineTokenizers.text
            };
            children = N.tokenizeInline(O, e.now());
            N.inlineTokenizers = N_inlineTokenizers;
            B();
            return e(O)({
                type: "link",
                title: null,
                url,
                children
            });
        }
    }
}
