# LeProof

[Read ProofGraph](https://leproof.github.io/)

The editable article is in [article.md](article.md). GitHub Pages serves the static site in `docs/` from `main`. Keep the article and `docs/index.html` in sync when editing. The HTML embeds the interactive figures, while the Markdown links to them.

Run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [the local preview](http://127.0.0.1:8000/) to test the article and its figures.
