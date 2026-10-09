import i from "./module-8593.js";
import r from "./module-7137.js";
import o from "./module-631.js";
export default function(e, t) {
    const n = e.upperDoctype ? s : a;
    const i = e.tightDoctype ? "" : " ";
    const { name, public: _public, system } = t;
    const u = [
        `<!${n}`
    ];
    if (name) {
        u.push(i, name);
        if (_public != null) {
            u.push(" public", i, l(e, _public));
        } else if (system != null) {
            u.push(" system");
        }
        if (system != null) {
            u.push(i, l(e, system));
        }
    }
    return `${u.join("")}>`;
};
var a = "doctype";
var s = a.toUpperCase();
function l(e, t) {
    const { quote, alternative } = e;
    const s = String(t);
    const l = r(s, quote) > r(s, alternative) ? alternative : quote;
    return l + o(s, i(e.entities, {
        subset: [
            "<",
            "&",
            l
        ]
    })) + l;
}
