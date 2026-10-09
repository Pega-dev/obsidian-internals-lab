import i from "./module-7092.js";
import r from "./module-741.js";
function o(e) {
    return i(e) || r(e) || e === 43 || e === 45 || e === 46 || e === 95;
}
export default (function e(t, n) {
    let i;
    let r;
    if (!this.options.gfm) {
        return -1;
    }
    if (-1 === (i = t.indexOf("@", n))) {
        return -1;
    }
    if ((r = i) === n || !o(t.charCodeAt(r - 1))) {
        return e.call(this, t, i + 1);
    }
    while(r > n && o(t.charCodeAt(r - 1))){
        r--;
    }
    return r;
});
