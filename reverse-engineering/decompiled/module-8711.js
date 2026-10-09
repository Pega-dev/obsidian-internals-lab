import i from "./module-9650.js";
export default function(e, t) {
    return e.augment(t, i("text", String(t.value).replace(/[ \t]*(\r?\n|\r)[ \t]*/g, "$1")));
};
