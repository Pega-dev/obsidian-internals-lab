import i from "./module-7057.js";
import r from "./module-8124.js";
export default function() {
    let e;
    const t = this;
    let n = String(t.file);
    const start = {
        line: 1,
        column: 1,
        offset: 0
    };
    const l = i(start);
    if ((n = n.replace(a, o)).charCodeAt(0) === 65279) {
        n = n.slice(1);
        l.column++;
        l.offset++;
    }
    e = {
        type: "root",
        children: t.tokenizeBlock(n, l),
        position: {
            start,
            end: t.eof || i(start)
        }
    };
    if (!t.options.position) {
        r(e, true);
    }
    return e;
};
var o = "\n";
var a = /\r\n|\r/g;
