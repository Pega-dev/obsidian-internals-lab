import r from "./module-493.js";
import i from "./module-1765.js";
import { g } from "./module-7578.js";
import s from "./module-4159.js";
import a from "./module-8518.js";
import l from "./module-6134.js";
import c from "./module-1339.js";
import u from "./module-1575.js";
const f = r("comment");
const h = [
    "title",
    "base"
];
const p = [
    "meta",
    "link",
    "script",
    "style",
    "template"
];
const d = [
    "thead",
    "tbody"
];
export default u({
    html (e) {
        const t = s(e);
        return !t || !f(t);
    },
    head (e) {
        let t;
        let n;
        const e_children = e.children;
        const r_length = e_children.length;
        const s = [];
        let a = -1;
        while(++a < r_length){
            n = (t = e_children[a]).tagName;
            if (i(t, h)) {
                if (-1 !== s.indexOf(n)) {
                    return false;
                }
                s.push(n);
            }
        }
        return r_length !== 0;
    },
    body (e) {
        const t = s(e, true);
        return !t || !f(t) && !l(t) && !i(t, p);
    },
    colgroup (e, t, n) {
        const r = g(n, t);
        const l = s(e, true);
        if (i(r, "colgroup") && c(r, a(n, r), n)) {
            return false;
        }
        return l && i(l, "col");
    },
    tbody (e, t, n) {
        const r = g(n, t);
        const l = s(e);
        if (i(r, d) && c(r, a(n, r), n)) {
            return false;
        }
        return l && i(l, "tr");
    }
});
