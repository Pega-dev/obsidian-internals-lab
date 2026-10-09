export default function(e) {
    return (n, r, i)=>{
        const n_tagName = n.tagName;
        return !!hasOwnProperty.call(e, n_tagName) && e[n_tagName](n, r, i);
    };
};
var hasOwnProperty = {}.hasOwnProperty;
