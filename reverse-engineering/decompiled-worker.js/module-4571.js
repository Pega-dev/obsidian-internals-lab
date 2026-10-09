import { basename, dirname, extname, join, sep } from "./module-6931.js";
import { cwd } from "./module-7512.js";
import o from "./module-2660.js";
export default l;
const hasOwnProperty = {}.hasOwnProperty;
const a = [
    "history",
    "path",
    "basename",
    "stem",
    "extname",
    "dirname"
];
function l(contents) {
    let t;
    let n;
    if (contents) {
        if (typeof contents === "string" || o(contents)) {
            contents = {
                contents
            };
        } else if ("message" in contents && "messages" in contents) {
            return contents;
        }
    } else {
        contents = {};
    }
    if (!(this instanceof l)) {
        return new l(contents);
    }
    this.data = {};
    this.messages = [];
    this.history = [];
    this.cwd = cwd();
    for(n = -1; ++n < a.length;){
        t = a[n];
        if (hasOwnProperty.call(contents, t)) {
            this[t] = contents[t];
        }
    }
    for(t in contents){
        if (a.indexOf(t) < 0) {
            this[t] = contents[t];
        }
    }
}
function c(e, t) {
    if (e && e.indexOf(sep) > -1) {
        throw new Error(`\`${t}\` cannot be a path: did not expect \`${sep}\``);
    }
}
function u(e, t) {
    if (!e) {
        throw new Error(`\`${t}\` cannot be empty`);
    }
}
function f(path, t) {
    if (!path) {
        throw new Error(`Setting \`${t}\` requires \`path\` to be set too`);
    }
}
l.prototype.toString = function(e) {
    return (this.contents || "").toString(e);
};
Object.defineProperty(l.prototype, "path", {
    get () {
        return this.history[this.history.length - 1];
    },
    set (e) {
        u(e, "path");
        if (this.path !== e) {
            this.history.push(e);
        }
    }
});
Object.defineProperty(l.prototype, "dirname", {
    get () {
        if (typeof this.path === "string") {
            return dirname(this.path);
        }
    },
    set (e) {
        f(this.path, "dirname");
        this.path = join(e || "", this.basename);
    }
});
Object.defineProperty(l.prototype, "basename", {
    get () {
        if (typeof this.path === "string") {
            return basename(this.path);
        }
    },
    set (e) {
        u(e, "basename");
        c(e, "basename");
        this.path = join(this.dirname || "", e);
    }
});
Object.defineProperty(l.prototype, "extname", {
    get () {
        if (typeof this.path === "string") {
            return extname(this.path);
        }
    },
    set (e) {
        c(e, "extname");
        f(this.path, "extname");
        if (e) {
            if (e.charCodeAt(0) !== 46) {
                throw new Error("`extname` must start with `.`");
            }
            if (e.indexOf(".", 1) > -1) {
                throw new Error("`extname` cannot contain multiple dots");
            }
        }
        this.path = join(this.dirname, this.stem + (e || ""));
    }
});
Object.defineProperty(l.prototype, "stem", {
    get () {
        if (typeof this.path === "string") {
            return basename(this.path, this.extname);
        }
    },
    set (e) {
        u(e, "stem");
        c(e, "stem");
        this.path = join(this.dirname || "", e + (this.extname || ""));
    }
});
