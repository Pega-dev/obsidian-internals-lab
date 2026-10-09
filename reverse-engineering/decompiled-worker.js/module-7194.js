import r from "./module-9650.js";
import i from "./module-4297.js";
export default function(e, t, n) {
    let r;
    const i = t && t.type;
    if (!i) {
        throw new Error(`Expected node, got \`${t}\``);
    }
    r = hasOwnProperty.call(e.handlers, i) ? e.handlers[i] : e.passThrough && e.passThrough.indexOf(i) > -1 ? a : e.unknownHandler;
    return (typeof r === "function" ? r : s)(e, t, n);
};
var hasOwnProperty = {}.hasOwnProperty;
function s(e, t) {
    if (((e)=>{
        const t = e.data || {};
        if (hasOwnProperty.call(t, "hName") || hasOwnProperty.call(t, "hProperties") || hasOwnProperty.call(t, "hChildren")) {
            return false;
        }
        return "value" in e;
    })(t)) {
        return e.augment(t, r("text", t.value));
    }
    return e(t, "div", i(e, t));
}
function a(e, t) {
    let n;
    if (t.children) {
        n = {
            ...t
        };
        n.children = i(e, t);
        return n;
    }
    return t;
}
