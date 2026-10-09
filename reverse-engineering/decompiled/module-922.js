export default function(e) {
    const t = String(e);
    const n = [];
    const i = /\r?\n|\r/g;
    while(i.exec(t)){
        n.push(i.lastIndex);
    }
    n.push(t.length + 1);
    return {
        toPoint: r,
        toPosition: r,
        toOffset (e) {
            let t;
            const i = e && e.line;
            const r = e && e.column;
            if (!(isNaN(i) || isNaN(r) || !(i - 1 in n))) {
                t = (n[i - 2] || 0) + r - 1 || 0;
            }
            if (t > -1 && t < n[n.length - 1]) {
                return t;
            }
            return -1;
        }
    };
    function r(offset) {
        let t = -1;
        if (offset > -1 && offset < n[n.length - 1]) {
            while(++t < n.length){
                if (n[t] > offset) {
                    return {
                        line: t + 1,
                        column: offset - (n[t - 1] || 0) + 1,
                        offset
                    };
                }
            }
        }
        return {};
    }
};
