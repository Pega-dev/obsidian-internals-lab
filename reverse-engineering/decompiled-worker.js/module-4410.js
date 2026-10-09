export default function(e, t, n) {
    let r;
    let i;
    let o;
    let s;
    let a;
    let l;
    let c;
    let u;
    let f;
    let h;
    const p = this;
    if (n) {
        return true;
    }
    r = p.inlineMethods;
    s = r.length;
    i = p.inlineTokenizers;
    o = -1;
    f = t.length;
    while(++o < s){
        (u = r[o]) !== "text" && i[u] && ((c = i[u].locator) || e.file.fail(`Missing locator: \`${u}\``), -1 !== (l = c.call(p, t, 1)) && l < f && (f = l));
    }
    a = t.slice(0, f);
    h = e.now();
    p.decode(a, h, (t, n, r)=>{
        e(r || t)({
            type: "text",
            value: t
        });
    });
};
