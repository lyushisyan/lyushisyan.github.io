#!/usr/bin/env bash
# Run after changing PNG sources. The original image remains available for zoom.
set -e
cd "$(dirname "$0")/.."
mkdir -p assets/img/thumbnails
for file in assets/img/publication_preview/*.png assets/img/software/NEP-kappa-logo-880x740.png assets/img/software/PhonoMC-logo.png; do
  name=$(basename "$file" .png)
  read -r width height <<< "$(magick identify -format '%w %h' "$file")"
  resize=()
  if ((width > 640 && width >= height)); then
    resize=(-resize 640 0)
  elif ((height > 640)); then
    resize=(-resize 0 640)
  fi
  cwebp -quiet -q 90 -m 6 -sharp_yuv "${resize[@]}" "$file" -o "assets/img/thumbnails/$name.webp"
done
