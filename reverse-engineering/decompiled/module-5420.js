export default function(e, t, n) {
    t = t || 0;
    for(var length = 1; length <= 8 && !(e[t] >= 2 ** (8 - length)); length++);
    if (length > 8) {
        throw new Error(`Unrepresentable length: ${length} ${e.toString("hex", t, t + length)}`);
    }
    if (t + length > e.length) {
        return null;
    }
    let r;
    let o = e[t] & (1 << 8 - length) - 1;
    for(r = 1; r < length; r++){
        if (r === 7 && o >= 2 ** 45 && e[t + 7] > 0) {
            return {
                length,
                value: -1
            };
        }
        o *= 2 ** 8;
        o += e[t + r];
    }
    if (n) {
        o -= 2 ** (7 * length - 1) - 1;
    }
    return {
        length,
        value: o
    };
};
