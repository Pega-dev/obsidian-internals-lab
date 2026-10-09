import r from "./module-1918.js";
function i(e, t, n, i, o) {
    const s = i != null;
    const a = n != null;
    const l = r(t);
    if (a && (typeof n !== "number" || n < 0 || n === Infinity)) {
        throw new Error("Expected positive finite index for child node");
    }
    if (s && (!i.type || !i.children)) {
        throw new Error("Expected parent node");
    }
    if (!e || !e.type || typeof e.type !== "string") {
        return false;
    }
    if (s !== a) {
        throw new Error("Expected both parent and index");
    }
    return l.call(o, e, n, i);
}
export default i;
i.convert = r;
