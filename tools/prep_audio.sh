#!/usr/bin/env bash
# Prepare MP3s for R2 without lowering quality more than needed:
# files at or below 160 kbps are copied untouched; anything higher is re-encoded to 160 kbps.
# usage: prep_audio.sh <in_dir> <out_dir>
set -euo pipefail
in="$1"; out="$2"; mkdir -p "$out"
for f in "$in"/*; do
  [ -f "$f" ] || continue
  base=$(basename "${f%.*}" | iconv -f utf-8 -t ascii//TRANSLIT | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-|-$//g')
  br=$(ffprobe -v error -select_streams a:0 -show_entries stream=bit_rate -of csv=p=0 "$f" || echo 0)
  ext="${f##*.}"; ext=$(echo "$ext" | tr '[:upper:]' '[:lower:]')
  if [ "$ext" = "mp3" ] && [ "${br:-0}" != "N/A" ] && [ "${br:-0}" -gt 0 ] && [ "${br:-0}" -le 160000 ]; then
    cp "$f" "$out/$base.mp3"; echo "copied  $base.mp3 ($((br/1000)) kbps)"
  else
    ffmpeg -nostdin -v error -i "$f" -map 0:a -map_metadata 0 -codec:a libmp3lame -b:a 160k -id3v2_version 3 "$out/$base.mp3"
    echo "encoded $base.mp3 (160 kbps, was ${br:-?})"
  fi
done
