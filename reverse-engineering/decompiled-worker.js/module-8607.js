import r from "./module-8813.js";
import i from "./module-6047.js";
export default function(e, t, n) {
    let c;
    let u;
    let f;
    let h;
    let p;
    const d = this;
    const commonmark = d.options.commonmark;
    const { blockTokenizers, interruptParagraph } = d;
    let v = t.indexOf(s);
    const t_length = t.length;
    while(v < t_length){
        if (-1 === v) {
            v = t_length;
            break;
        }
        if (t.charAt(v + 1) === s) {
            break;
        }
        if (commonmark) {
            h = 0;
            for(c = v + 1; c < t_length;){
                if ((f = t.charAt(c)) === o) {
                    h = l;
                    break;
                }
                if (f !== a) {
                    break;
                }
                h++;
                c++;
            }
            if (h >= l && f !== s) {
                v = t.indexOf(s, v + 1);
                continue;
            }
        }
        u = t.slice(v + 1);
        if (i(interruptParagraph, blockTokenizers, d, [
            e,
            u,
            true
        ])) {
            break;
        }
        c = v;
        if (-1 !== (v = t.indexOf(s, v + 1)) && t.slice(c, v).trim() === "") {
            v = c;
            break;
        }
    }
    u = t.slice(0, v);
    if (n) {
        return true;
    }
    p = e.now();
    u = r(u);
    return e(u)({
        type: "paragraph",
        children: d.tokenizeInline(u, p)
    });
};
var o = "\t";
var s = "\n";
var a = " ";
var l = 4;
