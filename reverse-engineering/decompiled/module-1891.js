import i from "./module-2163.js";
export default s;
s.locator = i;
var r = 10;
var o = 32;
var a = 96;
function s(e, t, n) {
    let i;
    let s;
    let l;
    let c;
    let u;
    let h;
    for(var p = t.length, d = 0; d < p && t.charCodeAt(d) === a;){
        d++;
    }
    if (d !== 0 && d !== p) {
        i = d;
        for(u = t.charCodeAt(d); d < p;){
            c = u;
            u = t.charCodeAt(d + 1);
            if (c === a) {
                if (s === undefined) {
                    s = d;
                }
                l = d + 1;
                if (u !== a && l - s === i) {
                    h = true;
                    break;
                }
            } else {
                if (s !== undefined) {
                    s = undefined;
                    l = undefined;
                }
            }
            d++;
        }
        if (h) {
            if (n) {
                return true;
            }
            d = i;
            p = s;
            c = t.charCodeAt(d);
            u = t.charCodeAt(p - 1);
            h = false;
            if (p - d > 2 && (c === o || c === r) && (u === o || u === r)) {
                d++;
                p--;
                while(d < p){
                    if ((c = t.charCodeAt(d)) !== o && c !== r) {
                        h = true;
                        break;
                    }
                    d++;
                }
                h === true && (i++, s--);
            }
            return e(t.slice(0, l))({
                type: "inlineCode",
                value: t.slice(i, s)
            });
        }
    }
}
