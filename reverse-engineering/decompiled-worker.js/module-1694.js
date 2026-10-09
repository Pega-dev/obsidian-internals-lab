const t = /^[ \t]*(\n|$)/;
export default function(e, n, r) {
    let i;
    let o = "";
    let s = 0;
    const n_length = n.length;
    while(s < n_length && (i = t.exec(n.slice(s))) != null){
        s += i[0].length;
        o += i[0];
    }
    if (o === "") {
        return;
    }
    if (r) {
        return true;
    }
    e(o);
};
