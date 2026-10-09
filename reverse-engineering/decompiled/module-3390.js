import i from "./module-9650.js";
import r from "./module-4297.js";
export default function(e, t) {
    let n;
    let o;
    let a;
    const t_referenceType = t.referenceType;
    let l = "]";
    if (t_referenceType === "collapsed") {
        l += "[]";
    } else if (t_referenceType === "full") {
        l += `[${t.label || t.identifier}]`;
    }
    if (t.type === "imageReference") {
        return i("text", `![${t.alt}${l}`);
    }
    n = r(e, t);
    if ((o = n[0]) && o.type === "text") {
        o.value = `[${o.value}`;
    } else {
        n.unshift(i("text", "["));
    }
    if ((a = n[n.length - 1]) && a.type === "text") {
        a.value += l;
    } else {
        n.push(i("text", l));
    }
    return n;
};
