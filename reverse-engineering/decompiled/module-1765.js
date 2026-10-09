import i from "./module-1918.js";
function r(e, t, n, r, o) {
    const a = r != null;
    const s = n != null;
    const l = i(t);
    if (s && (typeof n !== "number" || n < 0 || n === Infinity)) {
        throw new Error("Expected positive finite index for child node");
    }
    if (a && (!r.type || !r.children)) {
        throw new Error("Expected parent node");
    }
    if (!e || !e.type || typeof e.type !== "string") {
        return false;
    }
    if (a !== s) {
        throw new Error("Expected both parent and index");
    }
    return l.call(o, e, n, r);
}
export default r;
r.convert = i;
