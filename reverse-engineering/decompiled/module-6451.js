export default function(e, t) {
    const n = e.indexOf("**", t);
    const i = e.indexOf("__", t);
    if (-1 === i) {
        return n;
    }
    if (-1 === n) {
        return i;
    }
    if (i < n) {
        return i;
    }
    return n;
};
