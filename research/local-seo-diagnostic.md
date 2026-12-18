# Overholt Heating - Local SEO diagnostic

Run 2026-12-18 on DataForSEO (approved by Ryan in chat). Total spend $0.47. Location for SERPs and volume: Willoughby, Ohio (plus Cleveland for metro volume). Raw JSON for every number below is in `research/dataforseo/`.

## Scorecard

| Surface | Where they stand | Biggest gap |
|---|---|---|
| **Map Pack** | In the 3-pack at #3 for "hvac willoughby ohio" (4.9 stars, 166 reviews). Out of the pack for "hvac company near me", "heating and air conditioning willoughby oh", "furnace repair willoughby" and "ac repair near me". (`serp-*.json`) | Review count: 166 vs Lakeshore 533, Lanigan 506, Tom Schaefer 418. Only 6 GBP photos. GBP shows a mailbox-style address (Suite 12-157) publicly. (`gbp-listing-search.json`) |
| **Organic** | Homepage #5 for "heating and air conditioning willoughby oh" (brand-name match). Not in the top 20 for "hvac willoughby ohio" or "furnace repair willoughby". Ranks for 17 keywords nationally, almost all brand misspellings or junk. (`ranked-keywords.json`) | Current homepage has an empty `<title>`, no meta description, no keyword H1 ("If Your Furnace Won't Go..."), no schema. Page one for Willoughby HVAC terms is mostly directories (Yelp, BBB, MapQuest, Angi), so a real local page has room. |
| **AI search** | Named on Willoughby prompts by ChatGPT (2 of 3), Gemini (2 of 3), Perplexity (1 of 3). Named in Google's AI Overview for "hvac willoughby ohio" and "ac repair near me". Claude: never named (1 of 3 answered without browsing). Nobody names them for the Lake County replacement prompt. (`ai-*.json`, `serp-*.json`) | Thin entity signals for replacement work and "Lake County". Lakeshore Heating & Cooling owns the replacement answer on all 4 AI surfaces, cited from its own service pages plus Yelp, BBB, Angi and todayshomeowner.com lists. |

**3 highest-leverage fixes**
1. **New homepage that states the entity plainly** (this build): a real title and H1 for HVAC in Willoughby, OH; Lake County and the east-side suburbs named; 1968 history, license, 24/7 line and guarantees in plain sentences; verbatim Google reviews shown on the page with a link to the Google listing; HVACBusiness + FAQPage schema (no AggregateRating from Google reviews, per Google's review-snippet guidelines). FAQPage markup is for AI answers and machine readability. Google no longer shows FAQ rich results for most sites, so it isn't a SERP-feature win. Moves organic and AI search.
2. **GBP fixes:** set as a service-area business with the mailbox suite hidden (a suspension risk as-is), add 50+ real photos (van, techs, installs), push review velocity from about 3 a month toward 8 a month. Moves the Map Pack.
3. **Replacement and Lake County authority (full build):** a /replacement/ page that answers cost and process questions, plus listings on the directories the AI answers cite (Yelp, Angi, BBB, todayshomeowner.com). Moves AI search for the highest-ticket job.

## Keyword table

City volume = Google Ads, Willoughby location (`volume-willoughby.json`); metro = Cleveland location (`volume-cleveland.json`). Recent curve = the last three reported months (Nov, Oct, Sep 2026). "Below threshold" means Google reports no number or 10, not zero demand.

| Keyword | Willoughby vol (recent) | Cleveland vol (recent) | Intent | Current rank | Page that should own it |
|---|---|---|---|---|---|
| hvac willoughby / hvac willoughby ohio | below threshold | below threshold | hire | Map Pack #3, organic none in top 20 | `/` (homepage) |
| heating and air conditioning willoughby (oh) | below threshold | below threshold | hire | organic #5 | `/` |
| hvac near me / heating and cooling near me | 90 (110, 140, 70) | 880 (720, 720, 590) | hire | Map Pack only (proximity) | `/` + GBP |
| hvac company near me | 10 (20, 20, 20) | 320 | hire | not in pack | `/` + GBP |
| hvac contractor near me | 40 (170, 260, 10) | 320 (1000, 720, 170) | hire | not checked | `/` + GBP |
| furnace repair willoughby | 10 (10, 10, 0) | 10 | hire, urgent | none in top 20 | `/repair/` (full build) |
| furnace repair near me | 30 (40, 20, 10) | 480 (1000, 1300, 260) | hire, urgent | not checked | `/repair/` |
| ac repair near me | 30 (50, 90, 20) | 390 | hire, urgent | AIO mention, not in pack | `/repair/` |
| furnace replacement / installation near me | 10 (10, 10, 10) | 90 (390, 20, 20) | hire, high ticket | not checked | `/replacement/` |
| water heater repair near me | 20 (10, 40, 30) | 590 (480, 880, 880) | hire, urgent | not checked | `/water-heater-special/` or a plumbing page |
| plumber willoughby | 40 (40, 40, 30) | 10 | hire | not checked | plumbing page (full build) |
| boiler repair near me | 10 | 70 (480, 140, 70) | hire | not checked | `/repair/` |
| hvac maintenance near me / furnace tune up near me | 10 | 10-20 | maintenance | not checked | `/maintenance/` (Comfort Club) |
| how much does a new furnace cost | 10 | 50 (110, 50, 20) | research | not checked | `/replacement/` FAQ |
| new furnace and ac cost | 10 | 40 (70, 40, 30) | research | not checked | `/replacement/` FAQ |
| overholt heat and air (brand) | n/a | 140 national (Labs) | brand | #4 | `/` |

**Homepage target:** "HVAC company in Willoughby, OH" (cluster: hvac willoughby, heating and air conditioning willoughby). Exact city terms sit below Google's threshold because Willoughby is a city of about 24,000 (2020 census: 23,959), but they define relevance for the "near me" searches that make up the real demand (hvac near me ran 110-140 a month from Willoughby in Oct-Nov 2026).

**City-page demand gate (for the full build):** every "hvac [suburb]" term pulled (Mentor, Eastlake, Wickliffe, Painesville, Chardon, Mayfield Heights, Chesterland, Solon, Beachwood, Chagrin Falls, Willowick) came back at 10 or below threshold. None passes a demand gate on its own. Recommendation: no standalone city pages; a service-area section on the homepage and one /service-area/ page. Mentor (the largest Lake County city) deserves a re-check with Mentor as the search location before ruling it out.

## Who wins, and from which pages

- **3-packs by query** (`serp-*.json`): hvac willoughby ohio = Lakeshore, Tom Schaefer, Overholt. hvac company near me = Lakeshore, Lanigan, Tom Schaefer. heating and air conditioning willoughby oh = Lakeshore, Tom Schaefer, A J Parker. furnace repair willoughby = Tom Schaefer, A J Parker, Lakeshore. ac repair near me = Lakeshore, Lanigan, Bill Reynolds.
- **Map Pack leaders:** Lakeshore Heating & Cooling (5.0, 533; Eastlake/Mentor), Lanigan (5.0, 506), Tom Schaefer Plumbing, Heating & Cooling (4.9, 418), Bill Reynolds Heating & Air Conditioning (4.7, 163), A J Parker Plumbing Heating and Air Conditioning (4.9, 67).
- **Organic page one ("hvac willoughby ohio"):** mapquest.com, bbb.org, fixthehome.com, dkhtg.com (a competitor's Willoughby page), todayshomeowner.com list, yelp.com, buckeyecomfortsolutions.com Willoughby page. Competitors that rank build a dedicated "[service] in Willoughby" page.
- **AI Overview text** (hvac willoughby ohio): "Overholt Heating & Air Conditioning offers independent local HVAC work." It describes competitors by service (24-hour repair, online estimates, plumbing). Our homepage should state services, 24/7 availability and plumbing in liftable sentences.
- **People Also Ask** on these SERPs: "What is the $5000 rule for HVAC?", "What is the average cost of replacing a furnace and air conditioner in Ohio?", "How much is a service call for HVAC near me?", "What's the average cost to fix a furnace?" These feed the homepage FAQ (where Overholt's own published pricing can answer honestly) and the full-build replacement page.
- **AI citations for the Lake County prompt:** mylakeshorehvac.com service pages, yelp.com, bbb.org, angi.com, todayshomeowner.com, buildzoom.com, goarco.com. Overholt has no presence on the lists those answers cite.

## Evidence gates
- ChatGPT probes counted only with non-empty `sources` (p1: 1, p2: 2, p3: 10). Claude p2 returned `web_search: false`, recorded as "answered without browsing", not "not cited". All Gemini and Perplexity probes returned `web_search: true`. Gemini model served: gemini-3.6-flash.
- AI Overview text came from `load_async_ai_overview: true` SERP pulls, never from organic results. One SERP returned 40101 first and succeeded on retry.
