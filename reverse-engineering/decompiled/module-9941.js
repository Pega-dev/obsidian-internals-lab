import i from "./module-9650.js";
export default function(e, t) {
    if (e.dangerous) {
        return e.augment(t, i("raw", t.value));
    }
    return null;
};
