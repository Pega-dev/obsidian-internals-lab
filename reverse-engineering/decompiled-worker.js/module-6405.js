const t = "\0";
const n = "&";
const r = "`";
const i = '"';
const o = "'";
const s = [
    " ",
    "\t",
    "\n",
    "\r",
    "\f"
];
const a = s.concat(n, "/", ">", "=");
const l = s.concat(n, ">");
const c = l.concat(t, i, o, "<", "=", r);
const u = [
    n,
    o
];
const f = [
    n,
    i
];
export default {
    name: [
        [
            a,
            a.concat(i, o, r)
        ],
        [
            a.concat(t, i, o, "<"),
            a.concat(t, i, o, "<", r)
        ]
    ],
    unquoted: [
        [
            l,
            c
        ],
        [
            c,
            c
        ]
    ],
    single: [
        [
            u,
            u.concat(i, r)
        ],
        [
            u.concat(t),
            u.concat(t, i, r)
        ]
    ],
    double: [
        [
            f,
            f.concat(o, r)
        ],
        [
            f.concat(t),
            f.concat(t, o, r)
        ]
    ]
};
