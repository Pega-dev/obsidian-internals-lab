export default function(e, n) {
    let r;
    let i;
    let o;
    let s = -1;
    if (!this.options.gfm) {
        return s;
    }
    i = t.length;
    r = -1;
    while(++r < i){
        if (-1 !== (o = e.indexOf(t[r], n)) && (-1 === s || o < s)) {
            s = o;
        }
    }
    return s;
};
var t = [
    "www.",
    "http://",
    "https://"
];
