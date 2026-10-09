let i;
export default (i = i || ((Math_1, t)=>{
    let i;
    if (typeof window !== "undefined" && window.crypto) {
        i = window.crypto;
    }
    if (typeof self !== "undefined" && self.crypto) {
        i = self.crypto;
    }
    if (typeof globalThis !== "undefined" && globalThis.crypto) {
        i = globalThis.crypto;
    }
    if (!i && typeof window !== "undefined" && window.msCrypto) {
        i = window.msCrypto;
    }
    if (!i && global !== undefined && global.crypto) {
        i = global.crypto;
    }
    if (!i) {
        try {
            i = require("./module-3936.js");
        } catch (e) {}
    }
    const r = ()=>{
        if (i) {
            if (typeof i.getRandomValues === "function") {
                try {
                    return i.getRandomValues(new Uint32Array(1))[0];
                } catch (e) {}
            }
            if (typeof i.randomBytes === "function") {
                try {
                    return i.randomBytes(4).readInt32LE();
                } catch (e) {}
            }
        }
        throw new Error("Native crypto module could not be used to get secure random number.");
    };
    const o = Object.create || (()=>{
        function e() {}
        return (t)=>{
            let n;
            e.prototype = t;
            n = new e;
            e.prototype = null;
            return n;
        };
    })();
    const a = {};
    const s = a.lib = {};
    const l = s.Base = {
        extend (e) {
            const t = o(this);
            if (e) {
                t.mixIn(e);
            }
            if (!(t.hasOwnProperty("init") && this.init !== t.init)) {
                t.init = function() {
                    t.$super.init.apply(this, arguments);
                };
            }
            t.init.prototype = t;
            t.$super = this;
            return t;
        },
        create () {
            const e = this.extend();
            e.init(...arguments);
            return e;
        },
        init () {},
        mixIn (e) {
            for(const t in e){
                if (e.hasOwnProperty(t)) {
                    this[t] = e[t];
                }
            }
            if (e.hasOwnProperty("toString")) {
                this.toString = e.toString;
            }
        },
        clone () {
            return this.init.prototype.extend(this);
        }
    };
    var c = s.WordArray = l.extend({
        init (e, n) {
            e = this.words = e || [];
            this.sigBytes = n != t ? n : 4 * e.length;
        },
        toString (e) {
            return (e || h).stringify(this);
        },
        concat (e) {
            const words = this.words;
            const e_words = e.words;
            const sigBytes = this.sigBytes;
            const e_sigBytes = e.sigBytes;
            this.clamp();
            if (sigBytes % 4) {
                for(let o = 0; o < e_sigBytes; o++){
                    const a = e_words[o >>> 2] >>> 24 - o % 4 * 8 & 255;
                    words[sigBytes + o >>> 2] |= a << 24 - (sigBytes + o) % 4 * 8;
                }
            } else {
                for(let s = 0; s < e_sigBytes; s += 4){
                    words[sigBytes + s >>> 2] = e_words[s >>> 2];
                }
            }
            this.sigBytes += e_sigBytes;
            return this;
        },
        clamp () {
            const words = this.words;
            const sigBytes = this.sigBytes;
            words[sigBytes >>> 2] &= 4294967295 << 32 - sigBytes % 4 * 8;
            words.length = Math_1.ceil(sigBytes / 4);
        },
        clone () {
            const e = l.clone.call(this);
            e.words = this.words.slice(0);
            return e;
        },
        random (e) {
            const t = [];
            for(let n = 0; n < e; n += 4){
                t.push(r());
            }
            return new c.init(t, e);
        }
    });
    const u = a.enc = {};
    var h = u.Hex = {
        stringify (e) {
            const e_words = e.words;
            for(var n = e.sigBytes, i = [], r = 0; r < n; r++){
                const o = e_words[r >>> 2] >>> 24 - r % 4 * 8 & 255;
                i.push((o >>> 4).toString(16));
                i.push((15 & o).toString(16));
            }
            return i.join("");
        },
        parse (e) {
            for(var t = e.length, n = [], i = 0; i < t; i += 2){
                n[i >>> 3] |= parseInt(e.substr(i, 2), 16) << 24 - i % 8 * 4;
            }
            return new c.init(n, t / 2);
        }
    };
    const p = u.Latin1 = {
        stringify (e) {
            const e_words = e.words;
            for(var n = e.sigBytes, i = [], r = 0; r < n; r++){
                const o = e_words[r >>> 2] >>> 24 - r % 4 * 8 & 255;
                i.push(String.fromCharCode(o));
            }
            return i.join("");
        },
        parse (e) {
            for(var t = e.length, n = [], i = 0; i < t; i++){
                n[i >>> 2] |= (255 & e.charCodeAt(i)) << 24 - i % 4 * 8;
            }
            return new c.init(n, t);
        }
    };
    const d = u.Utf8 = {
        stringify (e) {
            try {
                return decodeURIComponent(escape(p.stringify(e)));
            } catch (e) {
                throw new Error("Malformed UTF-8 data");
            }
        },
        parse (e) {
            return p.parse(unescape(encodeURIComponent(e)));
        }
    };
    const f = s.BufferedBlockAlgorithm = l.extend({
        reset () {
            this._data = new c.init;
            this._nDataBytes = 0;
        },
        _append (e) {
            if (typeof e === "string") {
                e = d.parse(e);
            }
            this._data.concat(e);
            this._nDataBytes += e.sigBytes;
        },
        _process (t) {
            let n;
            const _data = this._data;
            const { words, sigBytes } = _data;
            const blockSize = this.blockSize;
            let s = sigBytes / (4 * blockSize);
            const l = (s = t ? Math_1.ceil(s) : Math_1.max((0 | s) - this._minBufferSize, 0)) * blockSize;
            const u = Math_1.min(4 * l, sigBytes);
            if (l) {
                for(let h = 0; h < l; h += blockSize){
                    this._doProcessBlock(words, h);
                }
                n = words.splice(0, l);
                _data.sigBytes -= u;
            }
            return new c.init(n, u);
        },
        clone () {
            const e = l.clone.call(this);
            e._data = this._data.clone();
            return e;
        },
        _minBufferSize: 0
    });
    s.Hasher = f.extend({
        cfg: l.extend(),
        init (e) {
            this.cfg = this.cfg.extend(e);
            this.reset();
        },
        reset () {
            f.reset.call(this);
            this._doReset();
        },
        update (e) {
            this._append(e);
            this._process();
            return this;
        },
        finalize (e) {
            if (e) {
                this._append(e);
            }
            return this._doFinalize();
        },
        blockSize: 16,
        _createHelper (e) {
            return (t, n)=>new e.init(n).finalize(t);
        },
        _createHmacHelper (e) {
            return (t, n)=>new v.HMAC.init(e, n).finalize(t);
        }
    });
    var v = a.algo = {};
    return a;
})(Math), i);
