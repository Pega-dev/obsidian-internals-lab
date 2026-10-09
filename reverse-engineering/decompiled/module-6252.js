import i from "./module-1900.js";
import r from "./module-2356.js";
import o from "./module-2115.js";
export default v;
v.locator = r;
var a = "link";
var s = "image";
var l = "shortcut";
var c = "collapsed";
var u = "full";
var h = "!";
var p = "[";
var d = "\\";
var f = "]";
function v(e, t, n) {
    let r;
    let label;
    let g;
    let m;
    let y;
    let b;
    let w;
    let k;
    const C = this;
    const commonmark = C.options.commonmark;
    let M = t.charAt(0);
    let S = 0;
    const t_length = t.length;
    let T = "";
    let D = "";
    let A = a;
    let referenceType = l;
    if (M === h) {
        A = s;
        D = M;
        M = t.charAt(++S);
    }
    if (M === p) {
        S++;
        D += M;
        b = "";
        for(k = 0; S < t_length;){
            if ((M = t.charAt(S)) === p) {
                w = true;
                k++;
            } else if (M === f) {
                if (!k) {
                    break;
                }
                k--;
            }
            if (M === d) {
                b += d;
                M = t.charAt(++S);
            }
            b += M;
            S++;
        }
        T = b;
        r = b;
        if ((M = t.charAt(S)) === f) {
            S++;
            T += M;
            b = "";
            if (!commonmark) {
                while(S < t_length && (M = t.charAt(S), i(M))){
                    b += M;
                    S++;
                }
            }
            if ((M = t.charAt(S)) === p) {
                label = "";
                b += M;
                S++;
                while(S < t_length && (M = t.charAt(S)) !== p && M !== f){
                    if (M === d) {
                        label += d;
                        M = t.charAt(++S);
                    }
                    label += M;
                    S++;
                }
                if ((M = t.charAt(S)) === f) {
                    referenceType = label ? u : c;
                    b += label + M;
                    S++;
                } else {
                    label = "";
                }
                T += b;
                b = "";
            } else {
                if (!r) {
                    return;
                }
                label = r;
            }
            if (referenceType === u || !w) {
                T = D + T;
                if (A === a && C.inLink) {
                    return null;
                }
                return !!n || ((g = e.now()).column += D.length, g.offset += D.length, m = {
                    type: `${A}Reference`,
                    identifier: o(label = referenceType === u ? label : r),
                    label,
                    referenceType
                }, A === a ? (y = C.enterLink(), m.children = C.tokenizeInline(r, g), y()) : m.alt = C.decode.raw(C.unescape(r), g) || null, e(T)(m));
            }
        }
    }
}
