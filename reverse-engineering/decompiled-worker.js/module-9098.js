export default function(e) {
    let n;
    if (e && typeof e === "object" && e.type === "text") {
        n = e.value || "";
    } else {
        if (typeof e !== "string") {
            return false;
        }
        n = e;
    }
    return n.replace(t, "") === "";
};
var t = /[ \t\n\f\r]/g;
