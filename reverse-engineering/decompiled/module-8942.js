import i from "./module-9650.js";
import r from "./module-4297.js";
export default function(e, t, n) {
    let a;
    let s;
    let l;
    const c = r(e, t);
    let u = c[0];
    const h = n ? (({ spread, children })=>{
        const children_length = children.length;
        let r = -1;
        while(!spread && ++r < children_length){
            spread = o(children[r]);
        }
        return spread;
    })(n) : o(t);
    const p = {};
    let d = [];
    if (typeof t.checked === "boolean") {
        if (!(u && u.tagName === "p")) {
            u = e(null, "p", []);
            c.unshift(u);
        }
        if (u.children.length > 0) {
            u.children.unshift(i("text", " "));
        }
        u.children.unshift(e(null, "input", {
            type: "checkbox",
            checked: t.checked,
            disabled: true
        }));
        p.className = [
            "task-list-item"
        ];
    }
    a = c.length;
    s = -1;
    while(++s < a){
        l = c[s];
        if (h || s !== 0 || l.tagName !== "p") {
            d.push(i("text", "\n"));
        }
        if (l.tagName !== "p" || h) {
            d.push(l);
        } else {
            d = d.concat(l.children);
        }
    }
    if (a && (h || l.tagName !== "p")) {
        d.push(i("text", "\n"));
    }
    return e(t, "li", p, d);
};
function o(e) {
    const e_spread = e.spread;
    return e_spread ?? e.children.length > 1;
}
