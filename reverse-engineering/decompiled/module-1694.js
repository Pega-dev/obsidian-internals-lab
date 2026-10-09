const t = /^[ \t]*(\n|$)/;
export default function(e, n, i) {
    let r;
    let o = "";
    let a = 0;
    const n_length = n.length;
    while(a < n_length && (r = t.exec(n.slice(a))) != null){
        a += r[0].length;
        o += r[0];
    }
    if (o === "") {
        return;
    }
    if (i) {
        return true;
    }
    e(o);
};
