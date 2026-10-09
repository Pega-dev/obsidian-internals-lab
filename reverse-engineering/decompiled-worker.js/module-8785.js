import r from "./module-8593.js";
import i from "./module-631.js";
export default function(e, { value }, n, o) {
    if (((e)=>e && (e.tagName === "script" || e.tagName === "style"))(o)) {
        return value;
    }
    return i(value, r(e.entities, {
        subset: [
            "<",
            "&"
        ]
    }));
};
