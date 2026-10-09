import { Buffer } from "./module-9840.js";
const a = (()=>{
    function e() {}
    e.readVint = (t, n = 0)=>{
        const length = 8 - Math.floor(Math.log2(t[n]));
        if (length > 8) {
            const r = e.readHexString(t, n, n + length);
            throw new Error(`Unrepresentable length: ${length} ${r}`);
        }
        if (n + length > t.length) {
            return null;
        }
        let o = t[n] & (1 << 8 - length) - 1;
        for(let a = 1; a < length; a += 1){
            if (a === 7 && o >= 2 ** 8 && t[n + 7] > 0) {
                return {
                    length,
                    value: -1
                };
            }
            o *= 2 ** 8;
            o += t[n + a];
        }
        return {
            length,
            value: o
        };
    };
    e.writeVint = (e)=>{
        if (e < 0 || e > 2 ** 53) {
            throw new Error(`Unrepresentable value: ${e}`);
        }
        let t = 1;
        for(t = 1; t <= 8 && !(e < 2 ** (7 * t) - 1); t += 1);
        const n = Buffer.alloc(t);
        let i = e;
        for(let r = 1; r <= t; r += 1){
            const a = 255 & i;
            n[t - r] = a;
            i -= a;
            i /= 2 ** 8;
        }
        n[0] |= 1 << 8 - t;
        return n;
    };
    e.concatenate = (e, t)=>{
        if (e || t) {
            if (e && e.byteLength !== 0) {
                if (t && t.byteLength !== 0) {
                    return Buffer.from([
                        ...e,
                        ...t
                    ]);
                }
                return e;
            }
            return t;
        }
        return Buffer.from([]);
    };
    e.readHexString = (e, t = 0, n = e.byteLength)=>Array.from(e.slice(t, n)).map((e)=>Number(e).toString(16)).reduce((acc, item)=>`${acc}${item.padStart(2, "0")}`, "");
    e.readUtf8 = (e)=>{
        try {
            return Buffer.from(e).toString("utf8");
        } catch (e) {
            return null;
        }
    };
    e.readUnsigned = (t)=>{
        const n = new DataView(t.buffer, t.byteOffset, t.byteLength);
        switch(t.byteLength){
            case 1:
                return n.getUint8(0);
            case 2:
                return n.getUint16(0);
            case 4:
                return n.getUint32(0);
        }
        if (t.byteLength <= 6) {
            return t.reduce((acc, item)=>256 * acc + item, 0);
        }
        return e.readHexString(t, 0, t.byteLength);
    };
    e.readSigned = (e)=>{
        const t = new DataView(e.buffer, e.byteOffset, e.byteLength);
        switch(e.byteLength){
            case 1:
                return t.getInt8(0);
            case 2:
                return t.getInt16(0);
            case 4:
                return t.getInt32(0);
            default:
                return NaN;
        }
    };
    e.readFloat = (e)=>{
        const t = new DataView(e.buffer, e.byteOffset, e.byteLength);
        switch(e.byteLength){
            case 4:
                return t.getFloat32(0);
            case 8:
                return t.getFloat64(0);
            default:
                return NaN;
        }
    };
    e.readDate = (t)=>{
        const n = new DataView(t.buffer, t.byteOffset, t.byteLength);
        switch(t.byteLength){
            case 1:
                return new Date(n.getUint8(0));
            case 2:
                return new Date(n.getUint16(0));
            case 4:
                return new Date(n.getUint32(0));
            case 8:
                return new Date(Number.parseInt(e.readHexString(t), 16));
            default:
                return new Date(0);
        }
    };
    e.readDataFromTag = (t, n)=>{
        let r;
        const { type, name } = t;
        let t_track = t.track;
        let discardable = t.discardable || false;
        let keyframe = t.keyframe || false;
        let payload = null;
        switch(type){
            case "u":
                r = e.readUnsigned(n);
                break;
            case "f":
                r = e.readFloat(n);
                break;
            case "i":
                r = e.readSigned(n);
                break;
            case "s":
                r = String.fromCharCode(...n);
                break;
            case "8":
                r = e.readUtf8(n);
                break;
            case "d":
                r = e.readDate(n);
        }
        if (name === "SimpleBlock" || name === "Block") {
            let h = 0;
            const p = e.readVint(n, h);
            const d = p.length;
            h += d;
            t_track = p.value;
            r = e.readSigned(n.subarray(h, h + 2));
            h += 2;
            if (name === "SimpleBlock") {
                keyframe = Boolean(128 & n[d + 2]);
                discardable = Boolean(1 & n[d + 2]);
            }
            h += 1;
            payload = n.subarray(h);
        }
        return {
            ...t,
            data: n,
            discardable,
            keyframe,
            payload,
            track: t_track,
            value: r
        };
    };
    return e;
})();
export default a;
