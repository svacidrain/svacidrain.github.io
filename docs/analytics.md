# Analytics

svacidrain.com counts its visitors with Google Analytics, behind a consent banner. This page says what is measured, how consent works, and what still has to be set in Analytics itself.

**Status (December 2026):** added in [issue #13](https://github.com/svacidrain/svacidrain.github.io/issues/13). The site had no analytics before. The pages it runs on are described in [site.md](site.md).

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

Both pages of the site load the script, with one line before `</body>`: the homepage, `index.html`, and the blog article, `blog/night-on-the-rio-dulce/index.html`.

A new page gets analytics with the same line:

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

- **See a visit arrive.** Open the live site, press "Accept" and watch the Realtime report. This has not been confirmed yet; see [the check on the live site](#the-check-on-the-live-site) below.
- **Key events.** Mark `speaking_enquiry` and `book_click` as key events, so that Analytics reports them as results. An event can be marked once it has arrived for the first time.
- **Data retention.** A new property keeps detailed data for two months. Analytics can be set to keep it for fourteen.
- **Access for Alex**, if he should see the numbers.

## Testing

The script can be tried on a local copy of the site (see the README). Open a page, accept, and watch the network tab of the browser: `gtm.js` loads from `www.googletagmanager.com`, and requests to `…google-analytics.com/g/collect` carry `tid=G-ERQ0HGP926` and the name of each event in `en=`. To see the bar again, press "Cookie settings" or remove the entry `acidrain.analytics` from the page's local storage.

Local visits that are accepted are sent to the real property, with `127.0.0.1` as the host name. The test for issue #13 kept them out: it ran in a browser in which Google's collection hosts were mapped to a closed port. The tag loaded, and the browser's network log shows that each of the 33 requests it tried to send to those hosts ended in "connection refused".

The test is a script in the repo: `docs/testing/run.sh`, described in [testing/README.md](testing/README.md). It was run again from there on 9 December 2026, on the site as it went live. The result was the same; that run tried to send 18 hits, and all 18 were refused.

What that test showed, at 1280 and 390 pixels. It was first run on the homepage of 2022, on the design that is now the homepage, and on the blog article. When the design became the site (issue #15), it was run again on the homepage and the article, with the same result:

- First visit: the bar shows, no cookie is set, and nothing is requested from Google.
- Decline: the bar closes and stays away on the next page. Still nothing from Google.
- "Cookie settings", then Accept: the container loads, the cookies `_ga` and `_ga_ERQ0HGP926` are set, and a `page_view` goes to `G-ERQ0HGP926`.
- The clicks hand their events to the tag: all six on the homepage and three on the article, which are the clicks that exist there. `page_view`, `speaking_enquiry`, `email_click` and `social_click` were also seen by name in the requests the browser tried to send. `book_click` and `video_play` left the page in requests that bundle several events, whose content the browser's log does not show.
- On the next page after accepting, no bar shows and the container loads at once.
- Withdrawing: the cookies are gone, and the next page requests nothing from Google.
- No horizontal scrolling with the bar showing.

## The check on the live site

On 9 December 2026, after the site went live:

- **Before a choice, nothing goes to Google.** A first visit in a fresh browser showed the bar, wrote nothing to the console and made no request to Tag Manager or Analytics.
- **After "Accept", the page view is sent and Google takes it.** A scripted Chrome opened the live homepage, pressed "Accept" and went on to the article (`docs/testing/live-visit.sh`). The container loaded, the cookies `_ga` and `_ga_ERQ0HGP926` were set, and a `page_view` for each page went to `region1.google-analytics.com/g/collect` with `tid=G-ERQ0HGP926`. Google answered each one with status 204, which is its answer to a hit it has received. The hits carried `gcs=G101`: ad storage denied, analytics storage granted, as the script sets it.
- **Not confirmed: that the visits show in the reports.** A 204 says that the hit arrived, not that it was counted. While the site was being browsed that evening, Realtime showed no user; whether "Accept" had been pressed in that browser is not known. Nobody has yet reported seeing a visit in Analytics.

**Test visits in the data.** That check made three page views in two visits, at 22:22 and 22:24 UTC on 9 December 2026, from Chrome on a Mac. They are real hits to the real property. If Analytics counted them, they are in the numbers of that day.

## When your own visit does not show in Realtime

In the order to try:

1. **Press "Accept".** Nothing is sent before that, and nothing after "Decline". To get the bar back, press "Cookie settings" at the foot of the page.
2. **Try a browser without a blocker.** Ad and content blockers stop the tag. So do Brave, Firefox with strict tracking protection, and DNS filters such as Pi-hole, NextDNS and AdGuard. In the browser's network tab a blocked tag shows as a failed request to `www.googletagmanager.com` or to `…google-analytics.com`.
3. **Run `docs/testing/live-visit.sh`.** It shows whether the site sends the hit and whether Google answers with 204. If it does and Realtime still shows nothing after a minute, the site is not the cause.
4. **Then look in Analytics:** that the report is open on the property with the stream `G-ERQ0HGP926`, and under Admin → Data filters that no active filter leaves out your traffic.

## Known limits

- **Not yet seen in a report.** See [the check on the live site](#the-check-on-the-live-site).
- **No privacy page.** The bar explains itself in two sentences. The site has no privacy or cookie policy to link to.
- **The bar covers the foot of the page** until it is answered: on a first visit the last lines of the footer sit behind it.
- **Tested in headless Chrome only.** The tools are in [testing/](testing/README.md).
