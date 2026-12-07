# Releasing

The library is published to npm as
[`@subliminal-ds/react`](https://www.npmjs.com/package/@subliminal-ds/react) by the
[Publish workflow](.github/workflows/publish.yml), when a version tag such as `v0.1.0` is pushed.
The workflow checks that the tag matches the version in `design-system/package.json` and points at
a commit on `main`, runs the typecheck and unit tests, builds the library and publishes it with a
provenance statement. No npm token is stored: npm trusts the workflow through trusted publishing.

## One-time setup

1. On npmjs.com, the `subliminal-ds` organization owns the `@subliminal-ds` scope. Every member who
   can publish needs two-factor authentication on.
2. **First publish, from your machine.** npm only offers trusted publishing for a package that
   already exists, so the very first version is published by hand from an up-to-date `main`. First
   add the date to `## [0.1.0]` in `CHANGELOG.md` through a PR, then:

   ```sh
   npm login
   cd design-system
   npm publish --access public
   ```

   `prepublishOnly` builds the library first. Then push the matching tag (`git tag v0.1.0` and
   `git push origin v0.1.0`). The Publish workflow it starts fails at the publish step, because that
   version is already on npm; that is expected this once.

3. **Trusted publisher.** On npmjs.com, open the package's **Settings**, then **Trusted Publisher**,
   choose **GitHub Actions** and enter:

   | Field             | Value                      |
   | ----------------- | -------------------------- |
   | Organization      | `subliminal-design-system` |
   | Repository        | `subliminal-design-system` |
   | Workflow filename | `publish.yml`              |
   | Environment       | `npm`                      |

   Then, under **Publishing access**, choose to require two-factor authentication and disallow
   tokens, so only the workflow (or a person with 2FA) can publish.

4. Optional: on GitHub, under **Settings → Environments → npm**, add a required reviewer, so each
   publish waits for someone to approve it.

## Releasing a version

1. On a branch, bump the version in `design-system/package.json` (and `package-lock.json`):

   ```sh
   npm version 0.2.0 --workspace=design-system --no-git-tag-version
   ```

2. In `CHANGELOG.md`, rename `## [Unreleased]` to the new version with today's date, for example
   `## [0.2.0] - 2027-01-15`, and add a fresh empty `## [Unreleased]` above it.
3. Open a PR, and merge it once CI passes.
4. Tag the merge commit on `main` and push the tag:

   ```sh
   git switch main
   git pull
   git tag v0.2.0
   git push origin v0.2.0
   ```

5. Watch the Publish run in the Actions tab. When it finishes, the version is on npm with a
   provenance badge.

A prerelease version such as `0.2.0-beta.1` is published under the `next` dist-tag, so
`npm install @subliminal-ds/react` keeps installing the latest stable version.
