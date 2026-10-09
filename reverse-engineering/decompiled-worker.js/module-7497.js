import r from "./module-6658.js";
export default function(e, t) {
    return ((e)=>{
        return t;
        function t(t) {
            const n = t && o(t);
            if (n && hasOwnProperty.call(e, n)) {
                return e[n];
            }
            return null;
        }
    })(((e)=>{
        const t = {};
        if (!e || !e.type) {
            throw new Error("mdast-util-definitions expected node");
        }
        r(e, "definition", n);
        return t;
        function n(e) {
            const n = o(e.identifier);
            if (!hasOwnProperty.call(t, n)) {
                t[n] = e;
            }
        }
    })(e));
};
var hasOwnProperty = {}.hasOwnProperty;
function o(e) {
    return e.toUpperCase();
}
