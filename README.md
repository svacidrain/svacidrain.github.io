# SV Acid Rain

Source of [www.svacidrain.com](https://www.svacidrain.com), the website of Alex Carter, author, sailor and speaker, and of his sailing vessel Acid Rain.

The site is a handful of hand-written HTML pages, published by GitHub Pages from the `main` branch. Whatever is on `main` is live a minute or two later.

## Where things stand (December 2026)

The site has two pages: the homepage, which tells Alex's story and presents his book, the press about him and his talks, and a first blog article, [A night on the Rio Dulce](https://www.svacidrain.com/blog/night-on-the-rio-dulce/).

This design went live in December 2026. Alex chose it from three concepts. It replaced the one-page site of 2022, which is no longer in the repo but remains in its history.

Read more:

- [docs/site.md](docs/site.md): what the pages contain, how they are made, their known limits and their history.
- [docs/research.md](docs/research.md): the press coverage, the videos, the book details and the facts behind the copy.
- [docs/analytics.md](docs/analytics.md): Google Analytics, the consent banner and what is measured.
- [docs/testing/README.md](docs/testing/README.md): the scripts that test the site, and how to run them.
- [Issue #3](https://github.com/svacidrain/svacidrain.github.io/issues/3): Alex's answers so far and the questions that are still open.

## What is in the repo

| Path | What it is |
|---|---|
| `index.html` | The homepage. One self-contained file: its styles and its few lines of script are inside. |
| `blog/` | Blog articles, one folder per article. Each is one self-contained file in the homepage's look. |
| `js/analytics.js` | Google Analytics behind a consent banner. The only file the pages share. |
| `img/book-cover.jpg` | The cover of Alex's book. |
| `new/` | Alex's photos. |
| `CNAME` | The custom domain, www.svacidrain.com. Without it the domain stops working. |
| `_config.yml` | Tells GitHub Pages what to leave out of the website. |
| `docs/` | Documentation. Not published. |

## Preview on your machine

The pages are plain HTML and need no build. From the repo root:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4173/>, or <http://127.0.0.1:4173/blog/night-on-the-rio-dulce/> for the blog article.

- Use a local server like this one. Opened straight from disk, the embedded videos may refuse to play, and the article's links and the analytics script, which start at the site root, lead nowhere.
- Press "Decline" in the consent bar. An accepted visit on your machine is sent to the real Analytics property.
- This server also shows `README.md` and `docs/`. The live site does not publish them.

To see exactly which files GitHub Pages will publish, build the site with the `jekyll` gem and look into `_site/`:

```sh
jekyll build
```

The repo has no Gemfile. GitHub Pages builds the live site with its own Jekyll (3.10 in December 2026). Since the pages are copied as they are, the version makes no difference to them.

## How publishing works

- GitHub Pages rebuilds the site from `main` on every push. There is no staging site.
- GitHub Pages runs Jekyll over the repo. An `.html` file without front matter is copied as it is. That is how every page of the site is served.
- A folder that Jekyll has no special use for, such as `new/`, is published as it is. Every file in it is public.
- GitHub Pages publishes Markdown files as pages, even when they have no front matter. `README.md` and `docs/` are therefore listed under `exclude` in `_config.yml`. Put new documentation inside `docs/`, or add it to that list.
- The repo is public. Everything in it can be read by anyone, published or not.

## How changes are made

`main` is the live site. Changes therefore go through an issue, a branch and a pull request, so that nothing is published before someone has looked at it:

1. An issue says what should change and why.
2. A branch from `main` holds the change. It is named `<type>/<issue number>-<short-name>`, for example `feat/15-launch-story`.
3. Commits follow [Conventional Commits](https://www.conventionalcommits.org/). A pull request closes the issue.
4. Before the merge, `docs/testing/run.sh` tests the pages in a browser, without sending anything to Analytics.
5. Merging the pull request publishes the change.
6. After the merge, `docs/testing/live-check.sh` checks the live site.

## Licence

The repo has no licence file. Until December 2026 it held the Apache License 2.0 that came with the theme of the 2022 site. The file was removed together with that theme, because it would have read as a licence for the present pages, for Alex's texts and for his photos, which nobody has granted. It is in the git history, see [docs/site.md](docs/site.md#history).
