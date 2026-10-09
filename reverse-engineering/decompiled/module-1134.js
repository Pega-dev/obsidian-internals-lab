import i from "./module-1900.js";
import r from "./module-1071.js";
export default s;
s.locator = r;
var o = "~";
var a = "~~";
function s(e, t, n) {
    let r;
    let s;
    let l;
    let c = "";
    let u = "";
    let h = "";
    let p = "";
    if (this.options.gfm && t.charAt(0) === o && t.charAt(1) === o && !i(t.charAt(2))) {
        r = 1;
        s = t.length;
        l = e.now();
        l.column += 2;
        for(l.offset += 2; ++r < s;){
            if (!((c = t.charAt(r)) !== o || u !== o || h && i(h))) {
                return !!n || e(a + p + a)({
                    type: "delete",
                    children: this.tokenizeInline(p, l)
                });
            }
            p += u;
            h = u;
            u = c;
        }
    }
}
