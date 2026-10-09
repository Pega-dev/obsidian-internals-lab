import i from "./module-3115.js";
export default a;
a.locator = i;
var r = "\n";
var o = "\\";
function a(e, t, n) {
    let i;
    let a;
    if (t.charAt(0) === o && (i = t.charAt(1), -1 !== this.escape.indexOf(i))) {
        return !!n || (a = i === r ? {
            type: "break"
        } : {
            type: "text",
            value: i
        }, e(o + i)(a));
    }
}
