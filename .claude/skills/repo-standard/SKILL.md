---
name: repo-standard
description: Keeps this repository in the shape shared by all of the owner's projects - README sections, AGENTS.md, CHANGELOG, docs index, security file, shared widgets. Use before a release, after adding a feature a user can see, or when asked to update the README, docs or skills.
---

# Repository standard

The standard and its tool live in https://github.com/dawidolko/dawidolko, folder `standard/`. With that repository checked out beside this one:

```bash
node ../dawidolko/standard/standard.mjs check <this-folder>
node ../dawidolko/standard/standard.mjs sync <this-folder>
```

`check` only reads. `sync` writes the shared files and the parts between `standard:start` and `standard:end`; never edit those parts by hand, change the source in `standard/`.

After a change that a user can see, update in the same commit:

1. `README.md`: the feature list, and the screenshots in `docs/readme/` if the look changed.
2. `CHANGELOG.md`: a line under `Unreleased`, in the words of a user.
3. `.docs/`: the page that describes the changed part.
4. The language files, all languages with the same keys, where the project has them.

Write only what is true in the code today.
