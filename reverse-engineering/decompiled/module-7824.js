import i from "./module-9650.js";
export default function(e, t) {
    const n = [];
    let r = -1;
    const e_length = e.length;
    if (t) {
        n.push(i("text", "\n"));
    }
    while(++r < e_length){
        if (r) {
            n.push(i("text", "\n"));
        }
        n.push(e[r]);
    }
    if (t && e.length > 0) {
        n.push(i("text", "\n"));
    }
    return n;
};
