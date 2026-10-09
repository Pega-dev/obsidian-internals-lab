export default r;
const t = [
    "\\",
    "`",
    "*",
    "{",
    "}",
    "[",
    "]",
    "(",
    ")",
    "#",
    "+",
    "-",
    ".",
    "!",
    "_",
    ">"
];
const n = t.concat([
    "~",
    "|"
]);
const i = n.concat([
    "\n",
    '"',
    "$",
    "%",
    "&",
    "'",
    ",",
    "/",
    ":",
    ";",
    "<",
    "=",
    "?",
    "@",
    "^"
]);
function r(e) {
    const r = e || {};
    if (r.commonmark) {
        return i;
    }
    if (r.gfm) {
        return n;
    }
    return t;
}
r.default = t;
r.gfm = n;
r.commonmark = i;
