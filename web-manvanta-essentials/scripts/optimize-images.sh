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

# About photo (PNG original kept for the PDF catalogue). The family PNG originals were removed
# on 2026-11-17: nothing used them, and their 1200 px WebP copies are what the site shows.
for f in *.png; do
  case "$f" in manvanta-*) continue ;; esac
  webp "$f" "${f%.png}.webp" 1200 78
done

# Thumbnails for long lists (the product finder): family images at 160 px.
mkdir -p thumbs
for f in *.webp; do
  case "$f" in manvanta-*|why_*|about_*) continue ;; esac
  webp "$f" "thumbs/$f" 160 72
done

# Product photos at 240 px for list thumbnails.
mkdir -p products-240
for f in products/*.webp; do
  webp "$f" "products-240/$(basename "$f")" 240 72
done

# Smaller product photos for the homepage hero and cards, and for product pages on phones.
mkdir -p products-800
for f in products/*.webp; do
  webp "$f" "products-800/$(basename "$f")" 800 74
done

# Family photos at 800 px: the product-page photo on phones for grades without a photo of their own.
mkdir -p family-800
for f in *.webp; do
  case "$f" in manvanta-*|why_*|about_*) continue ;; esac
  webp "$f" "family-800/$f" 800 74
done

# The /why-manvanta hero photo for phones (it sits under a dark wash).
webp why_warehouse.webp why_warehouse-800.webp 800 72
