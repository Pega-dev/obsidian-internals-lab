import i from "./module-6047.js";
export default function(e, t, n) {
    let l;
    let c;
    let u;
    let h;
    let p;
    let d;
    let f;
    let v;
    let g;
    const m = this;
    const { offset, blockTokenizers, interruptBlockquote } = m;
    const k = e.now();
    let k_line = k.line;
    let t_length = t.length;
    const M = [];
    let S = [];
    let children = [];
    const T = [];
    let D = 0;
    while(D < t_length && ((c = t.charAt(D)) === a || c === o)){
        D++;
    }
    if (t.charAt(D) !== s) {
        return;
    }
    if (n) {
        return true;
    }
    D = 0;
    let callout = null;
    while(D < t_length){
        f = D;
        v = false;
        if (-1 === (h = t.indexOf(r, D))) {
            h = t_length;
        }
        while(D < t_length && ((c = t.charAt(D)) === a || c === o)){
            D++;
        }
        if (t.charAt(D) === s) {
            D++;
            v = true;
            t.charAt(D) === a && D++;
        } else {
            D = f;
        }
        p = t.slice(D, h);
        if (!v && !p.trim()) {
            D = f;
            break;
        }
        if (!v && (u = t.slice(D), i(interruptBlockquote, blockTokenizers, m, [
            e,
            u,
            true
        ]))) {
            break;
        }
        if (f === 0) {
            const P = p.match(/^\[!([^\]]+)\]([+\-]?)(?:\s|$)/);
            if (P) {
                let e = P[1];
                let t = e;
                let n = "";
                let i = e.indexOf("|");
                if (-1 !== i) {
                    t = e.substr(0, i);
                    n = e.substr(i + 1);
                }
                callout = {
                    type: t.trim().toLowerCase().replace(/\s+/g, "-"),
                    fold: P[2],
                    data: n
                };
                const I = P[0].length;
                D += I;
                p = p.substr(I);
            }
        }
        d = f === D ? p : t.slice(f, h);
        T.push(D - f);
        M.push(d);
        S.push(p);
        D = h + 1;
    }
    D = -1;
    t_length = T.length;
    l = e(M.join(r));
    while(++D < t_length){
        offset[k_line] = (offset[k_line] || 0) + T[D];
        k_line++;
    }
    g = m.enterBlock();
    if (callout && S[0]) {
        children = m.tokenizeBlock(S.shift(), k);
        k.line += 1;
    }
    S = m.tokenizeBlock(S.join(r), k);
    children.push(...S);
    g();
    return l({
        type: "blockquote",
        children,
        callout
    });
};
var r = "\n";
var o = "\t";
var a = " ";
var s = ">";
