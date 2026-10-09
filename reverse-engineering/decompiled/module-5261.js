import i from "./module-8593.js";
import r from "./module-1782.js";
export default function(e) {
    let t;
    let n;
    const e_length = e.length;
    const a = [];
    const s = [];
    let l = -1;
    while(++l < e_length){
        t = e[l];
        a.push(t.property);
        s.push(t.normal);
        n = t.space;
    }
    return new r(i(...a), i(...s), n);
};
