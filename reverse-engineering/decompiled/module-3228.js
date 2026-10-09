import i from "./module-7057.js";
import r from "./module-4982.js";
import o from "./module-1393.js";
export default function(e) {
    let t;
    let n;
    const a = this;
    const a_options = a.options;
    if (e == null) {
        e = {};
    } else {
        if (typeof e !== "object") {
            throw new Error(`Invalid value \`${e}\` for setting \`options\``);
        }
        e = i(e);
    }
    for(t in o){
        if ((n = e[t]) == null) {
            n = a_options[t];
        }
        if (t !== "blocks" && typeof n !== "boolean" || t === "blocks" && typeof n !== "object") {
            throw new Error(`Invalid value \`${n}\` for setting \`options.${t}\``);
        }
        e[t] = n;
    }
    a.options = e;
    a.escape = r(e);
    return a;
};
