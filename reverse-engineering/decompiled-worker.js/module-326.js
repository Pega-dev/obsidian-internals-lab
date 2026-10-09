import r from "./module-8593.js";
import i from "./module-7137.js";
import o from "./module-631.js";
export default function(e, t) {
    const n = e.upperDoctype ? a : s;
    const r = e.tightDoctype ? "" : " ";
    const { name, public: _public, system } = t;
    const u = [
        `<!${n}`
    ];
    if (name) {
        u.push(r, name);
        if (_public != null) {
            u.push(" public", r, l(e, _public));
        } else if (system != null) {
            u.push(" system");
        }
        if (system != null) {
            u.push(r, l(e, system));
        }
    }
    return `${u.join("")}>`;
};
var s = "doctype";
var a = s.toUpperCase();
function l(e, t) {
    const { quote, alternative } = e;
    const a = String(t);
    const l = i(a, quote) > i(a, alternative) ? alternative : quote;
    return l + o(a, r(e.entities, {
        subset: [
            "<",
            "&",
            l
        ]
    })) + l;
}
