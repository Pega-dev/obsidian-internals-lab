import r from "./module-8593.js";
import i from "./module-7422.js";
import o from "./module-9489.js";
import { A } from "./module-8502.js";
import { A as A_1 } from "./module-1606.js";
import l from "./module-631.js";
import c from "./module-7137.js";
import u from "./module-9795.js";
import f from "./module-6405.js";
export default function(e, t, n, r) {
    let o;
    let s;
    let a;
    let l;
    let c;
    let f;
    const e_schema = e.schema;
    const t_tagName = t.tagName;
    let w = "";
    let x = t;
    if (e_schema.space === "html" && t_tagName === "svg") {
        e.schema = i;
    }
    c = ((e, t)=>{
        let n;
        let r;
        let i;
        let o;
        let s;
        let a;
        const l = [];
        for(n in t){
            if ((r = t[n]) != null && (i = b(e, n, r))) {
                l.push(i);
            }
        }
        o = l.length;
        s = -1;
        while(++s < o){
            i = l[s];
            a = null;
            if (e.tight) {
                a = i.charAt(i.length - 1);
            }
            if (s !== o - 1 && a !== p && a !== d) {
                l[s] = i + h;
            }
        }
        return l.join("");
    })(e, t.properties);
    if (e.schema.space === "svg") {
        a = false;
        s = true;
        o = e.closeEmpty;
    } else {
        a = e.omit;
        s = e.close;
        o = -1 !== e.voids.indexOf(t_tagName.toLowerCase());
        if (t_tagName === "template") {
            x = t.content;
        }
    }
    l = u(e, x);
    o = !l && o;
    if (!(!c && a && a.opening(t, n, r))) {
        w = g + t_tagName + (c ? h + c : "");
        if (o && s) {
            f = c.charAt(c.length - 1);
            if (!e.tightClose || f === v || e.schema.space === "svg" && f && f !== p && f !== d) {
                w += h;
            }
            w += v;
        }
        w += y;
    }
    w += l;
    if (!(o || a && a.closing(t, n, r))) {
        w += g + v + t_tagName + y;
    }
    e.schema = e_schema;
    return w;
};
var h = " ";
var p = '"';
var d = "'";
var m = "=";
var g = "<";
var y = ">";
var v = "/";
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
        const subset = f.name[n][e.safe];
        return l(u_attribute_1, r(e.entities, {
            subset
        }));
    })(e, u_attribute);
    if (n === true) {
        return u_attribute;
    }
    return u_attribute + ((e, n, i)=>{
        const t = 0;
        let o;
        let subset;
        const e_entities = e.entities;
        let e_quote = e.quote;
        const { alternative, smart } = e;
        if (typeof n === "object" && "length" in n) {
            n = (i.commaSeparated ? A_1 : A)(n, {
                padLeft: !e.tightLists
            });
        }
        n = String(n);
        if (n || !e.collapseEmpty) {
            o = n;
            if (e.unquoted) {
                subset = f.unquoted[e.valid][e.safe];
                o = l(n, r(e_entities, {
                    subset,
                    attribute: true
                }));
            }
            if (!(e.unquoted && o === n)) {
                if (smart && c(n, e_quote) > c(n, alternative)) {
                    e_quote = alternative;
                }
                subset = (subset = e_quote === d ? f.single : f.double)[e.schema.space === "html" ? e.valid : 1][e.safe];
                n = e_quote + (n = l(n, r(e_entities, {
                    subset,
                    attribute: true
                }))) + e_quote;
            }
            n = n ? m + n : n;
        }
        return n;
    })(e, n, u);
}
