import r from "./module-9098.js";
function i(e) {
    return (t, n, i)=>{
        const o = t && t.children;
        let s = n + e;
        let a = o && o[s];
        if (!i) {
            while(a && r(a)){
                a = o[s += e];
            }
        }
        return a;
    };
}
export const g = i(-1);
export const P = i(1);
