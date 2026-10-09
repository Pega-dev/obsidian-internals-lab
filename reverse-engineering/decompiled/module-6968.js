export default function(e, l, c) {
    let u;
    let h;
    let p;
    let d;
    let f = -1;
    const v = l.length + 1;
    let g = "";
    while(++f < v && ((u = l.charAt(f)) === t || u === i)){
        g += u;
    }
    if (u !== r && u !== o && u !== a) {
        return;
    }
    h = u;
    g += u;
    p = 1;
    d = "";
    while(++f < v){
        if ((u = l.charAt(f)) === h) {
            p++;
            g += d + h;
            d = "";
        } else {
            if (u !== i) {
                if (p >= s && (!u || u === n)) {
                    g += d;
                    return !!c || e(g)({
                        type: "thematicBreak"
                    });
                }
                return undefined;
            }
            d += u;
        }
    }
};
var t = "\t";
var n = "\n";
var i = " ";
var r = "*";
var o = "-";
var a = "_";
var s = 3;
