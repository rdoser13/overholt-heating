# Overholt Heating & Air Conditioning - brand guide

**Status:** Redesign of overholtheating.com. Drafted 2026-12-18 from their live site (`research/scrape/`), Google Business Profile and reviews (`research/dataforseo/`), and `foundation/`. **Proposed, pending owner review.**

## 1. Logo
- **Primary:** `logos/overholt-heating-air-logo-mascot-horizontal.png`, 4525 x 1623 transparent PNG: the Big O mascot + "Overholt" slab wordmark + red "HEATING & AIR" pill + script slogan. Source: their site (`brand/image-manifest.csv`).
- **Mascot alone:** `logos/overholt-big-o-mascot.png` (700 x 680). Favicon set: `logos/overholt-site-icon-32/180/192.png`.
- **Light/dark:** one full-color version only. It reads on white and cream. On navy it needs a white or cream plate behind it (the navy wordmark disappears).
- **Minimum size:** about 260px wide for the full logo with a readable slogan. The staging header uses it at 150-250px, where the wordmark stays readable and the slogan is decorative. Make a mascot + wordmark crop (no slogan) for small sizes, then set its own minimum.
- **Missing:** no vector (SVG/AI/EPS) and no slogan-free or one-color version. Ask the owner for the original files from whoever designed the van wrap.

## 2. Colors
**What the current site uses** (`research/scrape/brand-signals.json`): `#192E45` navy (356 uses, Thrive `--tcb-color-0`), `#0D72B9` blue (290), `#ED3532`/`#ED3432` red (283 combined, icon color var), `#ACA48D` tan (`--tcb-color-1`, 56). The logo and van use the same navy, red and bright blue. WordPress preset colors (orange, purple, cyan) are theme defaults, ignored.

**Proposed roles** (primary stays their color, no rebrand):
| Role | Hex | Use |
|---|---|---|
| Primary navy | `#192E45` | header, hero, footer, headings |
| CTA red | `#D42A27` | call buttons, key links on light backgrounds (slightly deeper than the logo red so white text passes AA) |
| Logo red | `#ED3532` | decorative only: mascot, rules, large display accents |
| Brand blue | `#0D72B9` | secondary buttons, icons, accents |
| Link blue | `#0B5F9C` | body-text links on white or cream |
| Wrap-blue tint | `#EEF4FA` | alternate section background on the staged homepage (a pale tint of their blue, chosen over cream at build to stay in the van-wrap palette) |
| Cream | `#F7F3EC` | reserve only (proposed at Checkpoint 1, not used on the staged homepage) |
| Soft navy text | `#C9D6E4` | secondary text on navy |
| Ink | `#14202E` | body text |
| Slate | `#4F5B69` | secondary text |

**WCAG contrast (python3, 2026-12-18):**
| Pair | Ratio | Pass |
|---|---|---|
| White on navy `#192E45` | 13.83:1 | AA/AAA body |
| White on CTA red `#D42A27` | 5.05:1 | AA body |
| White on logo red `#ED3532` | 4.07:1 | large text/UI only (3:1) |
| White on brand blue `#0D72B9` | 5.09:1 | AA body |
| Ink on cream | 14.88:1 | AAA |
| Navy on cream | 12.51:1 | AAA |
| Slate on white / on cream | 6.92:1 / 6.26:1 | AA body |
| Link blue on white / on cream | 6.71:1 / 6.06:1 | AA body |
| Cream on navy | 12.51:1 | AAA |
| Light red `#FF6B66` on navy | 4.97:1 | AA (red accents inside the navy hero) |
| Logo red on navy | 3.40:1 | large/decorative only |
| Ink / navy / slate / link blue on wrap-blue tint | 14.86 / 12.49 / 6.25 / 6.05:1 | AA body (all) |
| Soft navy `#C9D6E4` on navy / on footer navy `#13243A` | 9.37 / 10.6:1 | AA body |
| Pale pink `#FFE3E2` on CTA red | 4.17:1 | fails body text: don't use (captions on red stay white, 5.05:1) |

## 3. Typography
- **Current site:** Open Sans (body, 140 uses), Bree Serif (headings, 61), plus leftover Thrive fonts (Josefin Sans, Ubuntu, Playfair Display, Roboto, Barlow). Too many families.
- **Proposed:** headings **Zilla Slab** 600/700 (a sturdy slab serif that rhymes with the "Overholt" wordmark without imitating it), body **Source Sans 3** 400/600/700 (clear at small sizes, wide language support). Both Google Fonts, self-hosted or preloaded to keep the page fast.
- Why: the wordmark is a heavy retro slab. A slab heading font carries that family feel across the page. A plain humanist sans keeps body copy easy for older homeowners to read. Two families total.

## 4. Imagery
- **Their own assets (3 usable photos + logos):** wrapped service van (2040 x 1296, hero-quality, likely a wrap mockup on a van photo), two real job photos of Overholt techs in branded shirts at a furnace and in a basement mechanical room (580 x 402 and 570 x 394, too small for a hero, fine as cards at 400px or less). Logo and mascot.
- **Not used:** stock on the old site (iStock and Depositphotos: woman at door, woman in winter hat, "iStock-Repair"), Emerson's Sensi Predict product renders, a Raleigh NC map from another business left in their media library, coupon graphics.
- **Gaps:** no team photo, no recent install photos, no van photo in a real Willoughby driveway, no Brad Overholt photo. GBP has only 6 photos.
- **Shot list for a real phone-camera shoot (preferred) or for AI fill:** (1) van parked in a Lake County driveway, (2) tech in shoe covers at a front door, (3) finished furnace install in a basement, (4) outdoor AC condenser after install, (5) water heater install, (6) tech explaining a part to a homeowner, (7) Brad Overholt. AI fill may only cover 3, 4 and 5 as equipment shots with no people, no lettering and no logos, and must be labeled AI-generated in the manifest.

## 5. Copywriting style
Rules live in `foundation/voice.md` (don't duplicate them here). Summary: plain, friendly, family-trade Northeast Ohio voice. Straight about money and process. The Big O used once per section, not in every heading.

Three real lines that capture how they talk:
- "If your furnace won't go... Call the Big O." (logo, home)
- "You'll get a call or text 30 minutes prior to our arrival - No need to wait around" (repair page)
- "Available. Affordable. Efficient. No BS or upselling like you get with others." (Google review, B D, 2026-06-15)

**CTAs:** "Call (440) 944-1202" (primary, always the number itself), "Request an appointment" (secondary). Avoid "Submit," "Learn more" alone, "Get started."
**Words to avoid:** see `foundation/voice.md` "Never sound like this" and the Anti Slop list. Also avoid ALL CAPS phrases. These rules apply to our own copy only: verbatim customer reviews keep their original spelling, capitalization and punctuation.

## 6. Canonical NAP
```
Overholt Heating & Air Conditioning
Willoughby, OH 44094 (service-area business)
(440) 944-1202
```
- Phone link: `tel:+14409441202`. Schema telephone: `+1-440-944-1202`.
- City-level only ("Willoughby, OH") on the site and in schema. The mailbox suite (Suite 12-157) never goes in schema or citations, even after confirmation. Use a street address only if Brad supplies a real base address. Mailing address on file (internal only): 5900 Som Center Rd, Suite 12-157, Willoughby, OH 44094.
- **Where it currently differs:**
  - GBP shows the full street address publicly and writes it "5900 SOM Ctr Rd Suite 12-157" (site writes "Som Center Rd • Suite 12-157").
  - Old site shows two extra numbers in hidden tel: buttons: (440) 664-2787 and (440) 291-3169 (likely ad tracking).
  - Old site formats the phone "440-944-1202" in text and "+1-440-944-1202" in some links.
  - Legal name "Overholt Heating and Air Conditioning, Inc" (footer) vs brand "Overholt Heating & Air Conditioning" (GBP) vs logo "Overholt Heating & Air". The canonical public name is the GBP one.
