export default function(e) {
    return e != null && e.constructor != null && typeof e.constructor.isBuffer === "function" && e.constructor.isBuffer(e);
};
