import r from "./module-8131.js";
import i from "./module-3390.js";
import o from "./module-4297.js";
export default function(e, t) {
    let n;
    const s = e.definition(t.identifier);
    if (!s) {
        return i(e, t);
    }
    n = {
        href: r(s.url || "")
    };
    if (s.title !== null && s.title !== undefined) {
        n.title = s.title;
    }
    return e(t, "a", n, o(e, t));
};
