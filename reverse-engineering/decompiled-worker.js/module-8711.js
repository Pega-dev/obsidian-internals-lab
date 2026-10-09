import r from "./module-9650.js";
export default function(e, t) {
    return e.augment(t, r("text", String(t.value).replace(/[ \t]*(\r?\n|\r)[ \t]*/g, "$1")));
};
