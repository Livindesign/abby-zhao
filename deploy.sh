#!/usr/bin/env bash
set -euo pipefail

pnpm build

TMP_DIR=$(mktemp -d)
cp -R dist/. "$TMP_DIR/"

if [ -f "public/CNAME" ]; then
  cp public/CNAME "$TMP_DIR/CNAME"
fi

cd "$TMP_DIR"
git init -b gh-pages
git remote add origin https://github.com/Livindesign/abby-zhao.git
git add -A
git commit -m "deploy: publish Abby Zhao portfolio $(date +%Y-%m-%d_%H:%M)"
git push -u origin gh-pages --force
rm -rf "$TMP_DIR"
echo "Published to https://livindesign.github.io/abby-zhao/"
