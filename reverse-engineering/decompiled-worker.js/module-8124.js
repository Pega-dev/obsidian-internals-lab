import r from "./module-6658.js";
function i(e) {
    delete e.position;
}
function o(e) {
    e.position = undefined;
}
export default function(e, t) {
    r(e, t ? i : o);
    return e;
};
