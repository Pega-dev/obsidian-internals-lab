export const A = function(e, t) {
    const o = t || {};
    const s = o.padLeft === false ? i : r;
    const a = o.padRight ? r : i;
    if (e[e.length - 1] === i) {
        e = e.concat(i);
    }
    return e.join(a + n + s).trim();
};
var n = ",";
var r = " ";
var i = "";
