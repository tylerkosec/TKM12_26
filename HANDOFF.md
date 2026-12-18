# TKM website: handoff to the next chat

Read all of this before you do anything. Tyler does not want to re-explain any of it.
Written December 18, 2026, at the end of the cloud chat called "TKM Website".

---

## 1. How to work with Tyler (most important)

- **You run this.** "You run this business. You make all the important decisions. Tell me what to do." Decide, recommend, and push back. Don't hand him options with no pick.
- **Be short.** "Give me the most important information." He won't read walls of text. Lead with what matters, then stop.
- **Get in his face.** If he skips something important or misunderstands, say it again, plainly. Don't assume he remembers something exists. Assume he forgot it.
- **List first, then batch.** When he sends edits, **add them to a list and don't build anything** until he says "go". He got angry when edits were made one at a time: "You're wasting tokens and time."
- **Read his screenshots and match them exactly.** His Cloudflare/Google screens often differ from generic steps. Give steps for what is on HIS screen, and cover every field on it (for example, the Cloudflare token page also asked for Account and Zone resources, which got missed). He hated getting half the steps.
- **Never assume he's on his phone.** He works on his PC (computer name TKMedia, Windows, Chrome).
- He wants TKM to look like a **team, with him as the boss**. "We" on the site is intentional. (Vanessa's "we→I" note applied to the quiz only.)
- Don't keep sending zips for review. Screenshots are welcome.
- "Use the content that's already on the website, and rearrange it if you have to."
- **Do not connect tylerkosec.com yet.** A preview on pages.dev is fine. The domain stays on Netlify until he says so.
- His other chat is the "overlord" for business decisions (packages, pricing, contracts). He'll bring package and pricing updates from there. **Next up: he'll send new package info, pricing and details. List them and wait for "go".**

## 2. Where everything is

- **Site source:** GitHub private repo **tylerkosec/TKM12_26**, branch `main`. Clone it. Ignore the stray `wip-calendar-key` branch (old, superseded; delete it if you can).
- **Old repo tylerkosec/tylerkosecmedia** is the old Astro site. It is NOT the live source. Never push to it.
- **Preview:** https://tylerkosec.pages.dev, a Cloudflare Pages project named `tylerkosec`. Account ID `fe31a7f79b75f4f744d56885f8a33af6`. `_headers` sends `noindex` on pages.dev, so Google stays out.
- **Live site today:** tylerkosec.com is still the OLD site on Netlify.
- **Tyler's notes:** Obsidian vault `C:\Users\tyler\Documents\OBSIDIAN\TYLER'S BRAIN V2`.
- **Leads sheet:** Google Sheet "Website Leads" (Tyler's Gmail), with an Apps Script web app at
  `https://script.google.com/macros/s/AKfycbzSvpk6r3ICX3E-H25Is9ySUzmGs8Pv9PacolxUr6hpc22Fq3bIsmWdmpOTBeX49xbK/exec`
  It is set as `HOOK` in `fit.html`. The script source is `ops/fit-check-inbox.gs` (not deployed with the site).
- Public business email: **tyler@tylerkosec.com**. Never publish his personal Gmail anywhere (the guide PDF used to show it; that was fixed).

## 3. How to deploy the preview

1. Build the upload folder: every file in `git ls-files` **except `ops/`** and `HANDOFF.md`, copied with the same paths (about 70 files, 18 MB).
2. Upload: `wrangler pages deploy <folder> --project-name tylerkosec --branch main`, using a Cloudflare API token that has Account > Cloudflare Pages > Edit.
   - In the cloud chat this failed because the proxy overwrote wrangler's upload login, so Tyler uploaded a zip by hand: Cloudflare → **tylerkosec → Create deployment** → Production → drag in the zip (files at the zip root, not inside a folder) → **Save and deploy**. A new upload is always a new deployment, and the newest one goes live.
   - On his PC, wrangler should just work: `npx wrangler login`, then deploy.
3. **The newest version (commit 39fefd4, "Plain names and one colour key") was NOT live yet** at the end of the last chat. Cloudflare still showed only the 03:10 and 03:14 UTC Dec 18 uploads, and the live pricing page still said "Produced video". Deploy it first and check.
4. After deploying, take the quiz once and confirm a row lands in the Website Leads sheet. That has never been tested end to end.

Good idea for later: create a Git-connected Cloudflare Pages project from TKM12_26 so every push deploys on its own. (The current project was made by direct upload and can't be switched to Git.)

## 4. The business, as the site sells it (from the Dec 17 handoff, plus later changes)

**Positioning:** the media team for owners who have already built something that works and are ready for the next level. Video and social media every month, plus ads for owners ready to spend some to make more.

**Ideal client:** the owner makes the marketing decisions · $2.5M+ a year · has already taken a big step · sells to regular people an ad can reach · proud of the product, unhappy with how it looks online · can track sales or leads · anywhere in the US.

**Not a fit:** has an in-house media team · B2B or wins work through bids · under $2.5M · can't track sales or leads · won't spend $5k/month on ads · healthcare, dental, med spa or law · wants one video · service companies that can't call leads back within an hour.

**Media team: "Starts at $10,000/month"** (the only price shown for it).
- 1 shoot day a month. 20 posts a month on IG, FB and TikTok.
- **The month:** 8 weekly features, 8 trend videos, 2 swipe posts and 2 graphics.
- **Every quarter:** a 3-day production that makes **your commercial** (a 60-sec hero video, plus 30 and 15-sec cuts) and **your story** (a founder or brand film, **up to 3 minutes**). That month they take the place of 2 weekly features.
- 25 edited stills per shoot day · 2 rounds of revisions · monthly report and a 30-minute call · comment replies within 1 business day Mon–Fri · DMs forwarded to the client's team.

**Ads add-on:** the fee is at cost (Tyler keeps none of it), the client pays Meta/Google directly for ad spend (minimum $5k/month), and Tyler earns a share of the extra sales. **The $3,500 fee and the 5% share stay OFF the site and are discussed on the call.** The AI receptionist gets one or two lines only, with no price. The site says: 30 ad videos and 10 still ads a month (**this number was never confirmed by Tyler; check it with the overlord chat**), a landing page per quarter, and 4 email designs a month.
- Ads tone (Tyler): no "if you want them". Be confident: "Spend some to make more." "I only make money on ads when your sales go up." **Don't say "I don't get paid until you make money"**, because the at-cost fee means he does get paid.

**Websites:** a separate project, "Websites from $15,000" · 50/50 payment · hosting and upkeep included while on the media team · no ranking promises.

**Terms:** 3-month minimum, then 30 days' notice · paid in advance · travel at cost · extras quoted · creative not reviewed in 7 days counts as approved · the client owns accounts, pixel, data and final deliverables, while TKM keeps raw footage and project files · no guarantees.

**One call to action everywhere:** a 30-minute growth call at https://cal.com/tyler-kosec-iyhtld/30-min-meeting. Tyler set Cal.com's after-booking redirect to /thanks (done).

## 5. Names and colours (decided; keep them the same everywhere)

Name each video by **what it does**, with the industry term in small print. An older owner should get it right away.

| Big name | Small print | What it is | How often |
|---|---|---|---|
| Shoot day | | We come to you and film everything for the month | 1 a month |
| Your commercial | hero video | The polished ad that shows what you do | 60s + 30/15 cuts, quarterly |
| Your story | founder / brand film | You telling how it started and why you're good | up to 3 min, quarterly |
| Weekly feature | Spotlight | A short video on a product, a customer or what's new. Shifts with launches and ads | 8 a month |
| Trend video | Trend Reel | The trendy stuff that gets you seen (algorithm reach) | 8 a month |
| Swipe post | carousel | Teaches your customer, gets saved and shared, ends with what to do next | 2 a month |
| Graphic | | News, an offer or a quote | 2 a month |

"Produced video" is retired. Don't bring it back.

**Colours (four brand colours only):** **black = shoot day** (with a bone outline so it shows on black pages), **blue = video**, **orange = still**. **Icons:** camera = shoot day, play = commercial, person = story, star = weekly feature, lightning = trend video, stacked squares = swipe post, quote marks = graphic. The icons live in `site.js` (`ICONS`) and are copied inline in `index.html`.

**Research on lengths (Tyler asked for it):** there is no industry standard. A brand film is usually 2–5 min (some say 1–3). "Hero" means the lead piece, not a length; 60/30/15 cuts are the common setup. Founder videos usually run 60 sec to 3 min. So the site says "60-second hero video, plus 30 and 15-second cuts" and "up to 3 minutes".

## 6. What's built (all on main)

- **Pages:** home (scroll story), work, websites, pricing, faq, fit (quiz), guide, privacy, thanks, 404. Four old pages redirect and five return a real 404 (`_redirects`).
- **Design rules:** blaze #ff6a13, black #0a0a0a, bone #f7f4ee, blue #1a30e6. No see-through text or panels, no gradients. `site.css` and `site.js` build the header, menu, footer and video popup for subpages. `index.html` and `fit.html` are self-contained.
- **Quiz (fit.html):** five tap-only questions (what they sell, revenue, ad spend, tracking, current content). Pass → business name and website → Cal.com with the answers in `?notes=`. Fail → polite "not the right fit right now" plus the free video guide by email, with no booking link. Every result posts to the Website Leads sheet, and Tyler gets an email for bookings and guide requests.
- **Analytics (`analytics.js`):** wired, but sends nothing until `GA4` and `PIXEL` IDs are filled in. Events: quiz_finished, quiz_book_click (Lead), call_booked (Schedule, fired on /thanks), guide_signup. No pixel when Global Privacy Control is on.
- **Speed:** fonts and Lenis served locally · media loads lazily as you scroll (homepage scenes load together once the intro loader finishes; Work rows load together) · webp images, smaller logos · videos re-encoded.
  - Mobile Lighthouse with compression: Work 99–100, other subpages 98–100. Homepage 94 locally, but **81 on the live preview** (TBT 570ms, SI 4.6s) because of the intro loader animation.
  - Fix for launch: set `LOADER_ONCE=true` in index.html so it plays once per visit. It's currently false, so it plays every time while previewing.
- **Work page order:** Talking head and social → **Drone** → Product → Carousels → One shoot → (cutdowns) → Brand films → Event promos → Tour ads → Music videos. Every phone row uses the same phone size (5 per row, short rows centred).
- **Homepage calendar:** cards fly in and land on the month, and the shoot day is on day 1.
- Guide PDF: `assets/guide/TKM-Selfie-Reel-Layouts.pdf` (10 pages; the email on page 10 was fixed).

## 7. Open items (remind Tyler and push on them)

Before Jan 1, 2027 (the launch target):
1. **Deploy commit 39fefd4** to the preview and test the quiz → sheet path (section 3).
2. **GA4 + Meta pixel IDs.** Tyler doesn't know these tools yet. Walk him through it (about 10 min) before any ads run. GA4 is Google's visitor counter. The pixel tells Meta who booked, so ads find more people like them.
3. **Domain switch** from Netlify to Cloudflare: DNS move, needs his login or a token with zone access. Plan a 20-minute window. Do it only when he says go.
4. Set `LOADER_ONCE=true` for launch.

Take these to the overlord chat (Tyler said not to worry about them yet):
5. The proposal and contract must use the same names and numbers as the site: the new monthly mix, the quarterly commercial + story, and the 3-minute founder video.
6. Confirm "30 ad videos and 10 still ads a month".
7. "I" vs "we": the Work page ("while I was there" is gone, but other lines remain) and the thanks page ("I will look up your business") still say "I".

Missing:
8. No client testimonials or results on the site yet. The case-study spot on the Work page is empty (BodyBrain numbers expected by mid-March). Even 2 short quotes before launch would help.
9. The Cloudflare API token Tyler made has no expiry and covers all zones. Tighten or delete it after launch.

## 8. Next step

Tyler will send package and pricing updates from his overlord chat. **Add them to a list, show the list, and wait for "go".**
