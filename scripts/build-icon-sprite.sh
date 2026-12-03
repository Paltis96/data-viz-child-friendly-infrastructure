#!/usr/bin/env bash
# Copies the prebuilt Maki SDF icon sheet (@elastic/maki, CC0) into public/sprites, under the file
# names MapLibre asks for. Stopgap until the branded sheet. Run with `npm run icons`; commit the
# sheets, the build does not run this.
set -euo pipefail

SRC=node_modules/@elastic/maki/dist
[ -d "$SRC" ] || npm install --save-dev --save-exact @elastic/maki@6.3.0

mkdir -p public/sprites
cp "$SRC/sprite@1.json" public/sprites/maki.json
cp "$SRC/sprite@1.png" public/sprites/maki.png
cp "$SRC/sprite@2.json" public/sprites/maki@2x.json
cp "$SRC/sprite@2.png" public/sprites/maki@2x.png
