#!/bin/bash
# Makes the site's web-sized screenshots from the raw App Store captures in the app repository.
# The Lock Screen shot (10-reminder) is not made here: the App Store capture shows Apple's
# wallpaper, so the site's own is captured on a plain one. Its images are carried over.
# Usage: tools/prepare-images.sh [path to the app repository] (from anywhere; the default is
# ../productivity-tracker next to this repository). Frames are drawn by CSS in assets/site.css.
# Everything is built in a temporary folder first and replaces images/ only when every
# step succeeded, so a missing capture leaves the published images untouched.
set -euo pipefail
SITE="$(cd "$(dirname "$0")/.." && pwd)"
APP="$(cd "${1:-$SITE/../productivity-tracker}" && pwd)"
OUT="$SITE/images"
# A run stopped mid-swap leaves only images.old: put it back first.
[[ -d "$OUT" || ! -d "$OUT.old" ]] || mv "$OUT.old" "$OUT"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/full" "$TMP/thumbs"

shrink() { # language device raw-file longest-edge; the JPEG is named device[-language]-shot.jpg
  local suffix="-$1"; [[ "$1" == en ]] && suffix=""
  local src="$APP/app-store/$1/$2/raw/$3" name="$2$suffix-${3%.png}.jpg"
  # sips only warns about a missing file, so check it here.
  [[ -f "$src" ]] || { echo "Missing capture: $src" >&2; exit 1; }
  sips -s format jpeg -s formatOptions 78 -Z "$4" "$src" --out "$TMP/$name" >/dev/null
  # Full-resolution copy, loaded only in the zoomed view.
  sips -s format jpeg -s formatOptions 80 "$src" --out "$TMP/full/$name" >/dev/null
  # Thumbnail for the picker under the large screenshot.
  sips -Z 360 "$TMP/$name" --out "$TMP/thumbs/$name" >/dev/null
}
SHOTS="01-today 02-sessions 03-week 04-tags 05-groups 06-day 07-dark 08-export 09-share"
# English filenames have no suffix. Other pages use their language code.
for lang in en fi sv de es zh-Hans zh-Hant ja ko; do
  for f in $SHOTS; do shrink "$lang" iphone-18-pro-max "$f.png" 1400; done
  shrink "$lang" iphone-duo 01-today.png 1400
  for f in 02-sessions 03-week 04-tags 05-groups 06-day 07-dark 08-export 09-share; do shrink "$lang" iphone-duo "$f.png" 1800; done
  for f in $SHOTS; do shrink "$lang" ipad-pro-13 "$f.png" 1800; done
done
cp "$APP/AikaTrailWidgets/Assets.xcassets/AppIconImage.imageset/AppIconImage@3x.png" "$TMP/app-icon.png"
# Browser tab icon with the hero icon's rounded corners.
swift "$SITE/tools/round-icon.swift" "$TMP/app-icon.png" "$TMP/favicon.png"

# The App Store badges (one per language) are not made here: carry them over.
cp "$OUT"/app-store-badge*.svg "$TMP/"
# So are the Lock Screen shots (see the top).
for dir in . full thumbs; do cp "$OUT/$dir"/*-10-reminder.jpg "$TMP/$dir/"; done
# Swap in the new set; renamed or dropped captures don't linger and get published. The copy goes
# next to images/ first, so a failed copy leaves the published images (and badges) untouched.
rm -rf "$OUT.new" "$OUT.old"
cp -R "$TMP" "$OUT.new"
chmod -R u=rwX,go=rX "$OUT.new"
mv "$OUT" "$OUT.old"
mv "$OUT.new" "$OUT"
rm -rf "$OUT.old"

# The README's framed copies are made from the new images.
swift "$SITE/tools/make-readme-images.swift"
