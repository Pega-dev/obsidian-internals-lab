import { Decoder, Reader, tools } from "./module-3179.js";
const i = this && this.__awaiter || ((e, t, n, i)=>new (n || (n = Promise))((r, o)=>{
        function a(e) {
            try {
                l(i.next(e));
            } catch (error) {
                o(error);
            }
        }
        function s(e) {
            try {
                l(i.throw(e));
            } catch (error) {
                o(error);
            }
        }
        function l(e) {
            let t;
            if (e.done) {
                r(e.value);
            } else {
                (t = e.value, t instanceof n ? t : new n((e)=>{
                    e(t);
                })).then(a, s);
            }
        }
        l((i = i.apply(e, t || [])).next());
    }));
const r = this && this.__generator || ((e, t)=>{
    let n;
    let i;
    let r;
    let o;
    let a = {
        label: 0,
        sent () {
            if (1 & r[0]) {
                throw r[1];
            }
            return r[1];
        },
        trys: [],
        ops: []
    };
    o = {
        next: s(0),
        throw: s(1),
        return: s(2)
    };
    if (typeof Symbol === "function") {
        o[Symbol.iterator] = function() {
            return this;
        };
    }
    return o;
    function s(o) {
        return (s)=>((o)=>{
                if (n) {
                    throw new TypeError("Generator is already executing.");
                }
                while(a){
                    try {
                        n = 1;
                        if (i && (r = 2 & o[0] ? i.return : o[0] ? i.throw || ((r = i.return) && r.call(i), 0) : i.next) && !(r = r.call(i, o[1])).done) {
                            return r;
                        }
                        i = 0;
                        if (r) {
                            o = [
                                2 & o[0],
                                r.value
                            ];
                        }
                        switch(o[0]){
                            case 0:
                            case 1:
                                r = o;
                                break;
                            case 4:
                                a.label++;
                                return {
                                    value: o[1],
                                    done: false
                                };
                            case 5:
                                a.label++;
                                i = o[1];
                                o = [
                                    0
                                ];
                                continue;
                            case 7:
                                o = a.ops.pop();
                                a.trys.pop();
                                continue;
                            default:
                                if (!(r = a.trys, (r = r.length > 0 && r[r.length - 1]) || o[0] !== 6 && o[0] !== 2)) {
                                    a = 0;
                                    continue;
                                }
                                if (o[0] === 3 && (!r || o[1] > r[0] && o[1] < r[3])) {
                                    a.label = o[1];
                                    break;
                                }
                                if (o[0] === 6 && a.label < r[1]) {
                                    a.label = r[1];
                                    r = o;
                                    break;
                                }
                                if (r && a.label < r[2]) {
                                    a.label = r[2];
                                    a.ops.push(o);
                                    break;
                                }
                                if (r[2]) {
                                    a.ops.pop();
                                }
                                a.trys.pop();
                                continue;
                        }
                        o = t.call(e, a);
                    } catch (error) {
                        o = [
                            6,
                            error
                        ];
                        i = 0;
                    } finally{
                        r = 0;
                        n = 0;
                    }
                }
                if (5 & o[0]) {
                    throw o[1];
                }
                return {
                    value: o[0] ? o[1] : undefined,
                    done: true
                };
            })([
                o,
                s
            ]);
    }
});
export default function(e) {
    return i(this, undefined, undefined, function() {
        let t;
        let n;
        let i;
        let a;
        let s;
        let l;
        let c;
        let u;
        let h;
        let p;
        let d;
        return r(this, (r)=>{
            switch(r.label){
                case 0:
                    if (!e) {
                        throw Error("call to fixWebmDuration requires a blob");
                    }
                    t = new Decoder;
                    n = new Reader;
                    i = e.stream();
                    a = i.getReader();
                    r.label = 1;
                case 1:
                    return [
                        4,
                        a.read()
                    ];
                case 2:
                    s = r.sent();
                    l = s.done;
                    c = s.value;
                    if (l) {
                        n.stop();
                        return [
                            3,
                            3
                        ];
                    }
                    (u = (u = t.decode(c)) == null ? undefined : u.filter((e)=>e.type !== "unknown")).forEach((e)=>{
                        n.read(e);
                    });
                    c = null;
                    return [
                        3,
                        1
                    ];
                case 3:
                    h = tools.makeMetadataSeekable(n.metadatas, n.duration, n.cues);
                    p = new Blob([
                        h
                    ], {
                        type: e.type
                    });
                    d = e.slice(n.metadataSize);
                    return [
                        2,
                        new Blob([
                            p,
                            d
                        ], {
                            type: e.type
                        })
                    ];
            }
        });
    });
};
