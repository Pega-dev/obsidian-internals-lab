import r from "./module-5125.js";
import i from "./module-396.js";
import o from "./module-7824.js";
export default function(e) {
    let t;
    let n;
    let s;
    let a;
    const { footnoteById, footnoteOrder } = e;
    const footnoteOrder_length = footnoteOrder.length;
    let f = -1;
    const h = [];
    while(++f < footnoteOrder_length){
        if (t = footnoteById[footnoteOrder[f].toUpperCase()]) {
            a = (s = t.children.concat())[s.length - 1];
            n = {
                type: "link",
                url: `#fnref-${t.identifier}`,
                data: {
                    hProperties: {
                        className: [
                            "footnote-backref"
                        ]
                    }
                },
                children: [
                    {
                        type: "text",
                        value: "↩"
                    }
                ]
            };
            if (!(a && a.type === "paragraph")) {
                a = {
                    type: "paragraph",
                    children: []
                };
                s.push(a);
            }
            a.children.push(n);
            h.push({
                type: "listItem",
                data: {
                    hProperties: {
                        id: `fn-${t.identifier}`
                    }
                },
                children: s,
                position: t.position
            });
        }
    }
    if (h.length === 0) {
        return null;
    }
    return e(null, "div", {
        className: [
            "footnotes"
        ]
    }, o([
        r(e),
        i(e, {
            type: "list",
            ordered: true,
            children: h
        })
    ], true));
};
