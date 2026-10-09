import { fromByteArray, toByteArray } from "./module-5350.js";
import { read, write } from "./module-7947.js";
const o = typeof Symbol === "function" && typeof Symbol.for === "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
export const SlowBuffer = function(e) {
    if (+e != e) {
        e = 0;
    }
    return Buffer.alloc(+e);
};
export const INSPECT_MAX_BYTES = 50;
export const kMaxLength = 2147483647;
function s(e) {
    if (e > kMaxLength) {
        throw new RangeError(`The value "${e}" is invalid for option "size"`);
    }
    const t = new Uint8Array(e);
    Object.setPrototypeOf(t, Buffer.prototype);
    return t;
}
export function Buffer(e, t, n) {
    if (typeof e === "number") {
        if (typeof t === "string") {
            throw new TypeError('The "string" argument must be of type string. Received type number');
        }
        return h(e);
    }
    return c(e, t, n);
}
function c(e, t, n) {
    if (typeof e === "string") {
        return ((e, t)=>{
            if (!(typeof t === "string" && t !== "")) {
                t = "utf8";
            }
            if (!Buffer.isEncoding(t)) {
                throw new TypeError(`Unknown encoding: ${t}`);
            }
            const n = 0 | v(e, t);
            let i = s(n);
            const r = i.write(e, t);
            if (r !== n) {
                i = i.slice(0, r);
            }
            return i;
        })(e, t);
    }
    if (ArrayBuffer.isView(e)) {
        return ((e)=>{
            if (X(e, Uint8Array)) {
                const t = new Uint8Array(e);
                return d(t.buffer, t.byteOffset, t.byteLength);
            }
            return p(e);
        })(e);
    }
    if (e == null) {
        throw new TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type ${typeof e}`);
    }
    if (X(e, ArrayBuffer) || e && X(e.buffer, ArrayBuffer)) {
        return d(e, t, n);
    }
    if (typeof SharedArrayBuffer !== "undefined" && (X(e, SharedArrayBuffer) || e && X(e.buffer, SharedArrayBuffer))) {
        return d(e, t, n);
    }
    if (typeof e === "number") {
        throw new TypeError('The "value" argument must not be of type number. Received type number');
    }
    const i = e.valueOf && e.valueOf();
    if (i != null && i !== e) {
        return Buffer.from(i, t, n);
    }
    const r = ((e)=>{
        if (Buffer.isBuffer(e)) {
            const t = 0 | f(e.length);
            const n = s(t);
            if (!(n.length === 0)) {
                e.copy(n, 0, 0, t);
            }
            return n;
        }
        if (e.length !== undefined) {
            if (typeof e.length !== "number" || Q(e.length)) {
                return s(0);
            }
            return p(e);
        }
        if (e.type === "Buffer" && Array.isArray(e.data)) {
            return p(e.data);
        }
    })(e);
    if (r) {
        return r;
    }
    if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof e[Symbol.toPrimitive] === "function") {
        return Buffer.from(e[Symbol.toPrimitive]("string"), t, n);
    }
    throw new TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type ${typeof e}`);
}
function u(e) {
    if (typeof e !== "number") {
        throw new TypeError('"size" argument must be of type number');
    }
    if (e < 0) {
        throw new RangeError(`The value "${e}" is invalid for option "size"`);
    }
}
function h(e) {
    u(e);
    return s(e < 0 ? 0 : 0 | f(e));
}
function p(e) {
    const t = e.length < 0 ? 0 : 0 | f(e.length);
    const n = s(t);
    for(let i = 0; i < t; i += 1){
        n[i] = 255 & e[i];
    }
    return n;
}
function d(e, t, n) {
    if (t < 0 || e.byteLength < t) {
        throw new RangeError('"offset" is outside of buffer bounds');
    }
    if (e.byteLength < t + (n || 0)) {
        throw new RangeError('"length" is outside of buffer bounds');
    }
    let i;
    i = t === undefined && n === undefined ? new Uint8Array(e) : n === undefined ? new Uint8Array(e, t) : new Uint8Array(e, t, n);
    Object.setPrototypeOf(i, Buffer.prototype);
    return i;
}
function f(e) {
    if (e >= kMaxLength) {
        throw new RangeError(`Attempt to allocate Buffer larger than maximum size: 0x${kMaxLength.toString(16)} bytes`);
    }
    return 0 | e;
}
function v(e, t) {
    if (Buffer.isBuffer(e)) {
        return e.length;
    }
    if (ArrayBuffer.isView(e) || X(e, ArrayBuffer)) {
        return e.byteLength;
    }
    if (typeof e !== "string") {
        throw new TypeError(`The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ${typeof e}`);
    }
    const e_length = e.length;
    const i = arguments.length > 2 && arguments[2] === true;
    if (!i && e_length === 0) {
        return 0;
    }
    let r = false;
    while(true){
        switch(t){
            case "ascii":
            case "latin1":
            case "binary":
                return e_length;
            case "utf8":
            case "utf-8":
                return G(e).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
                return 2 * e_length;
            case "hex":
                return e_length >>> 1;
            case "base64":
                return K(e).length;
            default:
                if (r) {
                    if (i) {
                        return -1;
                    }
                    return G(e).length;
                }
                t = `${t}`.toLowerCase();
                r = true;
        }
    }
}
function g(e, t, n) {
    let i = false;
    if (t === undefined || t < 0) {
        t = 0;
    }
    if (t > this.length) {
        return "";
    }
    if (n === undefined || n > this.length) {
        n = this.length;
    }
    if (n <= 0) {
        return "";
    }
    if ((n >>>= 0) <= (t >>>= 0)) {
        return "";
    }
    for(e || (e = "utf8");;){
        switch(e){
            case "hex":
                return P(this, t, n);
            case "utf8":
            case "utf-8":
                return x(this, t, n);
            case "ascii":
                return D(this, t, n);
            case "latin1":
            case "binary":
                return A(this, t, n);
            case "base64":
                return S(this, t, n);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
                return I(this, t, n);
            default:
                if (i) {
                    throw new TypeError(`Unknown encoding: ${e}`);
                }
                e = `${e}`.toLowerCase();
                i = true;
        }
    }
}
function m(e, t, n) {
    const i = e[t];
    e[t] = e[n];
    e[n] = i;
}
function y(e, t, n, i, r) {
    if (e.length === 0) {
        return -1;
    }
    if (typeof n === "string") {
        i = n;
        n = 0;
    } else if (n > 2147483647) {
        n = 2147483647;
    } else if (n < -2147483648) {
        n = -2147483648;
    }
    if (Q(n = +n)) {
        n = r ? 0 : e.length - 1;
    }
    if (n < 0) {
        n = e.length + n;
    }
    if (n >= e.length) {
        if (r) {
            return -1;
        }
        n = e.length - 1;
    } else if (n < 0) {
        if (!r) {
            return -1;
        }
        n = 0;
    }
    if (typeof t === "string") {
        t = Buffer.from(t, i);
    }
    if (Buffer.isBuffer(t)) {
        if (t.length === 0) {
            return -1;
        }
        return b(e, t, n, i, r);
    }
    if (typeof t === "number") {
        t &= 255;
        if (typeof Uint8Array.prototype.indexOf === "function") {
            if (r) {
                return Uint8Array.prototype.indexOf.call(e, t, n);
            }
            return Uint8Array.prototype.lastIndexOf.call(e, t, n);
        }
        return b(e, [
            t
        ], n, i, r);
    }
    throw new TypeError("val must be string, number or Buffer");
}
function b(e, t, n, i, r) {
    let o;
    let a = 1;
    let e_length = e.length;
    let t_length = t.length;
    if (i !== undefined && ((i = String(i).toLowerCase()) === "ucs2" || i === "ucs-2" || i === "utf16le" || i === "utf-16le")) {
        if (e.length < 2 || t.length < 2) {
            return -1;
        }
        a = 2;
        e_length /= 2;
        t_length /= 2;
        n /= 2;
    }
    function c(e, t) {
        if (a === 1) {
            return e[t];
        }
        return e.readUInt16BE(t * a);
    }
    if (r) {
        let i = -1;
        for(o = n; o < e_length; o++){
            if (c(e, o) === c(t, -1 === i ? 0 : o - i)) {
                if (-1 === i) {
                    i = o;
                }
                if (o - i + 1 === t_length) {
                    return i * a;
                }
            } else {
                if (-1 !== i) {
                    o -= o - i;
                }
                i = -1;
            }
        }
    } else {
        if (n + t_length > e_length) {
            n = e_length - t_length;
        }
        for(o = n; o >= 0; o--){
            let n = true;
            for(let i = 0; i < t_length; i++){
                if (c(e, o + i) !== c(t, i)) {
                    n = false;
                    break;
                }
            }
            if (n) {
                return o;
            }
        }
    }
    return -1;
}
function w(e, t, n, i) {
    n = Number(n) || 0;
    const r = e.length - n;
    if (i) {
        if ((i = Number(i)) > r) {
            i = r;
        }
    } else {
        i = r;
    }
    const t_length = t.length;
    let a;
    if (i > t_length / 2) {
        i = t_length / 2;
    }
    for(a = 0; a < i; ++a){
        const i = parseInt(t.substr(2 * a, 2), 16);
        if (Q(i)) {
            return a;
        }
        e[n + a] = i;
    }
    return a;
}
function k(e, t, n, i) {
    return Y(G(t, e.length - n), e, n, i);
}
function C(e, t, n, i) {
    return Y(((e)=>{
        const t = [];
        for(let n = 0; n < e.length; ++n){
            t.push(255 & e.charCodeAt(n));
        }
        return t;
    })(t), e, n, i);
}
function E(e, t, n, i) {
    return Y(K(t), e, n, i);
}
function M(e, t, n, i) {
    return Y(((e, t)=>{
        let n;
        let i;
        let r;
        const o = [];
        for(let a = 0; a < e.length && !((t -= 2) < 0); ++a){
            n = e.charCodeAt(a);
            i = n >> 8;
            r = n % 256;
            o.push(r);
            o.push(i);
        }
        return o;
    })(t, e.length - n), e, n, i);
}
function S(e, t, n) {
    if (t === 0 && n === e.length) {
        return fromByteArray(e);
    }
    return fromByteArray(e.slice(t, n));
}
function x(e, t, n) {
    n = Math.min(e.length, n);
    const i = [];
    let r = t;
    while(r < n){
        const t = e[r];
        let o = null;
        let a = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
        if (r + a <= n) {
            let n;
            let i;
            let s;
            let l;
            switch(a){
                case 1:
                    if (t < 128) {
                        o = t;
                    }
                    break;
                case 2:
                    n = e[r + 1];
                    if ((192 & n) == 128) {
                        l = (31 & t) << 6 | 63 & n;
                        if (l > 127) {
                            o = l;
                        }
                    }
                    break;
                case 3:
                    n = e[r + 1];
                    i = e[r + 2];
                    if ((192 & n) == 128 && (192 & i) == 128) {
                        l = (15 & t) << 12 | (63 & n) << 6 | 63 & i;
                        if (l > 2047 && (l < 55296 || l > 57343)) {
                            o = l;
                        }
                    }
                    break;
                case 4:
                    n = e[r + 1];
                    i = e[r + 2];
                    s = e[r + 3];
                    if ((192 & n) == 128 && (192 & i) == 128 && (192 & s) == 128) {
                        l = (15 & t) << 18 | (63 & n) << 12 | (63 & i) << 6 | 63 & s;
                        if (l > 65535 && l < 1114112) {
                            o = l;
                        }
                    }
            }
        }
        if (o === null) {
            o = 65533;
            a = 1;
        } else if (o > 65535) {
            o -= 65536;
            i.push(o >>> 10 & 1023 | 55296);
            o = 56320 | 1023 & o;
        }
        i.push(o);
        r += a;
    }
    return ((e)=>{
        const e_length = e.length;
        if (e_length <= T) {
            return String.fromCharCode(...e);
        }
        let n = "";
        let i = 0;
        while(i < e_length){
            n += String.fromCharCode(...e.slice(i, i += T));
        }
        return n;
    })(i);
}
Buffer.TYPED_ARRAY_SUPPORT = (()=>{
    try {
        const e = new Uint8Array(1);
        const t = {
            foo () {
                return 42;
            }
        };
        Object.setPrototypeOf(t, Uint8Array.prototype);
        Object.setPrototypeOf(e, t);
        return e.foo() === 42;
    } catch (e) {
        return false;
    }
})();
if (!(Buffer.TYPED_ARRAY_SUPPORT || typeof console === "undefined" || typeof console.error !== "function")) {
    console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
}
Object.defineProperty(Buffer.prototype, "parent", {
    enumerable: true,
    get () {
        if (Buffer.isBuffer(this)) {
            return this.buffer;
        }
    }
});
Object.defineProperty(Buffer.prototype, "offset", {
    enumerable: true,
    get () {
        if (Buffer.isBuffer(this)) {
            return this.byteOffset;
        }
    }
});
Buffer.poolSize = 8192;
Buffer.from = (e, t, n)=>c(e, t, n);
Object.setPrototypeOf(Buffer.prototype, Uint8Array.prototype);
Object.setPrototypeOf(Buffer, Uint8Array);
Buffer.alloc = (e, t, n)=>((e, t, n)=>{
        u(e);
        if (e <= 0) {
            return s(e);
        }
        if (t !== undefined) {
            if (typeof n === "string") {
                return s(e).fill(t, n);
            }
            return s(e).fill(t);
        }
        return s(e);
    })(e, t, n);
Buffer.allocUnsafe = (e)=>h(e);
Buffer.allocUnsafeSlow = (e)=>h(e);
Buffer.isBuffer = (e)=>e != null && e._isBuffer === true && e !== Buffer.prototype;
Buffer.compare = (e, t)=>{
    if (X(e, Uint8Array)) {
        e = Buffer.from(e, e.offset, e.byteLength);
    }
    if (X(t, Uint8Array)) {
        t = Buffer.from(t, t.offset, t.byteLength);
    }
    if (!Buffer.isBuffer(e) || !Buffer.isBuffer(t)) {
        throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    }
    if (e === t) {
        return 0;
    }
    let e_length = e.length;
    let t_length = t.length;
    for(let r = 0, o = Math.min(e_length, t_length); r < o; ++r){
        if (e[r] !== t[r]) {
            e_length = e[r];
            t_length = t[r];
            break;
        }
    }
    if (e_length < t_length) {
        return -1;
    }
    if (t_length < e_length) {
        return 1;
    }
    return 0;
};
Buffer.isEncoding = (e)=>{
    switch(String(e).toLowerCase()){
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
            return true;
        default:
            return false;
    }
};
Buffer.concat = (e, t)=>{
    if (!Array.isArray(e)) {
        throw new TypeError('"list" argument must be an Array of Buffers');
    }
    if (e.length === 0) {
        return Buffer.alloc(0);
    }
    let n;
    if (t === undefined) {
        t = 0;
        for(n = 0; n < e.length; ++n){
            t += e[n].length;
        }
    }
    const i = Buffer.allocUnsafe(t);
    let r = 0;
    for(n = 0; n < e.length; ++n){
        let t = e[n];
        if (X(t, Uint8Array)) {
            if (r + t.length > i.length) {
                if (!Buffer.isBuffer(t)) {
                    t = Buffer.from(t);
                }
                t.copy(i, r);
            } else {
                Uint8Array.prototype.set.call(i, t, r);
            }
        } else {
            if (!Buffer.isBuffer(t)) {
                throw new TypeError('"list" argument must be an Array of Buffers');
            }
            t.copy(i, r);
        }
        r += t.length;
    }
    return i;
};
Buffer.byteLength = v;
Buffer.prototype._isBuffer = true;
Buffer.prototype.swap16 = function() {
    const length = this.length;
    if (length % 2 != 0) {
        throw new RangeError("Buffer size must be a multiple of 16-bits");
    }
    for(let t = 0; t < length; t += 2){
        m(this, t, t + 1);
    }
    return this;
};
Buffer.prototype.swap32 = function() {
    const length = this.length;
    if (length % 4 != 0) {
        throw new RangeError("Buffer size must be a multiple of 32-bits");
    }
    for(let t = 0; t < length; t += 4){
        m(this, t, t + 3);
        m(this, t + 1, t + 2);
    }
    return this;
};
Buffer.prototype.swap64 = function() {
    const length = this.length;
    if (length % 8 != 0) {
        throw new RangeError("Buffer size must be a multiple of 64-bits");
    }
    for(let t = 0; t < length; t += 8){
        m(this, t, t + 7);
        m(this, t + 1, t + 6);
        m(this, t + 2, t + 5);
        m(this, t + 3, t + 4);
    }
    return this;
};
Buffer.prototype.toString = function() {
    const length = this.length;
    if (length === 0) {
        return "";
    }
    if (arguments.length === 0) {
        return x(this, 0, length);
    }
    return g.apply(this, arguments);
};
Buffer.prototype.toLocaleString = Buffer.prototype.toString;
Buffer.prototype.equals = function(e) {
    if (!Buffer.isBuffer(e)) {
        throw new TypeError("Argument must be a Buffer");
    }
    return this === e || Buffer.compare(this, e) === 0;
};
Buffer.prototype.inspect = function() {
    let e = "";
    const n = INSPECT_MAX_BYTES;
    e = this.toString("hex", 0, n).replace(/(.{2})/g, "$1 ").trim();
    if (this.length > n) {
        e += " ... ";
    }
    return `<Buffer ${e}>`;
};
if (o) {
    Buffer.prototype[o] = Buffer.prototype.inspect;
}
Buffer.prototype.compare = function(e, t = 0, n, i = 0, r) {
    if (X(e, Uint8Array)) {
        e = Buffer.from(e, e.offset, e.byteLength);
    }
    if (!Buffer.isBuffer(e)) {
        throw new TypeError(`The "target" argument must be one of type Buffer or Uint8Array. Received type ${typeof e}`);
    }
    if (n === undefined) {
        n = e ? e.length : 0;
    }
    if (r === undefined) {
        r = this.length;
    }
    if (t < 0 || n > e.length || i < 0 || r > this.length) {
        throw new RangeError("out of range index");
    }
    if (i >= r && t >= n) {
        return 0;
    }
    if (i >= r) {
        return -1;
    }
    if (t >= n) {
        return 1;
    }
    if (this === e) {
        return 0;
    }
    let o = (r >>>= 0) - (i >>>= 0);
    let a = (n >>>= 0) - (t >>>= 0);
    const s = Math.min(o, a);
    const c = this.slice(i, r);
    const u = e.slice(t, n);
    for(let e = 0; e < s; ++e){
        if (c[e] !== u[e]) {
            o = c[e];
            a = u[e];
            break;
        }
    }
    if (o < a) {
        return -1;
    }
    if (a < o) {
        return 1;
    }
    return 0;
};
Buffer.prototype.includes = function(e, t, n) {
    return -1 !== this.indexOf(e, t, n);
};
Buffer.prototype.indexOf = function(e, t, n) {
    return y(this, e, t, n, true);
};
Buffer.prototype.lastIndexOf = function(e, t, n) {
    return y(this, e, t, n, false);
};
Buffer.prototype.write = function(e, t, n, i) {
    if (t === undefined) {
        i = "utf8";
        n = this.length;
        t = 0;
    } else if (n === undefined && typeof t === "string") {
        i = t;
        n = this.length;
        t = 0;
    } else {
        if (!isFinite(t)) {
            throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        }
        t >>>= 0;
        if (isFinite(n)) {
            n >>>= 0;
            if (i === undefined) {
                i = "utf8";
            }
        } else {
            i = n;
            n = undefined;
        }
    }
    const r = this.length - t;
    if (n === undefined || n > r) {
        n = r;
    }
    if (e.length > 0 && (n < 0 || t < 0) || t > this.length) {
        throw new RangeError("Attempt to write outside buffer bounds");
    }
    if (!i) {
        i = "utf8";
    }
    let o = false;
    while(true){
        switch(i){
            case "hex":
                return w(this, e, t, n);
            case "utf8":
            case "utf-8":
                return k(this, e, t, n);
            case "ascii":
            case "latin1":
            case "binary":
                return C(this, e, t, n);
            case "base64":
                return E(this, e, t, n);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
                return M(this, e, t, n);
            default:
                if (o) {
                    throw new TypeError(`Unknown encoding: ${i}`);
                }
                i = `${i}`.toLowerCase();
                o = true;
        }
    }
};
Buffer.prototype.toJSON = function() {
    return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
    };
};
const T = 4096;
function D(e, t, n) {
    let i = "";
    n = Math.min(e.length, n);
    for(let r = t; r < n; ++r){
        i += String.fromCharCode(127 & e[r]);
    }
    return i;
}
function A(e, t, n) {
    let i = "";
    n = Math.min(e.length, n);
    for(let r = t; r < n; ++r){
        i += String.fromCharCode(e[r]);
    }
    return i;
}
function P(e, t, n) {
    const e_length = e.length;
    if (!t || t < 0) {
        t = 0;
    }
    if (!n || n < 0 || n > e_length) {
        n = e_length;
    }
    let r = "";
    for(let i = t; i < n; ++i){
        r += $[e[i]];
    }
    return r;
}
function I(e, t, n) {
    const i = e.slice(t, n);
    let r = "";
    for(let e = 0; e < i.length - 1; e += 2){
        r += String.fromCharCode(i[e] + 256 * i[e + 1]);
    }
    return r;
}
function L(e, t, n) {
    if (e % 1 != 0 || e < 0) {
        throw new RangeError("offset is not uint");
    }
    if (e + t > n) {
        throw new RangeError("Trying to access beyond buffer length");
    }
}
function O(e, t, n, i, r, o) {
    if (!Buffer.isBuffer(e)) {
        throw new TypeError('"buffer" argument must be a Buffer instance');
    }
    if (t > r || t < o) {
        throw new RangeError('"value" argument is out of bounds');
    }
    if (n + i > e.length) {
        throw new RangeError("Index out of range");
    }
}
function F(e, t, n, i, r) {
    W(t, i, r, e, n, 7);
    let o = Number(t & BigInt(4294967295));
    e[n++] = o;
    o >>= 8;
    e[n++] = o;
    o >>= 8;
    e[n++] = o;
    o >>= 8;
    e[n++] = o;
    let a = Number(t >> BigInt(32) & BigInt(4294967295));
    e[n++] = a;
    a >>= 8;
    e[n++] = a;
    a >>= 8;
    e[n++] = a;
    a >>= 8;
    e[n++] = a;
    return n;
}
function R(e, t, n, i, r) {
    W(t, i, r, e, n, 7);
    let o = Number(t & BigInt(4294967295));
    e[n + 7] = o;
    o >>= 8;
    e[n + 6] = o;
    o >>= 8;
    e[n + 5] = o;
    o >>= 8;
    e[n + 4] = o;
    let a = Number(t >> BigInt(32) & BigInt(4294967295));
    e[n + 3] = a;
    a >>= 8;
    e[n + 2] = a;
    a >>= 8;
    e[n + 1] = a;
    a >>= 8;
    e[n] = a;
    return n + 8;
}
function B(e, t, n, i, r, o) {
    if (n + i > e.length) {
        throw new RangeError("Index out of range");
    }
    if (n < 0) {
        throw new RangeError("Index out of range");
    }
}
function N(e, t, n, i, o) {
    t = +t;
    n >>>= 0;
    if (!o) {
        B(e, 0, n, 4);
    }
    write(e, t, n, i, 23, 4);
    return n + 4;
}
function V(e, t, n, i, o) {
    t = +t;
    n >>>= 0;
    if (!o) {
        B(e, 0, n, 8);
    }
    write(e, t, n, i, 52, 8);
    return n + 8;
}
Buffer.prototype.slice = function(e, t) {
    const length = this.length;
    (e = ~~e) < 0 ? (e += length) < 0 && (e = 0) : e > length && (e = length);
    (t = t === undefined ? length : ~~t) < 0 ? (t += length) < 0 && (t = 0) : t > length && (t = length);
    if (t < e) {
        t = e;
    }
    const i = this.subarray(e, t);
    Object.setPrototypeOf(i, Buffer.prototype);
    return i;
};
Buffer.prototype.readUintLE = Buffer.prototype.readUIntLE = function(e, t, n) {
    e >>>= 0;
    t >>>= 0;
    if (!n) {
        L(e, t, this.length);
    }
    let i = this[e];
    let r = 1;
    let o = 0;
    while(++o < t && (r *= 256)){
        i += this[e + o] * r;
    }
    return i;
};
Buffer.prototype.readUintBE = Buffer.prototype.readUIntBE = function(e, t, n) {
    e >>>= 0;
    t >>>= 0;
    if (!n) {
        L(e, t, this.length);
    }
    let i = this[e + --t];
    let r = 1;
    while(t > 0 && (r *= 256)){
        i += this[e + --t] * r;
    }
    return i;
};
Buffer.prototype.readUint8 = Buffer.prototype.readUInt8 = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 1, this.length);
    }
    return this[e];
};
Buffer.prototype.readUint16LE = Buffer.prototype.readUInt16LE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 2, this.length);
    }
    return this[e] | this[e + 1] << 8;
};
Buffer.prototype.readUint16BE = Buffer.prototype.readUInt16BE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 2, this.length);
    }
    return this[e] << 8 | this[e + 1];
};
Buffer.prototype.readUint32LE = Buffer.prototype.readUInt32LE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 4, this.length);
    }
    return (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3];
};
Buffer.prototype.readUint32BE = Buffer.prototype.readUInt32BE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 4, this.length);
    }
    return 16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
};
Buffer.prototype.readBigUInt64LE = Z(function(e) {
    j(e >>>= 0, "offset");
    const t = this[e];
    const n = this[e + 7];
    if (!(t !== undefined && n !== undefined)) {
        U(e, this.length - 8);
    }
    const i = t + 256 * this[++e] + 65536 * this[++e] + this[++e] * 2 ** 24;
    const r = this[++e] + 256 * this[++e] + 65536 * this[++e] + n * 2 ** 24;
    return BigInt(i) + (BigInt(r) << BigInt(32));
});
Buffer.prototype.readBigUInt64BE = Z(function(e) {
    j(e >>>= 0, "offset");
    const t = this[e];
    const n = this[e + 7];
    if (!(t !== undefined && n !== undefined)) {
        U(e, this.length - 8);
    }
    const i = t * 2 ** 24 + 65536 * this[++e] + 256 * this[++e] + this[++e];
    const r = this[++e] * 2 ** 24 + 65536 * this[++e] + 256 * this[++e] + n;
    return (BigInt(i) << BigInt(32)) + BigInt(r);
});
Buffer.prototype.readIntLE = function(e, t, n) {
    e >>>= 0;
    t >>>= 0;
    if (!n) {
        L(e, t, this.length);
    }
    let i = this[e];
    let r = 1;
    let o = 0;
    while(++o < t && (r *= 256)){
        i += this[e + o] * r;
    }
    r *= 128;
    if (i >= r) {
        i -= 2 ** (8 * t);
    }
    return i;
};
Buffer.prototype.readIntBE = function(e, t, n) {
    e >>>= 0;
    t >>>= 0;
    if (!n) {
        L(e, t, this.length);
    }
    let i = t;
    let r = 1;
    let o = this[e + --i];
    while(i > 0 && (r *= 256)){
        o += this[e + --i] * r;
    }
    r *= 128;
    if (o >= r) {
        o -= 2 ** (8 * t);
    }
    return o;
};
Buffer.prototype.readInt8 = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 1, this.length);
    }
    if (128 & this[e]) {
        return -1 * (255 - this[e] + 1);
    }
    return this[e];
};
Buffer.prototype.readInt16LE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 2, this.length);
    }
    const n = this[e] | this[e + 1] << 8;
    if (32768 & n) {
        return 4294901760 | n;
    }
    return n;
};
Buffer.prototype.readInt16BE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 2, this.length);
    }
    const n = this[e + 1] | this[e] << 8;
    if (32768 & n) {
        return 4294901760 | n;
    }
    return n;
};
Buffer.prototype.readInt32LE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 4, this.length);
    }
    return this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
};
Buffer.prototype.readInt32BE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 4, this.length);
    }
    return this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
};
Buffer.prototype.readBigInt64LE = Z(function(e) {
    j(e >>>= 0, "offset");
    const t = this[e];
    const n = this[e + 7];
    if (!(t !== undefined && n !== undefined)) {
        U(e, this.length - 8);
    }
    const i = this[e + 4] + 256 * this[e + 5] + 65536 * this[e + 6] + (n << 24);
    return (BigInt(i) << BigInt(32)) + BigInt(t + 256 * this[++e] + 65536 * this[++e] + this[++e] * 2 ** 24);
});
Buffer.prototype.readBigInt64BE = Z(function(e) {
    j(e >>>= 0, "offset");
    const t = this[e];
    const n = this[e + 7];
    if (!(t !== undefined && n !== undefined)) {
        U(e, this.length - 8);
    }
    const i = (t << 24) + 65536 * this[++e] + 256 * this[++e] + this[++e];
    return (BigInt(i) << BigInt(32)) + BigInt(this[++e] * 2 ** 24 + 65536 * this[++e] + 256 * this[++e] + n);
});
Buffer.prototype.readFloatLE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 4, this.length);
    }
    return read(this, e, true, 23, 4);
};
Buffer.prototype.readFloatBE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 4, this.length);
    }
    return read(this, e, false, 23, 4);
};
Buffer.prototype.readDoubleLE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 8, this.length);
    }
    return read(this, e, true, 52, 8);
};
Buffer.prototype.readDoubleBE = function(e, t) {
    e >>>= 0;
    if (!t) {
        L(e, 8, this.length);
    }
    return read(this, e, false, 52, 8);
};
Buffer.prototype.writeUintLE = Buffer.prototype.writeUIntLE = function(e, t, n, i) {
    e = +e;
    t >>>= 0;
    n >>>= 0;
    if (!i) {
        O(this, e, t, n, 2 ** (8 * n) - 1, 0);
    }
    let r = 1;
    let o = 0;
    for(this[t] = 255 & e; ++o < n && (r *= 256);){
        this[t + o] = e / r & 255;
    }
    return t + n;
};
Buffer.prototype.writeUintBE = Buffer.prototype.writeUIntBE = function(e, t, n, i) {
    e = +e;
    t >>>= 0;
    n >>>= 0;
    if (!i) {
        O(this, e, t, n, 2 ** (8 * n) - 1, 0);
    }
    let r = n - 1;
    let o = 1;
    for(this[t + r] = 255 & e; --r >= 0 && (o *= 256);){
        this[t + r] = e / o & 255;
    }
    return t + n;
};
Buffer.prototype.writeUint8 = Buffer.prototype.writeUInt8 = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 1, 255, 0);
    }
    this[t] = 255 & e;
    return t + 1;
};
Buffer.prototype.writeUint16LE = Buffer.prototype.writeUInt16LE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 2, 65535, 0);
    }
    this[t] = 255 & e;
    this[t + 1] = e >>> 8;
    return t + 2;
};
Buffer.prototype.writeUint16BE = Buffer.prototype.writeUInt16BE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 2, 65535, 0);
    }
    this[t] = e >>> 8;
    this[t + 1] = 255 & e;
    return t + 2;
};
Buffer.prototype.writeUint32LE = Buffer.prototype.writeUInt32LE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 4, 4294967295, 0);
    }
    this[t + 3] = e >>> 24;
    this[t + 2] = e >>> 16;
    this[t + 1] = e >>> 8;
    this[t] = 255 & e;
    return t + 4;
};
Buffer.prototype.writeUint32BE = Buffer.prototype.writeUInt32BE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 4, 4294967295, 0);
    }
    this[t] = e >>> 24;
    this[t + 1] = e >>> 16;
    this[t + 2] = e >>> 8;
    this[t + 3] = 255 & e;
    return t + 4;
};
Buffer.prototype.writeBigUInt64LE = Z(function(e, t = 0) {
    return F(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
});
Buffer.prototype.writeBigUInt64BE = Z(function(e, t = 0) {
    return R(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
});
Buffer.prototype.writeIntLE = function(e, t, n, i) {
    e = +e;
    t >>>= 0;
    if (!i) {
        const i = 2 ** (8 * n - 1);
        O(this, e, t, n, i - 1, -i);
    }
    let r = 0;
    let o = 1;
    let a = 0;
    for(this[t] = 255 & e; ++r < n && (o *= 256);){
        if (e < 0 && a === 0 && this[t + r - 1] !== 0) {
            a = 1;
        }
        this[t + r] = (e / o | 0) - a & 255;
    }
    return t + n;
};
Buffer.prototype.writeIntBE = function(e, t, n, i) {
    e = +e;
    t >>>= 0;
    if (!i) {
        const i = 2 ** (8 * n - 1);
        O(this, e, t, n, i - 1, -i);
    }
    let r = n - 1;
    let o = 1;
    let a = 0;
    for(this[t + r] = 255 & e; --r >= 0 && (o *= 256);){
        if (e < 0 && a === 0 && this[t + r + 1] !== 0) {
            a = 1;
        }
        this[t + r] = (e / o | 0) - a & 255;
    }
    return t + n;
};
Buffer.prototype.writeInt8 = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 1, 127, -128);
    }
    if (e < 0) {
        e = 255 + e + 1;
    }
    this[t] = 255 & e;
    return t + 1;
};
Buffer.prototype.writeInt16LE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 2, 32767, -32768);
    }
    this[t] = 255 & e;
    this[t + 1] = e >>> 8;
    return t + 2;
};
Buffer.prototype.writeInt16BE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 2, 32767, -32768);
    }
    this[t] = e >>> 8;
    this[t + 1] = 255 & e;
    return t + 2;
};
Buffer.prototype.writeInt32LE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 4, 2147483647, -2147483648);
    }
    this[t] = 255 & e;
    this[t + 1] = e >>> 8;
    this[t + 2] = e >>> 16;
    this[t + 3] = e >>> 24;
    return t + 4;
};
Buffer.prototype.writeInt32BE = function(e, t, n) {
    e = +e;
    t >>>= 0;
    if (!n) {
        O(this, e, t, 4, 2147483647, -2147483648);
    }
    if (e < 0) {
        e = 4294967295 + e + 1;
    }
    this[t] = e >>> 24;
    this[t + 1] = e >>> 16;
    this[t + 2] = e >>> 8;
    this[t + 3] = 255 & e;
    return t + 4;
};
Buffer.prototype.writeBigInt64LE = Z(function(e, t = 0) {
    return F(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
});
Buffer.prototype.writeBigInt64BE = Z(function(e, t = 0) {
    return R(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
});
Buffer.prototype.writeFloatLE = function(e, t, n) {
    return N(this, e, t, true, n);
};
Buffer.prototype.writeFloatBE = function(e, t, n) {
    return N(this, e, t, false, n);
};
Buffer.prototype.writeDoubleLE = function(e, t, n) {
    return V(this, e, t, true, n);
};
Buffer.prototype.writeDoubleBE = function(e, t, n) {
    return V(this, e, t, false, n);
};
Buffer.prototype.copy = function(e, t, n, i) {
    if (!Buffer.isBuffer(e)) {
        throw new TypeError("argument should be a Buffer");
    }
    if (!n) {
        n = 0;
    }
    if (!(i || i === 0)) {
        i = this.length;
    }
    if (t >= e.length) {
        t = e.length;
    }
    if (!t) {
        t = 0;
    }
    if (i > 0 && i < n) {
        i = n;
    }
    if (i === n) {
        return 0;
    }
    if (e.length === 0 || this.length === 0) {
        return 0;
    }
    if (t < 0) {
        throw new RangeError("targetStart out of bounds");
    }
    if (n < 0 || n >= this.length) {
        throw new RangeError("Index out of range");
    }
    if (i < 0) {
        throw new RangeError("sourceEnd out of bounds");
    }
    if (i > this.length) {
        i = this.length;
    }
    if (e.length - t < i - n) {
        i = e.length - t + n;
    }
    const r = i - n;
    if (this === e && typeof Uint8Array.prototype.copyWithin === "function") {
        this.copyWithin(t, n, i);
    } else {
        Uint8Array.prototype.set.call(e, this.subarray(n, i), t);
    }
    return r;
};
Buffer.prototype.fill = function(e, t, n, i) {
    if (typeof e === "string") {
        if (typeof t === "string") {
            i = t;
            t = 0;
            n = this.length;
        } else if (typeof n === "string") {
            i = n;
            n = this.length;
        }
        if (i !== undefined && typeof i !== "string") {
            throw new TypeError("encoding must be a string");
        }
        if (typeof i === "string" && !Buffer.isEncoding(i)) {
            throw new TypeError(`Unknown encoding: ${i}`);
        }
        if (e.length === 1) {
            const t = e.charCodeAt(0);
            if (i === "utf8" && t < 128 || i === "latin1") {
                e = t;
            }
        }
    } else {
        if (typeof e === "number") {
            e &= 255;
        } else if (typeof e === "boolean") {
            e = Number(e);
        }
    }
    if (t < 0 || this.length < t || this.length < n) {
        throw new RangeError("Out of range index");
    }
    if (n <= t) {
        return this;
    }
    let r;
    t >>>= 0;
    n = n === undefined ? this.length : n >>> 0;
    if (!e) {
        e = 0;
    }
    if (typeof e === "number") {
        for(r = t; r < n; ++r){
            this[r] = e;
        }
    } else {
        const o = Buffer.isBuffer(e) ? e : Buffer.from(e, i);
        const a = o.length;
        if (a === 0) {
            throw new TypeError(`The value "${e}" is invalid for argument "value"`);
        }
        for(r = 0; r < n - t; ++r){
            this[r + t] = o[r % a];
        }
    }
    return this;
};
const H = {};
function z(e, t, n) {
    H[e] = class extends n {
        constructor(){
            super();
            Object.defineProperty(this, "message", {
                value: t.apply(this, arguments),
                writable: true,
                configurable: true
            });
            this.name = `${this.name} [${e}]`;
            this.stack;
            delete this.name;
        }
        get code() {
            return e;
        }
        set code(value) {
            Object.defineProperty(this, "code", {
                configurable: true,
                enumerable: true,
                value,
                writable: true
            });
        }
        toString() {
            return `${this.name} [${e}]: ${this.message}`;
        }
    };
}
function q(e) {
    let t = "";
    let e_length = e.length;
    const i = e[0] === "-" ? 1 : 0;
    for(; e_length >= i + 4; e_length -= 3){
        t = `_${e.slice(e_length - 3, e_length)}${t}`;
    }
    return `${e.slice(0, e_length)}${t}`;
}
function W(e, t, n, i, r, o) {
    if (e > n || e < t) {
        const i = typeof t === "bigint" ? "n" : "";
        let r;
        r = o > 3 ? t === 0 || t === BigInt(0) ? `>= 0${i} and < 2${i} ** ${8 * (o + 1)}${i}` : `>= -(2${i} ** ${8 * (o + 1) - 1}${i}) and < 2 ** ${8 * (o + 1) - 1}${i}` : `>= ${t}${i} and <= ${n}${i}`;
        throw new H.ERR_OUT_OF_RANGE("value", r, e);
    }
    !((e, t, n)=>{
        j(t, "offset");
        if (!(e[t] !== undefined && e[t + n] !== undefined)) {
            U(t, e.length - (n + 1));
        }
    })(i, r, o);
}
function j(e, t) {
    if (typeof e !== "number") {
        throw new H.ERR_INVALID_ARG_TYPE(t, "number", e);
    }
}
function U(e, t, n) {
    if (Math.floor(e) !== e) {
        j(e, n);
        throw new H.ERR_OUT_OF_RANGE(n || "offset", "an integer", e);
    }
    if (t < 0) {
        throw new H.ERR_BUFFER_OUT_OF_BOUNDS;
    }
    throw new H.ERR_OUT_OF_RANGE(n || "offset", `>= ${n ? 1 : 0} and <= ${t}`, e);
}
z("ERR_BUFFER_OUT_OF_BOUNDS", (e)=>{
    if (e) {
        return `${e} is outside of buffer bounds`;
    }
    return "Attempt to access memory outside buffer bounds";
}, RangeError);
z("ERR_INVALID_ARG_TYPE", (e, t)=>`The "${e}" argument must be of type number. Received type ${typeof t}`, TypeError);
z("ERR_OUT_OF_RANGE", (e, t, n)=>{
    let i = `The value of "${e}" is out of range.`;
    let r = n;
    if (Number.isInteger(n) && Math.abs(n) > 2 ** 32) {
        r = q(String(n));
    } else if (typeof n === "bigint") {
        r = String(n);
        if (n > BigInt(2) ** BigInt(32) || n < -(BigInt(2) ** BigInt(32))) {
            r = q(r);
        }
        r += "n";
    }
    i += ` It must be ${t}. Received ${r}`;
    return i;
}, RangeError);
const _ = /[^+/0-9A-Za-z-_]/g;
function G(e, t) {
    let n;
    t = t || Infinity;
    const e_length = e.length;
    let r = null;
    const o = [];
    for(let a = 0; a < e_length; ++a){
        n = e.charCodeAt(a);
        if (n > 55295 && n < 57344) {
            if (!r) {
                if (n > 56319) {
                    if ((t -= 3) > -1) {
                        o.push(239, 191, 189);
                    }
                    continue;
                }
                if (a + 1 === e_length) {
                    if ((t -= 3) > -1) {
                        o.push(239, 191, 189);
                    }
                    continue;
                }
                r = n;
                continue;
            }
            if (n < 56320) {
                if ((t -= 3) > -1) {
                    o.push(239, 191, 189);
                }
                r = n;
                continue;
            }
            n = 65536 + (r - 55296 << 10 | n - 56320);
        } else {
            if (r && (t -= 3) > -1) {
                o.push(239, 191, 189);
            }
        }
        r = null;
        if (n < 128) {
            if ((t -= 1) < 0) {
                break;
            }
            o.push(n);
        } else if (n < 2048) {
            if ((t -= 2) < 0) {
                break;
            }
            o.push(n >> 6 | 192, 63 & n | 128);
        } else if (n < 65536) {
            if ((t -= 3) < 0) {
                break;
            }
            o.push(n >> 12 | 224, n >> 6 & 63 | 128, 63 & n | 128);
        } else {
            if (!(n < 1114112)) {
                throw new Error("Invalid code point");
            }
            if ((t -= 4) < 0) {
                break;
            }
            o.push(n >> 18 | 240, n >> 12 & 63 | 128, n >> 6 & 63 | 128, 63 & n | 128);
        }
    }
    return o;
}
function K(e) {
    return toByteArray(((e)=>{
        if ((e = (e = e.split("=")[0]).trim().replace(_, "")).length < 2) {
            return "";
        }
        while(e.length % 4 != 0){
            e += "=";
        }
        return e;
    })(e));
}
function Y(e, t, n, i) {
    let r;
    for(r = 0; r < i && !(r + n >= t.length || r >= e.length); ++r){
        t[r + n] = e[r];
    }
    return r;
}
function X(e, t) {
    return e instanceof t || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === t.name;
}
function Q(e) {
    return e != e;
}
const $ = (()=>{
    const e = "0123456789abcdef";
    const t = new Array(256);
    for(let n = 0; n < 16; ++n){
        const i = 16 * n;
        for(let r = 0; r < 16; ++r){
            t[i + r] = e[n] + e[r];
        }
    }
    return t;
})();
function Z(e) {
    if (typeof BigInt === "undefined") {
        return J;
    }
    return e;
}
function J() {
    throw new Error("BigInt not supported");
}
