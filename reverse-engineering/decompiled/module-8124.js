import i from "./module-6658.js";
function r(e) {
    delete e.position;
}
function o(e) {
    e.position = undefined;
}
export default function(e, t) {
    i(e, t ? r : o);
    return e;
};
