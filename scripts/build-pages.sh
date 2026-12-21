#!/bin/sh
set -eu

# Build separately so a Pages preview never changes the local game.
project=ask-her-out
site="dist/$project"
PAGES_BUILD=1 NEXT_PUBLIC_BASE_PATH="/$project/valentines/game" npm --prefix valentines run build

mkdir -p "$site/valentines/game"
touch "$site/.nojekyll"
cp index.html site.webmanifest robots.txt sitemap.xml "$site/"
rsync -a --delete assets pages "$site/"
rsync -a --delete --exclude=github-demo.gif \
  --include='game-photos/[1-6].avif' --exclude='game-photos/*' \
  valentines/out/ "$site/valentines/game/"
