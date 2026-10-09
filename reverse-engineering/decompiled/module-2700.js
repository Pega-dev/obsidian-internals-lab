export default function(e, t, n, o) {
    const a = t && t.type;
    if (!a) {
        throw new Error(`Expected node, not \`${t}\``);
    }
    if (!hasOwnProperty.call(r, a)) {
        throw new Error(`Cannot compile unknown node \`${a}\``);
    }
    return r[a](e, t, n, o);
};
var hasOwnProperty = {}.hasOwnProperty;
var r = {};
r.root = require("./module-9795.js");
r.text = require("./module-8785.js");
r.element = require("./module-5684.js");
r.doctype = require("./module-326.js");
r.comment = require("./module-5393.js");
r.raw = require("./module-618.js");
