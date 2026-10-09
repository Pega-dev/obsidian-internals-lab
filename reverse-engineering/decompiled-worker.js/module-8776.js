import { X } from "./module-4839.js";
export default function(e, t, n) {
    let r;
    let k;
    let w;
    let x;
    let A;
    let S;
    let E;
    const C = this.options.blocks.join("|");
    const O = new RegExp(`^</?(${C})(?=(\\s|/?>|\$))`, "i");
    const t_length = t.length;
    let T = 0;
    const L = [
        [
            l,
            c,
            true
        ],
        [
            u,
            f,
            true
        ],
        [
            h,
            p,
            true
        ],
        [
            d,
            m,
            true
        ],
        [
            g,
            y,
            true
        ],
        [
            O,
            v,
            true
        ],
        [
            b,
            v,
            false
        ]
    ];
    while(T < t_length && ((x = t.charAt(T)) === i || x === o)){
        T++;
    }
    if (t.charAt(T) !== a) {
        return;
    }
    r = -1 === (r = t.indexOf(s, T + 1)) ? t_length : r;
    k = t.slice(T, r);
    w = -1;
    A = L.length;
    while(++w < A){
        if (L[w][0].test(k)) {
            S = L[w];
            break;
        }
    }
    if (!S) {
        return;
    }
    if (n) {
        return S[2];
    }
    T = r;
    if (!S[1].test(k)) {
        while(T < t_length){
            r = -1 === (r = t.indexOf(s, T + 1)) ? t_length : r;
            k = t.slice(T + 1, r);
            if (S[1].test(k)) {
                if (k) {
                    T = r;
                }
                break;
            }
            T = r;
        }
    }
    E = t.slice(0, T);
    return e(E)({
        type: "html",
        value: E
    });
};
var i = "\t";
var o = " ";
var s = "\n";
var a = "<";
var l = /^<(script|pre|style)(?=(\s|>|$))/i;
var c = /<\/(script|pre|style)>/i;
var u = /^<!--/;
var f = /-->/;
var h = /^<\?/;
var p = /\?>/;
var d = /^<![A-Za-z]/;
var m = />/;
var g = /^<!\[CDATA\[/;
var y = /]]>/;
var v = /^$/;
var b = new RegExp(`${X.source}\\s*\$`);
