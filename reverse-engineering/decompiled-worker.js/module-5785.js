import { LC } from "./module-5759.js";
import i from "./module-7057.js";
const o = LC;
export default function(e) {
    n.raw = (e, n, s)=>o(e, i(s, {
            position: t(n),
            warning
        }));
    return n;
    function t(start) {
        for(var n = e.offset, r = start.line, indent = []; ++r && r in n;){
            indent.push((n[r] || 0) + 1);
        }
        return {
            start,
            indent
        };
    }
    function n(n, i, s) {
        o(n, {
            position: t(i),
            warning,
            text: s,
            reference: s,
            textContext: e,
            referenceContext: e
        });
    }
    function warning(t, n, r) {
        if (r !== 3) {
            e.file.message(t, n);
        }
    }
};
