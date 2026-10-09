export default function(e, t) {
    const n = e.indexOf("[", t);
    const r = e.indexOf("![", t);
    if (-1 === r) {
        return n;
    }
    if (n < r) {
        return n;
    }
    return r;
};
