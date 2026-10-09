export default function(...args) {
    const e = {};
    for (const i of args){
        for(const r in i){
            if (hasOwnProperty.call(i, r)) {
                e[r] = i[r];
            }
        }
    }
    return e;
};
var hasOwnProperty = Object.prototype.hasOwnProperty;
