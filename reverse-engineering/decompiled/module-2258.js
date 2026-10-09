import i from "./module-1039.js";
import r from "./module-7824.js";
import o from "./module-4297.js";
export default function(e, t) {
    let n;
    let a;
    let s;
    let l;
    let c;
    const t_children = t.children;
    let u_length = t_children.length;
    const p = t.align || [];
    const p_length = p.length;
    const f = [];
    while(u_length--){
        a = t_children[u_length].children;
        l = u_length === 0 ? "th" : "td";
        n = p_length || a.length;
        for(s = []; n--;){
            c = a[n];
            s[n] = e(c, l, {
                align: p[n]
            }, c ? o(e, c) : []);
        }
        f[u_length] = e(t_children[u_length], "tr", r(s, true));
    }
    return e(t, "table", r([
        e(f[0].position, "thead", r([
            f[0]
        ], true))
    ].concat(f[1] ? e({
        start: i.start(f[1]),
        end: i.end(f[f.length - 1])
    }, "tbody", r(f.slice(1), true)) : []), true));
};
