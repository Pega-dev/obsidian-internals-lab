const t = {};
function n(e, r, i) {
    let o;
    let s;
    let a;
    let l;
    let c;
    let u = "";
    if (typeof r !== "string") {
        i = r;
        r = n.defaultChars;
    }
    if (i === undefined) {
        i = true;
    }
    c = ((e)=>{
        let n;
        let r;
        let i = t[e];
        if (i) {
            return i;
        }
        i = t[e] = [];
        for(n = 0; n < 128; n++){
            r = String.fromCharCode(n);
            if (/^[0-9a-z]$/i.test(r)) {
                i.push(r);
            } else {
                i.push(`%${`0${n.toString(16).toUpperCase()}`.slice(-2)}`);
            }
        }
        for(n = 0; n < e.length; n++){
            i[e.charCodeAt(n)] = e[n];
        }
        return i;
    })(r);
    o = 0;
    for(s = e.length; o < s; o++){
        a = e.charCodeAt(o);
        if (i && a === 37 && o + 2 < s && /^[0-9a-f]{2}$/i.test(e.slice(o + 1, o + 3))) {
            u += e.slice(o, o + 3);
            o += 2;
        } else if (a < 128) {
            u += c[a];
        } else if (a >= 55296 && a <= 57343) {
            if (a >= 55296 && a <= 56319 && o + 1 < s && (l = e.charCodeAt(o + 1)) >= 56320 && l <= 57343) {
                u += encodeURIComponent(e[o] + e[o + 1]);
                o++;
                continue;
            }
            u += "%EF%BF%BD";
        } else {
            u += encodeURIComponent(e[o]);
        }
    }
    return u;
}
n.defaultChars = ";/?:@&=+$,-_.!~*'()#";
n.componentChars = "-_.!~*'()";
export default n;
