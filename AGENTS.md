# Website Templates

170 templates, all of them openable. Built with HTML5, Bootstrap, CSS3. Live at https://templateswebsite.dawidolko.pl.

## Commands

The steps in full, with what they need, are under Getting Started in [README.md](README.md).

The new versions of the templates have their own workspace in `modern-src`; the recipe is in [.docs/modern-templates.md](.docs/modern-templates.md).

```bash
cd modern-src
npm install
npm run new -- <slug>       # start a new version from the starter
npm run build -- <slug>     # write modern/<slug>
npm run review -- <slug>    # axe, 320 px, console, outside requests
npm run flows -- <slug>     # walk through menus, filters and forms
npm run preview -- <slug>   # picture for the README and the home page
npm run readme              # write the list in README.md
npm run check               # rows, addresses, size, dashes
```

- The old template folders are not edited: they are other people's work and keep their credits.
- The list in `README.md` between the marks `templates:start` and `templates:end` is written by a tool. Change `_data/templates.json` instead.
- `modern/` is built. Change `modern-src/` and build again.

<!-- standard:start -->
## Shared rules

The same in every repository of the owner. Their source is `standard/` in [dawidolko/dawidolko](https://github.com/dawidolko/dawidolko/tree/main/standard).

- Code, file names, commits and docs are in English. Visible texts live in the language files, with the same keys in every language, where the project has them.
- A source file opens with one block comment that says what it is for. No other comments unless the reason cannot be read from the code, and then as a block.
- Never invent a number, a review, a client or a source. An unknown value stays empty.
- Never commit a secret. Keys come from the environment.
- A change that a user can see updates `README.md`, `CHANGELOG.md` and the docs in the same commit.
- Interface: WCAG 2.2 AA, no sideways scroll at 320 px, reduced motion respected. Look at real pictures before calling it done (skill `ui-review`).
- Commits are short, in the imperative, and carry no trailers of tools.
- Skills for this repository: `release`, `repo-standard`, `ui-review`.
<!-- standard:end -->
