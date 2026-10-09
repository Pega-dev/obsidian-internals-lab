import i from "./module-9677.js";
export default function(e, t, n) {
    const r = `&#x${e.toString(16).toUpperCase()}`;
    if (n && t && !/[\dA-Fa-f]/.test(i(t))) {
        return r;
    }
    return `${r};`;
};
