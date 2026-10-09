const i = {
    Unimplemented: "UNIMPLEMENTED",
    Unavailable: "UNAVAILABLE"
};
export class I9 extends Error {
    constructor(e, t, n){
        super(e);
        this.message = e;
        this.code = t;
        this.data = n;
    }
}
const o = (e)=>{
    const t = e.CapacitorCustomPlatform || null;
    const n = e.Capacitor || {};
    const o = n.Plugins = n.Plugins || {};
    const a = ()=>{
        if (t !== null) {
            return t.name;
        }
        return ((e)=>{
            if (e?.androidBridge) {
                return "android";
            }
            if (e?.webkit?.messageHandlers?.bridge) {
                return "ios";
            }
            return "web";
        })(e);
    };
    const s = (e)=>n.PluginHeaders?.find((t)=>t.name === e);
    const l = new Map;
    if (!n.convertFileSrc) {
        n.convertFileSrc = (e)=>e;
    }
    n.getPlatform = a;
    n.handleError = (t)=>e.console.error(t);
    n.isNativePlatform = ()=>a() !== "web";
    n.isPluginAvailable = (e)=>{
        const t = l.get(e);
        return !!(t == null ? undefined : t.platforms.has(a())) || !!s(e);
    };
    n.registerPlugin = (e, c = {})=>{
        const u = l.get(e);
        if (u) {
            console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`);
            return u.proxy;
        }
        const h = a();
        const p = s(e);
        let d;
        const f = (o)=>{
            let a;
            const s = (...s)=>{
                const l = (async ()=>{
                    if (!d && h in c) {
                        d = d = typeof c[h] === "function" ? await c[h]() : c[h];
                    } else if (t !== null && !d && "web" in c) {
                        d = d = typeof c.web === "function" ? await c.web() : c.web;
                    }
                    return d;
                })().then((t)=>{
                    const l = ((t, o)=>{
                        if (!p) {
                            if (t) {
                                return t[o]?.bind(t);
                            }
                            throw new I9(`"${e}" plugin is not implemented on ${h}`, i.Unimplemented);
                        }
                        {
                            const i = p == null ? undefined : p.methods.find((e)=>o === e.name);
                            if (i) {
                                if (i.rtype === "promise") {
                                    return (t)=>n.nativePromise(e, o.toString(), t);
                                }
                                return (t, i)=>n.nativeCallback(e, o.toString(), t, i);
                            }
                            if (t) {
                                return t[o]?.bind(t);
                            }
                        }
                    })(t, o);
                    if (l) {
                        const e = l(...s);
                        a = e?.remove;
                        return e;
                    }
                    throw new I9(`"${e}.${o}()" is not implemented on ${h}`, i.Unimplemented);
                });
                if (o === "addListener") {
                    l.remove = async ()=>a();
                }
                return l;
            };
            s.toString = ()=>`${o.toString()}() { [capacitor code] }`;
            Object.defineProperty(s, "name", {
                value: o,
                writable: false,
                configurable: false
            });
            return s;
        };
        const v = f("addListener");
        const g = f("removeListener");
        const m = (eventName, t)=>{
            const n = v({
                eventName
            }, t);
            const remove = async ()=>{
                const callbackId = await n;
                g({
                    eventName,
                    callbackId
                }, t);
            };
            const r = new Promise((resolve)=>n.then(()=>resolve({
                        remove
                    })));
            r.remove = async ()=>{
                console.warn("Using addListener() without 'await' is deprecated.");
                await remove();
            };
            return r;
        };
        const proxy = new Proxy({}, {
            get (e, t) {
                switch(t){
                    case "$$typeof":
                        return;
                    case "toJSON":
                        return ()=>({});
                    case "addListener":
                        if (p) {
                            return m;
                        }
                        return v;
                    case "removeListener":
                        return g;
                    default:
                        return f(t);
                }
            }
        });
        o[e] = proxy;
        l.set(e, {
            name: e,
            proxy,
            platforms: new Set([
                ...Object.keys(c),
                ...p ? [
                    h
                ] : []
            ])
        });
        return proxy;
    };
    n.Exception = I9;
    n.DEBUG = !!n.DEBUG;
    n.isLoggingEnabled = !!n.isLoggingEnabled;
    return n;
};
export const Ii = ((e)=>e.Capacitor = o(e))(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global !== undefined ? global : {});
export const F3 = Ii.registerPlugin;
export class E_ {
    constructor(){
        this.listeners = {};
        this.retainedEventArguments = {};
        this.windowListeners = {};
    }
    addListener(e, t) {
        let n = false;
        if (!this.listeners[e]) {
            this.listeners[e] = [];
            n = true;
        }
        this.listeners[e].push(t);
        const i = this.windowListeners[e];
        if (i && !i.registered) {
            this.addWindowListener(i);
        }
        if (n) {
            this.sendRetainedArgumentsForEvent(e);
        }
        return Promise.resolve({
            remove: async ()=>this.removeListener(e, t)
        });
    }
    async removeAllListeners() {
        this.listeners = {};
        for(const e in this.windowListeners){
            this.removeWindowListener(this.windowListeners[e]);
        }
        this.windowListeners = {};
    }
    notifyListeners(e, t, n) {
        const i = this.listeners[e];
        if (i) {
            i.forEach((e)=>e(t));
        } else if (n) {
            let n = this.retainedEventArguments[e];
            if (!n) {
                n = [];
            }
            n.push(t);
            this.retainedEventArguments[e] = n;
        }
    }
    hasListeners(e) {
        return !!this.listeners[e].length;
    }
    registerWindowListener(windowEventName, pluginEventName) {
        this.windowListeners[pluginEventName] = {
            registered: false,
            windowEventName,
            pluginEventName,
            handler: (e)=>{
                this.notifyListeners(pluginEventName, e);
            }
        };
    }
    unimplemented(e = "not implemented") {
        return new Ii.Exception(e, i.Unimplemented);
    }
    unavailable(e = "not available") {
        return new Ii.Exception(e, i.Unavailable);
    }
    async removeListener(e, t) {
        const n = this.listeners[e];
        if (!n) {
            return;
        }
        const i = n.indexOf(t);
        this.listeners[e].splice(i, 1);
        if (!this.listeners[e].length) {
            this.removeWindowListener(this.windowListeners[e]);
        }
    }
    addWindowListener(e) {
        window.addEventListener(e.windowEventName, e.handler);
        e.registered = true;
    }
    removeWindowListener(e) {
        if (e) {
            window.removeEventListener(e.windowEventName, e.handler);
            e.registered = false;
        }
    }
    sendRetainedArgumentsForEvent(e) {
        const t = this.retainedEventArguments[e];
        if (t) {
            delete this.retainedEventArguments[e];
            t.forEach((t)=>{
                this.notifyListeners(e, t);
            });
        }
    }
}
const c = (e)=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
const u = (e)=>e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
class h extends E_ {
    async getCookies() {
        const document_cookie = document.cookie;
        const t = {};
        document_cookie.split(";").forEach((e)=>{
            if (e.length <= 0) {
                return;
            }
            let [n, i] = e.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
            n = u(n).trim();
            i = u(i).trim();
            t[n] = i;
        });
        return t;
    }
    async setCookie(e) {
        try {
            const t = c(e.key);
            const n = c(e.value);
            const i = `; expires=${(e.expires || "").replace("expires=", "")}`;
            const r = (e.path || "/").replace("path=", "");
            const o = e.url != null && e.url.length > 0 ? `domain=${e.url}` : "";
            document.cookie = `${t}=${n || ""}${i}; path=${r}; ${o};`;
        } catch (error) {
            return Promise.reject(error);
        }
    }
    async deleteCookie(e) {
        try {
            document.cookie = `${e.key}=; Max-Age=0`;
        } catch (error) {
            return Promise.reject(error);
        }
    }
    async clearCookies() {
        try {
            const e = document.cookie.split(";") || [];
            for (const t of e){
                document.cookie = t.replace(/^ +/, "").replace(/=.*/, `=;expires=${(new Date).toUTCString()};path=/`);
            }
        } catch (error) {
            return Promise.reject(error);
        }
    }
    async clearAllCookies() {
        try {
            await this.clearCookies();
        } catch (error) {
            return Promise.reject(error);
        }
    }
}
F3("CapacitorCookies", {
    web: ()=>new h
});
const p = (e, t = {})=>{
    const n = {
        method: e.method || "GET",
        headers: e.headers,
        ...t
    };
    const i = ((e = {})=>{
        const t = Object.keys(e);
        return Object.keys(e).map((e)=>e.toLocaleLowerCase()).reduce((acc, item, index)=>{
            acc[item] = e[t[index]];
            return acc;
        }, {});
    })(e.headers)["content-type"] || "";
    if (typeof e.data === "string") {
        n.body = e.data;
    } else if (i.includes("application/x-www-form-urlencoded")) {
        const t = new URLSearchParams;
        for (const [n, i] of Object.entries(e.data || {})){
            t.set(n, i);
        }
        n.body = t.toString();
    } else if (i.includes("multipart/form-data") || e.data instanceof FormData) {
        const t = new FormData;
        if (e.data instanceof FormData) {
            e.data.forEach((e, n)=>{
                t.append(n, e);
            });
        } else {
            for (const n of Object.keys(e.data)){
                t.append(n, e.data[n]);
            }
        }
        n.body = t;
        const i = new Headers(n.headers);
        i.delete("content-type");
        n.headers = i;
    } else {
        if (i.includes("application/json") || typeof e.data === "object") {
            n.body = JSON.stringify(e.data);
        }
    }
    return n;
};
class d extends E_ {
    async request(e) {
        const t = p(e, e.webFetchExtra);
        const n = ((e, t = true)=>{
            if (e) {
                return Object.entries(e).reduce((acc, [i, r])=>{
                    let o;
                    let a;
                    if (Array.isArray(r)) {
                        a = "";
                        r.forEach((e)=>{
                            o = t ? encodeURIComponent(e) : e;
                            a += `${i}=${o}&`;
                        });
                        a.slice(0, -1);
                    } else {
                        o = t ? encodeURIComponent(r) : r;
                        a = `${i}=${o}`;
                    }
                    return `${acc}&${a}`;
                }, "").substr(1);
            }
            return null;
        })(e.params, e.shouldEncodeUrlParams);
        const i = n ? `${e.url}?${n}` : e.url;
        const r = await fetch(i, t);
        const o = r.headers.get("content-type") || "";
        let a;
        let s;
        let { responseType = "text" } = r.ok ? e : {};
        if (o.includes("application/json")) {
            responseType = "json";
        }
        switch(responseType){
            case "arraybuffer":
            case "blob":
                s = await r.blob();
                a = await (async (e)=>new Promise((resolve, reject)=>{
                        const i = new FileReader;
                        i.onload = ()=>{
                            const i_result = i.result;
                            resolve(i_result.indexOf(",") >= 0 ? i_result.split(",")[1] : i_result);
                        };
                        i.onerror = (e)=>reject(e);
                        i.readAsDataURL(e);
                    }))(s);
                break;
            case "json":
                a = await r.json();
                break;
            default:
                a = await r.text();
        }
        const headers = {};
        r.headers.forEach((e, t)=>{
            headers[t] = e;
        });
        return {
            data: a,
            headers,
            status: r.status,
            url: r.url
        };
    }
    async get(e) {
        return this.request({
            ...e,
            method: "GET"
        });
    }
    async post(e) {
        return this.request({
            ...e,
            method: "POST"
        });
    }
    async put(e) {
        return this.request({
            ...e,
            method: "PUT"
        });
    }
    async patch(e) {
        return this.request({
            ...e,
            method: "PATCH"
        });
    }
    async delete(e) {
        return this.request({
            ...e,
            method: "DELETE"
        });
    }
}
F3("CapacitorHttp", {
    web: ()=>new d
});
