import i from "./module-4472.js";
import r from "./module-6426.js";
import o from "./module-9677.js";
import a from "./module-3303.js";
import s from "./module-5547.js";
export default function(e, t, n, l) {
    let c;
    let u;
    const h = o(e);
    if (a.call(r, h)) {
        u = `&${c = r[h]}`;
        if (n && a.call(i, c) && -1 === s.indexOf(c) && (!l || t && t !== 61 && /[^\da-z]/i.test(o(t)))) {
            return u;
        }
        return `${u};`;
    }
    return "";
};
