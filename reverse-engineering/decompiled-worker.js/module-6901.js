import r from "./module-4169.js";
import i from "./module-5245.js";
import o from "./module-2315.js";
export default function(e, t, n) {
    let s;
    let a;
    let l;
    if (n.useNamedReferences || n.useShortestReferences) {
        s = o(e, t, n.omitOptionalSemicolons, n.attribute);
    }
    if (!(!n.useShortestReferences && s)) {
        a = r(e, t, n.omitOptionalSemicolons);
        if (n.useShortestReferences && (l = i(e, t, n.omitOptionalSemicolons)).length < a.length) {
            a = l;
        }
    }
    if (s && (!n.useShortestReferences || s.length < a.length)) {
        return s;
    }
    return a;
};
