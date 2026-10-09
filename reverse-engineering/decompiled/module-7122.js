export default function(e, t) {
    let n;
    const i = String(e);
    let r = 0;
    if (typeof t !== "string") {
        throw new Error("Expected character");
    }
    n = i.indexOf(t);
    while(-1 !== n){
        r++;
        n = i.indexOf(t, n + t.length);
    }
    return r;
};
