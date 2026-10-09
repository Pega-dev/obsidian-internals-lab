import r from "./module-1383.js";
import i from "./module-1782.js";
import o from "./module-4197.js";
export default function(e) {
    let t;
    let n;
    const e_space = e.space;
    const a = e.mustUseProperty || [];
    const l = e.attributes || {};
    const { properties, transform } = e;
    const f = {};
    const h = {};
    for(t in properties){
        n = new o(t, transform(l, t), properties[t], e_space);
        if (-1 !== a.indexOf(t)) {
            n.mustUseProperty = true;
        }
        f[t] = n;
        h[r(t)] = t;
        h[r(n.attribute)] = t;
    }
    return new i(f, h, e_space);
};
