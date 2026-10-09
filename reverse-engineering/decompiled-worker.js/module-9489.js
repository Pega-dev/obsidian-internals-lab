import r from "./module-1383.js";
import i from "./module-4197.js";
import o from "./module-5325.js";
const s = "data";
export default function(e, t) {
    const n = r(t);
    let h = t;
    let p = o;
    if (n in e.normal) {
        return e.property[e.normal[n]];
    }
    if (n.length > 4 && n.slice(0, 4) === s && a.test(t)) {
        if (t.charAt(4) === "-") {
            h = ((e)=>{
                const t = e.slice(5).replace(l, f);
                return s + t.charAt(0).toUpperCase() + t.slice(1);
            })(t);
        } else {
            t = ((e)=>{
                let t = e.slice(4);
                if (l.test(t)) {
                    return e;
                }
                t = t.replace(c, u);
                if (t.charAt(0) !== "-") {
                    t = `-${t}`;
                }
                return s + t;
            })(t);
        }
        p = i;
    }
    return new p(h, t);
};
var a = /^data[-\w.:]+$/i;
var l = /-[a-z]/g;
var c = /[A-Z]/g;
function u(e) {
    return `-${e.toLowerCase()}`;
}
function f(e) {
    return e.charAt(1).toUpperCase();
}
