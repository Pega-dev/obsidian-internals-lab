import r from "./module-9650.js";
export default function(e, t) {
    const e_footnoteOrder = e.footnoteOrder;
    const i = String(t.identifier);
    if (-1 === e_footnoteOrder.indexOf(i)) {
        e_footnoteOrder.push(i);
    }
    return e(t.position, "sup", {
        id: `fnref-${i}`
    }, [
        e(t, "a", {
            href: `#fn-${i}`,
            className: [
                "footnote-ref"
            ]
        }, [
            r("text", t.label || i)
        ])
    ]);
};
