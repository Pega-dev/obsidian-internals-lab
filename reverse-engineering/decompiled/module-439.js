import i from "./module-8257.js";
import r from "./module-1900.js";
import o from "./module-1030.js";
export default c;
c.locator = o;
var a = "*";
var s = "_";
var l = "\\";
function c(e, t, n) {
    let o;
    let c;
    let u;
    let h;
    let p;
    let d;
    let f;
    let v = 0;
    let g = t.charAt(v);
    if (!(g !== a && g !== s || (c = this.options.pedantic, p = g, u = g, d = t.length, v++, h = "", g = "", c && r(t.charAt(v))))) {
        while(v < d){
            f = g;
            if (!((g = t.charAt(v)) !== u || c && r(f))) {
                if ((g = t.charAt(++v)) !== u) {
                    if (!h.trim() || f === u) {
                        return;
                    }
                    if (!c && u === s && i(g)) {
                        h += u;
                        continue;
                    }
                    return !!n || ((o = e.now()).column++, o.offset++, e(p + h + u)({
                        type: "emphasis",
                        children: this.tokenizeInline(h, o)
                    }));
                }
                h += u;
            }
            if (!(c || g !== l)) {
                h += g;
                g = t.charAt(++v);
            }
            h += g;
            v++;
        }
    }
}
