import r from "./module-8257.js";
import i from "./module-1900.js";
import o from "./module-1030.js";
export default c;
c.locator = o;
var s = "*";
var a = "_";
var l = "\\";
function c(e, t, n) {
    let o;
    let c;
    let u;
    let f;
    let h;
    let p;
    let d;
    let m = 0;
    let g = t.charAt(m);
    if (!(g !== s && g !== a || (c = this.options.pedantic, h = g, u = g, p = t.length, m++, f = "", g = "", c && i(t.charAt(m))))) {
        while(m < p){
            d = g;
            if (!((g = t.charAt(m)) !== u || c && i(d))) {
                if ((g = t.charAt(++m)) !== u) {
                    if (!f.trim() || d === u) {
                        return;
                    }
                    if (!c && u === a && r(g)) {
                        f += u;
                        continue;
                    }
                    return !!n || ((o = e.now()).column++, o.offset++, e(h + f + u)({
                        type: "emphasis",
                        children: this.tokenizeInline(f, o)
                    }));
                }
                f += u;
            }
            if (!(c || g !== l)) {
                f += g;
                g = t.charAt(++m);
            }
            f += g;
            m++;
        }
    }
}
