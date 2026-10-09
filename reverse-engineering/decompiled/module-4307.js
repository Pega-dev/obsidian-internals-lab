export default function(e, n) {
    let i;
    let r;
    let o;
    let a = -1;
    if (!this.options.gfm) {
        return a;
    }
    r = t.length;
    i = -1;
    while(++i < r){
        if (-1 !== (o = e.indexOf(t[i], n)) && (-1 === a || o < a)) {
            a = o;
        }
    }
    return a;
};
var t = [
    "www.",
    "http://",
    "https://"
];
