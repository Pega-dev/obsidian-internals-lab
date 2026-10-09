import { LC } from "./module-5759.js";
import r from "./module-7092.js";
import o from "./module-741.js";
import a from "./module-2298.js";
export default p;
p.locator = a;
p.notInLink = true;
var s = 43;
var l = 45;
var c = 46;
var u = 64;
var h = 95;
function p(e, t, n) {
    let a;
    let p;
    let children;
    let f;
    const v = this;
    const gfm = v.options.gfm;
    const v_inlineTokenizers = v.inlineTokenizers;
    let y = 0;
    const t_length = t.length;
    let w = -1;
    if (gfm) {
        for(a = t.charCodeAt(y); r(a) || o(a) || a === s || a === l || a === c || a === h;){
            a = t.charCodeAt(++y);
        }
        if (y !== 0 && a === u) {
            for(y++; y < t_length && (a = t.charCodeAt(y), r(a) || o(a) || a === l || a === c || a === h);){
                y++;
                if (-1 === w && a === c) {
                    w = y;
                }
            }
            if (-1 !== w && w !== y && a !== l && a !== h) {
                a === c && y--;
                p = t.slice(0, y);
                return !!n || (f = v.enterLink(), v.inlineTokenizers = {
                    text: v_inlineTokenizers.text
                }, children = v.tokenizeInline(p, e.now()), v.inlineTokenizers = v_inlineTokenizers, f(), e(p)({
                    type: "link",
                    title: null,
                    url: `mailto:${LC(p, {
                        nonTerminated: false
                    })}`,
                    children
                }));
            }
        }
    }
}
