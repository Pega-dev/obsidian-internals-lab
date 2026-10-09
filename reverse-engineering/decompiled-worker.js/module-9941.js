import r from "./module-9650.js";
export default function(e, t) {
    if (e.dangerous) {
        return e.augment(t, r("raw", t.value));
    }
    return null;
};
