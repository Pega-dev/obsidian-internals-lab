export const byteLength = function(e) {
    const t = s(e);
    const n = t[0];
    const i = t[1];
    return 3 * (n + i) / 4 - i;
};
export const toByteArray = function(e) {
    let t;
    let n;
    const o = s(e);
    const a = o[0];
    const l = o[1];
    const c = new r(((t, n)=>{
        const e = 0;
        return 3 * (t + n) / 4 - n;
    })(a, l));
    let u = 0;
    const h = l > 0 ? a - 4 : a;
    for(n = 0; n < h; n += 4){
        t = i[e.charCodeAt(n)] << 18 | i[e.charCodeAt(n + 1)] << 12 | i[e.charCodeAt(n + 2)] << 6 | i[e.charCodeAt(n + 3)];
        c[u++] = t >> 16 & 255;
        c[u++] = t >> 8 & 255;
        c[u++] = 255 & t;
    }
    if (l === 2) {
        t = i[e.charCodeAt(n)] << 2 | i[e.charCodeAt(n + 1)] >> 4;
        c[u++] = 255 & t;
    }
    if (l === 1) {
        t = i[e.charCodeAt(n)] << 10 | i[e.charCodeAt(n + 1)] << 4 | i[e.charCodeAt(n + 2)] >> 2;
        c[u++] = t >> 8 & 255;
        c[u++] = 255 & t;
    }
    return c;
};
export const fromByteArray = function(e) {
    let t;
    const e_length = e.length;
    const r = e_length % 3;
    const o = [];
    for(let a = 16383, s = 0, c = e_length - r; s < c; s += a){
        o.push(l(e, s, s + a > c ? c : s + a));
    }
    if (r === 1) {
        t = e[e_length - 1];
        o.push(`${n[t >> 2] + n[t << 4 & 63]}==`);
    } else if (r === 2) {
        t = (e[e_length - 2] << 8) + e[e_length - 1];
        o.push(`${n[t >> 10] + n[t >> 4 & 63] + n[t << 2 & 63]}=`);
    }
    return o.join("");
};
var n = [];
var i = [];
var r = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
const o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for(let a = 0; a < 64; ++a){
    n[a] = o[a];
    i[o.charCodeAt(a)] = a;
}
function s(e) {
    const e_length = e.length;
    if (e_length % 4 > 0) {
        throw new Error("Invalid string. Length must be a multiple of 4");
    }
    let n = e.indexOf("=");
    if (-1 === n) {
        n = e_length;
    }
    return [
        n,
        n === e_length ? 0 : 4 - n % 4
    ];
}
function l(e, t, i) {
    let r;
    let o;
    const a = [];
    for(let s = t; s < i; s += 3){
        r = (e[s] << 16 & 16711680) + (e[s + 1] << 8 & 65280) + (255 & e[s + 2]);
        a.push(n[(o = r) >> 18 & 63] + n[o >> 12 & 63] + n[o >> 6 & 63] + n[63 & o]);
    }
    return a.join("");
}
i["-".charCodeAt(0)] = 62;
i["_".charCodeAt(0)] = 63;
