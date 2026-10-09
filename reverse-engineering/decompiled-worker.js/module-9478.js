import r from "./module-859.js";
import i from "./module-4571.js";
export default i;
i.prototype.message = function(e, t, n) {
    const i = new r(e, t, n);
    if (this.path) {
        i.name = `${this.path}:${i.name}`;
        i.file = this.path;
    }
    i.fatal = false;
    this.messages.push(i);
    return i;
};
i.prototype.info = function() {
    const e = this.message(...arguments);
    e.fatal = null;
    return e;
};
i.prototype.fail = function() {
    const e = this.message(...arguments);
    e.fatal = true;
    throw e;
};
