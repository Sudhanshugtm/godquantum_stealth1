#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <swiss|danish|german|japanese>" >&2
  exit 1
fi

variant="$1"
branch="design-${variant}"

case "$variant" in
  swiss|danish|german|japanese) ;;
  *)
    echo "Unknown variant '$variant'. Expected one of: swiss, danish, german, japanese." >&2
    exit 1
    ;;
esac

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
worktree_dir="${repo_root}/worktrees/${branch}"
source_dir="${worktree_dir}/docs"
target_dir="${repo_root}/docs/${variant}"

if [[ ! -d "$worktree_dir" ]]; then
  echo "Worktree for ${branch} not found at ${worktree_dir}." >&2
  exit 1
fi

if [[ ! -f "${source_dir}/index.html" ]]; then
  echo "No docs/index.html found in ${worktree_dir}. Make sure the variant branch is prepared." >&2
  exit 1
fi

mkdir -p "$target_dir"
cp "${source_dir}/index.html" "${target_dir}/index.html"
cp "${source_dir}/styles.css" "${target_dir}/styles.css"

echo "Synced ${variant} variant from ${branch} into docs/${variant}/"
