# The site

svacidrain.com presents Alex Carter as author, sailor and speaker. It has two pages: the homepage and one blog article. Both are hand-written HTML files. Nothing is built from templates.

**Status (December 2026):** this design replaced the site of 2022 in [issue #15](https://github.com/svacidrain/svacidrain.github.io/issues/15). Alex chose it from three concepts; see [History](#history). His answers and the questions that are still open are in [issue #3](https://github.com/svacidrain/svacidrain.github.io/issues/3).

The facts and sources behind the copy are in [research.md](research.md). How visitors are counted is in [analytics.md](analytics.md).

## The homepage

| | |
|---|---|
| File | `index.html` |
| Look | Cream background, dark green text, serif headings |
| Layout modelled on | HTML5 UP "Story". The page is independent HTML and does not contain the theme's files. If a later build uses that theme itself, check its licence first. |
| Headline | "I sailed away in search of freedom. Life had other plans." |

In page order:

1. **Header and navigation.** Home, My story, The book, Press, The rebuild, Speaking, two icons for Instagram and Facebook, and a button "Book Alex to speak".
2. **Opening.** The headline beside a portrait of Alex on deck, two buttons (speaking, book) and a line "Follow the voyage" with links to Instagram and Facebook.
3. **The Acid Rain story.** A short introduction and three chapters: The adventure, The fight for survival, The second chance. Each chapter has a photo. A pull quote from Alex closes the section; it comes from the American Press (May 2025).
4. **The voyage so far.** A timeline of eleven steps from 1990 to 2026, three of them with a photo. The step "February 2025" links to the blog article. The last step shows Alex in the boatyard in Texas.
5. **Talks & events.** What Alex speaks about, the format, one credit and an enquiry link by email.
6. **The book.** Cover, title and subtitle, a short blurb, publisher, date, page count, links to the paperback and the Kindle edition, and the Amazon rating with the date it was checked.
7. **Press.** Two television reports as videos, then a reading list of eight published pieces, newest first. The last entry, the NZ Herald, also links to the blog article. See [research.md](research.md) for the list.
8. **The next chapter.** The rebuild of the boat, with a photo of her in the boatyard in Texas and two buttons to follow the work on Instagram and Facebook.
9. **Footer** with the contact email, `saveacidrain@gmail.com`, and the two social links. The enquiry link in "Talks & events" writes to the same address.
10. **"Cookie settings".** A small line below the footer. It is added by `js/analytics.js`, see [analytics.md](analytics.md).

**Social links.** Instagram and Facebook are linked four times: in the header, in the opening, in the rebuild section and in the footer. The addresses are `https://www.instagram.com/sv.acid.rain/` and `https://www.facebook.com/kurt.fisher.547`. Alex confirmed both.

## Photos

All photos come from the repo. Nothing is loaded from another site.

| Photo | Size | Where |
|---|---|---|
| `new/Alex_fixing_a_broken_jib_pole_with_a_sneaker.jpg` | 3024×4032, 943 KB | Opening |
| `new/Acid_Rain_crossing_from_Portugal_to_Canaries.jpg` | 1024×683, 57 KB | Chapter 1 |
| `new/Ales_with_brain_hemmorage_in_the_hospital.png` | 728×934, 941 KB | Chapter 2 |
| `new/Acid_Rain_found_in_Louisiana.jpg` | 768×1024, 74 KB | Chapter 3 |
| `new/Alex_after_buying_and_restoring_Acid_Rain.jpg` | 899×1599, 135 KB | Timeline |
| `new/Sailing_with_friends.jpeg.jpg` | 4160×3120, 785 KB | Timeline |
| `img/book-cover.jpg` | 1224×1796, 427 KB | Book |
| `new/alex_dirty_in_texas_boatyard.jpeg` | 1389×1810, 208 KB | Timeline |
| `new/acid_rain_in_the_boatyard_in_texas.jpeg` | 1536×2048, 234 KB | Rebuild |
| `new/Acid_Rain_in_Guatemala.jpeg` | 1536×2048, 363 KB | Blog article |
| `new/dinghy_at_the_dock_in_Guatemala.jpeg` | 1504×2000, 486 KB | Blog article |

Notes:

- `img/book-cover.jpg` is the published cover of the book.
- The last four photos in the table came on 9 December 2026, in answer to the requests in issue #3. Until then the rebuild section showed the beach photo, for want of a picture of the repair work.
- Not used, but published with the folder all the same: `new/Sailing_with_friends.jpeg`, a different photo from `Sailing_with_friends.jpeg.jpg`, despite the name, and `new/Acid_Rain_washed_up_on_the_beach_Alex_doing_yoga.jpg`, the beach photo. The beach photo is also the artwork of the book cover, which the page shows.
- The folder is called `new/` because it held Alex's new photos next to the old site's images. The file names are as delivered, including a spelling mistake in the hospital photo's name. One exception: `alex_dirty_in_texas_boatyard.jpeg` came with a space in its name, which was replaced by an underscore.
- Crops are set per photo with `object-fit: cover` and an `object-position` chosen by eye, so that faces and the boat stay in the frame.
- Every photo except the one in the opening loads only when the reader scrolls near it (`loading="lazy"`).

## How the pages are made

- **One file per page.** CSS and a few lines of JavaScript are inside the HTML file. There is no build step and no shared stylesheet; the blog article carries its own copy of the styles it needs. The one shared file is the analytics script, `js/analytics.js`.
- **No requests to other sites on load.** No web fonts and no external scripts. Headings use fonts that are already on the reader's device. Google Analytics loads only after the reader has accepted it in the consent bar.
- **Videos load on click.** Each video is first shown as a panel with the title and a play button. Only when the reader presses play does the page load the player, from `youtube-nocookie.com`. Each video block also links to the report on KPLC and to the video on YouTube.
- **Social links are plain links.** The two icons are drawn inside the page as inline SVG. No feed is embedded, and nothing is loaded from Instagram or Facebook.
- **Open to search engines.** Neither page carries `noindex`. Each names its canonical address, with `https` and `www`.
- **Always over HTTPS.** An `http://` address sends the reader on to the same address with `https://`, and the address without `www` ends at the one with it. That is a setting of the repo on GitHub, not a file: Settings → Pages → Enforce HTTPS. It has been on since 10 December 2026 and can only be changed from the owner account.
- **Served as they are.** The files have no front matter, so GitHub Pages copies them without changing them.

## The blog article

"A night on the Rio Dulce" is the first blog article ([issue #9](https://github.com/svacidrain/svacidrain.github.io/issues/9)). It summarises a report in the NZ Herald of 28 February 2025: on 8 February 2025, four weeks before he sailed for Cuba, Alex went out at night in his dinghy to help a gravely ill sailor he had never met.

| | |
|---|---|
| File | `blog/night-on-the-rio-dulce/index.html` |
| Live page | [www.svacidrain.com/blog/night-on-the-rio-dulce/](https://www.svacidrain.com/blog/night-on-the-rio-dulce/) |
| Linked from | The homepage's timeline (step "February 2025") and its press list (entry "NZ Herald") |
| Source | The Herald's report, see [research.md](research.md) |

How it is made:

- **Like the homepage:** one self-contained file without front matter, in the same look. The styles it needs are copied from `index.html`. It has no JavaScript of its own; the only script it loads is the analytics script.
- **Its links start at the site root** (`/#press`), because the page sits two folders down. The menu, the brand and the footer are those of the homepage and lead back to it.
- **No blog overview and no "Blog" entry in the menu.** One article does not need them.

What it says and leaves out:

- About 470 words in the third person, written for this site. One short quote from Alex, with its source. A box at the end names the Herald's headline, the author and the date, and links to the original.
- **Left to the Herald:** the sick man's court history, which takes up much of the original. The article is about the night and about Alex's part in it. This was decided with z on 9 December 2026.
- **Also left out:** the graphic medical detail, the man's family, the name of the hotel, the price of the hospital, and the date of his death, which the source does not settle (see "Where the sources disagree" in [research.md](research.md)).
- **Two photos, side by side after the second paragraph:** Acid Rain at the dock in Guatemala, and the dinghy at the dock. They came on 9 December 2026, after issue #3 had asked for them. Neither shows the night itself, and the captions do not say so. The Herald's photos are not ours to use.

The text of the Herald's report is not in this repo, which is public. The facts in the article were checked against it line by line; the list of claims is in the pull request of issue #9.

### A second article

Copy the folder of the first one, change the text, and link the new page from the homepage. Do not put articles into a folder called `_posts/`: Jekyll would treat them as posts. When the blog grows, an overview page and one shared stylesheet are worth building. Neither exists yet.

## Rules for other people's material

- A press piece appears as outlet, date, headline and a one-line summary. The headline links to the original. The summary is written for this site, not copied.
- At most one short quote per page, with its source.
- No press photos, no outlet logos (names appear as text) and no review texts from Amazon.
- The three KPLC links that were supplied for the redesign appear on the homepage: the report of April 2026, the report of 23 May 2025 and the video page of 6 May 2025.
- This repo is public. The text of a press piece does not belong in it, and not in its issues or pull requests either.

Left out on purpose:

- A donation link. Whether Alex wants one is an open question in issue #3.
- A phone number that one television report printed.
- "Upcoming talks". No dates are known.

## Decisions

- **Facts follow Alex's own account** in Practical Boat Owner where the press disagrees. See "Where the sources disagree" in [research.md](research.md).
- **Careful dates.** The page says "six weeks later" for the day the boat was found, and gives the KPLC reports by month and year only.
- **Click-to-play videos** instead of embedded players that load with the page. No request goes to a third party before the reader chooses to play, and the page loads faster.
- **Fonts from the device** instead of web fonts.
- **No redirects from the old addresses.** The six sample pages of the 2022 site, its feed and the three preview addresses return "not found". A redirect page would have kept a trace of each. The preview address of Story, which Alex was sent, is among them; the design is at the site's main address now.

## Known limits

- **The timeline's "Departure" step** says that his job went in the pandemic, while the year he left Falmouth is 2019. z was asked and said on 9 December 2026 that the timeline is fine as it is. The page gives no year for the departure, so the two do not meet on it.
- **The man in the boatyard photo is not named,** neither in a caption nor in the image's description. The file name names only the boat.
- **Copy that came with the concept files** was kept and not checked against a source: the headline, the introduction, the chapter lines and the talk format. The timeline, the press summaries and the book details were written from the sources in [research.md](research.md). In December 2026 the timeline, the chapter texts and the speaking details were found good as they are, and the contact email was replaced; what was confirmed is listed in [research.md](research.md#confirmed-by-alex).
- **Page weight.** The photos are the original files, not resized. The homepage loads about 3.6 MB once the reader has scrolled to the end; the three largest photos are between 0.8 and 1 MB each. The article's two photos add up to about 0.85 MB. Issue [#16](https://github.com/svacidrain/svacidrain.github.io/issues/16) is about making them smaller.
- **The Amazon rating is a snapshot** (5.0 from 12 ratings, checked on 5 December 2026).
- **No "not found" page of its own.** A wrong address shows GitHub's standard page. Issue [#17](https://github.com/svacidrain/svacidrain.github.io/issues/17).
- **No privacy page.** The consent bar explains itself in two sentences; there is no page to link from it. Issue [#18](https://github.com/svacidrain/svacidrain.github.io/issues/18).
- **Tested in headless Chrome only.** No accessibility or performance review was done. The tools are in [testing/](testing/README.md).

## How it was tested

When the design became the site (issue #15), in headless Chrome 150, on a Jekyll build of the committed files:

- The build publishes seventeen files and nothing else: the two pages, `js/analytics.js`, the book cover, the twelve photos in `new/` and `CNAME`. The two pages and the script are byte for byte the files in the repo.
- GitHub Pages adds one thing that a local build does not show: the stylesheet of its default theme, at `/assets/css/style.css`. The old site had it too, and no page uses it. `theme: null` in `_config.yml` switches it off. That line could not be tried before the merge, because only GitHub's own build has the theme; on the live site the address now answers "not found".
- Every link and file inside the site resolves, and every anchor exists: 30 on the homepage, 18 on the article.
- No wording of the preview phase is left in either page.
- Both pages were measured at seven widths from 390 to 1440 pixels, with the consent bar showing: no horizontal scrolling, nothing sticks out of the page, no image fails to load, and nothing is requested from another site.
- Neither page writes to the browser console on a first visit. A control page that logs an error was caught by the same check.
- The consent walk-through of [analytics.md](analytics.md) passed again on the homepage at 1280 and 390 pixels and on the article.
- The top and the bottom of the homepage, the end of its timeline, and the article's photos at 1280 and 390 pixels were looked at in screenshots.
- The four photos and the new contact address came after the first round of these tests. Everything in this list was run again on the final state.

On the live site, on 9 December 2026, after GitHub had built the merged commit without an error (`docs/testing/live-check.sh` repeats the first three):

- The homepage, the article, the script, the book cover and the photos answer. The two pages and the script are byte for byte the files in the repo.
- The addresses of the 2022 site answer "not found": its six sample pages, its feed, its contact form, the licence file, and a sample of its stylesheets, scripts and images. So do the three concept previews, `README.md`, `docs/site.md` and the stylesheet of GitHub's default theme.
- `http://www.svacidrain.com/` answered with the page instead of sending the reader on to `https`. That was put right the next day, when Enforce HTTPS was switched on from the owner account; the account that makes the changes here can push and merge, but not change the repo's settings.
- A first visit in a fresh browser shows the consent bar, writes nothing to the console and requests nothing from Tag Manager or Analytics. What happens after "Accept" is in [analytics.md](analytics.md#the-check-on-the-live-site).

The tests in this section are scripts in the repo; [testing/README.md](testing/README.md) says how to run them. They were run once more from there on 9 December 2026, on the site as it went live, and passed.

Earlier, while the design was a preview: every image loads at desktop width and at 390 pixels; both videos play inside the page; all external links answered with status 200, and the two Amazon links were opened to confirm that they show the paperback and the Kindle edition; the two social addresses answer.

## History

- **2022.** The first svacidrain.com: a one-page site built by Jekyll from a Bootstrap theme, which presented the boat as a place to stay. Later it got a section and a pop-up for Alex's book.
- **December 2026, the concepts.** Three designs were built as unlisted preview pages, so that Alex could choose a style and react to the content: 01 Story, 02 Journal (white, terracotta accent, a photo rail on the left) and 03 Forty (dark teal, gold accent, a band of numbers). They shared most of their content. Alex chose Story.
- **December 2026, the launch.** Story became `index.html`. The site of 2022 and the other two concepts were removed from the repo, and with them the theme's licence file.

Everything that was removed is in the git history. Commit [`59ee851`](https://github.com/svacidrain/svacidrain.github.io/tree/59ee851) holds the site of 2022 and all three concepts as they were published on 9 December 2026, for example `git show 59ee851:acid-rain-journal.html`.

The work, issue by issue:

- [#1](https://github.com/svacidrain/svacidrain.github.io/issues/1) and pull request [#2](https://github.com/svacidrain/svacidrain.github.io/pull/2): the concepts were filled with photos, press and video. The first commit of that pull request holds the three concept files as they were received.
- [#3](https://github.com/svacidrain/svacidrain.github.io/issues/3): Alex's choice and the open questions.
- [#4](https://github.com/svacidrain/svacidrain.github.io/issues/4): the first version of this documentation, then called `concept-mockups.md`.
- [#6](https://github.com/svacidrain/svacidrain.github.io/issues/6): the Instagram and Facebook links.
- [#9](https://github.com/svacidrain/svacidrain.github.io/issues/9): the blog article.
- [#13](https://github.com/svacidrain/svacidrain.github.io/issues/13): Google Analytics behind a consent bar.
- [#15](https://github.com/svacidrain/svacidrain.github.io/issues/15): the launch.
