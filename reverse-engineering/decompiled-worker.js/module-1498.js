export default function(e, l, c) {
    let u;
    let f;
    let h;
    let p;
    let d;
    let m;
    let g;
    let y;
    let v;
    let b;
    let k;
    let w;
    let x;
    const A = this;
    const gfm = A.options.gfm;
    let E = l.length + 1;
    let C = 0;
    let O = "";
    if (!gfm) {
        return;
    }
    while(C < E && ((h = l.charAt(C)) === r || h === n)){
        O += h;
        C++;
    }
    w = C;
    if ((h = l.charAt(C)) !== i && h !== o) {
        return;
    }
    C++;
    f = h;
    u = 1;
    O += h;
    while(C < E && (h = l.charAt(C)) === f){
        O += h;
        u++;
        C++;
    }
    if (u < s) {
        return;
    }
    while(C < E && ((h = l.charAt(C)) === r || h === n)){
        O += h;
        C++;
    }
    p = "";
    g = "";
    while(C < E && (h = l.charAt(C)) !== t && (f !== o || h !== f)){
        if (h === r || h === n) {
            g += h;
        } else {
            p += g + h;
            g = "";
        }
        C++;
    }
    if ((h = l.charAt(C)) && h !== t) {
        return;
    }
    if (c) {
        return true;
    }
    x = e.now();
    x.column += O.length;
    x.offset += O.length;
    O += p;
    p = A.decode.raw(A.unescape(p), x);
    if (g) {
        O += g;
    }
    g = "";
    b = "";
    k = "";
    y = "";
    v = "";
    let N = true;
    while(C < E){
        y += b;
        v += k;
        b = "";
        k = "";
        if ((h = l.charAt(C)) === t) {
            if (N) {
                O += h;
                N = false;
            } else {
                b += h;
                k += h;
            }
            g = "";
            C++;
            while(C < E && (h = l.charAt(C)) === r){
                g += h;
                C++;
            }
            b += g;
            k += g.slice(w);
            if (!(g.length >= a)) {
                for(g = ""; C < E && (h = l.charAt(C)) === f;){
                    g += h;
                    C++;
                }
                b += g;
                k += g;
                if (!(g.length < u)) {
                    for(g = ""; C < E && ((h = l.charAt(C)) === r || h === n);){
                        b += h;
                        k += h;
                        C++;
                    }
                    if (!h || h === t) {
                        break;
                    }
                }
            }
        } else {
            y += h;
            k += h;
            C++;
        }
    }
    O += y + b;
    C = -1;
    E = p.length;
    while(++C < E){
        if ((h = p.charAt(C)) === r || h === n) {
            if (!d) {
                d = p.slice(0, C);
            }
        } else if (d) {
            m = p.slice(C);
            break;
        }
    }
    return e(O)({
        type: "code",
        lang: d || p || null,
        meta: m || null,
        value: v
    });
};
var t = "\n";
var n = "\t";
var r = " ";
var i = "~";
var o = "`";
var s = 3;
var a = 4;
