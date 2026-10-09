export const A = function(e, t) {
    const o = t || {};
    const a = o.padLeft === false ? r : i;
    const s = o.padRight ? i : r;
    if (e[e.length - 1] === r) {
        e = e.concat(r);
    }
    return e.join(s + n + a).trim();
};
var n = ",";
var i = " ";
var r = "";
