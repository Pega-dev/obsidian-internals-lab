import i from "./module-7824.js";
import r from "./module-4297.js";
export default function(e, t) {
    let n;
    let o;
    const a = {};
    const s = t.ordered ? "ol" : "ul";
    let l = -1;
    if (typeof t.start === "number" && t.start !== 1) {
        a.start = t.start;
    }
    n = r(e, t);
    o = n.length;
    while(++l < o){
        if (n[l].properties.className && -1 !== n[l].properties.className.indexOf("task-list-item")) {
            a.className = [
                "contains-task-list"
            ];
            break;
        }
    }
    return e(t, s, a, i(n, true));
};
