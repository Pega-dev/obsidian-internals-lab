export default function(e, a, s) {
    let l;
    let c;
    let depth;
    const pedantic = this.options.pedantic;
    let p = a.length + 1;
    let d = -1;
    const f = e.now();
    let v = "";
    let g = "";
    while(++d < p){
        if ((l = a.charAt(d)) !== i && l !== n) {
            d--;
            break;
        }
        v += l;
    }
    depth = 0;
    while(++d <= p){
        if ((l = a.charAt(d)) !== r) {
            d--;
            break;
        }
        v += l;
        depth++;
    }
    if (depth > o) {
        return;
    }
    if (!depth || !pedantic && a.charAt(d + 1) === r) {
        return;
    }
    p = a.length + 1;
    c = "";
    while(++d < p){
        if ((l = a.charAt(d)) !== i && l !== n) {
            d--;
            break;
        }
        c += l;
    }
    if (!pedantic && c.length === 0 && l && l !== t) {
        return;
    }
    if (s) {
        return true;
    }
    v += c;
    c = "";
    g = "";
    while(++d < p && (l = a.charAt(d)) && l !== t){
        if (l === i || l === n || l === r) {
            while(l === i || l === n){
                c += l;
                l = a.charAt(++d);
            }
            if (pedantic || !g || c || l !== r) {
                while(l === r){
                    c += l;
                    l = a.charAt(++d);
                }
                while(l === i || l === n){
                    c += l;
                    l = a.charAt(++d);
                }
                d--;
            } else {
                g += l;
            }
        } else {
            g += c + l;
            c = "";
        }
    }
    f.column += v.length;
    f.offset += v.length;
    return e(v += g + c)({
        type: "heading",
        depth,
        children: this.tokenizeInline(g, f)
    });
};
var t = "\n";
var n = "\t";
var i = " ";
var r = "#";
var o = 6;
