export default function(e, t, n, o) {
    const s = t && t.type;
    if (!s) {
        throw new Error(`Expected node, not \`${t}\``);
    }
    if (!hasOwnProperty.call(i, s)) {
        throw new Error(`Cannot compile unknown node \`${s}\``);
    }
    return i[s](e, t, n, o);
};
var hasOwnProperty = {}.hasOwnProperty;
var i = {};
i.root = require("./module-9795.js");
i.text = require("./module-8785.js");
i.element = require("./module-5684.js");
i.doctype = require("./module-326.js");
i.comment = require("./module-5393.js");
i.raw = require("./module-618.js");
