// Every value here traces to ../research/ or ../foundation/. See foundation/company.md for the canonical NAP.
export const site = {
  name: 'Overholt Heating & Air Conditioning',
  shortName: 'Overholt Heating & Air',
  city: 'Willoughby',
  state: 'OH',
  phone: '(440) 944-1202',
  phoneE164: '+14409441202',
  license: 'OH LIC# 28580',
  founded: 1968,
  hours: 'Open 24 hours, 7 days a week',
  entity:
    'Founded in 1968, Overholt Heating & Air Conditioning is a heating, cooling and plumbing company based in Willoughby, Ohio, serving Lake County and the east side of Greater Cleveland.',
  googleUrl: 'https://www.google.com/maps?cid=11751809069662698643',
  rating: { value: '4.9', count: 166, pulled: '2026-12-18' },
  financingUrl: 'https://www.overholtheating.com/financing/',
  // Cities pinned on Overholt's own 2022 service-area map (company.md Confirm #4: staging may list these)
  cities: [
    'Willoughby', 'Eastlake', 'Mentor', 'Painesville', 'Wickliffe', 'Chardon', 'Gates Mills',
    'Chesterland', 'Novelty', 'Beachwood', 'Chagrin Falls', 'Solon', 'Auburn Township',
  ],
};

// Verbatim Google reviews (research/dataforseo/gbp-reviews-newest.json, pulled 2026-12-18). Never edit the text.
export const reviews = {
  theresa: { name: 'Theresa Sulek', date: 'November 2026', text: 'Reached out on a Sunday and got an appointment Monday.' },
  emb: { name: 'EM B', date: 'September 2026', text: 'I got a text message and a picture of who to expect at my door.' },
  embCovers: { name: 'EM B', date: 'September 2026', text: 'He explained the problem before fixing it. And, got it done in a timely manner. I appreciate the fact that he wore shoe covers. It shows that the company has respect for homes.' },
  larissa: { name: 'Larissa Bailey', date: 'July 2026', text: 'He gave options for the maintenance that stayed in my budget.' },
  tinaErich: { name: 'Tina Erich', date: 'July 2026', text: 'Always friendly, knowledgeable, and very polite, neat clean up when they are done been using them for over 20yrs' },
  sheila: {
    name: 'Sheila Wiley',
    date: 'April 2026',
    text: 'After another company tried to put me on a payment plan for a new furnace and AC unit, and told me there were high levels of carbon monoxide in my furnace, Devan came to my rescue! He did an analysis and determined that the furnace needed a good cleaning, that it\'s possible that some motor bearings could be starting to wear out, and that the carbon monoxide levels were well within range.',
  },
  bd: { name: 'B D', date: 'June 2026', text: 'Available. Affordable. Efficient. No BS or upselling like you get with others. They came out and fixed my AC quickly. Devon was great.' },
  jerry: { name: 'Jerry Garcia', date: 'April 2025', text: 'Always friendly, punctual and great service. Our family has been using their service for over 45 years. Thanks for the many years of excellence.' },
  mary: { name: 'Mary Alexander', date: 'June 2026', text: 'Our AC suddenly stopped working on the hottest day this week! We were able to get a same day service call and the Devon (who is awesome) came out on time and quickly assessed and fixed the problem. I highly recommend this company and they will now be my annual service provider for our HVAC system.' },
  greg: { name: 'Greg Sarver', date: 'December 2026', text: 'Overholt Heating & Air Conditioning is great at reaching out and scheduling semi-annual maintenance on my furnace and air conditioning. Great value with their Comfort Club program, and Devan (technician) is always prompt, friendly, and efficient getting the system tuned up. Highly recommend!!' },
  zev: { name: 'Zev Ashenberg', date: 'July 2026', text: 'Overholt has serviced our AC and boiler for over 25 years, and has done a great job.' },
  jacob: { name: 'Jacob Siegel', date: 'December 2026', text: 'He went over patiently what the issue was, informative, and let me know what to look out for moving forward.' },
};
