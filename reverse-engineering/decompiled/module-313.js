import i from "./module-7297.js";
export default i({
    space: "xml",
    transform (e, t) {
        return `xml:${t.slice(3).toLowerCase()}`;
    },
    properties: {
        xmlLang: null,
        xmlBase: null,
        xmlSpace: null
    }
});
