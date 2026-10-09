import r from "./module-2888.js";
export default a;
const { CONTINUE, SKIP, EXIT } = r;
function a(e, t, n, i) {
    if (typeof t === "function" && typeof n !== "function") {
        i = n;
        n = t;
        t = null;
    }
    r(e, t, (e, t)=>{
        const r = t[t.length - 1];
        const i = r ? r.children.indexOf(e) : null;
        return n(e, i, r);
    }, i);
}
a.CONTINUE = CONTINUE;
a.SKIP = SKIP;
a.EXIT = EXIT;
