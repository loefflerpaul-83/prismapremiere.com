#!/usr/bin/env bash
# Prepares an image or video for the web and puts it in site/assets.
# Usage: scripts/add-media.sh <file> [name-without-extension]
# Needs ffmpeg. The original file is never changed.
set -euo pipefail

src="${1:?Usage: scripts/add-media.sh <file> [name]}"
[ -f "$src" ] || { echo "No such file: $src" >&2; exit 1; }
root="$(cd "$(dirname "$0")/.." && pwd)"
base="$(basename "$src")"
ext="$(printf '%s' "${base##*.}" | tr '[:upper:]' '[:lower:]')"
name="$(printf '%s' "${2:-${base%.*}}" | tr '[:upper:]' '[:lower:]' | tr -cs 'a-z0-9' '-' | sed 's/^-*//; s/-*$//')"
[ -n "$name" ] || { echo "Give the file a name with letters or digits." >&2; exit 1; }
img="$root/site/assets/images"
vid="$root/site/assets/videos"
mkdir -p "$img" "$vid"
new() { [ ! -e "$1" ] || { echo "Already exists: $1. Pick another name." >&2; exit 1; }; }

case "$ext" in
  jpg|jpeg|png|webp|tif|tiff)
    out="$img/$name.webp"; new "$out"
    ffmpeg -v error -i "$src" -map_metadata -1 -frames:v 1 \
      -vf "scale='min(2400,iw)':-2" -c:v libwebp -quality 82 "$out" ;;
  svg|gif)
    out="$img/$name.$ext"; new "$out"; cp "$src" "$out" ;;
  mp4|mov|m4v|webm|mkv)
    out="$vid/$name.mp4"; new "$out"; new "$img/$name-poster.webp"
    ffmpeg -v error -i "$src" -map_metadata -1 -map 0:v:0 -map '0:a:0?' \
      -vf "scale=w='min(1920,iw)':h='min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2" \
      -c:v libx264 -crf 24 -preset medium -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$out"
    ffmpeg -v error -i "$out" -frames:v 1 -c:v libwebp -quality 80 "$img/$name-poster.webp" ;;
  *) echo "Unsupported file type: .$ext" >&2; exit 1 ;;
esac

bytes="$(wc -c < "$out" | tr -d ' ')"
echo "Added ${out#"$root/"} ($((bytes / 1024)) KB)"
if [ "$bytes" -gt 50000000 ]; then
  echo "Over 50 MB. GitHub blocks files over 100 MB, so host this one on a video service and embed it." >&2
  exit 2
fi
