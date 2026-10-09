import i from "./module-8593.js";
import r from "./module-7422.js";
import o from "./module-9489.js";
import { A } from "./module-8502.js";
import { A as A_1 } from "./module-1606.js";
import l from "./module-631.js";
import c from "./module-7137.js";
import u from "./module-9795.js";
import h from "./module-6405.js";
export default function(e, t, n, i) {
    let o;
    let a;
    let s;
    let l;
    let c;
    let h;
    const e_schema = e.schema;
    const t_tagName = t.tagName;
    let k = "";
    let C = t;
    if (e_schema.space === "html" && t_tagName === "svg") {
        e.schema = r;
    }
    c = ((e, t)=>{
        let n;
        let i;
        let r;
        let o;
        let a;
        let s;
        const l = [];
        for(n in t){
            if ((i = t[n]) != null && (r = b(e, n, i))) {
                l.push(r);
            }
        }
        o = l.length;
        a = -1;
        while(++a < o){
            r = l[a];
            s = null;
            if (e.tight) {
                s = r.charAt(r.length - 1);
            }
            if (a !== o - 1 && s !== d && s !== f) {
                l[a] = r + p;
            }
        }
        return l.join("");
    })(e, t.properties);
    if (e.schema.space === "svg") {
        s = false;
        a = true;
        o = e.closeEmpty;
    } else {
        s = e.omit;
        a = e.close;
        o = -1 !== e.voids.indexOf(t_tagName.toLowerCase());
        if (t_tagName === "template") {
            C = t.content;
        }
    }
    l = u(e, C);
    o = !l && o;
    if (!(!c && s && s.opening(t, n, i))) {
        k = g + t_tagName + (c ? p + c : "");
        if (o && a) {
            h = c.charAt(c.length - 1);
            if (!e.tightClose || h === y || e.schema.space === "svg" && h && h !== d && h !== f) {
                k += p;
            }
            k += y;
        }
        k += m;
    }
    k += l;
    if (!(o || s && s.closing(t, n, i))) {
        k += g + y + t_tagName + m;
    }
    e.schema = e_schema;
    return k;
};
var p = " ";
var d = '"';
var f = "'";
var v = "=";
var g = "<";
var m = ">";
var y = "/";
function b(e, t, n) {
    const e_schema = e.schema;
    const u = o(e_schema, t);
    let u_attribute = u.attribute;
    if (!u.overloadedBoolean || n !== u_attribute && n !== "") {
        if (u.boolean || u.overloadedBoolean && typeof n !== "string") {
            n = Boolean(n);
        }
    } else {
        n = true;
    }
    if (n == null || n === false || typeof n === "number" && isNaN(n)) {
        return "";
    }
    u_attribute = ((e, u_attribute_1)=>{
        const n = e.schema.space === "html" ? e.valid : 1;
        const subset = h.name[n][e.safe];
        return l(u_attribute_1, i(e.entities, {
            subset
        }));
    })(e, u_attribute);
    if (n === true) {
        return u_attribute;
    }
    return u_attribute + ((e, n, r)=>{
        const t = 0;
        let o;
        let subset;
        const e_entities = e.entities;
        let e_quote = e.quote;
        const { alternative, smart } = e;
        if (typeof n === "object" && "length" in n) {
            n = (r.commaSeparated ? A_1 : A)(n, {
                padLeft: !e.tightLists
            });
        }
        n = String(n);
        if (n || !e.collapseEmpty) {
            o = n;
            if (e.unquoted) {
                subset = h.unquoted[e.valid][e.safe];
                o = l(n, i(e_entities, {
                    subset,
                    attribute: true
                }));
            }
            if (!(e.unquoted && o === n)) {
                if (smart && c(n, e_quote) > c(n, alternative)) {
                    e_quote = alternative;
                }
                subset = (subset = e_quote === f ? h.single : h.double)[e.schema.space === "html" ? e.valid : 1][e.safe];
                n = e_quote + (n = l(n, i(e_entities, {
                    subset,
                    attribute: true
                }))) + e_quote;
            }
            n = n ? v + n : n;
        }
        return n;
    })(e, n, u);
}
