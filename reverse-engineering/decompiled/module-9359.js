export default function(e, n) {
    return (i)=>{
        let r;
        let o = 0;
        let a = i.indexOf(t);
        const s = e[n];
        const l = [];
        while(-1 !== a){
            l.push(i.slice(o, a));
            o = a + 1;
            if (!((r = i.charAt(o)) && -1 !== s.indexOf(r))) {
                l.push(t);
            }
            a = i.indexOf(t, o + 1);
        }
        l.push(i.slice(o));
        return l.join("");
    };
};
var t = "\\";
