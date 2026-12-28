#!/bin/sh
# Builds the game and publishes the plain files to the gh-pages branch, which GitHub Pages serves. Never force-pushes.
set -e; npx vite build >/dev/null; D=tmp/pages
if [ ! -e $D/.git ]; then git worktree prune; if git show-ref -q refs/heads/gh-pages; then git worktree add -q $D gh-pages; else git worktree add -q --orphan -b gh-pages $D; fi; fi
find $D -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +; cp -r dist/. $D/; touch $D/.nojekyll
cd $D; git add -A; git commit -qm "Site for ${1:-latest}" || echo "no change"; git push -q -u origin gh-pages; git log --oneline | head -1
