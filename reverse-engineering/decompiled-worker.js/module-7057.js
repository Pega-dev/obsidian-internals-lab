export default function(...args) {
    const e = {};
    for (const r of args){
        for(const i in r){
            if (hasOwnProperty.call(r, i)) {
                e[i] = r[i];
            }
        }
    }
    return e;
};
var hasOwnProperty = Object.prototype.hasOwnProperty;
