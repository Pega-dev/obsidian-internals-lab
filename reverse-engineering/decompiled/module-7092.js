export default function(e) {
    const t = typeof e === "string" ? e.charCodeAt(0) : e;
    return t >= 48 && t <= 57;
};
