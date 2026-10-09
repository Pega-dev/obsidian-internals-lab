import i from "./module-8813.js";
import r from "./module-6047.js";
export default function(e, t, n) {
    let c;
    let u;
    let h;
    let p;
    let d;
    const f = this;
    const commonmark = f.options.commonmark;
    const { blockTokenizers, interruptParagraph } = f;
    let y = t.indexOf(a);
    const t_length = t.length;
    while(y < t_length){
        if (-1 === y) {
            y = t_length;
            break;
        }
        if (t.charAt(y + 1) === a) {
            break;
        }
        if (commonmark) {
            p = 0;
            for(c = y + 1; c < t_length;){
                if ((h = t.charAt(c)) === o) {
                    p = l;
                    break;
                }
                if (h !== s) {
                    break;
                }
                p++;
                c++;
            }
            if (p >= l && h !== a) {
                y = t.indexOf(a, y + 1);
                continue;
            }
        }
        u = t.slice(y + 1);
        if (r(interruptParagraph, blockTokenizers, f, [
            e,
            u,
            true
        ])) {
            break;
        }
        c = y;
        if (-1 !== (y = t.indexOf(a, y + 1)) && t.slice(c, y).trim() === "") {
            y = c;
            break;
        }
    }
    u = t.slice(0, y);
    if (n) {
        return true;
    }
    d = e.now();
    u = i(u);
    return e(u)({
        type: "paragraph",
        children: f.tokenizeInline(u, d)
    });
};
var o = "\t";
var a = "\n";
var s = " ";
var l = 4;
