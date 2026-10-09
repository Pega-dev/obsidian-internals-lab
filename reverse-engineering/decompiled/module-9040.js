import i from "./module-8131.js";
import r from "./module-4297.js";
export default function(e, t) {
    const n = {
        href: i(t.url)
    };
    if (t.title !== null && t.title !== undefined) {
        n.title = t.title;
    }
    return e(t, "a", n, r(e, t));
};
