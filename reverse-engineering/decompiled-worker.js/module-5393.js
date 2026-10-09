import r from "./module-8593.js";
import i from "./module-631.js";
export default function(e, { value }) {
    if (e.bogusComments) {
        return `<?${i(value, r(e.entities, {
            subset: a
        }))}>`;
    }
    return `<!--${value.replace(o, (t)=>i(t, r(e.entities, {
            subset: s
        })))}-->`;
};
var o = /^>|^->|<!--|-->|--!>|<!-$/g;
var s = [
    "<",
    ">"
];
var a = [
    ">"
];
