import i from "./module-2472.js";
function r() {}
export default a;
r.prototype = Error.prototype;
a.prototype = new r;
const a_prototype = a.prototype;
function a(e, t, n) {
    let r;
    let o;
    let a;
    if (typeof t === "string") {
        n = t;
        t = null;
    }
    r = ((e)=>{
        let t;
        const n = [
            null,
            null
        ];
        typeof e === "string" && (-1 === (t = e.indexOf(":")) ? n[1] = e : (n[0] = e.slice(0, t), n[1] = e.slice(t + 1)));
        return n;
    })(n);
    o = i(t) || "1:1";
    a = {
        start: {
            line: null,
            column: null
        },
        end: {
            line: null,
            column: null
        }
    };
    if (t && t.position) {
        t = t.position;
    }
    t && (t.start ? (a = t, t = t.start) : a.start = t);
    if (e.stack) {
        this.stack = e.stack;
        e = e.message;
    }
    this.message = e;
    this.name = o;
    this.reason = e;
    this.line = t ? t.line : null;
    this.column = t ? t.column : null;
    this.location = a;
    this.source = r[0];
    this.ruleId = r[1];
}
a_prototype.file = "";
a_prototype.name = "";
a_prototype.reason = "";
a_prototype.message = "";
a_prototype.stack = "";
a_prototype.fatal = null;
a_prototype.column = null;
a_prototype.line = null;
