import r from "./module-9650.js";
export default function(e, t) {
    let n;
    const i = t.value ? `${t.value}
` : "";
    const o = t.lang && t.lang.match(/^[^ \t]+(?=[ \t]|$)/);
    const s = {};
    if (o) {
        s.className = [
            `language-${o}`
        ];
    }
    n = e(t, "code", s, [
        r("text", i)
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
