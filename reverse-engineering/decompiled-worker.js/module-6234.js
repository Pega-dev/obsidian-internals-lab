import r from "./module-6047.js";
export default function(e, t, n) {
    let l;
    let c;
    let u;
    let f;
    let h;
    let p;
    let d;
    let m;
    let g;
    const y = this;
    const { offset, blockTokenizers, interruptBlockquote } = y;
    const w = e.now();
    let w_line = w.line;
    let t_length = t.length;
    const S = [];
    let E = [];
    let children = [];
    const O = [];
    let N = 0;
    while(N < t_length && ((c = t.charAt(N)) === s || c === o)){
        N++;
    }
    if (t.charAt(N) !== a) {
        return;
    }
    if (n) {
        return true;
    }
    N = 0;
    let callout = null;
    while(N < t_length){
        d = N;
        m = false;
        if (-1 === (f = t.indexOf(i, N))) {
            f = t_length;
        }
        while(N < t_length && ((c = t.charAt(N)) === s || c === o)){
            N++;
        }
        if (t.charAt(N) === a) {
            N++;
            m = true;
            t.charAt(N) === s && N++;
        } else {
            N = d;
        }
        h = t.slice(N, f);
        if (!m && !h.trim()) {
            N = d;
            break;
        }
        if (!m && (u = t.slice(N), r(interruptBlockquote, blockTokenizers, y, [
            e,
            u,
            true
        ]))) {
            break;
        }
        if (d === 0) {
            const L = h.match(/^\[!([^\]]+)\]([+\-]?)(?:\s|$)/);
            if (L) {
                let e = L[1];
                let t = e;
                let n = "";
                let r = e.indexOf("|");
                if (-1 !== r) {
                    t = e.substr(0, r);
                    n = e.substr(r + 1);
                }
                callout = {
                    type: t.trim().toLowerCase().replace(/\s+/g, "-"),
                    fold: L[2],
                    data: n
                };
                const I = L[0].length;
                N += I;
                h = h.substr(I);
            }
        }
        p = d === N ? h : t.slice(d, f);
        O.push(N - d);
        S.push(p);
        E.push(h);
        N = f + 1;
    }
    N = -1;
    t_length = O.length;
    l = e(S.join(i));
    while(++N < t_length){
        offset[w_line] = (offset[w_line] || 0) + O[N];
        w_line++;
    }
    g = y.enterBlock();
    if (callout && E[0]) {
        children = y.tokenizeBlock(E.shift(), w);
        w.line += 1;
    }
    E = y.tokenizeBlock(E.join(i), w);
    children.push(...E);
    g();
    return l({
        type: "blockquote",
        children,
        callout
    });
};
var i = "\n";
var o = "\t";
var s = " ";
var a = ">";
