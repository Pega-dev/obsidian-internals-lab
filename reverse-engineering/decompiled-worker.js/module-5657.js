import { LC } from "./module-5759.js";
import i from "./module-7092.js";
import o from "./module-741.js";
import s from "./module-2298.js";
export default h;
h.locator = s;
h.notInLink = true;
var a = 43;
var l = 45;
var c = 46;
var u = 64;
var f = 95;
function h(e, t, n) {
    let s;
    let h;
    let children;
    let d;
    const m = this;
    const gfm = m.options.gfm;
    const m_inlineTokenizers = m.inlineTokenizers;
    let v = 0;
    const t_length = t.length;
    let k = -1;
    if (gfm) {
        for(s = t.charCodeAt(v); i(s) || o(s) || s === a || s === l || s === c || s === f;){
            s = t.charCodeAt(++v);
        }
        if (v !== 0 && s === u) {
            for(v++; v < t_length && (s = t.charCodeAt(v), i(s) || o(s) || s === l || s === c || s === f);){
                v++;
                if (-1 === k && s === c) {
                    k = v;
                }
            }
            if (-1 !== k && k !== v && s !== l && s !== f) {
                s === c && v--;
                h = t.slice(0, v);
                return !!n || (d = m.enterLink(), m.inlineTokenizers = {
                    text: m_inlineTokenizers.text
                }, children = m.tokenizeInline(h, e.now()), m.inlineTokenizers = m_inlineTokenizers, d(), e(h)({
                    type: "link",
                    title: null,
                    url: `mailto:${LC(h, {
                        nonTerminated: false
                    })}`,
                    children
                }));
            }
        }
    }
}
