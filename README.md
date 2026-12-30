# LeProof research blog

[All posts](https://leproof.github.io/) · [ProofGraph](https://leproof.github.io/blog/proofgraph/)

## Publish a post

Add a Markdown file under [docs/_posts](docs/_posts) with a name like `YYYY-MM-DD-post-slug.md`. Start the file with the following header, replacing the example text.

```markdown
---
title: "The title of the post"
author: LeProof
description: A short summary for link previews.
---

Write the article here. Use second-level headings for sections.
```

GitHub Pages builds the site from `docs/` on `main`. The filename sets the publication date and the permanent address, `/blog/post-slug/`. The homepage lists posts newest first. The shared layout adds the title, author, date and navigation. The author defaults to LeProof.

An HTML post can use the same header and an `.html` extension. Put its figures and downloads in `docs/assets/post-slug/` and link to them with paths starting at `/assets/post-slug/`.

The contents menu follows second- and third-level headings. Markdown headings get IDs automatically. For HTML posts give each heading a stable `id`, and use `data-toc` for a shorter menu label if needed. Keep existing IDs when editing so readers’ bookmarks continue to work.

## Edit ProofGraph

The [published article](docs/_posts/2026-12-30-proofgraph.html) embeds interactive figures. The [Markdown copy](article.md) links to them for reading on GitHub. Keep these two copies in sync when changing the text. ProofGraph's original files remain directly under `docs/assets/` to preserve existing links.

## Preview locally

With Ruby and Bundler installed, run `bundle install` and then `bundle exec jekyll serve --source docs` from the repository root. Open [the local preview](http://127.0.0.1:4000/).
