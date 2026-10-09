import r from "./module-741.js";
import i from "./module-1890.js";
import { T } from "./module-4839.js";
export default h;
h.locator = i;
var s = "<";
var a = "?";
var l = "!";
var c = "/";
var u = /^<a /i;
var f = /^<\/a>/i;
function h(e, t, n) {
    let i;
    let h;
    const p = this;
    const t_length = t.length;
    if (!(t.charAt(0) !== s || t_length < 3) && (i = t.charAt(1), (r(i) || i === a || i === l || i === c) && (h = t.match(T)))) {
        return !!n || (h = h[0], !p.inLink && u.test(h) ? p.inLink = true : p.inLink && f.test(h) && (p.inLink = false), e(h)({
            type: "html",
            value: h
        }));
    }
}
