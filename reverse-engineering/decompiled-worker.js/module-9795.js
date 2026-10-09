import r from "./module-2700.js";
export default function(e, t) {
    const n = t && t.children;
    const i = n && n.length;
    let o = -1;
    const s = [];
    while(++o < i){
        s[o] = r(e, n[o], o, t);
    }
    return s.join("");
};
