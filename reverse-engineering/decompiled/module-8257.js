export default function(e) {
    return n.test(typeof e === "number" ? String_fromCharCode(e) : e.charAt(0));
};
var String_fromCharCode = String.fromCharCode;
var n = /\w/;
