#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
WORKSPACE_ROOT="$(cd "$SITE_ROOT/.." && pwd)"

ASSETS_DIR="$WORKSPACE_ROOT/assets"
PUBLIC_DIR="$SITE_ROOT/public"

LIGHT_COLOR="#1f3b5b"
DARK_COLOR="#f2ece4"
ORANGE_COLOR="#d6802f"

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Missing dependency: $1" >&2
    exit 1
  }
}

render_svg() {
  local src="$1"
  local size="$2"
  local dest="$3"
  local color="$4"

  sed -E \
    -e "s/color=\"#[0-9a-fA-F]{6}\"/color=\"$color\"/g" \
    -e "s/currentColor/$color/g" \
    -e "s/var\(--os-orange, #d6802f\)/$ORANGE_COLOR/g" \
    "$src" | magick -density 300 -background none svg:- -resize "$size" "$dest"
}


render_maskable() {
  local src="$1"
  local size="$2"
  local dest="$3"
  local color="$4"
  local inner=$((size * 80 / 100))

  sed -E \
    -e "s/color=\"#[0-9a-fA-F]{6}\"/color=\"$color\"/g" \
    -e "s/currentColor/$color/g" \
    -e "s/var\(--os-orange, #d6802f\)/$ORANGE_COLOR/g" \
    "$src" | magick -density 300 -background none svg:- -resize "${inner}x${inner}" -gravity center -extent "${size}x${size}" "$dest"
}

render_svg_to_svg() {
  local src="$1"
  local dest="$2"
  local color="$3"

  sed -E \
    -e "s/color=\"#[0-9a-fA-F]{6}\"/color=\"$color\"/g" \
    -e "s/var\(--os-orange, #d6802f\)/$ORANGE_COLOR/g" \
    "$src" > "$dest"
}

require_cmd magick

if [[ ! -d "$ASSETS_DIR" ]]; then
  echo "Assets folder not found at $ASSETS_DIR" >&2
  exit 1
fi

mkdir -p \
  "$ASSETS_DIR/favicon" \
  "$ASSETS_DIR/logo" \
  "$ASSETS_DIR/apple-touch" \
  "$ASSETS_DIR/og" \
  "$ASSETS_DIR/pwa" \
  "$ASSETS_DIR/source"

# Light exports
render_svg "$ASSETS_DIR/favicon/favicon.svg" 16x16 "$ASSETS_DIR/favicon/favicon-16x16.png" "$LIGHT_COLOR"
render_svg "$ASSETS_DIR/favicon/favicon.svg" 32x32 "$ASSETS_DIR/favicon/favicon-32x32.png" "$LIGHT_COLOR"
magick "$ASSETS_DIR/favicon/favicon-16x16.png" "$ASSETS_DIR/favicon/favicon-32x32.png" "$ASSETS_DIR/favicon/favicon.ico"

render_svg "$ASSETS_DIR/logo/logo-icon.svg" 256x256 "$ASSETS_DIR/logo/logo-icon-256.png" "$LIGHT_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 512x512 "$ASSETS_DIR/logo/logo-icon-512.png" "$LIGHT_COLOR"
render_svg "$ASSETS_DIR/logo/logo-wordmark.svg" x256 "$ASSETS_DIR/logo/logo-wordmark-256h.png" "$LIGHT_COLOR"

render_svg "$ASSETS_DIR/logo/logo-icon.svg" 180x180 "$ASSETS_DIR/apple-touch/apple-touch-icon.png" "$LIGHT_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 152x152 "$ASSETS_DIR/apple-touch/apple-touch-icon-152x152.png" "$LIGHT_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 120x120 "$ASSETS_DIR/apple-touch/apple-touch-icon-120x120.png" "$LIGHT_COLOR"

render_svg "$ASSETS_DIR/logo/logo-icon.svg" 192x192 "$ASSETS_DIR/pwa/icon-192.png" "$LIGHT_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 512x512 "$ASSETS_DIR/pwa/icon-512.png" "$LIGHT_COLOR"
render_maskable "$ASSETS_DIR/logo/logo-icon.svg" 192 "$ASSETS_DIR/pwa/icon-maskable-192.png" "$LIGHT_COLOR"
render_maskable "$ASSETS_DIR/logo/logo-icon.svg" 512 "$ASSETS_DIR/pwa/icon-maskable-512.png" "$LIGHT_COLOR"

magick -density 300 "$ASSETS_DIR/source/og-image-source.svg" -resize 1200x630 "$ASSETS_DIR/og/og-image.png"

# Dark exports (derived from light source SVG)
render_svg "$ASSETS_DIR/favicon/favicon.svg" 16x16 "$ASSETS_DIR/favicon/favicon-16x16-dark.png" "$DARK_COLOR"
render_svg "$ASSETS_DIR/favicon/favicon.svg" 32x32 "$ASSETS_DIR/favicon/favicon-32x32-dark.png" "$DARK_COLOR"
magick "$ASSETS_DIR/favicon/favicon-16x16-dark.png" "$ASSETS_DIR/favicon/favicon-32x32-dark.png" "$ASSETS_DIR/favicon/favicon-dark.ico"

render_svg "$ASSETS_DIR/logo/logo-icon.svg" 256x256 "$ASSETS_DIR/logo/logo-icon-256-dark.png" "$DARK_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 512x512 "$ASSETS_DIR/logo/logo-icon-512-dark.png" "$DARK_COLOR"
render_svg "$ASSETS_DIR/logo/logo-wordmark.svg" x256 "$ASSETS_DIR/logo/logo-wordmark-256h-dark.png" "$DARK_COLOR"
render_svg_to_svg "$ASSETS_DIR/logo/logo-wordmark.svg" "$ASSETS_DIR/logo/logo-wordmark-dark.svg" "$DARK_COLOR"

render_svg "$ASSETS_DIR/logo/logo-icon.svg" 180x180 "$ASSETS_DIR/apple-touch/apple-touch-icon-dark.png" "$DARK_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 152x152 "$ASSETS_DIR/apple-touch/apple-touch-icon-152x152-dark.png" "$DARK_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 120x120 "$ASSETS_DIR/apple-touch/apple-touch-icon-120x120-dark.png" "$DARK_COLOR"

render_svg "$ASSETS_DIR/logo/logo-icon.svg" 192x192 "$ASSETS_DIR/pwa/icon-192-dark.png" "$DARK_COLOR"
render_svg "$ASSETS_DIR/logo/logo-icon.svg" 512x512 "$ASSETS_DIR/pwa/icon-512-dark.png" "$DARK_COLOR"
render_maskable "$ASSETS_DIR/logo/logo-icon.svg" 192 "$ASSETS_DIR/pwa/icon-maskable-192-dark.png" "$DARK_COLOR"
render_maskable "$ASSETS_DIR/logo/logo-icon.svg" 512 "$ASSETS_DIR/pwa/icon-maskable-512-dark.png" "$DARK_COLOR"

if [[ "${COPY_TO_PUBLIC:-1}" == "1" ]]; then
  mkdir -p "$PUBLIC_DIR"
  cp \
    "$ASSETS_DIR/favicon/favicon.ico" \
    "$ASSETS_DIR/favicon/favicon.svg" \
    "$ASSETS_DIR/favicon/favicon-16x16.png" \
    "$ASSETS_DIR/favicon/favicon-32x32.png" \
    "$ASSETS_DIR/favicon/favicon-16x16-dark.png" \
    "$ASSETS_DIR/favicon/favicon-32x32-dark.png" \
    "$ASSETS_DIR/favicon/favicon-dark.ico" \
    "$ASSETS_DIR/og/og-image.png" \
    "$ASSETS_DIR/apple-touch/apple-touch-icon.png" \
    "$ASSETS_DIR/apple-touch/apple-touch-icon-152x152.png" \
    "$ASSETS_DIR/apple-touch/apple-touch-icon-120x120.png" \
    "$ASSETS_DIR/apple-touch/apple-touch-icon-dark.png" \
    "$ASSETS_DIR/apple-touch/apple-touch-icon-152x152-dark.png" \
    "$ASSETS_DIR/apple-touch/apple-touch-icon-120x120-dark.png" \
    "$ASSETS_DIR/logo/logo-icon.svg" \
    "$ASSETS_DIR/logo/logo-icon-256.png" \
    "$ASSETS_DIR/logo/logo-icon-512.png" \
    "$ASSETS_DIR/logo/logo-icon-256-dark.png" \
    "$ASSETS_DIR/logo/logo-icon-512-dark.png" \
    "$ASSETS_DIR/logo/logo-wordmark.svg" \
    "$ASSETS_DIR/logo/logo-wordmark-dark.svg" \
    "$ASSETS_DIR/logo/logo-wordmark-256h.png" \
    "$ASSETS_DIR/logo/logo-wordmark-256h-dark.png" \
    "$ASSETS_DIR/pwa/icon-192.png" \
    "$ASSETS_DIR/pwa/icon-512.png" \
    "$ASSETS_DIR/pwa/icon-maskable-192.png" \
    "$ASSETS_DIR/pwa/icon-maskable-512.png" \
    "$ASSETS_DIR/pwa/icon-192-dark.png" \
    "$ASSETS_DIR/pwa/icon-512-dark.png" \
    "$ASSETS_DIR/pwa/icon-maskable-192-dark.png" \
    "$ASSETS_DIR/pwa/icon-maskable-512-dark.png" \
    "$PUBLIC_DIR/"
fi

echo "Assets exported."
