function t(e) {
    if (typeof e === "string") {
        return ((e)=>{
            return t;
            function t(t) {
                return n(t) && t.tagName === e;
            }
        })(e);
    }
    if (e == null) {
        return n;
    }
    if (typeof e === "object") {
        return ((e)=>{
            const n = ((e)=>{
                const e_length = e.length;
                let r = -1;
                const i = [];
                while(++r < e_length){
                    i[r] = t(e[r]);
                }
                return i;
            })(e);
            const n_length = n.length;
            return i;
            function i() {
                for(let e = -1; ++e < n_length;){
                    if (n[e].apply(this, arguments)) {
                        return true;
                    }
                }
                return false;
            }
        })(e);
    }
    if (typeof e === "function") {
        return ((e)=>{
            return t;
            function t(t) {
                return n(t) && Boolean(e.apply(this, arguments));
            }
        })(e);
    }
    throw new Error("Expected function, string, or array as test");
}
function n(e) {
    return e && typeof e === "object" && e.type === "element" && typeof e.tagName === "string";
}
export default t;
