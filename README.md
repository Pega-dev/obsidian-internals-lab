# Obsidian Reverse Engineering

A study of how the Obsidian desktop app works under the hood, done by taking apart its shipped Electron bundle. It also includes a plugin built from what was learned.

The project is finished. Everything is explained in **[WRITEUP.md](WRITEUP.md)**.

## What came out of it

- **How code blocks are rendered.** Obsidian renders fenced code blocks (such as `mermaid`) through one shared registry, in both Reading View and Live Preview.
- **The app's internals mapped.** This covers its architecture, its 47 IPC channels and the keys it stores locally.
- **A working plugin.** It renders ` ```react ` and ` ```html ` blocks live inside notes.
- **A version comparison** of the internal API between Obsidian 1.14.5 and 1.15.0, with scripts to rerun it on any two versions.

## Repository contents

- [`WRITEUP.md`](WRITEUP.md): the full write-up, covering the process, findings, limitations and how to reproduce them.
- [`plugin/`](plugin/): the HTML & React Renderer plugin, including the Animation Chat sidebar. Installation steps are in [`plugin/README.md`](plugin/README.md).
- [`examples/`](examples/): sample notes to try the plugin with.
- [`reverse-engineering/version-diffs/`](reverse-engineering/version-diffs/): the 1.14.5 → 1.15.0 comparison, as a report and as JSON data.
- [`reverse-engineering/tools/`](reverse-engineering/tools/): the two scripts that produce the comparison.

## Found this useful?

The project is finished, but if any of it helped you, please [open an issue](https://github.com/Pega-dev/obsidian-internals-lab/issues) to say so. It helps to know that someone is using it. Questions, corrections and ideas for follow-up work are welcome there too.

## Legal

For personal and educational use only. Obsidian is proprietary software. This repository contains no Obsidian source code, but earlier commits include decompiled output. Keep the repository private, or rewrite its history before making it public. See [Obsidian's terms](https://obsidian.md/terms).
