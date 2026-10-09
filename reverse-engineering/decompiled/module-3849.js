import i from "./module-9650.js";
export default function(e, t) {
    let n;
    const r = t.value ? `${t.value}
` : "";
    const o = t.lang && t.lang.match(/^[^ \t]+(?=[ \t]|$)/);
    const a = {};
    if (o) {
        a.className = [
            `language-${o}`
        ];
    }
    n = e(t, "code", a, [
        i("text", r)
    ]);
    if (t.meta) {
        n.data = {
            meta: t.meta
        };
    }
    return e(t.position, "pre", [
        n
    ]);
};
