import r from "./module-7194.js";
export default function(e, t) {
    let n;
    let i;
    const o = t.children || [];
    const o_length = o.length;
    let a = [];
    let l = -1;
    while(++l < o_length){
        if (n = r(e, o[l], t)) {
            l && o[l - 1].type === "break" && (n.value && (n.value = n.value.replace(/^\s+/, "")), (i = n.children && n.children[0]) && i.value && (i.value = i.value.replace(/^\s+/, "")));
            a = a.concat(n);
        }
    }
    return a;
};
