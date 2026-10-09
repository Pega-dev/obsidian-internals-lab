import r from "./module-1039.js";
import i from "./module-7824.js";
import o from "./module-4297.js";
export default function(e, t) {
    let n;
    let s;
    let a;
    let l;
    let c;
    const t_children = t.children;
    let u_length = t_children.length;
    const h = t.align || [];
    const h_length = h.length;
    const d = [];
    while(u_length--){
        s = t_children[u_length].children;
        l = u_length === 0 ? "th" : "td";
        n = h_length || s.length;
        for(a = []; n--;){
            c = s[n];
            a[n] = e(c, l, {
                align: h[n]
            }, c ? o(e, c) : []);
        }
        d[u_length] = e(t_children[u_length], "tr", i(a, true));
    }
    return e(t, "table", i([
        e(d[0].position, "thead", i([
            d[0]
        ], true))
    ].concat(d[1] ? e({
        start: r.start(d[1]),
        end: r.end(d[d.length - 1])
    }, "tbody", i(d.slice(1), true)) : []), true));
};
