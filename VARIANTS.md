# Godquantum Systems — Design Variant Workflow

This repository now carries four fully realised landing-page directions, each owned by a dedicated git branch + worktree:

| Variant | Branch | Worktree path | Aesthetic cues |
| --- | --- | --- | --- |
| Swiss International | `design-swiss` | `worktrees/design-swiss/` | International Typographic Style, rigid grid, red accents |
| Danish Humanist | `design-danish` | `worktrees/design-danish/` | Warm minimalism, soft gradients, human-centred tone |
| German Systems | `design-german` | `worktrees/design-german/` | Bauhaus-inspired, high contrast, engineered structure |
| Japanese Quiet | `design-japanese` | `worktrees/design-japanese/` | Ma-inspired calm, ritual cues, vermilion accents |

## 1. Navigating the worktrees

```bash
# list the active worktrees
git worktree list

# enter the Swiss design worktree
cd worktrees/design-swiss

# edit the variant-specific HTML/CSS under docs/
code docs/index.html docs/styles.css
```

Each variant branch keeps its production candidate under `docs/index.html` + `docs/styles.css`. Keep edits scoped to those files (plus any assets you add locally) so comparison and sync remain predictable.

## 2. Previewing locally

### Variant only

```bash
# from the variant worktree
cd worktrees/design-danish
python3 -m http.server --directory docs 4321
# visit http://localhost:4321/index.html
```

### Gallery view

The primary repository (master) hosts a gallery you can launch directly:

```bash
cd /path/to/godquantum_stealth
python3 -m http.server --directory docs 4000
# open http://localhost:4000/ to switch between variants in the iframe preview
```

## 3. Syncing variants back to the gallery

After editing a variant branch, run the helper script from the repository root to copy the latest files into the gallery directories (`docs/<variant>/`).

```bash
./scripts/sync-variant.sh swiss
./scripts/sync-variant.sh danish
./scripts/sync-variant.sh german
./scripts/sync-variant.sh japanese
```

This keeps the multi-variant gallery in sync before committing or deploying.

## 4. GitHub Pages deployment

1. Push `master` (gallery) and each `design-*` branch to GitHub.
2. In the repository settings → **Pages**, set the source to `master` branch, `/docs` folder.
3. Whenever you update a variant:
   - Edit inside its worktree.
   - Run `./scripts/sync-variant.sh <variant>` to refresh the gallery copy.
   - Commit + push the variant branch and master (with the synced `docs/<variant>/` files).
4. GitHub Pages will publish the gallery at `https://<username>.github.io/<repo>/`. Each variant is also accessible at `https://<username>.github.io/<repo>/<variant>/` for direct sharing (`/swiss/`, `/danish/`, `/german/`, `/japanese/`).

## 5. Suggested commit discipline

- Commit variant updates inside their branch with messages such as `feat: refine swiss hero grid`.
- After syncing to master, commit the aggregated updates with `chore: sync swiss variant gallery`.
- Avoid mixing multiple variants in a single commit; it keeps diffs reviewable.

## 6. Next steps

- Layer in analytics or forms by adding scripts per variant branch.
- Capture screenshots per variant for documentation.
- Automate GH Pages publishing with a GitHub Action that builds the gallery after pushes (optional).

Stay mindful of the stealth constraints—no confidential numbers or restricted diagrams should surface in these public assets.
