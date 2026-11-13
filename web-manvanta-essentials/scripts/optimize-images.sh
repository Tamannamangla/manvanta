#!/usr/bin/env bash
# Makes light WebP copies of the site's heavy images (originals stay for the PDF tools).
# Run from the app folder: bash scripts/optimize-images.sh
set -euo pipefail
cd "$(dirname "$0")/../public/images"

webp() { # src dest width quality
  ffmpeg -loglevel error -y -i "$1" -vf "scale='min($3,iw)':-2" -c:v libwebp -quality "$4" -compression_level 6 "$2"
}

# Logo and seal: shown small in the header, footer and home intro.
webp manvanta-logo.png manvanta-logo-640.webp 640 92
webp manvanta-seal.png manvanta-seal-400.webp 400 90

# Family and About photos (1536 px PNGs, about 2 MB each).
for f in *.png; do
  case "$f" in manvanta-*) continue ;; esac
  webp "$f" "${f%.png}.webp" 1200 78
done

# Smaller product photos for the homepage hero and cards.
mkdir -p products-800
for f in products/*.webp; do
  webp "$f" "products-800/$(basename "$f")" 800 74
done
