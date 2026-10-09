export default n;
const n_prototype = n.prototype;
function n(e, t, n) {
    this.property = e;
    this.normal = t;
    if (n) {
        this.space = n;
    }
}
n_prototype.space = null;
n_prototype.normal = {};
n_prototype.property = {};
