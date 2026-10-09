export default function(e) {
    let o;
    let s = 0;
    let indent = 0;
    let l = e.charAt(s);
    const stops = {};
    let u = 0;
    while(l === t || l === n){
        indent += o = l === t ? i : r;
        if (o > 1) {
            indent = Math.floor(indent / o) * o;
        }
        while(u < indent){
            stops[++u] = s;
        }
        l = e.charAt(++s);
    }
    return {
        indent,
        stops
    };
};
var t = "\t";
var n = " ";
var r = 1;
var i = 4;
