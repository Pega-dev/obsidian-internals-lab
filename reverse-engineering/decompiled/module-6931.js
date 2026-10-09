function n(e) {
    if (typeof e !== "string") {
        throw new TypeError(`Path must be a string. Received ${JSON.stringify(e)}`);
    }
}
export const basename = function(e, t) {
    let i;
    let r;
    let o;
    let a;
    let s = 0;
    let l = -1;
    if (t !== undefined && typeof t !== "string") {
        throw new TypeError('"ext" argument must be a string');
    }
    n(e);
    i = e.length;
    if (t === undefined || !t.length || t.length > e.length) {
        while(i--){
            if (e.charCodeAt(i) === 47) {
                if (o) {
                    s = i + 1;
                    break;
                }
            } else {
                if (l < 0) {
                    o = true;
                    l = i + 1;
                }
            }
        }
        if (l < 0) {
            return "";
        }
        return e.slice(s, l);
    }
    if (t === e) {
        return "";
    }
    r = -1;
    a = t.length - 1;
    while(i--){
        if (e.charCodeAt(i) === 47) {
            if (o) {
                s = i + 1;
                break;
            }
        } else {
            if (r < 0) {
                o = true;
                r = i + 1;
            }
            a > -1 && (e.charCodeAt(i) === t.charCodeAt(a--) ? a < 0 && (l = i) : (a = -1, l = r));
        }
    }
    if (s === l) {
        l = r;
    } else if (l < 0) {
        l = e.length;
    }
    return e.slice(s, l);
};
export const dirname = function(e) {
    let t;
    let i;
    let r;
    n(e);
    if (!e.length) {
        return ".";
    }
    t = -1;
    r = e.length;
    while(--r){
        if (e.charCodeAt(r) === 47) {
            if (i) {
                t = r;
                break;
            }
        } else {
            if (!i) {
                i = true;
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
    let i;
    let r;
    let o = -1;
    let a = 0;
    let s = -1;
    let l = 0;
    n(e);
    r = e.length;
    while(r--){
        if ((i = e.charCodeAt(r)) !== 47) {
            if (s < 0) {
                t = true;
                s = r + 1;
            }
            i === 46 ? o < 0 ? o = r : l !== 1 && (l = 1) : o > -1 && (l = -1);
        } else if (t) {
            a = r + 1;
            break;
        }
    }
    if (o < 0 || s < 0 || l === 0 || l === 1 && o === s - 1 && o === a + 1) {
        return "";
    }
    return e.slice(o, s);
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
        let i;
        n(e);
        t = e.charCodeAt(0) === 47;
        i = ((e, t)=>{
            let n;
            let i;
            let r = "";
            let o = 0;
            let a = -1;
            let s = 0;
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
                    if (a === l - 1 || s === 1) ;
                    else if (a !== l - 1 && s === 2) {
                        if (r.length < 2 || o !== 2 || r.charCodeAt(r.length - 1) !== 46 || r.charCodeAt(r.length - 2) !== 46) {
                            if (r.length > 2) {
                                if ((i = r.lastIndexOf("/")) !== r.length - 1) {
                                    if (i < 0) {
                                        r = "";
                                        o = 0;
                                    } else {
                                        o = (r = r.slice(0, i)).length - 1 - r.lastIndexOf("/");
                                    }
                                    a = l;
                                    s = 0;
                                    continue;
                                }
                            } else if (r.length) {
                                r = "";
                                o = 0;
                                a = l;
                                s = 0;
                                continue;
                            }
                        }
                        if (t) {
                            r = r.length ? `${r}/..` : "..";
                            o = 2;
                        }
                    } else {
                        if (r.length) {
                            r += `/${e.slice(a + 1, l)}`;
                        } else {
                            r = e.slice(a + 1, l);
                        }
                        o = l - a - 1;
                    }
                    a = l;
                    s = 0;
                } else {
                    if (n === 46 && s > -1) {
                        s++;
                    } else {
                        s = -1;
                    }
                }
            }
            return r;
        })(e, !t);
        if (!(i.length || t)) {
            i = ".";
        }
        if (i.length && e.charCodeAt(e.length - 1) === 47) {
            i += "/";
        }
        if (t) {
            return `/${i}`;
        }
        return i;
    })(e);
};
export const sep = "/";
