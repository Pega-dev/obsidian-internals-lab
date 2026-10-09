import r from "./module-8131.js";
import i from "./module-4297.js";
export default function(e, t) {
    const n = {
        href: r(t.url)
    };
    if (t.title !== null && t.title !== undefined) {
        n.title = t.title;
    }
    return e(t, "a", n, i(e, t));
};
