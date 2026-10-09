import r from "./module-9650.js";
import i from "./module-4297.js";
export default function(e, t, n) {
    let s;
    let a;
    let l;
    const c = i(e, t);
    let u = c[0];
    const f = n ? (({ spread, children })=>{
        const children_length = children.length;
        let i = -1;
        while(!spread && ++i < children_length){
            spread = o(children[i]);
        }
        return spread;
    })(n) : o(t);
    const h = {};
    let p = [];
    if (typeof t.checked === "boolean") {
        if (!(u && u.tagName === "p")) {
            u = e(null, "p", []);
            c.unshift(u);
        }
        if (u.children.length > 0) {
            u.children.unshift(r("text", " "));
        }
        u.children.unshift(e(null, "input", {
            type: "checkbox",
            checked: t.checked,
            disabled: true
        }));
        h.className = [
            "task-list-item"
        ];
    }
    s = c.length;
    a = -1;
    while(++a < s){
        l = c[a];
        if (f || a !== 0 || l.tagName !== "p") {
            p.push(r("text", "\n"));
        }
        if (l.tagName !== "p" || f) {
            p.push(l);
        } else {
            p = p.concat(l.children);
        }
    }
    if (s && (f || l.tagName !== "p")) {
        p.push(r("text", "\n"));
    }
    return e(t, "li", h, p);
};
function o(e) {
    const e_spread = e.spread;
    return e_spread ?? e.children.length > 1;
}
