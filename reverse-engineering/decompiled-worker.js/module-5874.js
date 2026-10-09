import r from "./module-753.js";
export default a;
a.locator = r;
var i = " ";
var o = "\n";
var s = 2;
function a(e, t, n) {
    let r;
    for(let a = t.length, l = -1, c = ""; ++l < a;){
        if ((r = t.charAt(l)) === o) {
            if (l < s) {
                return;
            }
            return !!n || e(c += r)({
                type: "break"
            });
        }
        if (r !== i) {
            return;
        }
        c += r;
    }
}
