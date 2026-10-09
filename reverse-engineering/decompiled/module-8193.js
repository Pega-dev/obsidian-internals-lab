import r from "./module-6661.js";
import { Buffer, convertEBMLDateToJSDate, readVint, concat } from "./module-9840.js";
import { byEbmlID } from "./module-5416.js";
const i = {
    STATE_TAG: 1,
    1: "STATE_TAG",
    STATE_SIZE: 2,
    2: "STATE_SIZE",
    STATE_CONTENT: 3,
    3: "STATE_CONTENT"
};
class l {
    constructor(){
        this._buffer = new Buffer(0);
        this._tag_stack = [];
        this._state = i.STATE_TAG;
        this._cursor = 0;
        this._total = 0;
        this._schema = byEbmlID;
        this._result = [];
    }
    decode(e) {
        this.readChunk(e);
        const _result = this._result;
        this._result = [];
        return _result;
    }
    readChunk(e) {
        for(this._buffer = concat([
            this._buffer,
            new Buffer(e)
        ]); this._cursor < this._buffer.length && (this._state !== i.STATE_TAG || this.readTag()) && (this._state !== i.STATE_SIZE || this.readSize()) && (this._state !== i.STATE_CONTENT || this.readContent()););
    }
    getSchemaInfo(e) {
        return this._schema[e] || {
            name: "unknown",
            level: -1,
            type: "unknown",
            description: "unknown"
        };
    }
    readTag() {
        if (this._cursor >= this._buffer.length) {
            return false;
        }
        const e = readVint(this._buffer, this._cursor);
        if (e == null) {
            return false;
        }
        const t = this._buffer.slice(this._cursor, this._cursor + e.length).reduce((acc, item, index, i)=>acc + item * 16 ** (2 * (i.length - 1 - index)), 0);
        const schema = this.getSchemaInfo(t);
        const r = {
            EBML_ID: t.toString(16),
            schema,
            type: schema.type,
            name: schema.name,
            level: schema.level,
            tagStart: this._total,
            tagEnd: this._total + e.length,
            sizeStart: this._total + e.length,
            sizeEnd: null,
            dataStart: null,
            dataEnd: null,
            dataSize: null,
            data: null
        };
        this._tag_stack.push(r);
        this._cursor += e.length;
        this._total += e.length;
        this._state = i.STATE_SIZE;
        return true;
    }
    readSize() {
        if (this._cursor >= this._buffer.length) {
            return false;
        }
        const e = readVint(this._buffer, this._cursor);
        if (e == null) {
            return false;
        }
        const t = this._tag_stack[this._tag_stack.length - 1];
        t.sizeEnd = t.sizeStart + e.length;
        t.dataStart = t.sizeEnd;
        t.dataSize = e.value;
        if (-1 === e.value) {
            t.dataEnd = -1;
            if (t.type === "m") {
                t.unknownSize = true;
            }
        } else {
            t.dataEnd = t.sizeEnd + e.value;
        }
        this._cursor += e.length;
        this._total += e.length;
        this._state = i.STATE_CONTENT;
        return true;
    }
    readContent() {
        const e = this._tag_stack[this._tag_stack.length - 1];
        if (e.type === "m") {
            e.isEnd = false;
            this._result.push(e);
            this._state = i.STATE_TAG;
            if (e.dataSize === 0) {
                var t = {
                    ...e,
                    isEnd: true
                };
                this._result.push(t);
                this._tag_stack.pop();
            }
            return true;
        }
        if (this._buffer.length < this._cursor + e.dataSize) {
            return false;
        }
        const n = this._buffer.slice(this._cursor, this._cursor + e.dataSize);
        this._buffer = this._buffer.slice(this._cursor + e.dataSize);
        e.data = n;
        switch(e.type){
            case "u":
                e.value = n.readUIntBE(0, n.length);
                break;
            case "i":
                e.value = n.readIntBE(0, n.length);
                break;
            case "f":
                e.value = e.dataSize === 4 ? n.readFloatBE(0) : e.dataSize === 8 ? n.readDoubleBE(0) : (console.warn(`cannot read ${e.dataSize} octets float. failback to 0`), 0);
                break;
            case "s":
                e.value = n.toString("ascii");
                break;
            case "8":
                e.value = n.toString("utf8");
                break;
            case "b":
                e.value = n;
                break;
            case "d":
                e.value = convertEBMLDateToJSDate(new r.Int64BE(n).toNumber());
        }
        if (e.value === null) {
            throw new Error(`unknown tag type:${e.type}`);
        }
        this._result.push(e);
        this._total += e.dataSize;
        this._state = i.STATE_TAG;
        this._cursor = 0;
        this._tag_stack.pop();
        while(this._tag_stack.length > 0){
            const a = this._tag_stack[this._tag_stack.length - 1];
            if (a.dataEnd < 0) {
                this._tag_stack.pop();
                return true;
            }
            if (this._total < a.dataEnd) {
                break;
            }
            if (a.type !== "m") {
                throw new Error("parent element is not master element");
            }
            t = {
                ...a,
                isEnd: true
            };
            this._result.push(t);
            this._tag_stack.pop();
        }
        return true;
    }
}
export default l;
