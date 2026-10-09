let t;
const n = typeof Reflect === "object" ? Reflect : null;
const i = n && typeof n.apply === "function" ? n.apply : (e, t, n)=>Function.prototype.apply.call(e, t, n);
t = n && typeof n.ownKeys === "function" ? n.ownKeys : Object.getOwnPropertySymbols ? (e)=>Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e)) : (e)=>Object.getOwnPropertyNames(e);
const r = Number.isNaN || ((e)=>e != e);
function o() {
    o.init.call(this);
}
export default o;
export const once = o.once = function(e, t) {
    return new Promise((resolve, reject)=>{
        function r(n) {
            e.removeListener(t, o);
            reject(n);
        }
        function o() {
            if (typeof e.removeListener === "function") {
                e.removeListener("error", r);
            }
            resolve([].slice.call(arguments));
        }
        v(e, t, o, {
            once: true
        });
        if (t !== "error") {
            ((e, t, n)=>{
                if (typeof e.on === "function") {
                    v(e, "error", t, n);
                }
            })(e, r, {
                once: true
            });
        }
    });
};
o.EventEmitter = o;
o.prototype._events = undefined;
o.prototype._eventsCount = 0;
o.prototype._maxListeners = undefined;
let a = 10;
function s(e) {
    if (typeof e !== "function") {
        throw new TypeError(`The "listener" argument must be of type Function. Received type ${typeof e}`);
    }
}
function l(e) {
    if (e._maxListeners === undefined) {
        return o.defaultMaxListeners;
    }
    return e._maxListeners;
}
function c(e, t, n, i) {
    let r;
    let o;
    let a;
    let c;
    s(n);
    if ((o = e._events) === undefined) {
        o = e._events = Object.create(null);
        e._eventsCount = 0;
    } else {
        if (o.newListener !== undefined) {
            e.emit("newListener", t, n.listener ? n.listener : n);
            o = e._events;
        }
        a = o[t];
    }
    if (a === undefined) {
        a = o[t] = n;
        ++e._eventsCount;
    } else {
        if (typeof a === "function") {
            a = o[t] = i ? [
                n,
                a
            ] : [
                a,
                n
            ];
        } else if (i) {
            a.unshift(n);
        } else {
            a.push(n);
        }
        if ((r = l(e)) > 0 && a.length > r && !a.warned) {
            a.warned = true;
            const u = new Error(`Possible EventEmitter memory leak detected. ${a.length} ${String(t)} listeners added. Use emitter.setMaxListeners() to increase limit`);
            u.name = "MaxListenersExceededWarning";
            u.emitter = e;
            u.type = t;
            u.count = a.length;
            c = u;
            if (console && console.warn) {
                console.warn(c);
            }
        }
    }
    return e;
}
function u() {
    if (!this.fired) {
        this.target.removeListener(this.type, this.wrapFn);
        this.fired = true;
        if (arguments.length === 0) {
            return this.listener.call(this.target);
        }
        return this.listener.apply(this.target, arguments);
    }
}
function h(target, type, listener) {
    const i = {
        fired: false,
        wrapFn: undefined,
        target,
        type,
        listener
    };
    const r = u.bind(i);
    r.listener = listener;
    i.wrapFn = r;
    return r;
}
function p({ _events }, t, n) {
    if (_events === undefined) {
        return [];
    }
    const r = _events[t];
    if (r === undefined) {
        return [];
    }
    if (typeof r === "function") {
        if (n) {
            return [
                r.listener || r
            ];
        }
        return [
            r
        ];
    }
    if (n) {
        return ((e)=>{
            for(var t = new Array(e.length), n = 0; n < t.length; ++n){
                t[n] = e[n].listener || e[n];
            }
            return t;
        })(r);
    }
    return f(r, r.length);
}
function d(e) {
    const _events = this._events;
    if (_events !== undefined) {
        const n = _events[e];
        if (typeof n === "function") {
            return 1;
        }
        if (n !== undefined) {
            return n.length;
        }
    }
    return 0;
}
function f(e, t) {
    const n = new Array(t);
    for(let i = 0; i < t; ++i){
        n[i] = e[i];
    }
    return n;
}
function v(e, t, n, i) {
    if (typeof e.on === "function") {
        if (i.once) {
            e.once(t, n);
        } else {
            e.on(t, n);
        }
    } else {
        if (typeof e.addEventListener !== "function") {
            throw new TypeError(`The "emitter" argument must be of type EventEmitter. Received type ${typeof e}`);
        }
        e.addEventListener(t, function r(o) {
            if (i.once) {
                e.removeEventListener(t, r);
            }
            n(o);
        });
    }
}
Object.defineProperty(o, "defaultMaxListeners", {
    enumerable: true,
    get () {
        return a;
    },
    set (e) {
        if (typeof e !== "number" || e < 0 || r(e)) {
            throw new RangeError(`The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ${e}.`);
        }
        a = e;
    }
});
o.init = function() {
    if (!(this._events !== undefined && this._events !== Object.getPrototypeOf(this)._events)) {
        this._events = Object.create(null);
        this._eventsCount = 0;
    }
    this._maxListeners = this._maxListeners || undefined;
};
o.prototype.setMaxListeners = function(e) {
    if (typeof e !== "number" || e < 0 || r(e)) {
        throw new RangeError(`The value of "n" is out of range. It must be a non-negative number. Received ${e}.`);
    }
    this._maxListeners = e;
    return this;
};
o.prototype.getMaxListeners = function() {
    return l(this);
};
o.prototype.emit = function(e) {
    const t = [];
    for(var n = 1; n < arguments.length; n++){
        t.push(arguments[n]);
    }
    let r = e === "error";
    const _events = this._events;
    if (_events !== undefined) {
        r = r && _events.error === undefined;
    } else if (!r) {
        return false;
    }
    if (r) {
        let a;
        if (t.length > 0) {
            a = t[0];
        }
        if (a instanceof Error) {
            throw a;
        }
        const s = new Error(`Unhandled error.${a ? ` (${a.message})` : ""}`);
        s.context = a;
        throw s;
    }
    const l = _events[e];
    if (l === undefined) {
        return false;
    }
    if (typeof l === "function") {
        i(l, this, t);
    } else {
        const c = l.length;
        const u = f(l, c);
        for(n = 0; n < c; ++n){
            i(u[n], this, t);
        }
    }
    return true;
};
o.prototype.addListener = function(e, t) {
    return c(this, e, t, false);
};
o.prototype.on = o.prototype.addListener;
o.prototype.prependListener = function(e, t) {
    return c(this, e, t, true);
};
o.prototype.once = function(e, t) {
    s(t);
    this.on(e, h(this, e, t));
    return this;
};
o.prototype.prependOnceListener = function(e, t) {
    s(t);
    this.prependListener(e, h(this, e, t));
    return this;
};
o.prototype.removeListener = function(e, t) {
    let n;
    let i;
    let r;
    let o;
    let a;
    s(t);
    if ((i = this._events) === undefined) {
        return this;
    }
    if ((n = i[e]) === undefined) {
        return this;
    }
    if (n === t || n.listener === t) {
        if (--this._eventsCount == 0) {
            this._events = Object.create(null);
        } else {
            delete i[e];
            if (i.removeListener) {
                this.emit("removeListener", e, n.listener || t);
            }
        }
    } else if (typeof n !== "function") {
        r = -1;
        for(o = n.length - 1; o >= 0; o--){
            if (n[o] === t || n[o].listener === t) {
                a = n[o].listener;
                r = o;
                break;
            }
        }
        if (r < 0) {
            return this;
        }
        if (r === 0) {
            n.shift();
        } else {
            ((e, t)=>{
                for(; t + 1 < e.length; t++){
                    e[t] = e[t + 1];
                }
                e.pop();
            })(n, r);
        }
        if (n.length === 1) {
            i[e] = n[0];
        }
        if (i.removeListener !== undefined) {
            this.emit("removeListener", e, a || t);
        }
    }
    return this;
};
o.prototype.off = o.prototype.removeListener;
o.prototype.removeAllListeners = function(e) {
    let t;
    let n;
    let i;
    if ((n = this._events) === undefined) {
        return this;
    }
    if (n.removeListener === undefined) {
        if (arguments.length === 0) {
            this._events = Object.create(null);
            this._eventsCount = 0;
        } else {
            n[e] !== undefined && (--this._eventsCount == 0 ? this._events = Object.create(null) : delete n[e]);
        }
        return this;
    }
    if (arguments.length === 0) {
        let r;
        const o = Object.keys(n);
        for(i = 0; i < o.length; ++i){
            if ((r = o[i]) !== "removeListener") {
                this.removeAllListeners(r);
            }
        }
        this.removeAllListeners("removeListener");
        this._events = Object.create(null);
        this._eventsCount = 0;
        return this;
    }
    if (typeof (t = n[e]) === "function") {
        this.removeListener(e, t);
    } else if (t !== undefined) {
        for(i = t.length - 1; i >= 0; i--){
            this.removeListener(e, t[i]);
        }
    }
    return this;
};
o.prototype.listeners = function(e) {
    return p(this, e, true);
};
o.prototype.rawListeners = function(e) {
    return p(this, e, false);
};
o.listenerCount = (e, t)=>{
    if (typeof e.listenerCount === "function") {
        return e.listenerCount(t);
    }
    return d.call(e, t);
};
o.prototype.listenerCount = d;
o.prototype.eventNames = function() {
    if (this._eventsCount > 0) {
        return t(this._events);
    }
    return [];
};
