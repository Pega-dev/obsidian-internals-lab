export default function(e, t) {
    const n = e.indexOf("**", t);
    const r = e.indexOf("__", t);
    if (-1 === r) {
        return n;
    }
    if (-1 === n) {
        return r;
    }
    if (r < n) {
        return r;
    }
    return n;
};
