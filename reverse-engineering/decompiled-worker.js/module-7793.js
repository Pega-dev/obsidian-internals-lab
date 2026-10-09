import r from "./module-1900.js";
export default function(e, t, n) {
    let i;
    let s;
    let y;
    let v;
    let b;
    let k;
    let w;
    let x;
    let A;
    let S;
    let align;
    let C;
    let O;
    let N;
    let T;
    let L;
    let children;
    let q;
    let D;
    let P;
    let B;
    let R;
    if (!this.options.gfm) {
        return;
    }
    i = 0;
    T = 0;
    k = t.length + 1;
    w = [];
    while(i < k){
        D = t.indexOf(o, i);
        P = t.indexOf(u, i + 1);
        if (-1 === D) {
            D = t.length;
        }
        if (-1 === P || P > D) {
            if (T < h) {
                return;
            }
            break;
        }
        L = t.slice(i, D);
        if (T === 0) {
            R = L[0] !== u;
        } else if (R && L[0] === u || !R && L[0] !== u) {
            break;
        }
        w.push(L);
        T++;
        i = D + 1;
    }
    v = w.join(o);
    s = w.splice(1, 1)[0] || [];
    i = 0;
    k = s.length;
    T--;
    y = false;
    align = [];
    while(i < k){
        if ((A = s.charAt(i)) === u) {
            S = null;
            if (y === false) {
                if (B === false) {
                    return;
                }
            } else {
                align.push(y);
                y = false;
            }
            B = false;
        } else if (A === a) {
            S = true;
            y = y || null;
        } else if (A === l) {
            y = y === p ? d : S && y === null ? m : p;
        } else if (!r(A)) {
            return;
        }
        i++;
    }
    if (y !== false) {
        align.push(y);
    }
    if (align.length < f) {
        return;
    }
    if (n) {
        return true;
    }
    N = -1;
    children = [];
    q = e(v).reset({
        type: "table",
        align,
        children
    });
    while(++N < T){
        L = w[N];
        b = {
            type: "tableRow",
            children: []
        };
        if (N) {
            e(o);
        }
        e(L).reset(b, q);
        k = L.length + 1;
        i = 0;
        x = "";
        C = "";
        for(O = true; i < k;){
            if ((A = L.charAt(i)) === "" || A === u) {
                if (O) {
                    e(A);
                } else {
                    if ((C || A) && !O) {
                        v = C;
                        x.length > 1 && (A ? (v += x.slice(0, -1), x = x.charAt(x.length - 1)) : (v += x, x = ""));
                        let padding = g(v);
                        let { start, end } = padding;
                        let i = v.slice(start, v.length - end);
                        let o = e.now();
                        o.offset += start;
                        o.column += start;
                        e(v)({
                            type: "tableCell",
                            padding,
                            children: this.tokenizeInline(i, o)
                        }, b);
                    }
                    e(x + A);
                    x = "";
                    C = "";
                }
            } else {
                if (x) {
                    C += x;
                    x = "";
                }
                C += A;
                if (A === c && i !== k - 2) {
                    C += L.charAt(i + 1);
                    i++;
                }
            }
            O = false;
            i++;
        }
        if (!N) {
            e(o + s);
        }
    }
    return q;
};
var i = "\t";
var o = "\n";
var s = " ";
var a = "-";
var l = ":";
var c = "\\";
var u = "|";
var f = 1;
var h = 2;
var p = "left";
var d = "center";
var m = "right";
function g(e) {
    let start = 0;
    let end = 0;
    for(let n = 0, r = e.length; n < r; n++){
        let r = e[n];
        if (r !== i && r !== s) {
            break;
        }
        start += 1;
    }
    for(let r = e.length - 1; r >= start; r--){
        let t = e[r];
        if (t !== i && t !== s) {
            break;
        }
        end += 1;
    }
    return {
        start,
        end
    };
}
