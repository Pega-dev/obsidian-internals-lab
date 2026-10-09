const t = i("start");
const n = i("end");
function r(e) {
    return {
        start: t(e),
        end: n(e)
    };
}
function i(e) {
    t.displayName = e;
    return t;
    function t(t) {
        const n = t && t.position && t.position[e] || {};
        return {
            line: n.line || null,
            column: n.column || null,
            offset: isNaN(n.offset) ? null : n.offset
        };
    }
}
export default r;
r.start = t;
r.end = n;
