export default function(e, n) {
    return (r)=>{
        let i;
        let o = 0;
        let s = r.indexOf(t);
        const a = e[n];
        const l = [];
        while(-1 !== s){
            l.push(r.slice(o, s));
            o = s + 1;
            if (!((i = r.charAt(o)) && -1 !== a.indexOf(i))) {
                l.push(t);
            }
            s = r.indexOf(t, o + 1);
        }
        l.push(r.slice(o));
        return l.join("");
    };
};
var t = "\\";
