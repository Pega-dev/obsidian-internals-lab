import i from "./module-5420.js";
class r {
    constructor(e){
        this.buffer = e;
        this.offset = 0;
    }
    nextInt16BE() {
        const e = this.buffer.readInt16BE(this.offset);
        this.offset += 2;
        return e;
    }
    nextUInt8() {
        const e = this.buffer.readUInt8(this.offset);
        this.offset += 1;
        return e;
    }
    nextUIntV() {
        const e = i(this.buffer, this.offset);
        this.offset += e.length;
        return e.value;
    }
    nextIntV() {
        const e = i(this.buffer, this.offset, true);
        this.offset += e.length;
        return e.value;
    }
    nextBuffer(e) {
        const t = e ? this.buffer.slice(this.offset, this.offset + e) : this.buffer.slice(this.offset);
        this.offset += e || this.length;
        return t;
    }
}
Object.defineProperty(r.prototype, "length", {
    get () {
        return this.buffer.length - this.offset;
    }
});
export default r;
