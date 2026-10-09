import r from "./module-8131.js";
export default function(e, t) {
    const n = {
        src: r(t.url),
        alt: t.alt
    };
    if (t.title !== null && t.title !== undefined) {
        n.title = t.title;
    }
    return e(t, "img", n);
};
