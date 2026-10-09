import _i from "./module-1126.js";
let i;
i = _i;
export default (((Math_1)=>{
    const t = i;
    const t_lib = t.lib;
    const { WordArray, Hasher } = t_lib;
    const t_algo = t.algo;
    const s = [];
    const l = [];
    !(()=>{
        function t(t) {
            for(let n = Math_1.sqrt(t), i = 2; i <= n; i++){
                if (!(t % i)) {
                    return false;
                }
            }
            return true;
        }
        function n(e) {
            return 4294967296 * (e - (0 | e)) | 0;
        }
        let i = 2;
        for(let r = 0; r < 64;){
            if (t(i)) {
                if (r < 8) {
                    s[r] = n(Math_1.pow(i, 0.5));
                }
                l[r] = n(Math_1.pow(i, 1 / 3));
                r++;
            }
            i++;
        }
    })();
    const c = [];
    const u = t_algo.SHA256 = Hasher.extend({
        _doReset () {
            this._hash = new WordArray.init(s.slice(0));
        },
        _doProcessBlock (e, t) {
            const words = this._hash.words;
            let i = words[0];
            let r = words[1];
            let o = words[2];
            let a = words[3];
            let s = words[4];
            let u = words[5];
            let h = words[6];
            let p = words[7];
            for(let d = 0; d < 64; d++){
                if (d < 16) {
                    c[d] = 0 | e[t + d];
                } else {
                    const f = c[d - 15];
                    const v = (f << 25 | f >>> 7) ^ (f << 14 | f >>> 18) ^ f >>> 3;
                    const g = c[d - 2];
                    const m = (g << 15 | g >>> 17) ^ (g << 13 | g >>> 19) ^ g >>> 10;
                    c[d] = v + c[d - 7] + m + c[d - 16];
                }
                const y = i & r ^ i & o ^ r & o;
                const b = (i << 30 | i >>> 2) ^ (i << 19 | i >>> 13) ^ (i << 10 | i >>> 22);
                const w = p + ((s << 26 | s >>> 6) ^ (s << 21 | s >>> 11) ^ (s << 7 | s >>> 25)) + (s & u ^ ~s & h) + l[d] + c[d];
                p = h;
                h = u;
                u = s;
                s = a + w | 0;
                a = o;
                o = r;
                r = i;
                i = w + (b + y) | 0;
            }
            words[0] = words[0] + i | 0;
            words[1] = words[1] + r | 0;
            words[2] = words[2] + o | 0;
            words[3] = words[3] + a | 0;
            words[4] = words[4] + s | 0;
            words[5] = words[5] + u | 0;
            words[6] = words[6] + h | 0;
            words[7] = words[7] + p | 0;
        },
        _doFinalize () {
            const _data = this._data;
            const t_words = _data.words;
            const i = 8 * this._nDataBytes;
            const r = 8 * _data.sigBytes;
            t_words[r >>> 5] |= 128 << 24 - r % 32;
            t_words[14 + (r + 64 >>> 9 << 4)] = Math_1.floor(i / 4294967296);
            t_words[15 + (r + 64 >>> 9 << 4)] = i;
            _data.sigBytes = 4 * t_words.length;
            this._process();
            return this._hash;
        },
        clone () {
            const e = Hasher.clone.call(this);
            e._hash = this._hash.clone();
            return e;
        }
    });
    t.SHA256 = Hasher._createHelper(u);
    t.HmacSHA256 = Hasher._createHmacHelper(u);
})(Math), i.SHA256);
