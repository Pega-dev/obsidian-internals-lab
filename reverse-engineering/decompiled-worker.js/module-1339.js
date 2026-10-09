import r from "./module-493.js";
import i from "./module-1765.js";
import o from "./module-6134.js";
import { P } from "./module-7578.js";
import a from "./module-1575.js";
const l = r("comment");
const c = "optgroup";
const u = [
    "option"
].concat(c);
const f = [
    "dt",
    "dd"
];
const h = [
    "menuitem",
    "hr",
    "menu"
];
const p = [
    "rp",
    "rt"
];
const d = [
    "tbody",
    "tfoot"
];
const m = [
    "td",
    "th"
];
const g = [
    "a",
    "audio",
    "del",
    "ins",
    "map",
    "noscript",
    "video"
];
const y = [
    "address",
    "article",
    "aside",
    "blockquote",
    "details",
    "div",
    "dl",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "hr",
    "main",
    "menu",
    "nav",
    "ol",
    "p",
    "pre",
    "section",
    "table",
    "ul"
];
function v(e, t, n) {
    const r = P(n, t, true);
    return !r || !l(r) && !o(r);
}
function b(e, t, n) {
    const r = P(n, t);
    return !r || i(r, p);
}
function k(e, t, n) {
    const r = P(n, t);
    return !r || i(r, m);
}
export default a({
    html (e, t, n) {
        const r = P(n, t);
        return !r || !l(r);
    },
    head: v,
    body (e, t, n) {
        const r = P(n, t);
        return !r || !l(r);
    },
    p (e, t, n) {
        const r = P(n, t);
        if (r) {
            return i(r, y);
        }
        return !n || !i(n, g);
    },
    li (e, t, n) {
        const r = P(n, t);
        return !r || i(r, "li");
    },
    dt (e, t, n) {
        const r = P(n, t);
        return r && i(r, f);
    },
    dd (e, t, n) {
        const r = P(n, t);
        return !r || i(r, f);
    },
    rt: b,
    rp: b,
    optgroup (e, t, n) {
        const r = P(n, t);
        return !r || i(r, c);
    },
    option (e, t, n) {
        const r = P(n, t);
        return !r || i(r, u);
    },
    menuitem (e, t, n) {
        const r = P(n, t);
        return !r || i(r, h);
    },
    colgroup: v,
    caption: v,
    thead (e, t, n) {
        const r = P(n, t);
        return r && i(r, d);
    },
    tbody (e, t, n) {
        const r = P(n, t);
        return !r || i(r, d);
    },
    tfoot (e, t, n) {
        return !P(n, t);
    },
    tr (e, t, n) {
        const r = P(n, t);
        return !r || i(r, "tr");
    },
    td: k,
    th: k
});
