import { X } from "./module-4839.js";
export default function(e, t, n) {
    let i;
    let w;
    let k;
    let C;
    let E;
    let M;
    let S;
    const x = this.options.blocks.join("|");
    const T = new RegExp(`^</?(${x})(?=(\\s|/?>|\$))`, "i");
    const t_length = t.length;
    let A = 0;
    const P = [
        [
            l,
            c,
            true
        ],
        [
            u,
            h,
            true
        ],
        [
            p,
            d,
            true
        ],
        [
            f,
            v,
            true
        ],
        [
            g,
            m,
            true
        ],
        [
            T,
            y,
            true
        ],
        [
            b,
            y,
            false
        ]
    ];
    while(A < t_length && ((C = t.charAt(A)) === r || C === o)){
        A++;
    }
    if (t.charAt(A) !== s) {
        return;
    }
    i = -1 === (i = t.indexOf(a, A + 1)) ? t_length : i;
    w = t.slice(A, i);
    k = -1;
    E = P.length;
    while(++k < E){
        if (P[k][0].test(w)) {
            M = P[k];
            break;
        }
    }
    if (!M) {
        return;
    }
    if (n) {
        return M[2];
    }
    A = i;
    if (!M[1].test(w)) {
        while(A < t_length){
            i = -1 === (i = t.indexOf(a, A + 1)) ? t_length : i;
            w = t.slice(A + 1, i);
            if (M[1].test(w)) {
                if (w) {
                    A = i;
                }
                break;
            }
            A = i;
        }
    }
    S = t.slice(0, A);
    return e(S)({
        type: "html",
        value: S
    });
};
var r = "\t";
var o = " ";
var a = "\n";
var s = "<";
var l = /^<(script|pre|style)(?=(\s|>|$))/i;
var c = /<\/(script|pre|style)>/i;
var u = /^<!--/;
var h = /-->/;
var p = /^<\?/;
var d = /\?>/;
var f = /^<![A-Za-z]/;
var v = />/;
var g = /^<!\[CDATA\[/;
var m = /]]>/;
var y = /^$/;
var b = new RegExp(`${X.source}\\s*\$`);
