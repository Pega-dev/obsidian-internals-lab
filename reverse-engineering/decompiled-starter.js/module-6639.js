const n = {
    Unimplemented: "UNIMPLEMENTED",
    Unavailable: "UNAVAILABLE"
};
class r extends Error {
    constructor(a, e, t){
        super(a);
        this.message = a;
        this.code = e;
        this.data = t;
    }
}
const i = (a)=>{
    const e = a.CapacitorCustomPlatform || null;
    const t = a.Capacitor || {};
    const i = t.Plugins = t.Plugins || {};
    const o = ()=>{
        if (e !== null) {
            return e.name;
        }
        return ((a)=>{
            if (a?.androidBridge) {
                return "android";
            }
            if (a?.webkit?.messageHandlers?.bridge) {
                return "ios";
            }
            return "web";
        })(a);
    };
    const l = (a)=>t.PluginHeaders?.find((e)=>e.name === a);
    const s = new Map;
    if (!t.convertFileSrc) {
        t.convertFileSrc = (a)=>a;
    }
    t.getPlatform = o;
    t.handleError = (e)=>a.console.error(e);
    t.isNativePlatform = ()=>o() !== "web";
    t.isPluginAvailable = (a)=>{
        const e = s.get(a);
        return !!(e == null ? undefined : e.platforms.has(o())) || !!l(a);
    };
    t.registerPlugin = (a, M = {})=>{
        const h = s.get(a);
        if (h) {
            console.warn(`Capacitor plugin "${a}" already registered. Cannot register plugins twice.`);
            return h.proxy;
        }
        const c = o();
        const u = l(a);
        let v;
        const d = (i)=>{
            let o;
            const l = (...l)=>{
                const s = (async ()=>{
                    if (!v && c in M) {
                        v = v = typeof M[c] === "function" ? await M[c]() : M[c];
                    } else if (e !== null && !v && "web" in M) {
                        v = v = typeof M.web === "function" ? await M.web() : M.web;
                    }
                    return v;
                })().then((e)=>{
                    const s = ((e, i)=>{
                        if (!u) {
                            if (e) {
                                return e[i]?.bind(e);
                            }
                            throw new r(`"${a}" plugin is not implemented on ${c}`, n.Unimplemented);
                        }
                        {
                            const n = u == null ? undefined : u.methods.find((a)=>i === a.name);
                            if (n) {
                                if (n.rtype === "promise") {
                                    return (e)=>t.nativePromise(a, i.toString(), e);
                                }
                                return (e, n)=>t.nativeCallback(a, i.toString(), e, n);
                            }
                            if (e) {
                                return e[i]?.bind(e);
                            }
                        }
                    })(e, i);
                    if (s) {
                        const a = s(...l);
                        o = a?.remove;
                        return a;
                    }
                    throw new r(`"${a}.${i}()" is not implemented on ${c}`, n.Unimplemented);
                });
                if (i === "addListener") {
                    s.remove = async ()=>o();
                }
                return s;
            };
            l.toString = ()=>`${i.toString()}() { [capacitor code] }`;
            Object.defineProperty(l, "name", {
                value: i,
                writable: false,
                configurable: false
            });
            return l;
        };
        const m = d("addListener");
        const p = d("removeListener");
        const f = (eventName, e)=>{
            const t = m({
                eventName
            }, e);
            const remove = async ()=>{
                const callbackId = await t;
                p({
                    eventName,
                    callbackId
                }, e);
            };
            const r = new Promise((resolve)=>t.then(()=>resolve({
                        remove
                    })));
            r.remove = async ()=>{
                console.warn("Using addListener() without 'await' is deprecated.");
                await remove();
            };
            return r;
        };
        const proxy = new Proxy({}, {
            get (a, e) {
                switch(e){
                    case "$$typeof":
                        return;
                    case "toJSON":
                        return ()=>({});
                    case "addListener":
                        if (u) {
                            return f;
                        }
                        return m;
                    case "removeListener":
                        return p;
                    default:
                        return d(e);
                }
            }
        });
        i[a] = proxy;
        s.set(a, {
            name: a,
            proxy,
            platforms: new Set([
                ...Object.keys(M),
                ...u ? [
                    c
                ] : []
            ])
        });
        return proxy;
    };
    t.Exception = r;
    t.DEBUG = !!t.DEBUG;
    t.isLoggingEnabled = !!t.isLoggingEnabled;
    return t;
};
export const Ii = ((a)=>a.Capacitor = i(a))(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global !== undefined ? global : {});
export const F3 = Ii.registerPlugin;
export class E_ {
    constructor(){
        this.listeners = {};
        this.retainedEventArguments = {};
        this.windowListeners = {};
    }
    addListener(a, e) {
        let t = false;
        if (!this.listeners[a]) {
            this.listeners[a] = [];
            t = true;
        }
        this.listeners[a].push(e);
        const n = this.windowListeners[a];
        if (n && !n.registered) {
            this.addWindowListener(n);
        }
        if (t) {
            this.sendRetainedArgumentsForEvent(a);
        }
        return Promise.resolve({
            remove: async ()=>this.removeListener(a, e)
        });
    }
    async removeAllListeners() {
        this.listeners = {};
        for(const a in this.windowListeners){
            this.removeWindowListener(this.windowListeners[a]);
        }
        this.windowListeners = {};
    }
    notifyListeners(a, e, t) {
        const n = this.listeners[a];
        if (n) {
            n.forEach((a)=>a(e));
        } else if (t) {
            let t = this.retainedEventArguments[a];
            if (!t) {
                t = [];
            }
            t.push(e);
            this.retainedEventArguments[a] = t;
        }
    }
    hasListeners(a) {
        return !!this.listeners[a].length;
    }
    registerWindowListener(windowEventName, pluginEventName) {
        this.windowListeners[pluginEventName] = {
            registered: false,
            windowEventName,
            pluginEventName,
            handler: (a)=>{
                this.notifyListeners(pluginEventName, a);
            }
        };
    }
    unimplemented(a = "not implemented") {
        return new Ii.Exception(a, n.Unimplemented);
    }
    unavailable(a = "not available") {
        return new Ii.Exception(a, n.Unavailable);
    }
    async removeListener(a, e) {
        const t = this.listeners[a];
        if (!t) {
            return;
        }
        const n = t.indexOf(e);
        this.listeners[a].splice(n, 1);
        if (!this.listeners[a].length) {
            this.removeWindowListener(this.windowListeners[a]);
        }
    }
    addWindowListener(a) {
        window.addEventListener(a.windowEventName, a.handler);
        a.registered = true;
    }
    removeWindowListener(a) {
        if (a) {
            window.removeEventListener(a.windowEventName, a.handler);
            a.registered = false;
        }
    }
    sendRetainedArgumentsForEvent(a) {
        const e = this.retainedEventArguments[a];
        if (e) {
            delete this.retainedEventArguments[a];
            e.forEach((e)=>{
                this.notifyListeners(a, e);
            });
        }
    }
}
const M = (a)=>encodeURIComponent(a).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
const h = (a)=>a.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
class c extends E_ {
    async getCookies() {
        const document_cookie = document.cookie;
        const e = {};
        document_cookie.split(";").forEach((a)=>{
            if (a.length <= 0) {
                return;
            }
            let [t, n] = a.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
            t = h(t).trim();
            n = h(n).trim();
            e[t] = n;
        });
        return e;
    }
    async setCookie(a) {
        try {
            const e = M(a.key);
            const t = M(a.value);
            const n = `; expires=${(a.expires || "").replace("expires=", "")}`;
            const r = (a.path || "/").replace("path=", "");
            const i = a.url != null && a.url.length > 0 ? `domain=${a.url}` : "";
            document.cookie = `${e}=${t || ""}${n}; path=${r}; ${i};`;
        } catch (error) {
            return Promise.reject(error);
        }
    }
    async deleteCookie(a) {
        try {
            document.cookie = `${a.key}=; Max-Age=0`;
        } catch (error) {
            return Promise.reject(error);
        }
    }
    async clearCookies() {
        try {
            const a = document.cookie.split(";") || [];
            for (const e of a){
                document.cookie = e.replace(/^ +/, "").replace(/=.*/, `=;expires=${(new Date).toUTCString()};path=/`);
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
    web: ()=>new c
});
const u = (a, e = {})=>{
    const t = {
        method: a.method || "GET",
        headers: a.headers,
        ...e
    };
    const n = ((a = {})=>{
        const e = Object.keys(a);
        const t = Object.keys(a).map((a)=>a.toLocaleLowerCase()).reduce((acc, item, index)=>{
            acc[item] = a[e[index]];
            return acc;
        }, {});
        return t;
    })(a.headers);
    const r = n["content-type"] || "";
    if (typeof a.data === "string") {
        t.body = a.data;
    } else if (r.includes("application/x-www-form-urlencoded")) {
        const e = new URLSearchParams;
        for (const [t, n] of Object.entries(a.data || {})){
            e.set(t, n);
        }
        t.body = e.toString();
    } else if (r.includes("multipart/form-data") || a.data instanceof FormData) {
        const e = new FormData;
        if (a.data instanceof FormData) {
            a.data.forEach((a, t)=>{
                e.append(t, a);
            });
        } else {
            for (const t of Object.keys(a.data)){
                e.append(t, a.data[t]);
            }
        }
        t.body = e;
        const n = new Headers(t.headers);
        n.delete("content-type");
        t.headers = n;
    } else {
        if (r.includes("application/json") || typeof a.data === "object") {
            t.body = JSON.stringify(a.data);
        }
    }
    return t;
};
class v extends E_ {
    async request(a) {
        const e = u(a, a.webFetchExtra);
        const t = ((a, e = true)=>{
            if (!a) {
                return null;
            }
            const t = Object.entries(a).reduce((acc, [n, r])=>{
                let i;
                let o;
                if (Array.isArray(r)) {
                    o = "";
                    r.forEach((a)=>{
                        i = e ? encodeURIComponent(a) : a;
                        o += `${n}=${i}&`;
                    });
                    o.slice(0, -1);
                } else {
                    i = e ? encodeURIComponent(r) : r;
                    o = `${n}=${i}`;
                }
                return `${acc}&${o}`;
            }, "");
            return t.substr(1);
        })(a.params, a.shouldEncodeUrlParams);
        const n = t ? `${a.url}?${t}` : a.url;
        const r = await fetch(n, e);
        const i = r.headers.get("content-type") || "";
        let o;
        let l;
        let { responseType = "text" } = r.ok ? a : {};
        if (i.includes("application/json")) {
            responseType = "json";
        }
        switch(responseType){
            case "arraybuffer":
            case "blob":
                l = await r.blob();
                o = await (async (a)=>new Promise((resolve, reject)=>{
                        const n = new FileReader;
                        n.onload = ()=>{
                            const n_result = n.result;
                            resolve(n_result.indexOf(",") >= 0 ? n_result.split(",")[1] : n_result);
                        };
                        n.onerror = (a)=>reject(a);
                        n.readAsDataURL(a);
                    }))(l);
                break;
            case "json":
                o = await r.json();
                break;
            default:
                o = await r.text();
        }
        const headers = {};
        r.headers.forEach((a, e)=>{
            headers[e] = a;
        });
        return {
            data: o,
            headers,
            status: r.status,
            url: r.url
        };
    }
    async get(a) {
        return this.request({
            ...a,
            method: "GET"
        });
    }
    async post(a) {
        return this.request({
            ...a,
            method: "POST"
        });
    }
    async put(a) {
        return this.request({
            ...a,
            method: "PUT"
        });
    }
    async patch(a) {
        return this.request({
            ...a,
            method: "PATCH"
        });
    }
    async delete(a) {
        return this.request({
            ...a,
            method: "DELETE"
        });
    }
}
F3("CapacitorHttp", {
    web: ()=>new v
});
