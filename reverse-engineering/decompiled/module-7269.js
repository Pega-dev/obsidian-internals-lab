function t(e) {
    let t;
    let n;
    return e.type !== "text" || !e.position || (t = e.position.start, n = e.position.end, t.line !== n.line || n.column - t.column === e.value.length);
}
function n(e, t) {
    e.value += t.value;
    return e;
}
function i(e, t) {
    if (this.options.commonmark || this.options.gfm) {
        return t;
    }
    e.children = e.children.concat(t.children);
    return e;
}
export default function(e) {
    return function(r, o) {
        let a;
        let s;
        let l;
        let c;
        let u;
        const h = this;
        const h_offset = h.offset;
        const d = [];
        const f = h[`${e}Methods`];
        const v = h[`${e}Tokenizers`];
        let o_line = o.line;
        let o_column = o.column;
        if (!r) {
            return d;
        }
        S.now = w;
        S.file = h.file;
        y("");
        while(r){
            a = -1;
            s = f.length;
            for(c = false; ++a < s && (!(l = v[f[a]]) || l.onlyAtStart && !h.atStart || l.notInList && h.inList || l.notInBlock && h.inBlock || l.notInLink && h.inLink || (u = r.length, l.apply(h, [
                S,
                r
            ]), !(c = u !== r.length))););
            if (!c) {
                h.file.fail(new Error("Infinite loop"), S.now());
            }
        }
        h.eof = w();
        return d;
        function y(e) {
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
            o_line in h_offset && (-1 !== t ? o_column += h_offset[o_line] : o_column <= h_offset[o_line] && (o_column = h_offset[o_line] + 1));
        }
        function b() {
            const e = [];
            let t = o_line + 1;
            return ()=>{
                for(const n = o_line + 1; t < n;){
                    e.push((h_offset[t] || 0) + 1);
                    t++;
                }
                return e;
            };
        }
        function w() {
            const e = {
                line: o_line,
                column: o_column
            };
            e.offset = h.toOffset(e);
            return e;
        }
        function k(e) {
            this.start = e;
            this.end = w();
        }
        function C(e) {
            if (r.slice(0, e.length) !== e) {
                h.file.fail(new Error("Incorrectly eaten value: please report this warning on https://git.io/vg5Ft"), w());
            }
        }
        function E() {
            const e = w();
            return t;
            function t(t, n) {
                const t_position = t.position;
                const r = t_position ? t_position.start : e;
                let o = [];
                let a = t_position && t_position.end.line;
                const e_line = e.line;
                t.position = new k(r);
                if (t_position && n && t_position.indent) {
                    o = t_position.indent;
                    if (a < e_line) {
                        while(++a < e_line){
                            o.push((h_offset[a] || 0) + 1);
                        }
                        o.push(e.column);
                    }
                    n = o.concat(n);
                }
                t.position.indent = n || [];
                return t;
            }
        }
        function M(e, r) {
            const o = r ? r.children : d;
            const a = o[o.length - 1];
            if (a && e.type === a.type && (e.type === "text" || e.type === "blockquote") && t(a) && t(e)) {
                e = (e.type === "text" ? n : i).call(h, a, e);
            }
            if (e !== a) {
                o.push(e);
            }
            return e;
        }
        function S(e) {
            let t = b();
            const n = E();
            const i = w();
            C(e);
            a.reset = s;
            s.test = l;
            a.test = l;
            r = r.slice(e.length);
            y(e);
            let h_atStart = h.atStart;
            if (h.atStart && e.length !== 0) {
                h.exitStart();
            }
            t = t();
            return a;
            function a(e, i) {
                return n(M(n(e), i), t);
            }
            function s() {
                const t = a(...arguments);
                o_line = i.line;
                o_column = i.column;
                r = e + r;
                h.atStart = h_atStart;
                return t;
            }
            function l() {
                const t = n({});
                o_line = i.line;
                o_column = i.column;
                r = e + r;
                return t.position;
            }
        }
    };
};
