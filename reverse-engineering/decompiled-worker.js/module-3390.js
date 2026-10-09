import r from "./module-9650.js";
import i from "./module-4297.js";
export default function(e, t) {
    let n;
    let o;
    let s;
    const t_referenceType = t.referenceType;
    let l = "]";
    if (t_referenceType === "collapsed") {
        l += "[]";
    } else if (t_referenceType === "full") {
        l += `[${t.label || t.identifier}]`;
    }
    if (t.type === "imageReference") {
        return r("text", `![${t.alt}${l}`);
    }
    n = i(e, t);
    if ((o = n[0]) && o.type === "text") {
        o.value = `[${o.value}`;
    } else {
        n.unshift(r("text", "["));
    }
    if ((s = n[n.length - 1]) && s.type === "text") {
        s.value += l;
    } else {
        n.push(r("text", l));
    }
    return n;
};
