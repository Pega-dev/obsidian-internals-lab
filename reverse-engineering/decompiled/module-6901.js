import i from "./module-4169.js";
import r from "./module-5245.js";
import o from "./module-2315.js";
export default function(e, t, n) {
    let a;
    let s;
    let l;
    if (n.useNamedReferences || n.useShortestReferences) {
        a = o(e, t, n.omitOptionalSemicolons, n.attribute);
    }
    if (!(!n.useShortestReferences && a)) {
        s = i(e, t, n.omitOptionalSemicolons);
        if (n.useShortestReferences && (l = r(e, t, n.omitOptionalSemicolons)).length < s.length) {
            s = l;
        }
    }
    if (a && (!n.useShortestReferences || a.length < s.length)) {
        return a;
    }
    return s;
};
