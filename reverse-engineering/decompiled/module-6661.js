!((e)=>{
    let t;
    const n = "undefined";
    const i = n !== typeof Buffer && Buffer;
    const r = n !== typeof Uint8Array && Uint8Array;
    const o = n !== typeof ArrayBuffer && ArrayBuffer;
    const a = [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
    ];
    const s = Array.isArray || ((e)=>!!e && Object.prototype.toString.call(e) == "[object Array]");
    const l = 4294967296;
    function c(s, c, w) {
        const k = c ? 0 : 4;
        const C = c ? 4 : 0;
        const E = c ? 0 : 3;
        const M = c ? 1 : 2;
        const S = c ? 2 : 1;
        const x = c ? 3 : 0;
        const T = c ? g : y;
        const D = c ? m : b;
        const L_prototype = L.prototype;
        const P = `is${s}`;
        const I = `_${P}`;
        L_prototype.buffer = undefined;
        L_prototype.offset = 0;
        L_prototype[I] = true;
        L_prototype.toNumber = O;
        L_prototype.toString = function(e) {
            const buffer = this.buffer;
            const offset = this.offset;
            let i = R(buffer, offset + k);
            let r = R(buffer, offset + C);
            let o = "";
            const a = !w && 2147483648 & i;
            if (a) {
                i = ~i;
                r = l - r;
            }
            e = e || 10;
            while(true){
                const s = i % e * l + r;
                i = Math.floor(i / e);
                r = Math.floor(s / e);
                o = (s % e).toString(e) + o;
                if (!i && !r) {
                    break;
                }
            }
            if (a) {
                o = `-${o}`;
            }
            return o;
        };
        L_prototype.toJSON = O;
        L_prototype.toArray = u;
        if (i) {
            L_prototype.toBuffer = h;
        }
        if (r) {
            L_prototype.toArrayBuffer = p;
        }
        L[P] = (e)=>!(!e || !e[I]);
        e[s] = L;
        return L;
        function L(e, s, c, u) {
            if (this instanceof L) {
                return ((e, s, c, u, h)=>{
                    r && o && (s instanceof o && (s = new r(s)), u instanceof o && (u = new r(u)));
                    if (!(s || c || u || t)) {
                        return void (e.buffer = v(a, 0));
                    }
                    if (!d(s, c)) {
                        const p = t || Array;
                        h = c;
                        u = s;
                        c = 0;
                        s = t === i ? i.alloc(8) : new p(8);
                    }
                    e.buffer = s;
                    e.offset = c |= 0;
                    if (n === typeof u) {
                        return;
                    }
                    if (typeof u === "string") {
                        ((e, t, n, i)=>{
                            let r = 0;
                            const n_length = n.length;
                            let a = 0;
                            let s = 0;
                            n[0] === "-" && r++;
                            const c = r;
                            while(r < n_length){
                                const u = parseInt(n[r++], i);
                                if (!(u >= 0)) {
                                    break;
                                }
                                s = s * i + u;
                                a = a * i + Math.floor(s / l);
                                s %= l;
                            }
                            if (c) {
                                a = ~a;
                                if (s) {
                                    s = l - s;
                                } else {
                                    a++;
                                }
                            }
                            F(e, t + k, a);
                            F(e, t + C, s);
                        })(s, c, u, h || 10);
                    } else if (d(u, h)) {
                        f(s, c, u, h);
                    } else if (typeof h === "number") {
                        F(s, c + k, u);
                        F(s, c + C, h);
                    } else if (u > 0) {
                        T(s, c, u);
                    } else if (u < 0) {
                        D(s, c, u);
                    } else {
                        f(s, c, a, 0);
                    }
                })(this, e, s, c, u);
            }
            return new L(e, s, c, u);
        }
        function O() {
            const buffer = this.buffer;
            const offset = this.offset;
            let n = R(buffer, offset + k);
            const i = R(buffer, offset + C);
            if (!w) {
                n |= 0;
            }
            if (n) {
                return n * l + i;
            }
            return i;
        }
        function F(e, t, n) {
            e[t + x] = 255 & n;
            n >>= 8;
            e[t + S] = 255 & n;
            n >>= 8;
            e[t + M] = 255 & n;
            n >>= 8;
            e[t + E] = 255 & n;
        }
        function R(buffer, t) {
            return 16777216 * buffer[t + E] + (buffer[t + M] << 16) + (buffer[t + S] << 8) + buffer[t + x];
        }
    }
    function u(e) {
        const buffer = this.buffer;
        const offset = this.offset;
        t = null;
        if (e !== false && s(buffer)) {
            if (buffer.length === 8) {
                return buffer;
            }
            return buffer.slice(offset, offset + 8);
        }
        return v(buffer, offset);
    }
    function h(e) {
        const buffer = this.buffer;
        const offset = this.offset;
        t = i;
        if (e !== false && i.isBuffer(buffer)) {
            if (buffer.length === 8) {
                return buffer;
            }
            return buffer.slice(offset, offset + 8);
        }
        return i.from(p.call(this, e));
    }
    function p(e) {
        const buffer = this.buffer;
        const offset = this.offset;
        const n_buffer = buffer.buffer;
        t = r;
        if (e !== false && !buffer.offset && n_buffer instanceof o) {
            if (n_buffer.byteLength === 8) {
                return n_buffer;
            }
            return n_buffer.slice(offset, offset + 8);
        }
        const s = new r(8);
        f(s, 0, buffer, offset);
        return s.buffer;
    }
    function d(e, t) {
        const n = e && e.length;
        t |= 0;
        return n && t + 8 <= n && typeof e[t] !== "string";
    }
    function f(e, t, n, i) {
        t |= 0;
        i |= 0;
        for(let r = 0; r < 8; r++){
            e[t++] = 255 & n[i++];
        }
    }
    function v(e, t) {
        return Array.prototype.slice.call(e, t, t + 8);
    }
    function g(e, t, n) {
        for(let i = t + 8; i > t;){
            e[--i] = 255 & n;
            n /= 256;
        }
    }
    function m(e, t, n) {
        let i = t + 8;
        for(n++; i > t;){
            e[--i] = 255 & -n ^ 255;
            n /= 256;
        }
    }
    function y(e, t, n) {
        for(const i = t + 8; t < i;){
            e[t++] = 255 & n;
            n /= 256;
        }
    }
    function b(e, t, n) {
        const i = t + 8;
        for(n++; t < i;){
            e[t++] = 255 & -n ^ 255;
            n /= 256;
        }
    }
    c("Uint64BE", true, true);
    c("Int64BE", true, false);
    c("Uint64LE", false, true);
    c("Int64LE", false, false);
})(typeof exports.nodeName !== "string" ? exports : this || {});
