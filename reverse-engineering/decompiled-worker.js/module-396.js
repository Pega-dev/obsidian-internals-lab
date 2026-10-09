import r from "./module-7824.js";
import i from "./module-4297.js";
export default function(e, t) {
    let n;
    let o;
    const s = {};
    const a = t.ordered ? "ol" : "ul";
    let l = -1;
    if (typeof t.start === "number" && t.start !== 1) {
        s.start = t.start;
    }
    n = i(e, t);
    o = n.length;
    while(++l < o){
        if (n[l].properties.className && -1 !== n[l].properties.className.indexOf("task-list-item")) {
            s.className = [
                "contains-task-list"
            ];
            break;
        }
    }
    return e(t, a, s, r(n, true));
};
