const t = "\0";
const n = "&";
const i = "`";
const r = '"';
const o = "'";
const a = [
    " ",
    "\t",
    "\n",
    "\r",
    "\f"
];
const s = a.concat(n, "/", ">", "=");
const l = a.concat(n, ">");
const c = l.concat(t, r, o, "<", "=", i);
const u = [
    n,
    o
];
const h = [
    n,
    r
];
export default {
    name: [
        [
            s,
            s.concat(r, o, i)
        ],
        [
            s.concat(t, r, o, "<"),
            s.concat(t, r, o, "<", i)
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
            u.concat(r, i)
        ],
        [
            u.concat(t),
            u.concat(t, r, i)
        ]
    ],
    double: [
        [
            h,
            h.concat(o, i)
        ],
        [
            h.concat(t),
            h.concat(t, o, i)
        ]
    ]
};
