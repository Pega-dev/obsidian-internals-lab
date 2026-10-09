import r from "./module-9650.js";
export default function(e, t) {
    const n = [];
    let i = -1;
    const e_length = e.length;
    if (t) {
        n.push(r("text", "\n"));
    }
    while(++i < e_length){
        if (i) {
            n.push(r("text", "\n"));
        }
        n.push(e[i]);
    }
    if (t && e.length > 0) {
        n.push(r("text", "\n"));
    }
    return n;
};
