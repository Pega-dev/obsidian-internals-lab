export default function(e, l, c) {
    let u;
    let f;
    let h;
    let p;
    let d = -1;
    const m = l.length + 1;
    let g = "";
    while(++d < m && ((u = l.charAt(d)) === t || u === r)){
        g += u;
    }
    if (u !== i && u !== o && u !== s) {
        return;
    }
    f = u;
    g += u;
    h = 1;
    p = "";
    while(++d < m){
        if ((u = l.charAt(d)) === f) {
            h++;
            g += p + f;
            p = "";
        } else {
            if (u !== r) {
                if (h >= a && (!u || u === n)) {
                    g += p;
                    return !!c || e(g)({
                        type: "thematicBreak"
                    });
                }
                return undefined;
            }
            p += u;
        }
    }
};
var t = "\t";
var n = "\n";
var r = " ";
var i = "*";
var o = "-";
var s = "_";
var a = 3;
