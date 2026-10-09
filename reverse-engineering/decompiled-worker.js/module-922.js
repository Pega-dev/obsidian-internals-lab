export default function(e) {
    const t = String(e);
    const n = [];
    const r = /\r?\n|\r/g;
    while(r.exec(t)){
        n.push(r.lastIndex);
    }
    n.push(t.length + 1);
    return {
        toPoint: i,
        toPosition: i,
        toOffset (e) {
            let t;
            const r = e && e.line;
            const i = e && e.column;
            if (!(isNaN(r) || isNaN(i) || !(r - 1 in n))) {
                t = (n[r - 2] || 0) + i - 1 || 0;
            }
            if (t > -1 && t < n[n.length - 1]) {
                return t;
            }
            return -1;
        }
    };
    function i(offset) {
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
