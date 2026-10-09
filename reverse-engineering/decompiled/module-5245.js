import i from "./module-9677.js";
export default function(e, t, n) {
    const r = `&#${String(e)}`;
    if (n && t && !/\d/.test(i(t))) {
        return r;
    }
    return `${r};`;
};
