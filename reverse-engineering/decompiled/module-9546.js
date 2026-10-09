export default function(e, t, n) {
    return function() {
        const i = n || this;
        const r = i[e];
        i[e] = !t;
        return o;
        function o() {
            i[e] = r;
        }
    };
};
