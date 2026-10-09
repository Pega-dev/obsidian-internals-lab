import r from "./module-9677.js";
export default function(e, t, n) {
    const i = `&#x${e.toString(16).toUpperCase()}`;
    if (n && t && !/[\dA-Fa-f]/.test(r(t))) {
        return i;
    }
    return `${i};`;
};
