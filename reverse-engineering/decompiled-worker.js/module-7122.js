export default function(e, t) {
    let n;
    const r = String(e);
    let i = 0;
    if (typeof t !== "string") {
        throw new Error("Expected character");
    }
    n = r.indexOf(t);
    while(-1 !== n){
        i++;
        n = r.indexOf(t, n + t.length);
    }
    return i;
};
