import i from "./module-493.js";
import r from "./module-5001.js";
export default l;
const o = true;
const a = "skip";
const s = false;
function l(e, t, n, l) {
    let c;
    let u;
    if (typeof t === "function" && typeof n !== "function") {
        l = n;
        n = t;
        t = null;
    }
    u = i(t);
    c = l ? -1 : 1;
    (function e(i, h, p) {
        let d;
        const f = typeof i === "object" && i !== null ? i : {};
        if (typeof f.type === "string") {
            d = typeof f.tagName === "string" ? f.tagName : typeof f.name === "string" ? f.name : undefined;
            v.displayName = `node (${r(f.type + (d ? `<${d}>` : ""))})`;
        }
        return v;
        function v() {
            let r;
            let d;
            const f = p.concat(i);
            let v = [];
            if ((!t || u(i, h, p[p.length - 1] || null)) && (v = ((e)=>{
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
            })(n(i, p)), v[0] === s)) {
                return v;
            }
            if (i.children && v[0] !== a) {
                for(d = (l ? i.children.length : -1) + c; d > -1 && d < i.children.length;){
                    if ((r = e(i.children[d], d, f)())[0] === s) {
                        return r;
                    }
                    d = typeof r[1] === "number" ? r[1] : d + c;
                }
            }
            return v;
        }
    })(e, null, [])();
}
l.CONTINUE = o;
l.SKIP = a;
l.EXIT = s;
