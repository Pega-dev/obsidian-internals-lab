import r from "./module-3115.js";
export default s;
s.locator = r;
var i = "\n";
var o = "\\";
function s(e, t, n) {
    let r;
    let s;
    if (t.charAt(0) === o && (r = t.charAt(1), -1 !== this.escape.indexOf(r))) {
        return !!n || (s = r === i ? {
            type: "break"
        } : {
            type: "text",
            value: r
        }, e(o + r)(s));
    }
}
