function Mo(n) {
    return n.replace(/(\\\\|\\n)/g, (e)=>{
        if (e.substring(1) === "n") {
            return `
`;
        }
        return "\\";
    });
}
export function Kt(n, e) {
    let a = n.split(`
`);
    let u = e.split(`
`);
    let p = Math.min(a.length, u.length);
    let g = {};
    for(let S = 0; S < p; S++){
        let T = u[S];
        if (T) {
            g[a[S]] = Mo(T);
        }
    }
    return g;
}
