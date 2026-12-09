# arifsolmaz.github.io

Personal academic website of Arif Solmaz: research, publications, teaching, student projects, public-science projects and writing.

## Main sections

- `/` — research-first homepage and opt-in interactive sky
- `/lab/` — research overview and current projects
- `/publications/` — curated publication record
- `/students/` — Spring 2027 research-project starting points
- `/courses/` — teaching materials
- `/blog/` — essays and writing
- `/life/` — Turkish astrobiology publication
- `/arxiv/` — daily exoplanet literature summaries
- `/ai/` — Turkish AI and data-literacy training

## Shared design system

The primary personal-site surfaces use:

- `assets/site.css` — typography, layout, responsive behavior, research and editorial modes
- `assets/site.js` — accessible navigation and shared interactions
- `assets/sky.js` — on-demand Stellarium viewer

The homepage deliberately uses the static Milky Way image for first paint. Stellarium JavaScript/WASM and remote sky catalogues are requested only after a visitor chooses **Explore tonight's sky**.

## Content principles

1. Research questions before credentials.
2. Selected evidence before exhaustive lists.
3. Clear paths for researchers, students and public visitors.
4. Public-facing research claims should link to papers, data or authoritative records.
5. Interactive effects must never block reading, navigation or mobile use.

## Maintenance

Run the lightweight structural QA before merging major site changes:

```bash
python scripts/check_site.py
```

GitHub Actions runs the same checks on pull requests that touch the primary site surfaces.

The blog index is generated from article metadata by `scripts/build_blog_index.py`.
