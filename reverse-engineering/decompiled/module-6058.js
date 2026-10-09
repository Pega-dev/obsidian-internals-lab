export default function(e) {
    let o;
    let a = 0;
    let indent = 0;
    let l = e.charAt(a);
    const stops = {};
    let u = 0;
    while(l === t || l === n){
        indent += o = l === t ? r : i;
        if (o > 1) {
            indent = Math.floor(indent / o) * o;
        }
        while(u < indent){
            stops[++u] = a;
        }
        l = e.charAt(++a);
    }
    return {
        indent,
        stops
    };
};
var t = "\t";
var n = " ";
var i = 1;
var r = 4;
