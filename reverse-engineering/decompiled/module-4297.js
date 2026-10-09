import i from "./module-7194.js";
export default function(e, t) {
    let n;
    let r;
    const o = t.children || [];
    const o_length = o.length;
    let s = [];
    let l = -1;
    while(++l < o_length){
        if (n = i(e, o[l], t)) {
            l && o[l - 1].type === "break" && (n.value && (n.value = n.value.replace(/^\s+/, "")), (r = n.children && n.children[0]) && r.value && (r.value = r.value.replace(/^\s+/, "")));
            s = s.concat(n);
        }
    }
    return s;
};
