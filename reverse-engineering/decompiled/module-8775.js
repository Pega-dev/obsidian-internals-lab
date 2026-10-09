import { LC } from "./module-5759.js";
import r from "./module-1900.js";
import o from "./module-1890.js";
export default p;
p.locator = o;
p.notInLink = true;
var a = "<";
var s = ">";
var l = "@";
var c = "/";
var u = "mailto:";
var u_length = u.length;
function p(e, t, n) {
    let o;
    let p;
    let children;
    let f;
    let v;
    const g = this;
    let m = "";
    const t_length = t.length;
    let b = 0;
    let w = "";
    let k = false;
    let C = "";
    if (t.charAt(0) === a) {
        b++;
        for(m = a; b < t_length && (o = t.charAt(b), !(r(o) || o === s || o === l || o === ":" && t.charAt(b + 1) === c));){
            w += o;
            b++;
        }
        if (w) {
            C += w;
            w = "";
            C += o = t.charAt(b);
            b++;
            if (o === l) {
                k = true;
            } else {
                if (o !== ":" || t.charAt(b + 1) !== c) {
                    return;
                }
                C += c;
                b++;
            }
            while(b < t_length && (o = t.charAt(b), !r(o) && o !== s)){
                w += o;
                b++;
            }
            o = t.charAt(b);
            if (w && o === s) {
                return !!n || (children = C += w, m += C + o, (p = e.now()).column++, p.offset++, k && (C.slice(0, u_length).toLowerCase() === u ? (children = children.slice(u_length), p.column += u_length, p.offset += u_length) : C = u + C), f = g.inlineTokenizers, g.inlineTokenizers = {
                    text: f.text
                }, v = g.enterLink(), children = g.tokenizeInline(children, p), g.inlineTokenizers = f, v(), e(m)({
                    type: "link",
                    title: null,
                    url: LC(C, {
                        nonTerminated: false
                    }),
                    children
                }));
            }
        }
    }
}
