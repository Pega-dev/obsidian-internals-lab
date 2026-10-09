import r from "./module-2472.js";
function i() {}
export default s;
i.prototype = Error.prototype;
s.prototype = new i;
const s_prototype = s.prototype;
function s(e, t, n) {
    let i;
    let o;
    let s;
    if (typeof t === "string") {
        n = t;
        t = null;
    }
    i = ((e)=>{
        let t;
        const n = [
            null,
            null
        ];
        typeof e === "string" && (-1 === (t = e.indexOf(":")) ? n[1] = e : (n[0] = e.slice(0, t), n[1] = e.slice(t + 1)));
        return n;
    })(n);
    o = r(t) || "1:1";
    s = {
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
    t && (t.start ? (s = t, t = t.start) : s.start = t);
    if (e.stack) {
        this.stack = e.stack;
        e = e.message;
    }
    this.message = e;
    this.name = o;
    this.reason = e;
    this.line = t ? t.line : null;
    this.column = t ? t.column : null;
    this.location = s;
    this.source = i[0];
    this.ruleId = i[1];
}
s_prototype.file = "";
s_prototype.name = "";
s_prototype.reason = "";
s_prototype.message = "";
s_prototype.stack = "";
s_prototype.fatal = null;
s_prototype.column = null;
s_prototype.line = null;
