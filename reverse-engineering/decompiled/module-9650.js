export default function(e, t, n) {
    let i;
    if (!(n != null || typeof t === "object" && !Array.isArray(t))) {
        n = t;
        t = {};
    }
    i = {
        type: String(e),
        ...t
    };
    if (Array.isArray(n)) {
        i.children = n;
    } else if (n != null) {
        i.value = String(n);
    }
    return i;
};
