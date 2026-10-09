import i from "./module-8593.js";
import r from "./module-631.js";
export default function(e, { value }, n, o) {
    if (((e)=>e && (e.tagName === "script" || e.tagName === "style"))(o)) {
        return value;
    }
    return r(value, i(e.entities, {
        subset: [
            "<",
            "&"
        ]
    }));
};
