#!/bin/bash
# usage: make.sh <decks_dir> <pdf_dir> <site_dir>
set -e
D=$1; P=$2; S=$3; HERE=$(dirname "$0")
rm -rf "$S/chapters"; mkdir -p "$S/chapters"
while IFS=$'\t' read -r d s n t; do python3 -I "$HERE/convert.py" "$D/$d.pptx" "$P/$d.pdf" "$S" "$s" "$n" "$t"; done < "$HERE/chapters.tsv"
python3 -I "$HERE/build.py" "$S" "$HERE/chapters.tsv"
rm -f "$S"/chapters/*.slides.html "$S"/chapters/*.toc.json
