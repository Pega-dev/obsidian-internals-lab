import i from "./module-493.js";
import r from "./module-1765.js";
import o from "./module-6134.js";
import { P } from "./module-7578.js";
import s from "./module-1575.js";
const l = i("comment");
const c = "optgroup";
const u = [
    "option"
].concat(c);
const h = [
    "dt",
    "dd"
];
const p = [
    "menuitem",
    "hr",
    "menu"
];
const d = [
    "rp",
    "rt"
];
const f = [
    "tbody",
    "tfoot"
];
const v = [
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
const m = [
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
function y(e, t, n) {
    const i = P(n, t, true);
    return !i || !l(i) && !o(i);
}
function b(e, t, n) {
    const i = P(n, t);
    return !i || r(i, d);
}
function w(e, t, n) {
    const i = P(n, t);
    return !i || r(i, v);
}
export default s({
    html (e, t, n) {
        const i = P(n, t);
        return !i || !l(i);
    },
    head: y,
    body (e, t, n) {
        const i = P(n, t);
        return !i || !l(i);
    },
    p (e, t, n) {
        const i = P(n, t);
        if (i) {
            return r(i, m);
        }
        return !n || !r(n, g);
    },
    li (e, t, n) {
        const i = P(n, t);
        return !i || r(i, "li");
    },
    dt (e, t, n) {
        const i = P(n, t);
        return i && r(i, h);
    },
    dd (e, t, n) {
        const i = P(n, t);
        return !i || r(i, h);
    },
    rt: b,
    rp: b,
    optgroup (e, t, n) {
        const i = P(n, t);
        return !i || r(i, c);
    },
    option (e, t, n) {
        const i = P(n, t);
        return !i || r(i, u);
    },
    menuitem (e, t, n) {
        const i = P(n, t);
        return !i || r(i, p);
    },
    colgroup: y,
    caption: y,
    thead (e, t, n) {
        const i = P(n, t);
        return i && r(i, f);
    },
    tbody (e, t, n) {
        const i = P(n, t);
        return !i || r(i, f);
    },
    tfoot (e, t, n) {
        return !P(n, t);
    },
    tr (e, t, n) {
        const i = P(n, t);
        return !i || r(i, "tr");
    },
    td: w,
    th: w
});
