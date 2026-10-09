export default function(e, t) {
    e = e.replace(t.subset ? ((e)=>{
        const t = [];
        let n = -1;
        while(++n < e.length){
            t.push(e[n].replace(/[|\\{}()[\]^$+*?.]/g, "\\$&"));
        }
        return new RegExp(`(?:${t.join("|")})`, "g");
    })(t.subset) : /["&'<>`]/g, n);
    if (t.subset || t.escapeOnly) {
        return e;
    }
    return e.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, (e, n, r)=>t.format(1024 * (e.charCodeAt(0) - 55296) + e.charCodeAt(1) - 56320 + 65536, r.charCodeAt(n + 2), t)).replace(/[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, n);
    function n(e, n, r) {
        return t.format(e.charCodeAt(0), r.charCodeAt(n + 1), t);
    }
};
