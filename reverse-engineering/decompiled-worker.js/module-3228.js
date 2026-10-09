import r from "./module-7057.js";
import i from "./module-4982.js";
import o from "./module-1393.js";
export default function(e) {
    let t;
    let n;
    const s = this;
    const s_options = s.options;
    if (e == null) {
        e = {};
    } else {
        if (typeof e !== "object") {
            throw new Error(`Invalid value \`${e}\` for setting \`options\``);
        }
        e = r(e);
    }
    for(t in o){
        if ((n = e[t]) == null) {
            n = s_options[t];
        }
        if (t !== "blocks" && typeof n !== "boolean" || t === "blocks" && typeof n !== "object") {
            throw new Error(`Invalid value \`${n}\` for setting \`options.${t}\``);
        }
        e[t] = n;
    }
    s.options = e;
    s.escape = i(e);
    return s;
};
