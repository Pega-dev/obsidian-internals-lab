import o from "./module-9784.js";
import { VP8BitStreamToRiffWebPBuffer, ebmlBlock } from "./module-9840.js";
let i;
const r = this && this.__extends || (i = (e, t)=>{
    i = Object.setPrototypeOf || ({
        __proto__: []
    }) instanceof Array && ((e, t)=>{
        e.__proto__ = t;
    }) || ((e, t)=>{
        for(const n in t){
            if (Object.prototype.hasOwnProperty.call(t, n)) {
                e[n] = t[n];
            }
        }
    });
    return i(e, t);
}, (e, t)=>{
    if (typeof t !== "function" && t !== null) {
        throw new TypeError(`Class extends value ${String(t)} is not a constructor or null`);
    }
    function n() {
        this.constructor = e;
    }
    i(e, t);
    e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n);
});
const s = ((e)=>{
    function t() {
        const t = e.call(this) || this;
        t.logGroup = "";
        t.hasLoggingStarted = false;
        t.metadataloaded = false;
        t.chunks = [];
        t.stack = [];
        t.segmentOffset = 0;
        t.last2SimpleBlockVideoTrackTimecode = [
            0,
            0
        ];
        t.last2SimpleBlockAudioTrackTimecode = [
            0,
            0
        ];
        t.lastClusterTimecode = 0;
        t.lastClusterPosition = 0;
        t.timecodeScale = 1000000;
        t.metadataSize = 0;
        t.metadatas = [];
        t.cues = [];
        t.firstVideoBlockRead = false;
        t.firstAudioBlockRead = false;
        t.currentTrack = {
            TrackNumber: -1,
            TrackType: -1,
            DefaultDuration: null,
            CodecDelay: null
        };
        t.trackTypes = [];
        t.trackDefaultDuration = [];
        t.trackCodecDelay = [];
        t.trackInfo = {
            type: "nothing"
        };
        t.ended = false;
        t.logging = false;
        t.use_duration_every_simpleblock = false;
        t.use_webp = false;
        t.use_segment_info = true;
        t.drop_default_duration = true;
        return t;
    }
    r(t, e);
    t.prototype.stop = function() {
        this.ended = true;
        this.emit_segment_info();
        while(this.stack.length){
            this.stack.pop();
            if (this.logging) {
                console.groupEnd();
            }
        }
        if (this.logging && this.hasLoggingStarted && this.logGroup) {
            console.groupEnd();
        }
    };
    t.prototype.emit_segment_info = function() {
        const chunks = this.chunks;
        this.chunks = [];
        if (this.metadataloaded) {
            if (!this.use_segment_info) {
                return;
            }
            const timecode = this.lastClusterTimecode;
            const duration = this.duration;
            const timecodeScale = this.timecodeScale;
            this.emit("cluster", {
                timecode,
                data: chunks
            });
            this.emit("duration", {
                timecodeScale,
                duration
            });
        } else {
            this.metadataloaded = true;
            this.metadatas = chunks;
            const r = this.trackTypes.indexOf(1);
            const o = this.trackTypes.indexOf(2);
            this.trackInfo = r >= 0 && o >= 0 ? {
                type: "both",
                trackNumber: r
            } : r >= 0 ? {
                type: "video",
                trackNumber: r
            } : o >= 0 ? {
                type: "audio",
                trackNumber: o
            } : {
                type: "nothing"
            };
            if (!this.use_segment_info) {
                return;
            }
            this.emit("metadata", {
                data: chunks,
                metadataSize: this.metadataSize
            });
        }
    };
    t.prototype.read = function(e) {
        const t = this;
        let n = false;
        if (!this.ended) {
            if (e.type === "m") {
                if (e.isEnd) {
                    this.stack.pop();
                } else {
                    const i = this.stack[this.stack.length - 1];
                    if (i != null && i.level >= e.level) {
                        this.stack.pop();
                        if (this.logging) {
                            console.groupEnd();
                        }
                        i.dataEnd = e.dataEnd;
                        i.dataSize = e.dataEnd - i.dataStart;
                        i.unknownSize = false;
                        const r = {
                            ...i,
                            name: i.name,
                            type: i.type,
                            isEnd: true
                        };
                        this.chunks.push(r);
                    }
                    this.stack.push(e);
                }
            }
            if (e.type === "m" && e.name == "Segment") {
                if (this.segmentOffset != 0) {
                    console.warn("Multiple segments detected!");
                }
                this.segmentOffset = e.dataStart;
                this.emit("segment_offset", this.segmentOffset);
            } else if (e.type === "b" && e.name === "SimpleBlock") {
                const o = ebmlBlock(e.data);
                const { timecode, trackNumber, frames } = o;
                if (this.trackTypes[trackNumber] === 1) {
                    if (!this.firstVideoBlockRead && (this.firstVideoBlockRead = true, this.trackInfo.type === "both" || this.trackInfo.type === "video")) {
                        var CueTime = this.lastClusterTimecode + timecode;
                        this.cues.push({
                            CueTrack: trackNumber,
                            CueClusterPosition: this.lastClusterPosition,
                            CueTime
                        });
                        this.emit("cue_info", {
                            CueTrack: trackNumber,
                            CueClusterPosition: this.lastClusterPosition,
                            CueTime: this.lastClusterTimecode
                        });
                        this.emit("cue", {
                            CueTrack: trackNumber,
                            CueClusterPosition: this.lastClusterPosition,
                            CueTime
                        });
                    }
                    this.last2SimpleBlockVideoTrackTimecode = [
                        this.last2SimpleBlockVideoTrackTimecode[1],
                        timecode
                    ];
                } else if (this.trackTypes[trackNumber] === 2) {
                    if (!this.firstAudioBlockRead && (this.firstAudioBlockRead = true, this.trackInfo.type === "audio")) {
                        CueTime = this.lastClusterTimecode + timecode;
                        this.cues.push({
                            CueTrack: trackNumber,
                            CueClusterPosition: this.lastClusterPosition,
                            CueTime
                        });
                        this.emit("cue_info", {
                            CueTrack: trackNumber,
                            CueClusterPosition: this.lastClusterPosition,
                            CueTime: this.lastClusterTimecode
                        });
                        this.emit("cue", {
                            CueTrack: trackNumber,
                            CueClusterPosition: this.lastClusterPosition,
                            CueTime
                        });
                    }
                    this.last2SimpleBlockAudioTrackTimecode = [
                        this.last2SimpleBlockAudioTrackTimecode[1],
                        timecode
                    ];
                }
                if (this.use_duration_every_simpleblock) {
                    this.emit("duration", {
                        timecodeScale: this.timecodeScale,
                        duration: this.duration
                    });
                }
                if (this.use_webp) {
                    frames.forEach((e)=>{
                        if (e.slice(3, 6).toString("hex") === "9d012a") {
                            const n = VP8BitStreamToRiffWebPBuffer(e);
                            const webp = new Blob([
                                n
                            ], {
                                type: "image/webp"
                            });
                            const currentTime = t.duration;
                            t.emit("webp", {
                                currentTime,
                                webp
                            });
                        }
                    });
                }
            } else {
                if (e.type === "m" && e.name === "Cluster" && e.isEnd === false) {
                    this.firstVideoBlockRead = false;
                    this.firstAudioBlockRead = false;
                    this.emit_segment_info();
                    this.emit("cluster_ptr", e.tagStart);
                    this.lastClusterPosition = e.tagStart;
                } else if (e.type === "u" && e.name === "Timecode") {
                    this.lastClusterTimecode = e.value;
                } else if (e.type === "u" && e.name === "TimecodeScale") {
                    this.timecodeScale = e.value;
                } else if (e.type === "m" && e.name === "TrackEntry") {
                    if (e.isEnd) {
                        this.trackTypes[this.currentTrack.TrackNumber] = this.currentTrack.TrackType;
                        this.trackDefaultDuration[this.currentTrack.TrackNumber] = this.currentTrack.DefaultDuration;
                        this.trackCodecDelay[this.currentTrack.TrackNumber] = this.currentTrack.CodecDelay;
                    } else {
                        this.currentTrack = {
                            TrackNumber: -1,
                            TrackType: -1,
                            DefaultDuration: null,
                            CodecDelay: null
                        };
                    }
                } else if (e.type === "u" && e.name === "TrackType") {
                    this.currentTrack.TrackType = e.value;
                } else if (e.type === "u" && e.name === "TrackNumber") {
                    this.currentTrack.TrackNumber = e.value;
                } else if (e.type === "u" && e.name === "CodecDelay") {
                    this.currentTrack.CodecDelay = e.value;
                } else if (e.type === "u" && e.name === "DefaultDuration") {
                    if (this.drop_default_duration) {
                        console.warn("DefaultDuration detected!, remove it");
                        n = true;
                    } else {
                        this.currentTrack.DefaultDuration = e.value;
                    }
                } else if (e.name === "unknown") {
                    console.warn(e);
                }
            }
            if (!this.metadataloaded && e.dataEnd > 0) {
                this.metadataSize = e.dataEnd;
            }
            if (!n) {
                this.chunks.push(e);
            }
            if (this.logging) {
                this.put(e);
            }
        }
    };
    Object.defineProperty(t.prototype, "duration", {
        get () {
            if (this.trackInfo.type === "nothing") {
                console.warn("no video, no audio track");
                return 0;
            }
            let e = 0;
            let t = 0;
            let n = 0;
            const i = this.trackDefaultDuration[this.trackInfo.trackNumber];
            if (typeof i === "number") {
                e = i;
            } else if (this.trackInfo.type === "both") {
                if (this.last2SimpleBlockAudioTrackTimecode[1] > this.last2SimpleBlockVideoTrackTimecode[1]) {
                    e = (this.last2SimpleBlockAudioTrackTimecode[1] - this.last2SimpleBlockAudioTrackTimecode[0]) * this.timecodeScale;
                    if (typeof (r = this.trackCodecDelay[this.trackTypes.indexOf(2)]) === "number") {
                        t = r;
                    }
                    n = this.last2SimpleBlockAudioTrackTimecode[1];
                } else {
                    e = (this.last2SimpleBlockVideoTrackTimecode[1] - this.last2SimpleBlockVideoTrackTimecode[0]) * this.timecodeScale;
                    if (typeof (r = this.trackCodecDelay[this.trackTypes.indexOf(1)]) === "number") {
                        t = r;
                    }
                    n = this.last2SimpleBlockVideoTrackTimecode[1];
                }
            } else if (this.trackInfo.type === "video") {
                e = (this.last2SimpleBlockVideoTrackTimecode[1] - this.last2SimpleBlockVideoTrackTimecode[0]) * this.timecodeScale;
                if (typeof (r = this.trackCodecDelay[this.trackInfo.trackNumber]) === "number") {
                    t = r;
                }
                n = this.last2SimpleBlockVideoTrackTimecode[1];
            } else if (this.trackInfo.type === "audio") {
                var r;
                e = (this.last2SimpleBlockAudioTrackTimecode[1] - this.last2SimpleBlockAudioTrackTimecode[0]) * this.timecodeScale;
                if (typeof (r = this.trackCodecDelay[this.trackInfo.trackNumber]) === "number") {
                    t = r;
                }
                n = this.last2SimpleBlockAudioTrackTimecode[1];
            }
            const o = ((this.lastClusterTimecode + n) * this.timecodeScale + e - t) / this.timecodeScale;
            return Math.floor(o);
        },
        enumerable: false,
        configurable: true
    });
    t.prototype.addListener = function(t, n) {
        return e.prototype.addListener.call(this, t, n);
    };
    t.prototype.put = function(e) {
        if (!this.hasLoggingStarted) {
            this.hasLoggingStarted = true;
            if (this.logging && this.logGroup) {
                console.groupCollapsed(this.logGroup);
            }
        }
        e.type === "m" ? e.isEnd ? console.groupEnd() : console.group(`${e.name}:${e.tagStart}`) : e.type === "b" ? console.log(e.name, e.type) : console.log(e.name, e.tagStart, e.type, e.value);
    };
    return t;
})(o.EventEmitter);
export default s;
