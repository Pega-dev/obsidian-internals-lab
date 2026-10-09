const hasOwnProperty = {}.hasOwnProperty;
function n(e) {
    if (!(e && typeof e === "object")) {
        e = {};
    }
    return `${r(e.line)}:${r(e.column)}`;
}
function i(e) {
    if (!(e && typeof e === "object")) {
        e = {};
    }
    return `${n(e.start)}-${n(e.end)}`;
}
function r(e) {
    if (e && typeof e === "number") {
        return e;
    }
    return 1;
}
export default function(e) {
    if (!e || typeof e !== "object") {
        return "";
    }
    if (hasOwnProperty.call(e, "position") || hasOwnProperty.call(e, "type")) {
        return i(e.position);
    }
    if (hasOwnProperty.call(e, "start") || hasOwnProperty.call(e, "end")) {
        return i(e);
    }
    if (hasOwnProperty.call(e, "line") || hasOwnProperty.call(e, "column")) {
        return n(e);
    }
    return "";
};
