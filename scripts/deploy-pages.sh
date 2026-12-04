#!/usr/bin/env bash
# Publishes the site and Storybook to GitHub Pages (the gh-pages branch).
#
# It builds from the committed files only, in a clean copy of HEAD, so nothing that is on this
# machine but not in git (.env.local, files in .gitignore) can end up on the public site.
#   site       -> https://girardjustin1.github.io/2027-girardjustin/
#   Storybook  -> https://girardjustin1.github.io/2027-girardjustin/storybook/
#
# Usage: scripts/deploy-pages.sh   (run from anywhere in the repo, with dependencies installed)
set -euo pipefail

ROOT=$(git rev-parse --show-toplevel)
SHA=$(git -C "$ROOT" rev-parse --short HEAD)
WORK=$(mktemp -d)
COPY="$WORK/site"

git -C "$ROOT" worktree add --detach "$COPY" HEAD
ln -s "$ROOT/node_modules" "$COPY/node_modules"

cd "$COPY"
npm run build
npx storybook build -o dist/storybook
touch dist/.nojekyll

cd dist
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$ROOT" config user.name)" -c user.email="$(git -C "$ROOT" config user.email)" commit -q -m "Deploy $SHA"
git push -f "$(git -C "$ROOT" remote get-url origin)" gh-pages

git -C "$ROOT" worktree remove --force "$COPY"
echo "Published $SHA. It takes a minute or two to go live."
