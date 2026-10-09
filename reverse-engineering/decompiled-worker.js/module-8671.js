export default function(e, c, u) {
    let f;
    let h;
    let p;
    let d;
    let depth;
    const g = e.now();
    const c_length = c.length;
    let v = -1;
    let b = "";
    while(++v < c_length){
        if ((p = c.charAt(v)) !== r || v >= s) {
            v--;
            break;
        }
        b += p;
    }
    f = "";
    h = "";
    while(++v < c_length){
        if ((p = c.charAt(v)) === t) {
            v--;
            break;
        }
        if (p === r || p === n) {
            h += p;
        } else {
            f += h + p;
            h = "";
        }
    }
    g.column += b.length;
    g.offset += b.length;
    b += f + h;
    p = c.charAt(++v);
    d = c.charAt(++v);
    if (p !== t || d !== i && d !== o) {
        return;
    }
    b += p;
    h = d;
    depth = d === i ? a : l;
    while(++v < c_length){
        if ((p = c.charAt(v)) !== d) {
            if (p !== t) {
                return;
            }
            v--;
            break;
        }
        h += p;
    }
    if (u) {
        return true;
    }
    return e(b + h)({
        type: "heading",
        depth,
        children: this.tokenizeInline(f, g)
    });
};
var t = "\n";
var n = "\t";
var r = " ";
var i = "=";
var o = "-";
var s = 3;
var a = 1;
var l = 2;
