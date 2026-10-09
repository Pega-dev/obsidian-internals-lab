export default function(e, t, n, i) {
    let r;
    let o;
    const e_length = e.length;
    let s = -1;
    while(++s < e_length){
        if (((o = (r = e[s])[1] || {}).pedantic === undefined || o.pedantic === n.options.pedantic) && (o.commonmark === undefined || o.commonmark === n.options.commonmark) && t[r[0]].apply(n, i)) {
            return true;
        }
    }
    return false;
};
