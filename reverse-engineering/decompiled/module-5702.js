import i from "./module-1900.js";
import r from "./module-6451.js";
export default l;
l.locator = r;
var o = "\\";
var a = "*";
var s = "_";
function l(e, t, n) {
    let r;
    let l;
    let c;
    let u;
    let h;
    let p;
    let d;
    let f = 0;
    let v = t.charAt(f);
    if (!(v !== a && v !== s || t.charAt(++f) !== v || (l = this.options.pedantic, h = (c = v) + c, p = t.length, f++, u = "", v = "", l && i(t.charAt(f))))) {
        while(f < p){
            d = v;
            if (!((v = t.charAt(f)) !== c || t.charAt(f + 1) !== c || l && i(d)) && (v = t.charAt(f + 2)) !== c) {
                if (!u.trim()) {
                    return;
                }
                return !!n || ((r = e.now()).column += 2, r.offset += 2, e(h + u + h)({
                    type: "strong",
                    children: this.tokenizeInline(u, r)
                }));
            }
            if (!(l || v !== o)) {
                u += v;
                v = t.charAt(++f);
            }
            u += v;
            f++;
        }
    }
}
