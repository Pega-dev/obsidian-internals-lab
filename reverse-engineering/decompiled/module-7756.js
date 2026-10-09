import i from "./module-8131.js";
import r from "./module-3390.js";
import o from "./module-4297.js";
export default function(e, t) {
    let n;
    const a = e.definition(t.identifier);
    if (!a) {
        return r(e, t);
    }
    n = {
        href: i(a.url || "")
    };
    if (a.title !== null && a.title !== undefined) {
        n.title = a.title;
    }
    return e(t, "a", n, o(e, t));
};
