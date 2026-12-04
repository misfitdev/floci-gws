#!/usr/bin/env bash
set -euo pipefail

output_dir=${1:?Pass the directory for the built site}
repository=${GITHUB_REPOSITORY:-misfitdev/gws-floci}

mkdir -p "$output_dir"
output_dir=$(cd "$output_dir" && pwd)
cd "$(dirname "${BASH_SOURCE[0]}")"

sed "s|__GITHUB_REPOSITORY__|$repository|g" index.html > "$output_dir/index.html"
cp style.css site.js "$output_dir/"
cp -R assets "$output_dir/"
python3 -m mkdocs build --strict -f ../mkdocs.yml -d "$output_dir/docs"
