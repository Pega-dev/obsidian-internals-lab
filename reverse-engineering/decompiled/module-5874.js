import i from "./module-753.js";
export default s;
s.locator = i;
var r = " ";
var o = "\n";
var a = 2;
function s(e, t, n) {
    let i;
    for(let s = t.length, l = -1, c = ""; ++l < s;){
        if ((i = t.charAt(l)) === o) {
            if (l < a) {
                return;
            }
            return !!n || e(c += i)({
                type: "break"
            });
        }
        if (i !== r) {
            return;
        }
        c += i;
    }
}
