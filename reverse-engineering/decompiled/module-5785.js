import { LC } from "./module-5759.js";
import r from "./module-7057.js";
const o = LC;
export default function(e) {
    n.raw = (e, n, a)=>o(e, r(a, {
            position: t(n),
            warning
        }));
    return n;
    function t(start) {
        for(var n = e.offset, i = start.line, indent = []; ++i && i in n;){
            indent.push((n[i] || 0) + 1);
        }
        return {
            start,
            indent
        };
    }
    function n(n, r, a) {
        o(n, {
            position: t(r),
            warning,
            text: a,
            reference: a,
            textContext: e,
            referenceContext: e
        });
    }
    function warning(t, n, i) {
        if (i !== 3) {
            e.file.message(t, n);
        }
    }
};
