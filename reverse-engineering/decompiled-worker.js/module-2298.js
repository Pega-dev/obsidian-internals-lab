import r from "./module-7092.js";
import i from "./module-741.js";
function o(e) {
    return r(e) || i(e) || e === 43 || e === 45 || e === 46 || e === 95;
}
export default (function e(t, n) {
    let r;
    let i;
    if (!this.options.gfm) {
        return -1;
    }
    if (-1 === (r = t.indexOf("@", n))) {
        return -1;
    }
    if ((i = r) === n || !o(t.charCodeAt(i - 1))) {
        return e.call(this, t, r + 1);
    }
    while(i > n && o(t.charCodeAt(i - 1))){
        i--;
    }
    return i;
});
