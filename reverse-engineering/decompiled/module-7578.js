import i from "./module-9098.js";
function r(e) {
    return (t, n, r)=>{
        const o = t && t.children;
        let a = n + e;
        let s = o && o[a];
        if (!r) {
            while(s && i(s)){
                s = o[a += e];
            }
        }
        return s;
    };
}
export const g = r(-1);
export const P = r(1);
