# Analytics

svacidrain.com counts its visitors with Google Analytics, behind a consent banner. This page says what is measured, how consent works, and what still has to be set in Analytics itself.

**Status (December 2026):** added in [issue #13](https://github.com/svacidrain/svacidrain.github.io/issues/13). The site had no analytics before.

## The tag

| | |
|---|---|
| Analytics property | Created by z on 9 December 2026, in a Google Analytics account of its own. It belongs to the Google account that z used. |
| Measurement ID | `G-ERQ0HGP926` |
| Tag | The Tag Manager container `GTM-53BBL6KT`, which Google issued together with the property. It is published and reports to the measurement ID above. |
| Code | `js/analytics.js`, one file for the whole site |

Both IDs are visible to anyone in the page source. They are not secrets.

## Consent

Google Analytics sets cookies, and visitors from the UK and the EU must agree before it does. So:

- **Nothing is requested from Google before "Accept".** On a first visit the page shows a bar at the bottom: "This site would like to count its visitors with Google Analytics, which sets cookies. Nothing is loaded from Google unless you accept." It has two buttons of the same size, Decline and Accept.
- **The choice is remembered** in the visitor's browser (`localStorage`, key `acidrain.analytics`) for 180 days. After that the bar shows again.
- **After "Decline"** nothing is loaded and no cookie is set, on this page and on the following ones.
- **"Cookie settings"**, a small line below the footer of every page, brings the bar back. A visitor who accepted and now declines stops being measured at once, and Google's cookies (`_ga…`) are removed.
- **Statistics only.** The tag is told that advertising storage and personalisation are denied (Google's consent mode). The bar asks about nothing else.

Visitors who decline, or who never answer the bar, are not counted. The numbers in Analytics are therefore lower than the real number of visits.

## Which pages

| Page | How the script is loaded |
|---|---|
| The homepage of 2022, and the six stray post pages that copy it | `_includes/js.html` |
| The Story page | one line before `</body>` in `acid-rain-story.html` |
| The blog article | one line before `</body>` in `blog/night-on-the-rio-dulce/index.html` |

Journal and Forty have no analytics. Alex chose Story, and the build of Story will remove them.

A new page gets analytics with one line before `</body>`:

```html
<script src="/js/analytics.js" defer></script>
```

## What is measured

Once a visitor has accepted, Google's container measures on its own: page views, scrolling to the end of a page, clicks to other sites, file downloads and form use. The reports also show where visitors come from and which country they are in.

`js/analytics.js` adds five events for the things the site exists for:

| Event | When | Extra detail |
|---|---|---|
| `speaking_enquiry` | A click on an email link whose subject is "Speaking enquiry", such as "Enquire about a talk" | The text of the link |
| `email_click` | A click on any other email link | The text of the link. Where the link's text is the address itself, the words "email address" are sent instead. |
| `book_click` | A click on a link to Amazon | `book_format`: paperback or kindle |
| `social_click` | A click on a link to Instagram or Facebook | `network` |
| `video_play` | A press on the play button of one of the two videos | The video's ID and title |

The buttons "Book Alex to speak" only jump to the speaking section of the page. They are not counted. The enquiry is the click on the email link in that section.

**No email address is sent to Analytics**, not even the site's own. Google's terms forbid personal data in event data, and an address is personal data whoever it belongs to.

## Still to do in Analytics

These are settings in the Analytics account, not in this repo:

- **Key events.** Mark `speaking_enquiry` and `book_click` as key events, so that Analytics reports them as results. An event can be marked once it has arrived for the first time.
- **Data retention.** A new property keeps detailed data for two months. Analytics can be set to keep it for fourteen.
- **Access for Alex**, if he should see the numbers.

## Testing

The script can be tried on a local build of the site (see the README for the build). Open a page, accept, and watch the network tab of the browser: `gtm.js` loads from `www.googletagmanager.com`, and requests to `…google-analytics.com/g/collect` carry `tid=G-ERQ0HGP926` and the name of each event in `en=`. To see the bar again, press "Cookie settings" or remove the entry `acidrain.analytics` from the page's local storage.

Local visits that are accepted are sent to the real property, with `127.0.0.1` as the host name. The test for issue #13 kept them out: it ran in a browser in which Google's collection hosts were mapped to a closed port. The tag loaded, and the browser's network log shows that each of the 33 requests it tried to send to those hosts ended in "connection refused".

What that test showed, on the homepage, the Story page and the blog article, at 1280 and 390 pixels:

- First visit: the bar shows, no cookie is set, and nothing is requested from Google.
- Decline: the bar closes and stays away on the next page. Still nothing from Google.
- "Cookie settings", then Accept: the container loads, the cookies `_ga` and `_ga_ERQ0HGP926` are set, and a `page_view` goes to `G-ERQ0HGP926`.
- The clicks hand their events to the tag: all six on Story, three on the homepage and three on the article, which are the clicks that exist there. `page_view`, `speaking_enquiry`, `email_click` and `social_click` were also seen by name in the requests the browser tried to send. `book_click` and `video_play` left the page in requests that bundle several events, whose content the browser's log does not show.
- On the next page after accepting, no bar shows and the container loads at once.
- Withdrawing: the cookies are gone, and the next page requests nothing from Google.
- No horizontal scrolling with the bar showing.

## Known limits

- **No privacy page.** The bar explains itself in two sentences. The site has no privacy or cookie policy to link to; the homepage of 2022 has a "Privacy Policy" link in its footer that leads nowhere.
- **The homepage of 2022 loads Google Fonts** on every visit, before any choice. That is part of the old theme, not of analytics, and goes away with it.
- **On the homepage of 2022 the book pop-up opens over the page.** The bar sits above it and can be answered first.
- **Tested in headless Chrome only.**
