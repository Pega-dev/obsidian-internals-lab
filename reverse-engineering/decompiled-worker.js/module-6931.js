function n(e) {
    if (typeof e !== "string") {
        throw new TypeError(`Path must be a string. Received ${JSON.stringify(e)}`);
    }
}
export const basename = function(e, t) {
    let r;
    let i;
    let o;
    let s;
    let a = 0;
    let l = -1;
    if (t !== undefined && typeof t !== "string") {
        throw new TypeError('"ext" argument must be a string');
    }
    n(e);
    r = e.length;
    if (t === undefined || !t.length || t.length > e.length) {
        while(r--){
            if (e.charCodeAt(r) === 47) {
                if (o) {
                    a = r + 1;
                    break;
                }
            } else {
                if (l < 0) {
                    o = true;
                    l = r + 1;
                }
            }
        }
        if (l < 0) {
            return "";
        }
        return e.slice(a, l);
    }
    if (t === e) {
        return "";
    }
    i = -1;
    s = t.length - 1;
    while(r--){
        if (e.charCodeAt(r) === 47) {
            if (o) {
                a = r + 1;
                break;
            }
        } else {
            if (i < 0) {
                o = true;
                i = r + 1;
            }
            s > -1 && (e.charCodeAt(r) === t.charCodeAt(s--) ? s < 0 && (l = r) : (s = -1, l = i));
        }
    }
    if (a === l) {
        l = i;
    } else if (l < 0) {
        l = e.length;
    }
    return e.slice(a, l);
};
export const dirname = function(e) {
    let t;
    let r;
    let i;
    n(e);
    if (!e.length) {
        return ".";
    }
    t = -1;
    i = e.length;
    while(--i){
        if (e.charCodeAt(i) === 47) {
            if (r) {
                t = i;
                break;
            }
        } else {
            if (!r) {
                r = true;
            }
        }
    }
    if (t < 0) {
        if (e.charCodeAt(0) === 47) {
            return "/";
        }
        return ".";
    }
    if (t === 1 && e.charCodeAt(0) === 47) {
        return "//";
    }
    return e.slice(0, t);
};
export const extname = function(e) {
    let t;
    let r;
    let i;
    let o = -1;
    let s = 0;
    let a = -1;
    let l = 0;
    n(e);
    i = e.length;
    while(i--){
        if ((r = e.charCodeAt(i)) !== 47) {
            if (a < 0) {
                t = true;
                a = i + 1;
            }
            r === 46 ? o < 0 ? o = i : l !== 1 && (l = 1) : o > -1 && (l = -1);
        } else if (t) {
            s = i + 1;
            break;
        }
    }
    if (o < 0 || a < 0 || l === 0 || l === 1 && o === a - 1 && o === s + 1) {
        return "";
    }
    return e.slice(o, a);
};
export const join = function() {
    let e;
    let t = -1;
    while(++t < arguments.length){
        n(arguments[t]);
        if (arguments[t]) {
            e = e === undefined ? arguments[t] : `${e}/${arguments[t]}`;
        }
    }
    if (e === undefined) {
        return ".";
    }
    return ((e)=>{
        let t;
        let r;
        n(e);
        t = e.charCodeAt(0) === 47;
        r = ((e, t)=>{
            let n;
            let r;
            let i = "";
            let o = 0;
            let s = -1;
            let a = 0;
            let l = -1;
            while(++l <= e.length){
                if (l < e.length) {
                    n = e.charCodeAt(l);
                } else {
                    if (n === 47) {
                        break;
                    }
                    n = 47;
                }
                if (n === 47) {
                    if (s === l - 1 || a === 1) ;
                    else if (s !== l - 1 && a === 2) {
                        if (i.length < 2 || o !== 2 || i.charCodeAt(i.length - 1) !== 46 || i.charCodeAt(i.length - 2) !== 46) {
                            if (i.length > 2) {
                                if ((r = i.lastIndexOf("/")) !== i.length - 1) {
                                    if (r < 0) {
                                        i = "";
                                        o = 0;
                                    } else {
                                        o = (i = i.slice(0, r)).length - 1 - i.lastIndexOf("/");
                                    }
                                    s = l;
                                    a = 0;
                                    continue;
                                }
                            } else if (i.length) {
                                i = "";
                                o = 0;
                                s = l;
                                a = 0;
                                continue;
                            }
                        }
                        if (t) {
                            i = i.length ? `${i}/..` : "..";
                            o = 2;
                        }
                    } else {
                        if (i.length) {
                            i += `/${e.slice(s + 1, l)}`;
                        } else {
                            i = e.slice(s + 1, l);
                        }
                        o = l - s - 1;
                    }
                    s = l;
                    a = 0;
                } else {
                    if (n === 46 && a > -1) {
                        a++;
                    } else {
                        a = -1;
                    }
                }
            }
            return i;
        })(e, !t);
        if (!(r.length || t)) {
            r = ".";
        }
        if (r.length && e.charCodeAt(e.length - 1) === 47) {
            r += "/";
        }
        if (t) {
            return `/${r}`;
        }
        return r;
    })(e);
};
export const sep = "/";
