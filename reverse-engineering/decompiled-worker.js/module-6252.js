import r from "./module-1900.js";
import i from "./module-2356.js";
import o from "./module-2115.js";
export default m;
m.locator = i;
var s = "link";
var a = "image";
var l = "shortcut";
var c = "collapsed";
var u = "full";
var f = "!";
var h = "[";
var p = "\\";
var d = "]";
function m(e, t, n) {
    let i;
    let label;
    let g;
    let y;
    let v;
    let b;
    let k;
    let w;
    const x = this;
    const commonmark = x.options.commonmark;
    let S = t.charAt(0);
    let E = 0;
    const t_length = t.length;
    let O = "";
    let N = "";
    let T = s;
    let referenceType = l;
    if (S === f) {
        T = a;
        N = S;
        S = t.charAt(++E);
    }
    if (S === h) {
        E++;
        N += S;
        b = "";
        for(w = 0; E < t_length;){
            if ((S = t.charAt(E)) === h) {
                k = true;
                w++;
            } else if (S === d) {
                if (!w) {
                    break;
                }
                w--;
            }
            if (S === p) {
                b += p;
                S = t.charAt(++E);
            }
            b += S;
            E++;
        }
        O = b;
        i = b;
        if ((S = t.charAt(E)) === d) {
            E++;
            O += S;
            b = "";
            if (!commonmark) {
                while(E < t_length && (S = t.charAt(E), r(S))){
                    b += S;
                    E++;
                }
            }
            if ((S = t.charAt(E)) === h) {
                label = "";
                b += S;
                E++;
                while(E < t_length && (S = t.charAt(E)) !== h && S !== d){
                    if (S === p) {
                        label += p;
                        S = t.charAt(++E);
                    }
                    label += S;
                    E++;
                }
                if ((S = t.charAt(E)) === d) {
                    referenceType = label ? u : c;
                    b += label + S;
                    E++;
                } else {
                    label = "";
                }
                O += b;
                b = "";
            } else {
                if (!i) {
                    return;
                }
                label = i;
            }
            if (referenceType === u || !k) {
                O = N + O;
                if (T === s && x.inLink) {
                    return null;
                }
                return !!n || ((g = e.now()).column += N.length, g.offset += N.length, y = {
                    type: `${T}Reference`,
                    identifier: o(label = referenceType === u ? label : i),
                    label,
                    referenceType
                }, T === s ? (v = x.enterLink(), y.children = x.tokenizeInline(i, g), v()) : y.alt = x.decode.raw(x.unescape(i), g) || null, e(O)(y));
            }
        }
    }
}
