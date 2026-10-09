import i from "./module-8813.js";
export default function(e, t, n) {
    let l;
    let c;
    let u;
    let h = -1;
    const t_length = t.length;
    let d = "";
    let f = "";
    let v = "";
    let g = "";
    while(++h < t_length){
        l = t.charAt(h);
        if (u) {
            u = false;
            d += v;
            f += g;
            v = "";
            g = "";
            if (l === r) {
                v = l;
                g = l;
            } else {
                d += l;
                for(f += l; ++h < t_length;){
                    if (!(l = t.charAt(h)) || l === r) {
                        g = l;
                        v = l;
                        break;
                    }
                    d += l;
                    f += l;
                }
            }
        } else if (l === a && t.charAt(h + 1) === l && t.charAt(h + 2) === l && t.charAt(h + 3) === l) {
            v += s;
            h += 3;
            u = true;
        } else if (l === o) {
            v += l;
            u = true;
        } else {
            for(c = ""; l === o || l === a;){
                c += l;
                l = t.charAt(++h);
            }
            if (l !== r) {
                break;
            }
            v += c + l;
            g += l;
        }
    }
    if (f) {
        return !!n || e(d)({
            type: "code",
            lang: null,
            meta: null,
            value: i(f)
        });
    }
};
var r = "\n";
var o = "\t";
var a = " ";
var s = a.repeat(4);
