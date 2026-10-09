import r from "./module-9677.js";
export default function(e, t, n) {
    const i = `&#${String(e)}`;
    if (n && t && !/\d/.test(r(t))) {
        return i;
    }
    return `${i};`;
};
