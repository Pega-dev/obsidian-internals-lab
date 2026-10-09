import i from "./module-8593.js";
import r from "./module-631.js";
export default function(e, { value }) {
    if (e.bogusComments) {
        return `<?${r(value, i(e.entities, {
            subset: s
        }))}>`;
    }
    return `<!--${value.replace(o, (t)=>r(t, i(e.entities, {
            subset: a
        })))}-->`;
};
var o = /^>|^->|<!--|-->|--!>|<!-$/g;
var a = [
    "<",
    ">"
];
var s = [
    ">"
];
