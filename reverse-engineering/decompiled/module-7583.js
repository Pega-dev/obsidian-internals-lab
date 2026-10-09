import i from "./module-5125.js";
import r from "./module-396.js";
import o from "./module-7824.js";
export default function(e) {
    let t;
    let n;
    let a;
    let s;
    const { footnoteById, footnoteOrder } = e;
    const footnoteOrder_length = footnoteOrder.length;
    let h = -1;
    const p = [];
    while(++h < footnoteOrder_length){
        if (t = footnoteById[footnoteOrder[h].toUpperCase()]) {
            s = (a = t.children.concat())[a.length - 1];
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
            if (!(s && s.type === "paragraph")) {
                s = {
                    type: "paragraph",
                    children: []
                };
                a.push(s);
            }
            s.children.push(n);
            p.push({
                type: "listItem",
                data: {
                    hProperties: {
                        id: `fn-${t.identifier}`
                    }
                },
                children: a,
                position: t.position
            });
        }
    }
    if (p.length === 0) {
        return null;
    }
    return e(null, "div", {
        className: [
            "footnotes"
        ]
    }, o([
        i(e),
        r(e, {
            type: "list",
            ordered: true,
            children: p
        })
    ], true));
};
