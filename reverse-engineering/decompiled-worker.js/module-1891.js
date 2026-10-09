import r from "./module-2163.js";
export default a;
a.locator = r;
var i = 10;
var o = 32;
var s = 96;
function a(e, t, n) {
    let r;
    let a;
    let l;
    let c;
    let u;
    let f;
    for(var h = t.length, p = 0; p < h && t.charCodeAt(p) === s;){
        p++;
    }
    if (p !== 0 && p !== h) {
        r = p;
        for(u = t.charCodeAt(p); p < h;){
            c = u;
            u = t.charCodeAt(p + 1);
            if (c === s) {
                if (a === undefined) {
                    a = p;
                }
                l = p + 1;
                if (u !== s && l - a === r) {
                    f = true;
                    break;
                }
            } else {
                if (a !== undefined) {
                    a = undefined;
                    l = undefined;
                }
            }
            p++;
        }
        if (f) {
            if (n) {
                return true;
            }
            p = r;
            h = a;
            c = t.charCodeAt(p);
            u = t.charCodeAt(h - 1);
            f = false;
            if (h - p > 2 && (c === o || c === i) && (u === o || u === i)) {
                p++;
                h--;
                while(p < h){
                    if ((c = t.charCodeAt(p)) !== o && c !== i) {
                        f = true;
                        break;
                    }
                    p++;
                }
                f === true && (r++, a--);
            }
            return e(t.slice(0, l))({
                type: "inlineCode",
                value: t.slice(r, a)
            });
        }
    }
}
