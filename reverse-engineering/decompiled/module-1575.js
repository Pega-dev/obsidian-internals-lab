export default function(e) {
    return (n, i, r)=>{
        const n_tagName = n.tagName;
        return !!hasOwnProperty.call(e, n_tagName) && e[n_tagName](n, i, r);
    };
};
var hasOwnProperty = {}.hasOwnProperty;
