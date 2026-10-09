import i from "./module-9650.js";
import r from "./module-4297.js";
export default function(e, t, n) {
    let i;
    const r = t && t.type;
    if (!r) {
        throw new Error(`Expected node, got \`${t}\``);
    }
    i = hasOwnProperty.call(e.handlers, r) ? e.handlers[r] : e.passThrough && e.passThrough.indexOf(r) > -1 ? s : e.unknownHandler;
    return (typeof i === "function" ? i : a)(e, t, n);
};
var hasOwnProperty = {}.hasOwnProperty;
function a(e, t) {
    if (((e)=>{
        const t = e.data || {};
        if (hasOwnProperty.call(t, "hName") || hasOwnProperty.call(t, "hProperties") || hasOwnProperty.call(t, "hChildren")) {
            return false;
        }
        return "value" in e;
    })(t)) {
        return e.augment(t, i("text", t.value));
    }
    return e(t, "div", r(e, t));
}
function s(e, t) {
    let n;
    if (t.children) {
        n = {
            ...t
        };
        n.children = r(e, t);
        return n;
    }
    return t;
}
