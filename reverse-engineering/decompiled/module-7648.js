import i from "./module-741.js";
import r from "./module-1890.js";
import { T } from "./module-4839.js";
export default p;
p.locator = r;
var a = "<";
var s = "?";
var l = "!";
var c = "/";
var u = /^<a /i;
var h = /^<\/a>/i;
function p(e, t, n) {
    let r;
    let p;
    const d = this;
    const t_length = t.length;
    if (!(t.charAt(0) !== a || t_length < 3) && (r = t.charAt(1), (i(r) || r === s || r === l || r === c) && (p = t.match(T)))) {
        return !!n || (p = p[0], !d.inLink && u.test(p) ? d.inLink = true : d.inLink && h.test(p) && (d.inLink = false), e(p)({
            type: "html",
            value: p
        }));
    }
}
