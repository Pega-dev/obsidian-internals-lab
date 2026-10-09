import r from "./module-1900.js";
import i from "./module-1071.js";
export default a;
a.locator = i;
var o = "~";
var s = "~~";
function a(e, t, n) {
    let i;
    let a;
    let l;
    let c = "";
    let u = "";
    let f = "";
    let h = "";
    if (this.options.gfm && t.charAt(0) === o && t.charAt(1) === o && !r(t.charAt(2))) {
        i = 1;
        a = t.length;
        l = e.now();
        l.column += 2;
        for(l.offset += 2; ++i < a;){
            if (!((c = t.charAt(i)) !== o || u !== o || f && r(f))) {
                return !!n || e(s + h + s)({
                    type: "delete",
                    children: this.tokenizeInline(h, l)
                });
            }
            h += u;
            f = u;
            u = c;
        }
    }
}
