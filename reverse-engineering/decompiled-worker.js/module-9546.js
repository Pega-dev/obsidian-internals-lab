export default function(e, t, n) {
    return function() {
        const r = n || this;
        const i = r[e];
        r[e] = !t;
        return o;
        function o() {
            r[e] = i;
        }
    };
};
