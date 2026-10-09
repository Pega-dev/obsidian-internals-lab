function t(e) {
    let t;
    let n;
    return e.type !== "text" || !e.position || (t = e.position.start, n = e.position.end, t.line !== n.line || n.column - t.column === e.value.length);
}
function n(e, t) {
    e.value += t.value;
    return e;
}
function r(e, t) {
    if (this.options.commonmark || this.options.gfm) {
        return t;
    }
    e.children = e.children.concat(t.children);
    return e;
}
export default function(e) {
    return function(i, o) {
        let s;
        let a;
        let l;
        let c;
        let u;
        const f = this;
        const f_offset = f.offset;
        const p = [];
        const d = f[`${e}Methods`];
        const m = f[`${e}Tokenizers`];
        let o_line = o.line;
        let o_column = o.column;
        if (!i) {
            return p;
        }
        E.now = k;
        E.file = f.file;
        v("");
        while(i){
            s = -1;
            a = d.length;
            for(c = false; ++s < a && (!(l = m[d[s]]) || l.onlyAtStart && !f.atStart || l.notInList && f.inList || l.notInBlock && f.inBlock || l.notInLink && f.inLink || (u = i.length, l.apply(f, [
                E,
                i
            ]), !(c = u !== i.length))););
            if (!c) {
                f.file.fail(new Error("Infinite loop"), E.now());
            }
        }
        f.eof = k();
        return p;
        function v(e) {
            let t = -1;
            for(let n = e.indexOf("\n"); -1 !== n;){
                o_line++;
                t = n;
                n = e.indexOf("\n", n + 1);
            }
            if (-1 === t) {
                o_column += e.length;
            } else {
                o_column = e.length - t;
            }
            o_line in f_offset && (-1 !== t ? o_column += f_offset[o_line] : o_column <= f_offset[o_line] && (o_column = f_offset[o_line] + 1));
        }
        function b() {
            const e = [];
            let t = o_line + 1;
            return ()=>{
                for(const n = o_line + 1; t < n;){
                    e.push((f_offset[t] || 0) + 1);
                    t++;
                }
                return e;
            };
        }
        function k() {
            const e = {
                line: o_line,
                column: o_column
            };
            e.offset = f.toOffset(e);
            return e;
        }
        function w(e) {
            this.start = e;
            this.end = k();
        }
        function x(e) {
            if (i.slice(0, e.length) !== e) {
                f.file.fail(new Error("Incorrectly eaten value: please report this warning on https://git.io/vg5Ft"), k());
            }
        }
        function A() {
            const e = k();
            return t;
            function t(t, n) {
                const t_position = t.position;
                const i = t_position ? t_position.start : e;
                let o = [];
                let s = t_position && t_position.end.line;
                const e_line = e.line;
                t.position = new w(i);
                if (t_position && n && t_position.indent) {
                    o = t_position.indent;
                    if (s < e_line) {
                        while(++s < e_line){
                            o.push((f_offset[s] || 0) + 1);
                        }
                        o.push(e.column);
                    }
                    n = o.concat(n);
                }
                t.position.indent = n || [];
                return t;
            }
        }
        function S(e, i) {
            const o = i ? i.children : p;
            const s = o[o.length - 1];
            if (s && e.type === s.type && (e.type === "text" || e.type === "blockquote") && t(s) && t(e)) {
                e = (e.type === "text" ? n : r).call(f, s, e);
            }
            if (e !== s) {
                o.push(e);
            }
            return e;
        }
        function E(e) {
            let t = b();
            const n = A();
            const r = k();
            x(e);
            s.reset = a;
            a.test = l;
            s.test = l;
            i = i.slice(e.length);
            v(e);
            let f_atStart = f.atStart;
            if (f.atStart && e.length !== 0) {
                f.exitStart();
            }
            t = t();
            return s;
            function s(e, r) {
                return n(S(n(e), r), t);
            }
            function a() {
                const t = s(...arguments);
                o_line = r.line;
                o_column = r.column;
                i = e + i;
                f.atStart = f_atStart;
                return t;
            }
            function l() {
                const t = n({});
                o_line = r.line;
                o_column = r.column;
                i = e + i;
                return t.position;
            }
        }
    };
};
