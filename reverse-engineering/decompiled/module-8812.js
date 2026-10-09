import i from "./module-3632.js";
export default function(e, t) {
    const { footnoteById, footnoteOrder } = e;
    let identifier = 1;
    while(identifier in footnoteById){
        identifier++;
    }
    identifier = String(identifier);
    footnoteOrder.push(identifier);
    footnoteById[identifier] = {
        type: "footnoteDefinition",
        identifier,
        children: [
            {
                type: "paragraph",
                children: t.children
            }
        ],
        position: t.position
    };
    return i(e, {
        type: "footnoteReference",
        identifier,
        position: t.position
    });
};
