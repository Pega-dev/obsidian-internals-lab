import i from "./module-2700.js";
export default function(e, t) {
    const n = t && t.children;
    const r = n && n.length;
    let o = -1;
    const a = [];
    while(++o < r){
        a[o] = i(e, n[o], o, t);
    }
    return a.join("");
};
