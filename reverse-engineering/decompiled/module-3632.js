import i from "./module-9650.js";
export default function(e, t) {
    const e_footnoteOrder = e.footnoteOrder;
    const r = String(t.identifier);
    if (-1 === e_footnoteOrder.indexOf(r)) {
        e_footnoteOrder.push(r);
    }
    return e(t.position, "sup", {
        id: `fnref-${r}`
    }, [
        e(t, "a", {
            href: `#fn-${r}`,
            className: [
                "footnote-ref"
            ]
        }, [
            i("text", t.label || r)
        ])
    ]);
};
