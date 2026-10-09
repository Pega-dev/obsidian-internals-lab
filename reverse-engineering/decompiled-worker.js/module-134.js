import r from "./module-8813.js";
export default function(e, t, n) {
    let l;
    let c;
    let u;
    let f = -1;
    const t_length = t.length;
    let p = "";
    let d = "";
    let m = "";
    let g = "";
    while(++f < t_length){
        l = t.charAt(f);
        if (u) {
            u = false;
            p += m;
            d += g;
            m = "";
            g = "";
            if (l === i) {
                m = l;
                g = l;
            } else {
                p += l;
                for(d += l; ++f < t_length;){
                    if (!(l = t.charAt(f)) || l === i) {
                        g = l;
                        m = l;
                        break;
                    }
                    p += l;
                    d += l;
                }
            }
        } else if (l === s && t.charAt(f + 1) === l && t.charAt(f + 2) === l && t.charAt(f + 3) === l) {
            m += a;
            f += 3;
            u = true;
        } else if (l === o) {
            m += l;
            u = true;
        } else {
            for(c = ""; l === o || l === s;){
                c += l;
                l = t.charAt(++f);
            }
            if (l !== i) {
                break;
            }
            m += c + l;
            g += l;
        }
    }
    if (d) {
        return !!n || e(p)({
            type: "code",
            lang: null,
            meta: null,
            value: r(d)
        });
    }
};
var i = "\n";
var o = "\t";
var s = " ";
var a = s.repeat(4);
