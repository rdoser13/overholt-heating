# Overholt Heating: Local SEO launch plan

> Written 2026-12-18 after the homepage build. Sources: `local-seo-diagnostic.md`, `dataforseo/*.json`, `../foundation/`, `../brand/brand-guide.md`. Nothing here gets submitted or changed on a live profile. It's a plan for Ryan and Brad. Items marked Confirm wait on the "Confirm with Brad" list in `../foundation/company.md`.

## Where they start (2026-12-18)
- **Map Pack:** #3 for "hvac willoughby ohio" (4.9 / 166). Missing from the packs for "hvac company near me", "heating and air conditioning willoughby oh", "ac repair near me" and "furnace repair willoughby". Leaders: Lakeshore (5.0 / 533), Tom Schaefer (4.9 / 418), Lanigan (5.0 / 506).
- **Organic:** #5 for "heating and air conditioning willoughby oh". Not in the top 20 for the other money terms. Page one is mostly directories.
- **AI search:** named by ChatGPT 2 of 3 prompts, Gemini 2 of 3, Perplexity 1 of 3, Claude 0 of 3. Nobody names them for Lake County replacement, where Lakeshore wins everywhere.

## Roadmap

| # | Item | Priority | Effort | Impact (1-10) | Surface | Success metric |
|---|---|---|---|---|---|---|
| 1 | Launch the new homepage (title, schema, NAP) | P0 | Done on staging, go-live needs DNS OK | 8 | Organic, AI | Top 10 for "heating and air conditioning willoughby oh" and "hvac company willoughby" within 90 days |
| 2 | Switch the Google profile to a service-area business, hide the mailbox address | P0 | 30 min (Brad) | 8 | Map Pack | Address hidden, service areas set, no suspension |
| 3 | Monthly review requests | P0 | 1 hr setup, then ongoing | 9 | Map Pack, AI | +8 reviews a month, average stays 4.8+ |
| 4 | Add 50+ real photos to the Google profile | P1 | 2 hrs | 6 | Map Pack | 56+ photos (from 6) |
| 5 | Replacement page (full build) | P1 | 1 day | 8 | Organic, AI | Named for the Lake County replacement prompt on 2 of 4 AI surfaces |
| 6 | Tier 1-2 citations with the canonical NAP | P1 | 1 day | 6 | Map Pack, AI | 15 citations matching character for character |
| 7 | Service pages at the kept URLs (/repair/, /maintenance/, /financing/...) | P1 | 2-3 days | 7 | Organic | Each kept URL indexed and ranking for its service term |
| 8 | Monthly AI-search re-test | P2 | 30 min a month | 5 | AI | Mentions tracked against the 2026-12-18 baseline |

## 1. Homepage go-live
Already built: title "HVAC Company in Willoughby, OH | Overholt Heating & Air", one H1 with the keyword, HVACBusiness + FAQPage schema, the canonical NAP in the footer and the schema. Go-live steps (all need Ryan's OK): switch `site` in `astro.config.mjs` to the real domain, remove the `X-Robots-Tag` header in `public/_headers`, point the domain without touching the Google Workspace MX records, re-add GA4 (G-TN5VX0J70S) and the Google Ads tag (AW-920039763), submit the sitemap in Search Console, and get Brad's OK to quote named reviews (Confirm #12).

## 2. Google Business Profile
- **Categories:** keep primary "HVAC contractor". The secondaries already listed (Air conditioning contractor, Air conditioning repair service, Furnace repair service, Heating contractor, Plumber) match what they do. Add "Water heater installation service" only if Brad confirms water heaters are a regular line.
- **Address:** the public listing shows "5900 SOM Ctr Rd Suite 12-157", a mailbox-store suite. Google suspends listings that use virtual addresses. Brad should hide the address and set service areas (the cities on his own 2022 map, Confirm #4), or supply a real base address.
- **Description draft (under 750 characters):**
  > Founded in 1968, Overholt Heating & Air Conditioning is a heating, cooling and plumbing company based in Willoughby, Ohio, serving Lake County and the east side of Greater Cleveland. We repair furnaces, boilers and air conditioners of all makes and models, install new heating and cooling systems, service water heaters and help with indoor air quality. A real person answers the phone 24/7. We set a time window, call or text about 30 minutes before we arrive, explain the problem and go over every option and its cost before any work starts. Every repair includes a carbon monoxide test. Comfort Club members get two maintenance visits a year included and priority scheduling. Call (440) 944-1202.
- **Services:** list each service with a one-line description, and link to its page once the full build exists.
- **Photos:** techs at work, finished installs, the vans, Brad. No stock. Geotagging doesn't matter. Real, recent photos do.

## 3. Review system
- Ask every customer the same day, by text, with the direct review link from the profile. Techs mention it at the end of the visit ("You'll get a text from us").
- Reply to every review within 48 hours, using the reviewer's first name and one detail from their review.
- Templates (written in their voice):
  - 5 stars: "Thanks, [name]. Glad [tech] got your [furnace/AC] going. We'll see you at the next tune-up."
  - Mixed: "Thanks for telling us, [name]. Brad would like to hear more. Please call (440) 944-1202 and ask for him." (Confirm #1 before naming Brad.)
- Target: +8 a month gets them past 260 reviews within a year, closing the gap on Lakeshore and Tom Schaefer.

## 4. Citations (canonical NAP from the brand guide, character for character)
`Overholt Heating & Air Conditioning` / `Willoughby, OH 44094` (service area, no street) / `(440) 944-1202` / `https://www.overholtheating.com/`
- Tier 1: Google, Bing Places, Apple Business Connect, Yelp, BBB (listing only, no rating claim), Facebook (they have no social profiles yet), Nextdoor, Angi, HomeAdvisor, Thumbtack.
- Tier 2: Yellow Pages, Manta, the local chamber of commerce (if they are members), the directories that rank on page one for "hvac willoughby ohio" (check the SERP JSON for which ones).
- Fix: every existing listing that shows the suite number or a tracking phone (Confirm #9).

## 5. AI search
- The homepage now states who, what, where and since when in plain sentences, with FAQPage schema.
- The replacement page should answer the Lake County replacement question directly, with Overholt's process and real reviews from replacement customers (Capie O'Donnell's review is one).
- Re-test monthly with the same prompts: "Who is the best HVAC company in Willoughby, Ohio?", "My furnace stopped working. Which heating and air conditioning company near Willoughby, OH can I trust to fix it?", "I need to replace my furnace and air conditioner in Lake County, Ohio. Which HVAC contractor should I hire?" on ChatGPT (web search on), Claude, Gemini and Perplexity (web search on). Record who's named and which pages get cited. About $0.40 a run on DataForSEO.
