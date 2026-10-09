import r from "./module-1900.js";
import i from "./module-6451.js";
export default l;
l.locator = i;
var o = "\\";
var s = "*";
var a = "_";
function l(e, t, n) {
    let i;
    let l;
    let c;
    let u;
    let f;
    let h;
    let p;
    let d = 0;
    let m = t.charAt(d);
    if (!(m !== s && m !== a || t.charAt(++d) !== m || (l = this.options.pedantic, f = (c = m) + c, h = t.length, d++, u = "", m = "", l && r(t.charAt(d))))) {
        while(d < h){
            p = m;
            if (!((m = t.charAt(d)) !== c || t.charAt(d + 1) !== c || l && r(p)) && (m = t.charAt(d + 2)) !== c) {
                if (!u.trim()) {
                    return;
                }
                return !!n || ((i = e.now()).column += 2, i.offset += 2, e(f + u + f)({
                    type: "strong",
                    children: this.tokenizeInline(u, i)
                }));
            }
            if (!(l || m !== o)) {
                u += m;
                m = t.charAt(++d);
            }
            u += m;
            d++;
        }
    }
}
