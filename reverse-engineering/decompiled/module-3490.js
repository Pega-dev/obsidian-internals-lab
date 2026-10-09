import _i from "./module-1126.js";
let i;
let r;
let o;
let a;
i = _i;
export default (o = (r = i).lib.Base, a = r.enc.Utf8, void (r.algo.HMAC = o.extend({
    init (e, t) {
        e = this._hasher = new e.init;
        if (typeof t === "string") {
            t = a.parse(t);
        }
        const e_blockSize = e.blockSize;
        const i = 4 * e_blockSize;
        if (t.sigBytes > i) {
            t = e.finalize(t);
        }
        t.clamp();
        const r = this._oKey = t.clone();
        const o = this._iKey = t.clone();
        const r_words = r.words;
        const o_words = o.words;
        for(let c = 0; c < e_blockSize; c++){
            r_words[c] ^= 1549556828;
            o_words[c] ^= 909522486;
        }
        r.sigBytes = o.sigBytes = i;
        this.reset();
    },
    reset () {
        const _hasher = this._hasher;
        _hasher.reset();
        _hasher.update(this._iKey);
    },
    update (e) {
        this._hasher.update(e);
        return this;
    },
    finalize (e) {
        const _hasher = this._hasher;
        const n = _hasher.finalize(e);
        _hasher.reset();
        return _hasher.finalize(this._oKey.clone().concat(n));
    }
})));
