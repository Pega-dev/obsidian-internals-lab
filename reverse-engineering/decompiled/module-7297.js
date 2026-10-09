import i from "./module-1383.js";
import r from "./module-1782.js";
import o from "./module-4197.js";
export default function(e) {
    let t;
    let n;
    const e_space = e.space;
    const s = e.mustUseProperty || [];
    const l = e.attributes || {};
    const { properties, transform } = e;
    const h = {};
    const p = {};
    for(t in properties){
        n = new o(t, transform(l, t), properties[t], e_space);
        if (-1 !== s.indexOf(t)) {
            n.mustUseProperty = true;
        }
        h[t] = n;
        p[i(t)] = t;
        p[i(n.attribute)] = t;
    }
    return new r(h, p, e_space);
};
