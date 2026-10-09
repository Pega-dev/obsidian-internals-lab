import i from "./module-493.js";
import r from "./module-1765.js";
import { g } from "./module-7578.js";
import a from "./module-4159.js";
import s from "./module-8518.js";
import l from "./module-6134.js";
import c from "./module-1339.js";
import u from "./module-1575.js";
const h = i("comment");
const p = [
    "title",
    "base"
];
const d = [
    "meta",
    "link",
    "script",
    "style",
    "template"
];
const f = [
    "thead",
    "tbody"
];
export default u({
    html (e) {
        const t = a(e);
        return !t || !h(t);
    },
    head (e) {
        let t;
        let n;
        const e_children = e.children;
        const i_length = e_children.length;
        const a = [];
        let s = -1;
        while(++s < i_length){
            n = (t = e_children[s]).tagName;
            if (r(t, p)) {
                if (-1 !== a.indexOf(n)) {
                    return false;
                }
                a.push(n);
            }
        }
        return i_length !== 0;
    },
    body (e) {
        const t = a(e, true);
        return !t || !h(t) && !l(t) && !r(t, d);
    },
    colgroup (e, t, n) {
        const i = g(n, t);
        const l = a(e, true);
        if (r(i, "colgroup") && c(i, s(n, i), n)) {
            return false;
        }
        return l && r(l, "col");
    },
    tbody (e, t, n) {
        const i = g(n, t);
        const l = a(e);
        if (r(i, f) && c(i, s(n, i), n)) {
            return false;
        }
        return l && r(l, "tr");
    }
});
