import i from "./module-6058.js";
export default function(e, t, n = true) {
    let s;
    let l;
    let c;
    const u = e.split(r);
    let h = u.length + 1;
    let p = Infinity;
    const d = [];
    u.unshift(o.repeat(t) + a);
    while(h--){
        l = i(u[h]);
        d[h] = l.stops;
        if (u[h].trim() !== "") {
            if (l.indent) {
                if (l.indent > 0 && l.indent < p) {
                    p = l.indent;
                }
            } else if (n) {
                p = Infinity;
                break;
            }
        }
    }
    if (p !== Infinity) {
        for(h = u.length; h--;){
            c = d[h];
            for(s = p; s && !(s in c);){
                s--;
            }
            u[h] = u[h].slice(c[s] + 1);
        }
    }
    u.shift();
    return u.join(r);
};
var r = "\n";
var o = " ";
var a = "!";
