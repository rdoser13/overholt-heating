# Overholt Heating - online presence

Compiled 2026-12-18. Every fact has a source and date. "Lead" = from the Hydrogen web-search pass (`/private/tmp` brief, search summaries only), not yet confirmed on the page itself. Facts used on the site come from the business's own site or DataForSEO pulls in `dataforseo/`.

## Identity and NAP
| Fact | Value | Source (date) |
|---|---|---|
| Legal name | Overholt Heating and Air Conditioning, Inc | overholtheating.com footer + privacy page H1 (scraped 2026-12-18, `scrape/pages/home.txt`, `privacy-policy.txt`) |
| Brand name in use | Overholt Heating & Air Conditioning (GBP, site title); logo reads "Overholt Heating & Air" | `dataforseo/gbp-listing-search.json`; `brand/logos/` |
| Slogan | "If your furnace won't go... Call the Big O" (mascot "The Big O") | logo + home hero (`scrape/pages/home.txt`) |
| Address on site | 5900 Som Center Rd • Suite 12-157 • Willoughby, OH 44094 | site footer, every page (2026-12-18) |
| Address on GBP | 5900 SOM Ctr Rd Suite 12-157, Willoughby, OH 44094 (shown publicly) | `dataforseo/gbp-listing-search.json` (2026-12-18) |
| Main phone | 440-944-1202 (133 occurrences on site; GBP +1 440-944-1202; on van wrap) | `scrape/brand-signals.json`, GBP pull |
| Other phones on site | (440) 664-2787 and (440) 291-3169, each in one hidden `tel:` button on home/repair | `scrape/pages/home.html`, `repair.html` (likely ad call-tracking numbers; CONFIRM with owner) |
| License | "OH LIC# 28580" | site footer, every page. Lead: Ohio Construction Industry Licensing Board, HVAC (Hydrogen, not confirmed on elicense.ohio.gov) |
| Website | https://www.overholtheating.com/ (WordPress + Thrive Architect, W3 Total Cache) | scrape |
| Email | none published on the site. MX = Google Workspace | `dig MX overholtheating.com` 2026-12-18 |

**Address note:** "Suite 12-157" at 5900 Som Center Rd reads as a mailbox-store box number. Google's guidelines don't allow a mailbox address to be shown as a storefront. Treat the business as a service-area business (SAB). CONFIRM with owner.

## History and people
- Founded 1968 by Robert Overholt, "owner and native Clevelander." In 1999 Robert retired and his son Brad Overholt took over. Source: `scrape/pages/about.txt` (2026-12-18). Lead: Hydrogen says BBB still names Brad Overholt (not confirmed on the BBB page).
- "Backed by over 100 years of combined experience in the industry." Source: about page.
- "No subcontractors!" Source: about page promise list.
- Technicians named in Google reviews: Devan (spelled Devan/Devon/Devin by reviewers), Enzo. Office: "Ruthie" (one review). Source: `dataforseo/gbp-reviews-newest.json`. Names are reviewers' words; don't present staff bios without owner OK.

## Services (their own site)
- Heating (furnace and boiler repair and replacement), air conditioning, plumbing (incl. water heater repair and replacement), indoor air quality, Comfort Club membership. Source: `scrape/pages/home.txt`, `water-heater-special.txt`.
- Repair of all makes and models "even if we didn't perform the initial installation." Source: home.
- Maintenance: "15-Point Precision Tune-Up." Source: `maintenance.txt`.
- Sensi Predict (Emerson smart HVAC monitoring) plans. Source: `sensipredict.txt`, `sensipredictprice.txt` (prices there: Standard Maintenance $197/yr, Sensi Predict $69/yr, Sensi Predict Plus $179/yr). Perishable, unconfirmed whether still offered.
- Comfort Club: "two free visits a year, along with priority scheduling." Source: home. Reviews confirm semi-annual maintenance and priority response.
- Financing through Synchrony (Home Design credit card). Source: `financing.txt`.

## Pricing and process (their own site, perishable)
- Repair: "FREE DIAGNOSTIC CHARGE with Approved Repair (MON-FRI 8AM-5PM)"; "$129 Service Charge if repairs are declined"; "$129 AFTER HOURS SERVICE CHARGE". Source: `repair.txt`. CONFIRM current before showing.
- Flat-rate pricing (parts and labor); "One year 100% Satisfaction Guarantee"; "Done Right Guarantee: It's done right or it's FREE"; "No Pushy Salespeople". Source: about, repair.
- Scheduling: 4-hour window; call or text 30 minutes before arrival. Source: repair. Reviews confirm a heads-up text with a photo of the tech.
- "Talk to REAL People 24/7". Source: contact. GBP hours: open 24 hours, 7 days. Source: GBP pull.
- Carbon monoxide testing on every repair. Source: repair.

## Service area
- Their 2022 service-area map on the live landing page `/schedule/hvac-services/` (`scrape/images/024-Overholt-PPC-Area.png`) pins: Willoughby (home base), Eastlake, Mentor, Painesville, Wickliffe, Chardon, Gates Mills, Chesterland, Novelty, Beachwood, Chagrin Falls, Solon, Auburn Township, plus two unlabeled pins near Richmond Heights/Highland Heights and Mayfield Heights/Lyndhurst.
- Landing page text: "Willoughby & Surrounding Areas". Water-heater page: "Northeast Ohio". About: "Clevelanders".
- One Google reviewer lives in Stow (Summit County), an outlier. Source: reviews JSON (Tina Malotte, 2026-05-15).
- CONFIRM the current city list with the owner. `scrape/images/028-...png` is a Raleigh, NC map left over in their media library: NOT Overholt's area, never use.

## Reviews and ratings
| Platform | Rating | Count | Source (date) |
|---|---|---|---|
| Google | 4.9 | 166 | `dataforseo/gbp-reviews-newest.json` (2026-12-18; listing pull same day said 165) |
| BBB | Not BBB Accredited (lead) | n/a | Hydrogen lead, bbb.org; letter grade not confirmed |
| Yelp, Angi, Facebook, Nextdoor, HomeAdvisor | not found | | Hydrogen could not verify |

- 40 newest Google reviews pulled verbatim (all 5 stars, 2025-04-11 to 2026-12-18). Velocity over the last 12 months: about 3 per month.
- Recurring themes in reviewers' words: tech Devan named in most reviews; punctual; text and photo before arrival; shoe covers; "No BS or upselling"; explains the problem before fixing; Comfort Club value; long-time customers ("over 20yrs", "over 25 years", "over 45 years"); honest second opinion on carbon monoxide (Sheila Wiley).

## Social profiles
- None on the current site (`brand-signals.json` social_links empty). Hydrogen found none for the Ohio business. Facebook/Instagram/LinkedIn: not found.

## Disambiguation
- A separate Overholt Heating & Air Inc. operates in Collinsville, Oklahoma (overholtair.com, 918 area code). Lead from Hydrogen. Entity clarity matters for AI search (spell out Willoughby, Ohio + Lake County everywhere).

## Gaps (not verified, kept off the page)
- Owner currently active (Brad Overholt) beyond the about page; NATE or manufacturer dealer status (site says only "Certified Technicians"); state license status on elicense.ohio.gov; current Sensi Predict and Comfort Club pricing; team size; job counts.
