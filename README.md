# SV Acid Rain

Source of [www.svacidrain.com](https://www.svacidrain.com), the website of Alex Carter and his sailing vessel Acid Rain.

*Ride the waves, live your dream!*

The site is built with [Jekyll](https://jekyllrb.com) and published by GitHub Pages from the `main` branch. Whatever is on `main` is live a minute or two later.

## Where things stand (December 2026)

The live homepage is the one-page site started in 2022, plus a section and a pop-up for Alex's book, *The Edge of Life: A Risk Worth Taking*.

A redesign is being prepared. It presents Alex as author, sailor and speaker. Three concept mockups are live as unlisted pages. In December 2026 Alex chose **01 Story**:

| Concept | Live page | File |
|---|---|---|
| 01 Story | [acid-rain-story.html](https://www.svacidrain.com/acid-rain-story.html) | `acid-rain-story.html` |
| 02 Journal | [acid-rain-journal.html](https://www.svacidrain.com/acid-rain-journal.html) | `acid-rain-journal.html` |
| 03 Forty | [acid-rain-forty.html](https://www.svacidrain.com/acid-rain-forty.html) | `acid-rain-forty.html` |

A first blog article in Story's look is live as an unlisted page too: [A night on the Rio Dulce](https://www.svacidrain.com/blog/night-on-the-rio-dulce/), in `blog/night-on-the-rio-dulce/index.html`. The Story page links to it.

Read more:

- [docs/concept-mockups.md](docs/concept-mockups.md): what the three mockups and the blog article contain and how they are made.
- [docs/research.md](docs/research.md): the press coverage, the videos, the book details and the facts behind the copy.
- [docs/analytics.md](docs/analytics.md): Google Analytics, the consent banner and what is measured.
- [Issue #3](https://github.com/svacidrain/svacidrain.github.io/issues/3): Alex's answers so far and the questions that are still open.

Building Story as the live site is the next step. It has not been planned yet. Journal and Forty stay online until that build removes them.

## What is in the repo

| Path | What it is |
|---|---|
| `_config.yml` | Site settings, the crew texts and the social links. Also lists what is kept out of the published site. |
| `_layouts/default.html` | The homepage. It only lists the sections in order. |
| `_includes/` | One file per section of the homepage, plus the book pop-up. `contact.html` and `clients.html` are not used by the layout. |
| `_posts/` | The six "experiences" tiles and their pop-ups. Not a blog: every file here becomes a tile on the homepage. |
| `_data/template.yml` | Colours and fonts of the current site. |
| `css/`, `js/`, `img/` | Styles, scripts and images of the current site. |
| `js/analytics.js` | Google Analytics behind a consent banner. Shared by the homepage, the Story page and the blog article. |
| `new/` | Alex's photos for the redesign, added in December 2026. |
| `acid-rain-*.html` | The three concept mockups. Each is one self-contained file. |
| `blog/` | Blog articles in Story's look, one folder per article. Each is one self-contained file, like the mockups. |
| `docs/` | Documentation. Not published. |
| `CNAME` | The custom domain, www.svacidrain.com. |

## Preview on your machine

The mockups are plain HTML and need no build. From the repo root:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4173/acid-rain-story.html>, or <http://127.0.0.1:4173/blog/night-on-the-rio-dulce/> for the blog article. Use a local server like this one. Opened straight from disk, the embedded videos may refuse to play, and the article's links, which start at the site root, lead nowhere.

The homepage needs the `jekyll` gem:

```sh
jekyll serve
```

Then open <http://127.0.0.1:4000>. The repo has no Gemfile. GitHub Pages builds the live site with its own Jekyll (3.10 in December 2026) and its own plugins, so a local build is close to the live site, but not identical.

## How publishing works

- GitHub Pages rebuilds the site from `main` on every push. There is no staging site.
- An `.html` file without front matter is copied as it is. That is how the mockups and the blog article are served.
- A folder that Jekyll has no special use for, such as `new/`, is published as it is. Every file in it is public.
- GitHub Pages publishes Markdown files as pages, even when they have no front matter. `README.md` and `docs/` are therefore listed under `exclude` in `_config.yml`. Put new documentation inside `docs/`, or add it to that list.
- The mockups and the blog article carry `noindex,nofollow` and the homepage does not link to them. Anyone who has the address can still open them.

## How the redesign work is done

`main` is the live site. The work on the redesign therefore goes through an issue, a branch and a pull request, so that nothing is published before someone has looked at it:

1. An issue says what should change and why.
2. A branch from `main` holds the change. It is named `<type>/<issue number>-<short-name>`, for example `docs/4-document-mockups`.
3. Commits follow [Conventional Commits](https://www.conventionalcommits.org/). A pull request closes the issue.
4. Merging the pull request publishes the change.

## Licence

The site template is under the Apache License 2.0, see [LICENSE](LICENSE).
