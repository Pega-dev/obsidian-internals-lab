export default function(e, c, u) {
    let h;
    let p;
    let d;
    let f;
    let depth;
    const g = e.now();
    const c_length = c.length;
    let y = -1;
    let b = "";
    while(++y < c_length){
        if ((d = c.charAt(y)) !== i || y >= a) {
            y--;
            break;
        }
        b += d;
    }
    h = "";
    p = "";
    while(++y < c_length){
        if ((d = c.charAt(y)) === t) {
            y--;
            break;
        }
        if (d === i || d === n) {
            p += d;
        } else {
            h += p + d;
            p = "";
        }
    }
    g.column += b.length;
    g.offset += b.length;
    b += h + p;
    d = c.charAt(++y);
    f = c.charAt(++y);
    if (d !== t || f !== r && f !== o) {
        return;
    }
    b += d;
    p = f;
    depth = f === r ? s : l;
    while(++y < c_length){
        if ((d = c.charAt(y)) !== f) {
            if (d !== t) {
                return;
            }
            y--;
            break;
        }
        p += d;
    }
    if (u) {
        return true;
    }
    return e(b + p)({
        type: "heading",
        depth,
        children: this.tokenizeInline(h, g)
    });
};
var t = "\n";
var n = "\t";
var i = " ";
var r = "=";
var o = "-";
var a = 3;
var s = 1;
var l = 2;
