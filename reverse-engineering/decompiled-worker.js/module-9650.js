export default function(e, t, n) {
    let r;
    if (!(n != null || typeof t === "object" && !Array.isArray(t))) {
        n = t;
        t = {};
    }
    r = {
        type: String(e),
        ...t
    };
    if (Array.isArray(n)) {
        r.children = n;
    } else if (n != null) {
        r.value = String(n);
    }
    return r;
};
