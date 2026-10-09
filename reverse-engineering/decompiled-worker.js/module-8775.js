import { LC } from "./module-5759.js";
import i from "./module-1900.js";
import o from "./module-1890.js";
export default h;
h.locator = o;
h.notInLink = true;
var s = "<";
var a = ">";
var l = "@";
var c = "/";
var u = "mailto:";
var u_length = u.length;
function h(e, t, n) {
    let o;
    let h;
    let children;
    let d;
    let m;
    const g = this;
    let y = "";
    const t_length = t.length;
    let b = 0;
    let k = "";
    let w = false;
    let x = "";
    if (t.charAt(0) === s) {
        b++;
        for(y = s; b < t_length && (o = t.charAt(b), !(i(o) || o === a || o === l || o === ":" && t.charAt(b + 1) === c));){
            k += o;
            b++;
        }
        if (k) {
            x += k;
            k = "";
            x += o = t.charAt(b);
            b++;
            if (o === l) {
                w = true;
            } else {
                if (o !== ":" || t.charAt(b + 1) !== c) {
                    return;
                }
                x += c;
                b++;
            }
            while(b < t_length && (o = t.charAt(b), !i(o) && o !== a)){
                k += o;
                b++;
            }
            o = t.charAt(b);
            if (k && o === a) {
                return !!n || (children = x += k, y += x + o, (h = e.now()).column++, h.offset++, w && (x.slice(0, u_length).toLowerCase() === u ? (children = children.slice(u_length), h.column += u_length, h.offset += u_length) : x = u + x), d = g.inlineTokenizers, g.inlineTokenizers = {
                    text: d.text
                }, m = g.enterLink(), children = g.tokenizeInline(children, h), g.inlineTokenizers = d, m(), e(y)({
                    type: "link",
                    title: null,
                    url: LC(x, {
                        nonTerminated: false
                    }),
                    children
                }));
            }
        }
    }
}
