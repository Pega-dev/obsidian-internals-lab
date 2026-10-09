import r from "./module-5325.js";
import i from "./module-5176.js";
export default a;
a.prototype = new r;
a.prototype.defined = true;
var o = [
    "boolean",
    "booleanish",
    "overloadedBoolean",
    "number",
    "commaSeparated",
    "spaceSeparated",
    "commaOrSpaceSeparated"
];
var o_length = o.length;
function a(e, t, n, a) {
    let c;
    let u = -1;
    l(this, "space", a);
    r.call(this, e, t);
    while(++u < o_length){
        l(this, c = o[u], (n & i[c]) === i[c]);
    }
}
function l(e, t, n) {
    if (n) {
        e[t] = n;
    }
}
