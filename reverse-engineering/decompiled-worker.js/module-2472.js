const hasOwnProperty = {}.hasOwnProperty;
function n(e) {
    if (!(e && typeof e === "object")) {
        e = {};
    }
    return `${i(e.line)}:${i(e.column)}`;
}
function r(e) {
    if (!(e && typeof e === "object")) {
        e = {};
    }
    return `${n(e.start)}-${n(e.end)}`;
}
function i(e) {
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
        return r(e.position);
    }
    if (hasOwnProperty.call(e, "start") || hasOwnProperty.call(e, "end")) {
        return r(e);
    }
    if (hasOwnProperty.call(e, "line") || hasOwnProperty.call(e, "column")) {
        return n(e);
    }
    return "";
};
