import { concat, encodeTag, Buffer } from "./module-9840.js";
import { byEbmlID } from "./module-5416.js";
class a {
    constructor(){
        this._schema = byEbmlID;
        this._buffers = [];
        this._stack = [];
    }
    encode(e) {
        const t = this;
        return concat(e.reduce((acc, item)=>acc.concat(t.encodeChunk(item)), [])).buffer;
    }
    encodeChunk(e) {
        if (e.type === "m") {
            if (e.isEnd) {
                this.endTag(e);
            } else {
                this.startTag(e);
            }
        } else {
            e.data = Buffer.from(e.data);
            this.writeTag(e);
        }
        return this.flush();
    }
    flush() {
        const _buffers = this._buffers;
        this._buffers = [];
        return _buffers;
    }
    getSchemaInfo(e) {
        for(let t = Object.keys(this._schema).map(Number), n = 0; n < t.length; n++){
            const i = t[n];
            if (this._schema[i].name === e) {
                return new Buffer(i.toString(16), "hex");
            }
        }
        return null;
    }
    writeTag(e) {
        const e_name = e.name;
        const n = this.getSchemaInfo(e_name);
        const e_data = e.data;
        if (n == null) {
            throw new Error(`No schema entry found for ${e_name}`);
        }
        const o = encodeTag(n, e_data);
        if (this._stack.length > 0) {
            this._stack[this._stack.length - 1].children.push({
                tagId: n,
                elm: e,
                children: [],
                data: o
            });
        } else {
            this._buffers = this._buffers.concat(o);
        }
    }
    startTag(e) {
        const e_name = e.name;
        const n = this.getSchemaInfo(e_name);
        if (n == null) {
            throw new Error(`No schema entry found for ${e_name}`);
        }
        if (e.unknownSize) {
            const o = encodeTag(n, new Buffer(0), e.unknownSize);
            this._buffers = this._buffers.concat(o);
        } else {
            const a = {
                tagId: n,
                elm: e,
                children: [],
                data: null
            };
            if (this._stack.length > 0) {
                this._stack[this._stack.length - 1].children.push(a);
            }
            this._stack.push(a);
        }
    }
    endTag(e) {
        e.name;
        const t = this._stack.pop();
        if (t == null) {
            throw new Error("EBML structure is broken");
        }
        if (t.elm.name !== e.name) {
            throw new Error("EBML structure is broken");
        }
        const n = t.children.reduce((acc, child)=>{
            if (child.data === null) {
                throw new Error("EBML structure is broken");
            }
            return acc.concat(child.data);
        }, []);
        const r = concat(n);
        if (t.elm.type === "m") {
            t.data = encodeTag(t.tagId, r, t.elm.unknownSize);
        } else {
            t.data = encodeTag(t.tagId, r);
        }
        if (this._stack.length < 1) {
            this._buffers = this._buffers.concat(t.data);
        }
    }
}
export default a;
