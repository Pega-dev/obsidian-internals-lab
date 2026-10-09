import i from "./module-8707.js";
import r from "./module-7422.js";
import o from "./module-7274.js";
import a from "./module-3784.js";
import s from "./module-2700.js";
export default function(children, t) {
    const n = t || {};
    const quote = n.quote || l;
    const alternative = quote === l ? c : l;
    const n_quoteSmart = n.quoteSmart;
    const f = children && typeof children === "object" && "length" in children ? {
        type: "root",
        children
    } : children;
    if (quote !== l && quote !== c) {
        throw new Error(`Invalid quote \`${quote}\`, expected \`${c}\` or \`${l}\``);
    }
    n.allowDangerousHTML !== undefined && (u || (u = true, console.warn("Deprecation warning: `allowDangerousHTML` is a nonstandard option, use `allowDangerousHtml` instead")));
    return s({
        valid: n.allowParseErrors ? 0 : 1,
        safe: n.allowDangerousCharacters ? 0 : 1,
        schema: n.space === "svg" ? r : i,
        omit: n.omitOptionalTags && a,
        quote,
        alternative,
        smart: n_quoteSmart,
        unquoted: Boolean(n.preferUnquoted),
        tight: n.tightAttributes,
        upperDoctype: Boolean(n.upperDoctype),
        tightDoctype: Boolean(n.tightDoctype),
        bogusComments: Boolean(n.bogusComments),
        tightLists: n.tightCommaSeparatedLists,
        tightClose: n.tightSelfClosing,
        collapseEmpty: n.collapseEmptyAttributes,
        dangerous: n.allowDangerousHtml || n.allowDangerousHTML,
        voids: n.voids || o.concat(),
        entities: n.entities || {},
        close: n.closeSelfClosing,
        closeEmpty: n.closeEmptyElements
    }, f);
};
var l = '"';
var c = "'";
var u = false;
