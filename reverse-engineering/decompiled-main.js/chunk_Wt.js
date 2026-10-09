function Wt(n) {
    if (!n || typeof n !== "string") {
        return null;
    }
    let e = true;
    let a = n.split(".").map((u)=>{
        let p = parseInt(u);
        if (isNaN(p)) {
            e = false;
        }
        return p;
    });
    if (e) {
        return a;
    }
    return null;
}
function To(n, e) {
    let a = Math.min(n.length, e.length);
    for(let u = 0; u < a; u++){
        if (n[u] < e[u]) {
            return true;
        }
        if (n[u] > e[u]) {
            return false;
        }
    }
    if (n.length < e.length) {
        return true;
    }
    n.length > e.length;
    return false;
}
export function ot(n, e) {
    let a = Wt(n);
    let u = Wt(e);
    if (u) {
        if (a) {
            return To(a, u);
        }
        return true;
    }
    return false;
}
