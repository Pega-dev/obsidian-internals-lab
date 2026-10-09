function t(e) {
    if (e == null) {
        return n;
    }
    if (typeof e === "string") {
        return ((e)=>{
            return t;
            function t(t) {
                return Boolean(t && t.type === e);
            }
        })(e);
    }
    if (typeof e === "object") {
        if ("length" in e) {
            return ((e)=>{
                const n = [];
                let r = -1;
                while(++r < e.length){
                    n[r] = t(e[r]);
                }
                return i;
                function i() {
                    for(let e = -1; ++e < n.length;){
                        if (n[e].apply(this, arguments)) {
                            return true;
                        }
                    }
                    return false;
                }
            })(e);
        }
        return ((e)=>{
            return t;
            function t(t) {
                let n;
                for(n in e){
                    if (t[n] !== e[n]) {
                        return false;
                    }
                }
                return true;
            }
        })(e);
    }
    if (typeof e === "function") {
        return e;
    }
    throw new Error("Expected function, string, or object as test");
}
function n() {
    return true;
}
export default t;
