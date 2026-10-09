export default function(e, t, n, r) {
    let i;
    let o;
    const e_length = e.length;
    let a = -1;
    while(++a < e_length){
        if (((o = (i = e[a])[1] || {}).pedantic === undefined || o.pedantic === n.options.pedantic) && (o.commonmark === undefined || o.commonmark === n.options.commonmark) && t[i[0]].apply(n, r)) {
            return true;
        }
    }
    return false;
};
