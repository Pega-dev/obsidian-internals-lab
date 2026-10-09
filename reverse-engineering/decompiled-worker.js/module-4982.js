export default i;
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
const r = n.concat([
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
function i(e) {
    const i = e || {};
    if (i.commonmark) {
        return r;
    }
    if (i.gfm) {
        return n;
    }
    return t;
}
i.default = t;
i.gfm = n;
i.commonmark = r;
