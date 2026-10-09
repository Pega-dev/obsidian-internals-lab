import i from "./module-5325.js";
import r from "./module-5176.js";
export default s;
s.prototype = new i;
s.prototype.defined = true;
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
function s(e, t, n, s) {
    let c;
    let u = -1;
    l(this, "space", s);
    i.call(this, e, t);
    while(++u < o_length){
        l(this, c = o[u], (n & r[c]) === r[c]);
    }
}
function l(e, t, n) {
    if (n) {
        e[t] = n;
    }
}
