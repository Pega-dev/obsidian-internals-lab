import i from "./module-7057.js";
import r from "./module-9546.js";
import o from "./module-922.js";
import a from "./module-9359.js";
import s from "./module-5785.js";
import l from "./module-7269.js";
function c(e, t) {
    this.file = t;
    this.offset = {};
    this.options = i(this.options);
    this.setOptions({});
    this.inList = false;
    this.inBlock = false;
    this.inLink = false;
    this.atStart = true;
    this.toOffset = o(t).toOffset;
    this.unescape = a(this, "escape");
    this.decode = s(this);
}
export default c;
const c_prototype = c.prototype;
function h(e) {
    let t;
    const n = [];
    for(t in e){
        n.push(t);
    }
    return n;
}
c_prototype.setOptions = require("./module-3228.js");
c_prototype.parse = require("./module-4272.js");
c_prototype.options = require("./module-1393.js");
c_prototype.exitStart = r("atStart", true);
c_prototype.enterList = r("inList", false);
c_prototype.enterLink = r("inLink", false);
c_prototype.enterBlock = r("inBlock", false);
c_prototype.interruptParagraph = [
    [
        "thematicBreak"
    ],
    [
        "list"
    ],
    [
        "atxHeading"
    ],
    [
        "fencedCode"
    ],
    [
        "blockquote"
    ],
    [
        "html"
    ],
    [
        "setextHeading",
        {
            commonmark: false
        }
    ],
    [
        "definition",
        {
            commonmark: false
        }
    ]
];
c_prototype.interruptList = [
    [
        "atxHeading",
        {
            pedantic: false
        }
    ],
    [
        "fencedCode",
        {
            pedantic: false
        }
    ],
    [
        "thematicBreak",
        {
            pedantic: false
        }
    ],
    [
        "definition",
        {
            commonmark: false
        }
    ]
];
c_prototype.interruptBlockquote = [
    [
        "indentedCode",
        {
            commonmark: true
        }
    ],
    [
        "fencedCode",
        {
            commonmark: true
        }
    ],
    [
        "atxHeading",
        {
            commonmark: true
        }
    ],
    [
        "setextHeading",
        {
            commonmark: true
        }
    ],
    [
        "thematicBreak",
        {
            commonmark: true
        }
    ],
    [
        "html",
        {
            commonmark: true
        }
    ],
    [
        "list",
        {
            commonmark: true
        }
    ],
    [
        "definition",
        {
            commonmark: false
        }
    ]
];
c_prototype.blockTokenizers = {
    blankLine: require("./module-1694.js"),
    indentedCode: require("./module-134.js"),
    fencedCode: require("./module-1498.js"),
    blockquote: require("./module-6234.js"),
    atxHeading: require("./module-8469.js"),
    thematicBreak: require("./module-6968.js"),
    list: require("./module-745.js"),
    setextHeading: require("./module-8671.js"),
    html: require("./module-8776.js"),
    definition: require("./module-1616.js"),
    table: require("./module-7793.js"),
    paragraph: require("./module-8607.js")
};
c_prototype.inlineTokenizers = {
    escape: require("./module-470.js"),
    autoLink: require("./module-8775.js"),
    url: require("./module-1944.js"),
    email: require("./module-5657.js"),
    html: require("./module-7648.js"),
    link: require("./module-9405.js"),
    reference: require("./module-6252.js"),
    strong: require("./module-5702.js"),
    emphasis: require("./module-439.js"),
    deletion: require("./module-1134.js"),
    code: require("./module-1891.js"),
    break: require("./module-5874.js"),
    text: require("./module-4410.js")
};
c_prototype.blockMethods = h(c_prototype.blockTokenizers);
c_prototype.inlineMethods = h(c_prototype.inlineTokenizers);
c_prototype.tokenizeBlock = l("block");
c_prototype.tokenizeInline = l("inline");
c_prototype.tokenizeFactory = l;
