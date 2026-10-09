import r from "./module-493.js";
import i from "./module-5001.js";
export default l;
const o = true;
const s = "skip";
const a = false;
function l(e, t, n, l) {
    let c;
    let u;
    if (typeof t === "function" && typeof n !== "function") {
        l = n;
        n = t;
        t = null;
    }
    u = r(t);
    c = l ? -1 : 1;
    (function e(r, f, h) {
        let p;
        const d = typeof r === "object" && r !== null ? r : {};
        if (typeof d.type === "string") {
            p = typeof d.tagName === "string" ? d.tagName : typeof d.name === "string" ? d.name : undefined;
            m.displayName = `node (${i(d.type + (p ? `<${p}>` : ""))})`;
        }
        return m;
        function m() {
            let i;
            let p;
            const d = h.concat(r);
            let m = [];
            if ((!t || u(r, f, h[h.length - 1] || null)) && (m = ((e)=>{
                if (e !== null && typeof e === "object" && "length" in e) {
                    return e;
                }
                if (typeof e === "number") {
                    return [
                        o,
                        e
                    ];
                }
                return [
                    e
                ];
            })(n(r, h)), m[0] === a)) {
                return m;
            }
            if (r.children && m[0] !== s) {
                for(p = (l ? r.children.length : -1) + c; p > -1 && p < r.children.length;){
                    if ((i = e(r.children[p], p, d)())[0] === a) {
                        return i;
                    }
                    p = typeof i[1] === "number" ? i[1] : p + c;
                }
            }
            return m;
        }
    })(e, null, [])();
}
l.CONTINUE = o;
l.SKIP = s;
l.EXIT = a;
