export default function(e, s, a) {
    let l;
    let c;
    let depth;
    const pedantic = this.options.pedantic;
    let h = s.length + 1;
    let p = -1;
    const d = e.now();
    let m = "";
    let g = "";
    while(++p < h){
        if ((l = s.charAt(p)) !== r && l !== n) {
            p--;
            break;
        }
        m += l;
    }
    depth = 0;
    while(++p <= h){
        if ((l = s.charAt(p)) !== i) {
            p--;
            break;
        }
        m += l;
        depth++;
    }
    if (depth > o) {
        return;
    }
    if (!depth || !pedantic && s.charAt(p + 1) === i) {
        return;
    }
    h = s.length + 1;
    c = "";
    while(++p < h){
        if ((l = s.charAt(p)) !== r && l !== n) {
            p--;
            break;
        }
        c += l;
    }
    if (!pedantic && c.length === 0 && l && l !== t) {
        return;
    }
    if (a) {
        return true;
    }
    m += c;
    c = "";
    g = "";
    while(++p < h && (l = s.charAt(p)) && l !== t){
        if (l === r || l === n || l === i) {
            while(l === r || l === n){
                c += l;
                l = s.charAt(++p);
            }
            if (pedantic || !g || c || l !== i) {
                while(l === i){
                    c += l;
                    l = s.charAt(++p);
                }
                while(l === r || l === n){
                    c += l;
                    l = s.charAt(++p);
                }
                p--;
            } else {
                g += l;
            }
        } else {
            g += c + l;
            c = "";
        }
    }
    d.column += m.length;
    d.offset += m.length;
    return e(m += g + c)({
        type: "heading",
        depth,
        children: this.tokenizeInline(g, d)
    });
};
var t = "\n";
var n = "\t";
var r = " ";
var i = "#";
var o = 6;
