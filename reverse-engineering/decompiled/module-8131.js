const t = {};
function n(e, i, r) {
    let o;
    let a;
    let s;
    let l;
    let c;
    let u = "";
    if (typeof i !== "string") {
        r = i;
        i = n.defaultChars;
    }
    if (r === undefined) {
        r = true;
    }
    c = ((e)=>{
        let n;
        let i;
        let r = t[e];
        if (r) {
            return r;
        }
        r = t[e] = [];
        for(n = 0; n < 128; n++){
            i = String.fromCharCode(n);
            if (/^[0-9a-z]$/i.test(i)) {
                r.push(i);
            } else {
                r.push(`%${`0${n.toString(16).toUpperCase()}`.slice(-2)}`);
            }
        }
        for(n = 0; n < e.length; n++){
            r[e.charCodeAt(n)] = e[n];
        }
        return r;
    })(i);
    o = 0;
    for(a = e.length; o < a; o++){
        s = e.charCodeAt(o);
        if (r && s === 37 && o + 2 < a && /^[0-9a-f]{2}$/i.test(e.slice(o + 1, o + 3))) {
            u += e.slice(o, o + 3);
            o += 2;
        } else if (s < 128) {
            u += c[s];
        } else if (s >= 55296 && s <= 57343) {
            if (s >= 55296 && s <= 56319 && o + 1 < a && (l = e.charCodeAt(o + 1)) >= 56320 && l <= 57343) {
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
