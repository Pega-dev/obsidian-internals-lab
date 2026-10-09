export const read = function(e, t, n, i, r) {
    let o;
    let a;
    const s = 8 * r - i - 1;
    const l = (1 << s) - 1;
    const c = l >> 1;
    let u = -7;
    let h = n ? r - 1 : 0;
    const p = n ? -1 : 1;
    let d = e[t + h];
    h += p;
    o = d & (1 << -u) - 1;
    d >>= -u;
    for(u += s; u > 0; o = 256 * o + e[t + h], h += p, u -= 8);
    a = o & (1 << -u) - 1;
    o >>= -u;
    for(u += i; u > 0; a = 256 * a + e[t + h], h += p, u -= 8);
    if (o === 0) {
        o = 1 - c;
    } else {
        if (o === l) {
            if (a) {
                return NaN;
            }
            return Infinity * (d ? -1 : 1);
        }
        a += 2 ** i;
        o -= c;
    }
    return (d ? -1 : 1) * a * 2 ** (o - i);
};
export const write = function(e, t, n, i, r, o) {
    let a;
    let s;
    let l;
    let c = 8 * o - r - 1;
    const u = (1 << c) - 1;
    const h = u >> 1;
    const p = r === 23 ? 2 ** -24 - 2 ** -77 : 0;
    let d = i ? 0 : o - 1;
    const f = i ? 1 : -1;
    const v = t < 0 || t === 0 && 1 / t < 0 ? 1 : 0;
    t = Math.abs(t);
    if (isNaN(t) || t === Infinity) {
        s = isNaN(t) ? 1 : 0;
        a = u;
    } else {
        a = Math.floor(Math.log(t) / Math.LN2);
        if (t * (l = 2 ** -a) < 1) {
            a--;
            l *= 2;
        }
        if ((t += a + h >= 1 ? p / l : p * 2 ** (1 - h)) * l >= 2) {
            a++;
            l /= 2;
        }
        if (a + h >= u) {
            s = 0;
            a = u;
        } else if (a + h >= 1) {
            s = (t * l - 1) * 2 ** r;
            a += h;
        } else {
            s = t * 2 ** (h - 1) * 2 ** r;
            a = 0;
        }
    }
    for(; r >= 8; e[n + d] = 255 & s, d += f, s /= 256, r -= 8);
    a = a << r | s;
    for(c += r; c > 0; e[n + d] = 255 & a, d += f, a /= 256, c -= 8);
    e[n + d - f] |= 128 * v;
};
