#!/bin/sh
# Builds the static site into dist/: landing page at /, design-system specimen at /design-system/.
set -e
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist/design-system
sed -e 's#\.\./design-system/#design-system/#g' -e 's#\.\./brand/#brand/#g' landing/index.html > dist/index.html
sed -e 's#\.\./design-system/#design-system/#g' -e 's#\.\./brand/#brand/#g' landing/confirmation.html > dist/confirmation.html
cp landing/landing.css landing/landing.js dist/
cp -r landing/img dist/
cp design-system/tokens.css design-system/components.css design-system/palettes.css design-system/index.html dist/design-system/
mkdir -p dist/brand
cp -r brand/svg brand/favicon brand/social dist/brand/
cp landing/img/favicon.ico dist/favicon.ico
printf '/landing/  /  301\n/landing/index.html  /  301\n' > dist/_redirects
# Version the CSS and JS links so returning visitors never get a stale copy with new markup.
V=$(date +%Y%m%d%H%M%S)
for f in dist/index.html dist/confirmation.html dist/design-system/index.html; do
  sed -E "s#(href|src)=\"([^\":]+\.(css|js))\"#\1=\"\2?v=$V\"#g" "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
echo "Built dist/"
