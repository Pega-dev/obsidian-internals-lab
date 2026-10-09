import r from "./module-9650.js";
export default function(e, t) {
    const n = t.value.replace(/\r?\n|\r/g, " ");
    return e(t, "code", [
        r("text", n)
    ]);
};
