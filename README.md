# obsidian-re

Reverse engineering of the Obsidian desktop app, and a plugin built from the findings.

**Status: closed.** The full write-up is in **[WRITEUP.md](WRITEUP.md)**.

## Layout

| Path | Contents |
|---|---|
| [`WRITEUP.md`](WRITEUP.md) | The write-up: process, findings, release diff, limitations, how to reproduce |
| [`plugin/`](plugin/) | HTML & React Renderer plugin (with Animation Chat sidebar). See [`plugin/README.md`](plugin/README.md) |
| [`examples/`](examples/) | Sample notes for the plugin |
| [`reverse-engineering/version-diffs/`](reverse-engineering/version-diffs/) | Internal API diff, Obsidian 1.14.5 → 1.15.0 (report + JSON) |
| [`reverse-engineering/tools/`](reverse-engineering/tools/) | `extract.js` and `diff.py`, which rerun the release diff |

## Legal

Personal and educational use only. No Obsidian source or decompiled code is in the current tree. Earlier commits contain decompiled output, so keep this repository private or rewrite its history before publishing. See [obsidian.md/terms](https://obsidian.md/terms).
