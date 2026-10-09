import i from "./module-1383.js";
import r from "./module-4197.js";
import o from "./module-5325.js";
const a = "data";
export default function(e, t) {
    const n = i(t);
    let p = t;
    let d = o;
    if (n in e.normal) {
        return e.property[e.normal[n]];
    }
    if (n.length > 4 && n.slice(0, 4) === a && s.test(t)) {
        if (t.charAt(4) === "-") {
            p = ((e)=>{
                const t = e.slice(5).replace(l, h);
                return a + t.charAt(0).toUpperCase() + t.slice(1);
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
                return a + t;
            })(t);
        }
        d = r;
    }
    return new d(p, t);
};
var s = /^data[-\w.:]+$/i;
var l = /-[a-z]/g;
var c = /[A-Z]/g;
function u(e) {
    return `-${e.toLowerCase()}`;
}
function h(e) {
    return e.charAt(1).toUpperCase();
}
