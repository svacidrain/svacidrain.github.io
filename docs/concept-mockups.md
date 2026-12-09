# Concept mockups

Three design concepts for a new svacidrain.com. They exist so that Alex can choose a style and react to the content. The current site presents the boat as a place to stay; the concepts present Alex as author, sailor and speaker.

**Status (December 2026):** Alex chose **01 Story**. All three pages are still live as unlisted pages, and Journal and Forty stay online until the build of Story removes them. His answers and the questions that are still open are tracked in [issue #3](https://github.com/svacidrain/svacidrain.github.io/issues/3). Building Story as the live site has not been planned yet.

Since the choice, only Story has been extended: it has a [blog article](#the-blog-article), with a timeline step and a press entry that link to it. Where this document says "every page" or "the three pages", that describes the state in which Alex compared them.

The facts and sources behind the copy are in [research.md](research.md).

## The three concepts

| | 01 Story | 02 Journal | 03 Forty |
|---|---|---|---|
| File | `acid-rain-story.html` | `acid-rain-journal.html` | `acid-rain-forty.html` |
| Live page | [open](https://www.svacidrain.com/acid-rain-story.html) | [open](https://www.svacidrain.com/acid-rain-journal.html) | [open](https://www.svacidrain.com/acid-rain-forty.html) |
| Look | Cream background, dark green text, serif headings | White background, terracotta accent, a dark photo rail fixed on the left | Dark teal background, gold accent, bold sans-serif headings |
| Layout modelled on | HTML5 UP "Story" | Jekyll Themes "Journal" | HTML5 UP "Forty" |
| Opening | Headline beside a portrait of Alex on deck | Photo rail with Alex at the mast and a quote; headline in the right column | Full-width photo of the boat at anchor, with a band of four numbers |
| Headline | "I sailed away in search of freedom. Life had other plans." | "The sea. The struggle. The second chance." | "There is always another horizon." |
| Its own block | A timeline, "The voyage so far": eleven steps from 1990 to 2026 (ten when Alex compared the concepts) | The press as a dated logbook, "Cuttings & film" | The numbers band, a "Life aboard" block and an "As featured in" strip |
| Press | Two videos, then a reading list, newest first | Alex's own magazine piece on top, then six dated entries, oldest first, with the videos inside their entries | Two videos, then seven tiles, newest first |

Each file says in its footer note that it is an independent HTML concept modelled on the layout of the named theme, and that it does not contain the theme's files. If the real build uses one of those themes itself, check its licence first.

## What every page contains

The three pages share most of their content, so the choice is about presentation. In page order:

1. **Concept switcher.** A bar at the top that links the three pages to each other.
2. **Header and navigation.** Home, My story, The book, Press, The rebuild, Speaking, two icons for Instagram and Facebook, and a button "Book Alex to speak".
3. **Opening** with headline, two buttons (speaking, book) and a line "Follow the voyage" with links to Instagram and Facebook.
4. **The Acid Rain story.** A short introduction and three chapters: The adventure, The fight for survival, The second chance. Each chapter has a photo.
5. **Talks & events.** What Alex speaks about, the format, one credit and an enquiry link by email.
6. **The book.** Cover, title and subtitle, a short blurb, publisher, date, page count, links to the paperback and the Kindle edition, and the Amazon rating with the date it was checked.
7. **Press.** Seven published pieces and two television reports as videos. Story has an eighth piece since December 2026, the NZ Herald. See [research.md](research.md) for the list.
8. **The next chapter.** The rebuild of the boat, with two buttons to follow it on Instagram and Facebook.
9. **Footer** with the contact email and the two social links.
10. **Preview note.** A fold-out line at the bottom that says what the page is and where its content comes from.

What differs between the pages, apart from the look:

- **Story** adds a pull quote and the timeline between the chapters and the speaking block.
- **Journal** adds a strip of two photos to the introduction, and features the Practical Boat Owner article above the logbook as "in Alex's own words". On wide screens it repeats the two social links at the foot of the photo rail, where they stay in view while the page scrolls.
- **Forty** adds the numbers band (38 ft, 1990, 600 miles, 6 weeks), the block "Life aboard: Fifty euros a month" and the "As featured in" strip, and puts a portrait of Alex into the speaking block.

**Social links.** Instagram and Facebook are linked four times on every page: in the header, in the opening, in the rebuild section and in the footer. The addresses are the two that the current site has in its footer: `https://www.instagram.com/sv.acid.rain/` and `https://www.facebook.com/kurt.fisher.547`.

Each page carries one short quote from Alex, with the piece it comes from: Story quotes the American Press (May 2025), Journal quotes Practical Boat Owner, Forty quotes KPLC 7 News (May 2025).

## Photos

All photos come from the repo. Nothing is loaded from another site.

| Photo | Size | 01 Story | 02 Journal | 03 Forty |
|---|---|---|---|---|
| `new/Alex_fixing_a_broken_jib_pole_with_a_sneaker.jpg` | 3024×4032, 943 KB | Opening | Introduction | Speaking |
| `new/Alex_after_buying_and_restoring_Acid_Rain.jpg` | 899×1599, 135 KB | Timeline | Photo rail | not used |
| `new/Sailing_with_friends.jpeg.jpg` | 4160×3120, 785 KB | Timeline | Introduction | Life aboard |
| `new/Acid_Rain_crossing_from_Portugal_to_Canaries.jpg` | 1024×683, 57 KB | Chapter 1 | Chapter 1 | Chapter 1 |
| `new/Ales_with_brain_hemmorage_in_the_hospital.png` | 728×934, 941 KB | Chapter 2 | Chapter 2 | Chapter 2 |
| `new/Acid_Rain_found_in_Louisiana.jpg` | 768×1024, 74 KB | Chapter 3 | Chapter 3 | Chapter 3 |
| `img/book-cover.jpg` | 1224×1796, 427 KB | Book | Book | Book |
| `new/Acid_Rain_washed_up_on_the_beach_Alex_doing_yoga.jpg` | 1239×1600, 211 KB | Rebuild | Rebuild | Rebuild |
| `img/header-bg.jpg` | 1900×1159, 537 KB | not used | not used | Opening |

Notes:

- `img/book-cover.jpg` is the published cover of the book. It was already in the repo.
- `img/header-bg.jpg` is the only photo wide enough for a full-width opening. That is why Forty uses it.
- The beach photo is also the artwork of the book cover. The press block sits between the book and the rebuild section to keep the two apart.
- Not used: `new/Sailing_with_friends.jpeg` (a different photo from `Sailing_with_friends.jpeg.jpg`, despite the name), and the photos in `img/team/` and `img/experiences/`, which are too small (225 and 600 pixels wide).
- The file names in `new/` are as delivered, including a spelling mistake in the hospital photo's name. They were left alone so that the mockups and the delivered files match.
- Crops are set per photo with `object-fit: cover` and an `object-position` chosen by eye, so that faces and the boat stay in the frame. In Forty, the photo of chapter 1 is also enlarged (`transform: scale(1.5)`) so that the boat stays clear of the text.

## How the pages are made

- **One file per concept.** CSS and a few lines of JavaScript are inside the HTML file. There is no build step and no shared stylesheet, so a concept can be opened, sent or deleted on its own. One exception since December 2026: Story and the blog article load the site's analytics script, `js/analytics.js`.
- **No requests to other sites on load.** No web fonts and no external scripts. Headings use fonts that are already on the reader's device. Story and the blog article load Google Analytics, but only after the reader has accepted it in the consent bar; see [analytics.md](analytics.md). Journal and Forty have no analytics.
- **Videos load on click.** Each video is first shown as a panel with the title and a play button. Only when the reader presses play does the page load the player, from `youtube-nocookie.com`. Until then, nothing is requested from YouTube. Each video block also links to the report on KPLC and to the video on YouTube.
- **Social links are plain links.** The two icons are drawn inside the page as inline SVG. No feed is embedded, and nothing is loaded from Instagram or Facebook.
- **Hidden from search engines.** Each page has `<meta name="robots" content="noindex,nofollow">`, and the homepage does not link to them.
- **Served as they are.** The files have no front matter, so GitHub Pages copies them without changing them.

## The blog article

"A night on the Rio Dulce" is the first blog article ([issue #9](https://github.com/svacidrain/svacidrain.github.io/issues/9)). It summarises a report in the NZ Herald of 28 February 2025: on 8 February 2025, four weeks before he sailed for Cuba, Alex went out at night in his dinghy to help a gravely ill sailor he had never met.

| | |
|---|---|
| File | `blog/night-on-the-rio-dulce/index.html` |
| Live page | [open](https://www.svacidrain.com/blog/night-on-the-rio-dulce/) |
| Linked from | Story's timeline (step "February 2025") and Story's press list (entry "NZ Herald") |
| Source | The Herald's report, see [research.md](research.md) |

How it is made:

- **Like the mockups:** one self-contained file without front matter, in Story's look. The styles it needs are copied from `acid-rain-story.html`. It has no images and no JavaScript of its own. The only script it loads is the site's analytics script, which requests nothing from other sites unless the reader accepts.
- **Not a Jekyll post.** Every file in `_posts/` becomes a tile on the current homepage, and the current layout would show it as a copy of the homepage. A blog with a layout of its own, written in Markdown, belongs to the build of Story.
- **Its address is meant to stay** when Story goes live: `/blog/night-on-the-rio-dulce/`.
- **Its links start at the site root** (`/acid-rain-story.html#press`), because the page sits two folders down. The menu, the brand and the footer are those of the Story page and lead back to it. There is no "Blog" entry in the menu and no overview page yet. One article does not need them.
- **With the preview:** it carries `noindex,nofollow` and a preview note, and the homepage does not link to it.

What it says and leaves out:

- About 470 words in the third person, written for this site. One short quote from Alex, with its source. A box at the end names the Herald's headline, the author and the date, and links to the original.
- **Left to the Herald:** the sick man's court history, which takes up much of the original. The article is about the night and about Alex's part in it. This was decided with z on 9 December 2026.
- **Also left out:** the graphic medical detail, the man's family, the name of the hotel, the price of the hospital, and the date of his death, which the source does not settle (see "Where the sources disagree" in [research.md](research.md)).
- **No photo.** The repo has none of that night, and the Herald's photos are not ours to use. Issue #3 asks Alex for one.

The text of the Herald's report is not in this repo, which is public. The facts in the article were checked against it line by line; the list of claims is in the pull request of issue #9.

## Rules for other people's material

These rules were applied to all three pages and should carry over to the real site:

- A press piece appears as outlet, date, headline and a one-line summary. The headline links to the original. The summary is written for this site, not copied.
- At most one short quote per page, with its source.
- No press photos, no outlet logos (names appear as text) and no review texts from Amazon.
- The three KPLC links that were supplied for this work appear on every page: the report of April 2026, the report of 23 May 2025 and the video page of 6 May 2025.

Left out on purpose:

- A donation link. Whether Alex wants one is an open question in issue #3.
- A phone number that one television report printed.
- An earlier rescue episode on the Rio Dulce that one magazine feature describes. The original report was found later, see [The blog article](#the-blog-article). Story now tells the episode; Journal and Forty still leave it out.
- "Upcoming talks". No dates are known.

## Decisions

- **Facts follow Alex's own account** in Practical Boat Owner where the press disagrees. See "Where the sources disagree" in [research.md](research.md).
- **Careful dates.** The pages say "six weeks later" for the day the boat was found, and give the KPLC reports by month and year only.
- **Click-to-play videos** instead of embedded players that load with the page. No request goes to a third party before the reader chooses to play, and the page loads faster.
- **Fonts from the device** instead of web fonts. Choosing typefaces belongs to the build of the concept that Alex picks.
- **One signature block per concept** (timeline, logbook, numbers), so that Alex also sees three ways to treat the content.

## Known limits

These are fine for a mockup and should be fixed in the real build:

- **Page weight.** The photos are the original files, not resized. Story and Journal load about 3.6 MB, Forty about 4 MB. The three largest photos are between 0.8 and 1 MB each.
- **Copy that came with the concept files** was kept and not checked against a source: the headlines, the introduction, the chapter lines, the talk format, the quote on Journal's photo rail and the contact email. The timeline, the numbers, the press summaries and the book details were written from the sources in [research.md](research.md). In December 2026 Alex found the timeline and the chapter texts good as they are; what he confirmed is listed in [research.md](research.md#confirmed-by-alex).
- **The Amazon rating is a snapshot** (5.0 from 12 ratings, checked on 5 December 2026).
- **Tested in Chrome only**, at desktop width and at 390 pixels. No accessibility or performance review was done.

Parts that exist only for the preview and must not move into the real site: the concept switcher, the preview note and the `noindex` tag. The blog article has a preview note and a `noindex` tag of its own.

## How they were tested

Before the pages went live (pull request #2):

- Every image loads on each page, at desktop width and at 390 pixels, with no horizontal scrolling.
- No errors in the browser console on a fresh load.
- Both videos play inside each of the three pages.
- All twelve external links answer with status 200. The two Amazon links were also opened to confirm that they show the paperback and the Kindle edition of the book.
- A Jekyll build copies the three files unchanged and publishes `new/`.

After the merge, the three live pages were opened once more: photos load, a video plays, and the homepage has no link to them.

When the blog article was added (issue #9), in headless Chrome 150:

- The article and the Story page were measured at seven widths from 390 to 1440 pixels: no horizontal scrolling, nothing sticks out of the page, and no menu link breaks onto two lines.
- The article makes no request besides its own address. The Story page still makes eight, all to its own address. Neither page writes anything to the console.
- All 27 links inside the site on the two pages answer, and every anchor they point to exists. The Herald's address was opened and shows the article.
- A Jekyll build copies the article unchanged, and the built homepage still has six "experiences" tiles.

When the social links were added (issue #6):

- Each page was measured at ten widths from 390 to 1440 pixels: no horizontal scrolling, every navigation link stays on one line, and every icon has its intended size (20 pixels, 18 inside buttons). To make room for the icons, the navigation now moves to its own row below 1060 pixels instead of 900.
- Each page still makes eight requests on load, all to its own address, and the console shows no errors.
- The two social addresses answer with status 200. They were not opened in a browser.

## History

- Issue [#1](https://github.com/svacidrain/svacidrain.github.io/issues/1) and pull request [#2](https://github.com/svacidrain/svacidrain.github.io/pull/2): the mockups were filled with photos, press and video. The first commit of that pull request holds the three concept files as they were received, with placeholders instead of photos.
- Issue [#3](https://github.com/svacidrain/svacidrain.github.io/issues/3): Alex's choice and the open questions.
- Issue [#4](https://github.com/svacidrain/svacidrain.github.io/issues/4): this documentation.
- Issue [#6](https://github.com/svacidrain/svacidrain.github.io/issues/6): the Instagram and Facebook links.
- Issue [#9](https://github.com/svacidrain/svacidrain.github.io/issues/9): the blog article, after Alex chose Story.
- Issue [#13](https://github.com/svacidrain/svacidrain.github.io/issues/13): Google Analytics behind a consent bar, on Story and the blog article. Documented in [analytics.md](analytics.md).
