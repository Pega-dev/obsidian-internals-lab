import r from "./module-8593.js";
import i from "./module-1782.js";
export default function(e) {
    let t;
    let n;
    const e_length = e.length;
    const s = [];
    const a = [];
    let l = -1;
    while(++l < e_length){
        t = e[l];
        s.push(t.property);
        a.push(t.normal);
        n = t.space;
    }
    return new i(r(...s), r(...a), n);
};
