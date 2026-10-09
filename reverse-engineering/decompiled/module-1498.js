export default function(e, l, c) {
    let u;
    let h;
    let p;
    let d;
    let f;
    let v;
    let g;
    let m;
    let y;
    let b;
    let w;
    let k;
    let C;
    const E = this;
    const gfm = E.options.gfm;
    let S = l.length + 1;
    let x = 0;
    let T = "";
    if (!gfm) {
        return;
    }
    while(x < S && ((p = l.charAt(x)) === i || p === n)){
        T += p;
        x++;
    }
    k = x;
    if ((p = l.charAt(x)) !== r && p !== o) {
        return;
    }
    x++;
    h = p;
    u = 1;
    T += p;
    while(x < S && (p = l.charAt(x)) === h){
        T += p;
        u++;
        x++;
    }
    if (u < a) {
        return;
    }
    while(x < S && ((p = l.charAt(x)) === i || p === n)){
        T += p;
        x++;
    }
    d = "";
    g = "";
    while(x < S && (p = l.charAt(x)) !== t && (h !== o || p !== h)){
        if (p === i || p === n) {
            g += p;
        } else {
            d += g + p;
            g = "";
        }
        x++;
    }
    if ((p = l.charAt(x)) && p !== t) {
        return;
    }
    if (c) {
        return true;
    }
    C = e.now();
    C.column += T.length;
    C.offset += T.length;
    T += d;
    d = E.decode.raw(E.unescape(d), C);
    if (g) {
        T += g;
    }
    g = "";
    b = "";
    w = "";
    m = "";
    y = "";
    let D = true;
    while(x < S){
        m += b;
        y += w;
        b = "";
        w = "";
        if ((p = l.charAt(x)) === t) {
            if (D) {
                T += p;
                D = false;
            } else {
                b += p;
                w += p;
            }
            g = "";
            x++;
            while(x < S && (p = l.charAt(x)) === i){
                g += p;
                x++;
            }
            b += g;
            w += g.slice(k);
            if (!(g.length >= s)) {
                for(g = ""; x < S && (p = l.charAt(x)) === h;){
                    g += p;
                    x++;
                }
                b += g;
                w += g;
                if (!(g.length < u)) {
                    for(g = ""; x < S && ((p = l.charAt(x)) === i || p === n);){
                        b += p;
                        w += p;
                        x++;
                    }
                    if (!p || p === t) {
                        break;
                    }
                }
            }
        } else {
            m += p;
            w += p;
            x++;
        }
    }
    T += m + b;
    x = -1;
    S = d.length;
    while(++x < S){
        if ((p = d.charAt(x)) === i || p === n) {
            if (!f) {
                f = d.slice(0, x);
            }
        } else if (f) {
            v = d.slice(x);
            break;
        }
    }
    return e(T)({
        type: "code",
        lang: f || d || null,
        meta: v || null,
        value: y
    });
};
var t = "\n";
var n = "\t";
var i = " ";
var r = "~";
var o = "`";
var a = 3;
var s = 4;
