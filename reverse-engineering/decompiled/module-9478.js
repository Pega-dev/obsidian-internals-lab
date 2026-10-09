import i from "./module-859.js";
import r from "./module-4571.js";
export default r;
r.prototype.message = function(e, t, n) {
    const r = new i(e, t, n);
    if (this.path) {
        r.name = `${this.path}:${r.name}`;
        r.file = this.path;
    }
    r.fatal = false;
    this.messages.push(r);
    return r;
};
r.prototype.info = function() {
    const e = this.message(...arguments);
    e.fatal = null;
    return e;
};
r.prototype.fail = function() {
    const e = this.message(...arguments);
    e.fatal = true;
    throw e;
};
