# Overholt Heating - integrations inventory

From the public scrape of overholtheating.com on 2026-12-18 (no logins, no form submissions). Homepage-only build: items not on the new homepage are kept live on the old site until the full build, and their paths are reserved in `url-map.csv`.

| Item | What it is | Hosted by | How the new site keeps it working |
|---|---|---|---|
| Phone 440-944-1202 | Main line, tel: links site-wide, on van wrap and GBP | phone carrier | Same number, E.164 `tel:+14409441202` everywhere |
| Phones 440-664-2787, 440-291-3169 | Hidden tel: buttons on home/repair (likely Google Ads call tracking) | unknown tracking vendor | Not shown on the new homepage. Ask owner before go-live whether ads rely on them (swap in at go-live if so) |
| Google Ads tag AW-920039763 | Conversion tracking (gtag) | Google Ads | Re-add the same tag at go-live (not on staging, so staging visits don't pollute ad data). Go-live blocker: confirm conversion actions (calls, form) |
| GA4 G-TN5VX0J70S | Analytics | Google | Re-add at go-live only (not on staging) |
| Contact form (/contact/) | Thrive Architect form: first/last name, email, phone, message | WordPress | New site: Web3Forms (needs access key and lead email). Until then submit is disabled with a call fallback |
| Gravity Form #11 (/schedule/hvac-services/) | Ad landing-page lead form | WordPress (Gravity Forms) | Landing page stays on the old site until the full build; path reserved in url-map |
| Synchrony financing apply | Form posting to `https://etail.mysynchrony.com/eapply/eapply.action` (Home Design card) from /financing/ and /replacement/ | Synchrony | Full build: re-embed the same Synchrony apply form unchanged on /financing/. Homepage mentions financing and links to /financing/ only once that page exists |
| Vimeo video 278726570 | Sensi Predict explainer on /sensipredict/ | Vimeo | Re-embed unchanged if Sensi Predict stays offered |
| Thrive Ovation testimonials | Testimonial slider shortcode (did not render in scrape) | WordPress plugin | Replaced by verbatim Google reviews from `dataforseo/gbp-reviews-newest.json` |
| RSS feed /feed/ | WordPress feed (returns 200, no posts) | WordPress | Nothing reads it as far as the scrape shows. Retire |
| wp-login.php, xmlrpc.php | WordPress admin | WordPress | Retired with WordPress. Not linked |
| Email (MX) | Google Workspace (aspmx.l.google.com) plus mail.overholtheating.com | Google | Untouched by this build. At any DNS move, MX records must be copied exactly (go-live checklist) |
| DNS / host | A records 194.1.147.40 / .99 | current host | Untouched (staging only) |
| Google Business Profile | Links to https://www.overholtheating.com/ | Google | Same domain at go-live, no change needed |
