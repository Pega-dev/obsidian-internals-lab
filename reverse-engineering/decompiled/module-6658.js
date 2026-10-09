import i from "./module-2888.js";
export default s;
const { CONTINUE, SKIP, EXIT } = i;
function s(e, t, n, r) {
    if (typeof t === "function" && typeof n !== "function") {
        r = n;
        n = t;
        t = null;
    }
    i(e, t, (e, t)=>{
        const i = t[t.length - 1];
        const r = i ? i.children.indexOf(e) : null;
        return n(e, r, i);
    }, r);
}
s.CONTINUE = CONTINUE;
s.SKIP = SKIP;
s.EXIT = EXIT;
