import i from "./module-6661.js";
import r from "./module-4741.js";
import { Buffer as Buffer_1 } from "./module-4686.js";
import a from "./module-4635.js";
import s from "./module-927.js";
export function createRIFFChunk(e, n) {
    const i = new exports.Buffer(4);
    i.writeUInt32LE(n.byteLength, 0);
    return concat([
        new exports.Buffer(e.substr(0, 4), "ascii"),
        i,
        n,
        new exports.Buffer(n.byteLength % 2 == 0 ? 0 : 1)
    ]);
}
export function removeElement(e, t) {
    let n = -1;
    for(let i = 0; i < t.length; i++){
        const r = t[i];
        if (r.name === e) {
            if (r.type !== "m") {
                return void t.splice(i, 1);
            }
            if (r.isEnd) {
                if (-1 == n) {
                    throw new Error(`Detected ${e} closing element before finding the start`);
                }
                return void t.splice(n, i - n + 1);
            }
            n = i;
        }
    }
}
export function extractElement(e, t) {
    let n = [];
    let i = -1;
    for(let r = 0; r < t.length; r++){
        const o = t[r];
        if (o.name === e) {
            if (o.type !== "m") {
                n.push(t[r]);
                break;
            }
            if (o.isEnd) {
                if (-1 == i) {
                    throw new Error(`Detected ${e} closing element before finding the start`);
                }
                n = t.slice(i, r + 1);
                break;
            }
            i = r;
        }
    }
    return n;
}
function h(e) {
    const t = new r.default;
    return e.reduce((acc, item)=>acc.concat(t.encode([
            item
        ])), []).reduce((acc, item)=>acc + item.byteLength, 0);
}
function p(e, n, { duration, clusterPtrs, cues }) {
    const s = e.slice(0);
    if (typeof duration === "number") {
        let l = false;
        s.forEach((e)=>{
            if (e.type === "f" && e.name === "Duration") {
                l = true;
                e.data = createFloatBuffer(duration, 8);
            }
        });
        if (!l) {
            d(s, "Info", [
                {
                    name: "Duration",
                    type: "f",
                    data: createFloatBuffer(duration, 8)
                }
            ]);
        }
    }
    if (Array.isArray(cues)) {
        d(s, "Cues", ((cues_1, t)=>{
            const n = [];
            cues_1.forEach(({ CueTrack, CueClusterPosition, CueTime })=>{
                n.push({
                    name: "CuePoint",
                    type: "m",
                    isEnd: false
                });
                n.push({
                    name: "CueTime",
                    type: "u",
                    data: createUIntBuffer(CueTime)
                });
                n.push({
                    name: "CueTrackPositions",
                    type: "m",
                    isEnd: false
                });
                n.push({
                    name: "CueTrack",
                    type: "u",
                    data: createUIntBuffer(CueTrack)
                });
                n.push({
                    name: "CueClusterPosition",
                    type: "u",
                    data: createUIntBuffer(CueClusterPosition + t)
                });
                n.push({
                    name: "CueTrackPositions",
                    type: "m",
                    isEnd: true
                });
                n.push({
                    name: "CuePoint",
                    type: "m",
                    isEnd: true
                });
            });
            return n;
        })(cues, n));
    }
    let c = [];
    if (Array.isArray(clusterPtrs)) {
        console.warn("append cluster pointers to seekhead is deprecated. please use cues");
        c = ((clusterPtrs_1, n)=>{
            const i = [];
            clusterPtrs_1.forEach((e)=>{
                i.push({
                    name: "Seek",
                    type: "m",
                    isEnd: false
                });
                i.push({
                    name: "SeekID",
                    type: "b",
                    data: new exports.Buffer([
                        31,
                        67,
                        182,
                        117
                    ])
                });
                i.push({
                    name: "SeekPosition",
                    type: "u",
                    data: createUIntBuffer(e + n)
                });
                i.push({
                    name: "Seek",
                    type: "m",
                    isEnd: true
                });
            });
            return i;
        })(clusterPtrs, n);
    }
    d(s, "SeekHead", c, true);
    return s;
}
function d(e, t, n, i = false) {
    let r = -1;
    for(let o = 0; o < e.length; o++){
        const a = e[o];
        if (a.type === "m" && a.name === t && a.isEnd === false) {
            r = o;
            break;
        }
    }
    if (r >= 0) {
        Array.prototype.splice.apply(e, [
            r + 1,
            0
        ].concat(n));
    } else if (i) {
        [].concat([
            {
                name: t,
                type: "m",
                isEnd: false
            }
        ], n, [
            {
                name: t,
                type: "m",
                isEnd: true
            }
        ]).reverse().forEach((t)=>{
            e.unshift(t);
        });
    } else {
        e.push({
            name: t,
            type: "m",
            isEnd: false
        });
        n.forEach((t)=>{
            e.push(t);
        });
        e.push({
            name: t,
            type: "m",
            isEnd: true
        });
    }
}
export function concat(e) {
    return exports.Buffer.concat(e);
}
export function createUIntBuffer(e) {
    for(var n = 1; e >= 2 ** (8 * n); n++);
    if (n >= 7) {
        console.warn("7bit or more bigger uint not supported.");
        return new i.Uint64BE(e).toBuffer();
    }
    const r = new exports.Buffer(n);
    r.writeUIntBE(e, 0, n);
    return r;
}
export function createIntBuffer(e) {
    for(var n = 1; e >= 2 ** (8 * n); n++);
    if (n >= 7) {
        console.warn("7bit or more bigger uint not supported.");
        return new i.Int64BE(e).toBuffer();
    }
    const r = new exports.Buffer(n);
    r.writeIntBE(e, 0, n);
    return r;
}
export function createFloatBuffer(e, n = 8) {
    let i;
    if (n === 8) {
        (i = new exports.Buffer(8)).writeDoubleBE(e, 0);
        return i;
    }
    if (n === 4) {
        (i = new exports.Buffer(4)).writeFloatBE(e, 0);
        return i;
    }
    throw new Error("float type bits must 4bytes or 8bytes");
}
export const Buffer = Buffer_1;
export const readVint = a.default.readVint;
export const writeVint = a.default.writeVint;
export { s as ebmlBlock };
export const readBlock = function(e) {
    return exports.ebmlBlock(new Buffer(e));
};
export const encodeTag = function(e, n, i = false) {
    return concat([
        e,
        i ? new Buffer("01ffffffffffffff", "hex") : exports.writeVint(n.length),
        n
    ]);
};
export const WebPBlockFilter = function(e) {
    return e.reduce((acc, item)=>{
        if (item.type !== "b" || item.name !== "SimpleBlock") {
            return acc;
        }
        if (exports.ebmlBlock(item.data).frames.some((e)=>e.slice(3, 6).toString("hex") === "9d012a")) {
            return acc.concat(item);
        }
        return acc;
    }, []);
};
export const VP8BitStreamToRiffWebPBuffer = function(e) {
    const n = createRIFFChunk("VP8 ", e);
    return createRIFFChunk("RIFF", concat([
        new Buffer("WEBP", "ascii"),
        n
    ]));
};
export const makeMetadataSeekable = function(e, n, i) {
    const o = extractElement("EBML", e);
    const a = h(o) + 12;
    const s = e[e.length - 1].dataEnd - a;
    const l = extractElement("Info", e);
    removeElement("Duration", l);
    l.splice(1, 0, {
        name: "Duration",
        type: "f",
        data: createFloatBuffer(n, 8)
    });
    const p = h(l);
    const d = extractElement("Tracks", e);
    const f = h(d);
    let g = 47;
    let y = [];
    let b = 5 + 15 * i.length;
    let w = [];
    let k = -1;
    const C = (e)=>{
        const n = g;
        const r = n + p;
        const o = r + f;
        const l = o + b - s;
        (y = []).push({
            name: "SeekHead",
            type: "m",
            isEnd: false
        });
        y.push({
            name: "Seek",
            type: "m",
            isEnd: false
        });
        y.push({
            name: "SeekID",
            type: "b",
            data: new Buffer([
                21,
                73,
                169,
                102
            ])
        });
        y.push({
            name: "SeekPosition",
            type: "u",
            data: createUIntBuffer(n)
        });
        y.push({
            name: "Seek",
            type: "m",
            isEnd: true
        });
        y.push({
            name: "Seek",
            type: "m",
            isEnd: false
        });
        y.push({
            name: "SeekID",
            type: "b",
            data: new Buffer([
                22,
                84,
                174,
                107
            ])
        });
        y.push({
            name: "SeekPosition",
            type: "u",
            data: createUIntBuffer(r)
        });
        y.push({
            name: "Seek",
            type: "m",
            isEnd: true
        });
        y.push({
            name: "Seek",
            type: "m",
            isEnd: false
        });
        y.push({
            name: "SeekID",
            type: "b",
            data: new Buffer([
                28,
                83,
                187,
                107
            ])
        });
        y.push({
            name: "SeekPosition",
            type: "u",
            data: createUIntBuffer(o)
        });
        y.push({
            name: "Seek",
            type: "m",
            isEnd: true
        });
        y.push({
            name: "SeekHead",
            type: "m",
            isEnd: true
        });
        g = h(y);
        (w = []).push({
            name: "Cues",
            type: "m",
            isEnd: false
        });
        i.forEach(({ CueTrack, CueClusterPosition, CueTime })=>{
            w.push({
                name: "CuePoint",
                type: "m",
                isEnd: false
            });
            w.push({
                name: "CueTime",
                type: "u",
                data: createUIntBuffer(CueTime)
            });
            w.push({
                name: "CueTrackPositions",
                type: "m",
                isEnd: false
            });
            w.push({
                name: "CueTrack",
                type: "u",
                data: createUIntBuffer(CueTrack)
            });
            CueClusterPosition -= a;
            CueClusterPosition += l;
            w.push({
                name: "CueClusterPosition",
                type: "u",
                data: createUIntBuffer(CueClusterPosition)
            });
            w.push({
                name: "CueTrackPositions",
                type: "m",
                isEnd: true
            });
            w.push({
                name: "CuePoint",
                type: "m",
                isEnd: true
            });
        });
        w.push({
            name: "Cues",
            type: "m",
            isEnd: true
        });
        b = h(w);
        if (k === l) {
            return "break";
        }
        k = l;
        if (e === 9) {
            throw new Error("Failed to converge to a stable metadata size");
        }
    };
    for(let E = 0; E < 10; E++){
        if (C(E) === "break") {
            break;
        }
    }
    const M = [].concat.apply([], [
        o,
        {
            name: "Segment",
            type: "m",
            isEnd: false,
            unknownSize: true
        },
        y,
        l,
        d,
        w
    ]);
    return (new r.default).encode(M);
};
export const putRefinedMetaData = function(e, n) {
    if (Array.isArray(n.cueInfos) && !Array.isArray(n.cues)) {
        console.warn("putRefinedMetaData: info.cueInfos property is deprecated. please use info.cues");
        n.cues = n.cueInfos;
    }
    let i = [];
    let o = [];
    for(let a = 0; a < e.length; a++){
        const s = e[a];
        if (s.type === "m" && s.name === "Segment") {
            i = e.slice(0, a);
            o = e.slice(a);
            if (s.unknownSize) {
                o.shift();
                break;
            }
            throw new Error("this metadata is not streaming webm file");
        }
    }
    if (!(o[o.length - 1].dataEnd > 0)) {
        throw new Error("metadata dataEnd has wrong number");
    }
    let l;
    const dataEnd = o[o.length - 1].dataEnd;
    const dataEnd_1 = i[i.length - 1].dataEnd;
    const h = (new r.default).encode(i).byteLength - dataEnd_1;
    const d = dataEnd - o[0].tagStart;
    o[0].tagStart;
    o[0].tagStart;
    const f = new Buffer([
        24,
        83,
        128,
        103
    ]);
    const v = new Buffer("01ffffffffffffff", "hex");
    const g = f.byteLength + v.byteLength;
    let m = d;
    for(l = 1; l < 20; l++){
        const y = p(o, h + (dataEnd_1 + g + m - dataEnd), n);
        const b = (new r.default).encode(y).byteLength;
        if (b === m) {
            return (new r.default).encode([].concat(i, [
                {
                    type: "m",
                    name: "Segment",
                    isEnd: false,
                    unknownSize: true
                }
            ], y));
        }
        m = b;
    }
    throw new Error(`unable to refine metadata, stable size could not be found in ${l} iterations!`);
};
export const encodeValueToBuffer = function(e) {
    let n = new Buffer(0);
    if (e.type === "m") {
        return e;
    }
    switch(e.type){
        case "u":
            n = createUIntBuffer(e.value);
            break;
        case "i":
            n = createIntBuffer(e.value);
            break;
        case "f":
            n = createFloatBuffer(e.value);
            break;
        case "s":
            n = new Buffer(e.value, "ascii");
            break;
        case "8":
            n = new Buffer(e.value, "utf8");
            break;
        case "b":
            n = e.value;
            break;
        case "d":
            n = new i.Int64BE(e.value.getTime().toString()).toBuffer();
    }
    return {
        ...e,
        data: n
    };
};
export const convertEBMLDateToJSDate = function(e) {
    if (e instanceof Date) {
        return e;
    }
    return new Date(new Date("2001-01-01T00:00:00.000Z").getTime() + Number(e) / 1000 / 1000);
};
