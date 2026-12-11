#!/usr/bin/env bash
set -euo pipefail

project=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
build_dir=$(mktemp -d)
trap 'rm -rf -- "$build_dir"' EXIT
tar -C "$project" --exclude='./.git' --exclude='./node_modules' --exclude='./dist' --exclude='./.astro' -cf - . |
  tar -C "$build_dir" -xf -

cd -- "$build_dir"
if command -v mise >/dev/null; then
  npm_command=(mise x node@24.18.0 -- npm)
else
  npm_command=(npm)
fi
"${npm_command[@]}" ci --no-audit --no-fund
"${npm_command[@]}" run build
"${npm_command[@]}" run preview -- --host 127.0.0.1 --port "${1:-4321}"
