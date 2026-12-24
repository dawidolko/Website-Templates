---
name: release
description: Publishes a version of this project - checks, CHANGELOG, tag, GitHub release, wiki and the entry on dawidolko.pl. Use for "release", "new version", "publish this".
---

# Release

1. Run every check named under Commands in `AGENTS.md`. A red check stops the release.
2. Choose the version by SemVer: a fix is a patch, a feature is a minor, a changed address or data format is a major.
3. In `CHANGELOG.md` move `Unreleased` under the new version and today's date. Set the same version in the manifest (`package.json`, `pubspec.yaml`, `composer.json`) if there is one.
4. Commit, push the default branch and wait until the deployment is green. Open the live address and look at the changed part on a phone width and on a desktop width.
5. `gh release create v<version> --title "<name> <version>" --notes-file <notes>`, with the notes taken from the CHANGELOG.
6. If the look changed: new pictures in `docs/readme/`, and the project's entry in `dawidolko/data/projects.json` and on dawidolko.pl.

Commit messages are in English and carry no trailers of tools.
