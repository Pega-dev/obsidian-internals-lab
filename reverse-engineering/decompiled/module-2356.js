export default function(e, t) {
    const n = e.indexOf("[", t);
    const i = e.indexOf("![", t);
    if (-1 === i) {
        return n;
    }
    if (n < i) {
        return n;
    }
    return i;
};
