import i from "./module-1900.js";
export default function(e, t, n) {
    let r;
    let a;
    let m;
    let y;
    let b;
    let w;
    let k;
    let C;
    let E;
    let M;
    let align;
    let x;
    let T;
    let D;
    let A;
    let P;
    let children;
    let L;
    let O;
    let F;
    let R;
    let B;
    if (!this.options.gfm) {
        return;
    }
    r = 0;
    A = 0;
    w = t.length + 1;
    k = [];
    while(r < w){
        O = t.indexOf(o, r);
        F = t.indexOf(u, r + 1);
        if (-1 === O) {
            O = t.length;
        }
        if (-1 === F || F > O) {
            if (A < p) {
                return;
            }
            break;
        }
        P = t.slice(r, O);
        if (A === 0) {
            B = P[0] !== u;
        } else if (B && P[0] === u || !B && P[0] !== u) {
            break;
        }
        k.push(P);
        A++;
        r = O + 1;
    }
    y = k.join(o);
    a = k.splice(1, 1)[0] || [];
    r = 0;
    w = a.length;
    A--;
    m = false;
    align = [];
    while(r < w){
        if ((E = a.charAt(r)) === u) {
            M = null;
            if (m === false) {
                if (R === false) {
                    return;
                }
            } else {
                align.push(m);
                m = false;
            }
            R = false;
        } else if (E === s) {
            M = true;
            m = m || null;
        } else if (E === l) {
            m = m === d ? f : M && m === null ? v : d;
        } else if (!i(E)) {
            return;
        }
        r++;
    }
    if (m !== false) {
        align.push(m);
    }
    if (align.length < h) {
        return;
    }
    if (n) {
        return true;
    }
    D = -1;
    children = [];
    L = e(y).reset({
        type: "table",
        align,
        children
    });
    while(++D < A){
        P = k[D];
        b = {
            type: "tableRow",
            children: []
        };
        if (D) {
            e(o);
        }
        e(P).reset(b, L);
        w = P.length + 1;
        r = 0;
        C = "";
        x = "";
        for(T = true; r < w;){
            if ((E = P.charAt(r)) === "" || E === u) {
                if (T) {
                    e(E);
                } else {
                    if ((x || E) && !T) {
                        y = x;
                        C.length > 1 && (E ? (y += C.slice(0, -1), C = C.charAt(C.length - 1)) : (y += C, C = ""));
                        let padding = g(y);
                        let { start, end } = padding;
                        let r = y.slice(start, y.length - end);
                        let o = e.now();
                        o.offset += start;
                        o.column += start;
                        e(y)({
                            type: "tableCell",
                            padding,
                            children: this.tokenizeInline(r, o)
                        }, b);
                    }
                    e(C + E);
                    C = "";
                    x = "";
                }
            } else {
                if (C) {
                    x += C;
                    C = "";
                }
                x += E;
                if (E === c && r !== w - 2) {
                    x += P.charAt(r + 1);
                    r++;
                }
            }
            T = false;
            r++;
        }
        if (!D) {
            e(o + a);
        }
    }
    return L;
};
var r = "\t";
var o = "\n";
var a = " ";
var s = "-";
var l = ":";
var c = "\\";
var u = "|";
var h = 1;
var p = 2;
var d = "left";
var f = "center";
var v = "right";
function g(e) {
    let start = 0;
    let end = 0;
    for(let n = 0, i = e.length; n < i; n++){
        let i = e[n];
        if (i !== r && i !== a) {
            break;
        }
        start += 1;
    }
    for(let i = e.length - 1; i >= start; i--){
        let t = e[i];
        if (t !== r && t !== a) {
            break;
        }
        end += 1;
    }
    return {
        start,
        end
    };
}
