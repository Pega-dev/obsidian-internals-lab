export default function(e, t, n) {
    let i;
    let r;
    let o;
    let a;
    let s;
    let l;
    let c;
    let u;
    let h;
    let p;
    const d = this;
    if (n) {
        return true;
    }
    i = d.inlineMethods;
    a = i.length;
    r = d.inlineTokenizers;
    o = -1;
    h = t.length;
    while(++o < a){
        (u = i[o]) !== "text" && r[u] && ((c = r[u].locator) || e.file.fail(`Missing locator: \`${u}\``), -1 !== (l = c.call(d, t, 1)) && l < h && (h = l));
    }
    s = t.slice(0, h);
    p = e.now();
    d.decode(s, p, (t, n, i)=>{
        e(i || t)({
            type: "text",
            value: t
        });
    });
};
