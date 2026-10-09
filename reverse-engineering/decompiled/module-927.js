import i from "./module-2877.js";
export default function(e) {
    const t = {};
    const n = new i(e);
    t.trackNumber = n.nextUIntV();
    t.timecode = n.nextInt16BE();
    const r = n.nextUInt8();
    t.invisible = !!(8 & r);
    t.keyframe = !!(128 & r);
    t.discardable = !!(1 & r);
    const o = (6 & r) >> 1;
    t.frames = ((e, t)=>{
        if (!t) {
            return [
                e.nextBuffer()
            ];
        }
        let n;
        let i;
        const r = [];
        const o = e.nextUInt8() + 1;
        if (t === 2) {
            if (e.length % o != 0) {
                throw new Error("Fixed-Size Lacing Error");
            }
            i = e.length / o;
            for(n = 0; n < o; n++){
                r.push(e.nextBuffer(i));
            }
            return r;
        }
        const a = [];
        if (t === 1) {
            for(n = 0; n < o - 1; n++){
                let s;
                i = 0;
                do {
                    i += s = e.nextUInt8();
                }while (s === 255)
                a.push(i);
            }
        } else if (t === 3) {
            i = e.nextUIntV();
            a.push(i);
            for(n = 1; n < o - 1; n++){
                i += e.nextIntV();
                a.push(i);
            }
        }
        for(n = 0; n < o - 1; n++){
            r.push(e.nextBuffer(a[n]));
        }
        r.push(e.nextBuffer());
        return r;
    })(n, o);
    return t;
};
