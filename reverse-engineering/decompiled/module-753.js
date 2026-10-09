export default function(e, t) {
    let n = e.indexOf("\n", t);
    while(n > t && e.charAt(n - 1) === " "){
        n--;
    }
    return n;
};
