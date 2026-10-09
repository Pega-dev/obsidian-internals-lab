const t = r("start");
const n = r("end");
function i(e) {
    return {
        start: t(e),
        end: n(e)
    };
}
function r(e) {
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
export default i;
i.start = t;
i.end = n;
