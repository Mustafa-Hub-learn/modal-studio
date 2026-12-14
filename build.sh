#!/bin/sh
# Builds the static site into dist/: landing page at /, design-system specimen at /design-system/.
set -e
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist/design-system
sed 's#\.\./design-system/#design-system/#g' landing/index.html > dist/index.html
cp landing/landing.css landing/landing.js dist/
cp design-system/tokens.css design-system/components.css design-system/palettes.css design-system/index.html dist/design-system/
printf '/landing/  /  301\n/landing/index.html  /  301\n' > dist/_redirects
echo "Built dist/"
