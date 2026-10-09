import r from "./module-4472.js";
import i from "./module-6426.js";
import o from "./module-9677.js";
import s from "./module-3303.js";
import a from "./module-5547.js";
export default function(e, t, n, l) {
    let c;
    let u;
    const f = o(e);
    if (s.call(i, f)) {
        u = `&${c = i[f]}`;
        if (n && s.call(r, c) && -1 === a.indexOf(c) && (!l || t && t !== 61 && /[^\da-z]/i.test(o(t)))) {
            return u;
        }
        return `${u};`;
    }
    return "";
};
