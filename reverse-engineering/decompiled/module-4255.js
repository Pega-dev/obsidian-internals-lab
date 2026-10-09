import i from "./module-8131.js";
import r from "./module-3390.js";
export default function(e, t) {
    let n;
    const o = e.definition(t.identifier);
    if (!o) {
        return r(e, t);
    }
    n = {
        src: i(o.url || ""),
        alt: t.alt
    };
    if (o.title !== null && o.title !== undefined) {
        n.title = o.title;
    }
    return e(t, "img", n);
};
