import r from "./module-6058.js";
export default function(e, t, n = true) {
    let a;
    let l;
    let c;
    const u = e.split(i);
    let f = u.length + 1;
    let h = Infinity;
    const p = [];
    u.unshift(o.repeat(t) + s);
    while(f--){
        l = r(u[f]);
        p[f] = l.stops;
        if (u[f].trim() !== "") {
            if (l.indent) {
                if (l.indent > 0 && l.indent < h) {
                    h = l.indent;
                }
            } else if (n) {
                h = Infinity;
                break;
            }
        }
    }
    if (h !== Infinity) {
        for(f = u.length; f--;){
            c = p[f];
            for(a = h; a && !(a in c);){
                a--;
            }
            u[f] = u[f].slice(c[a] + 1);
        }
    }
    u.shift();
    return u.join(i);
};
var i = "\n";
var o = " ";
var s = "!";
