# Kasese Local Destination — Editorial Research Notes

**Date:** 4 December 2026
**Author:** Trek Africa Content Agent
**Status:** Draft
**Target file:** `content/local-destinations.json` (new `kasese` record under Uganda)
**Branch:** `content/kasese-destination-2026-12-04`

---

## Selection rationale

- **Priority niche:** Rwenzori Mountains (listed in Style Guide v1.1 as a priority niche with "no dedicated page" — Kasese is the gateway town for Rwenzori Mountains National Park and Queen Elizabeth National Park)
- **Evidenced gap:** Uganda country page frames Rwenzori and Queen Elizabeth as linked but distinct experiences; Rwenzori Mountains attraction, Rwenzori trekking activity, Equator Snow Lodge, Queen Elizabeth attraction, Kazinga Channel activity, Kyambura Gorge Lodge all published — but no local-destination guide for Kasese, the practical town connecting them.
- **Rotation:** Fresh cycle day (4 Dec 2026) — content type 1 of 5: **destination**.

---

## Source verification (all checked 4 December 2026)

| Claim | Source | Publisher/Authority | Last Verified | Caveat |
|-------|--------|---------------------|---------------|--------|
| Kasese chief town of Kasese District, Western Region; 2024 census town population 133,629; district population ~533,000 | https://en.wikipedia.org/wiki/Kasese | Wikipedia | 2026-12-04 | Census figure from 2024; district vs town distinction noted |
| Kilembe copper/cobalt mine history; Rwenzururu sub-region; Omusinga palace in town | https://en.wikipedia.org/wiki/Kasese | Wikipedia | 2026-12-04 | Background only |
| Gateway role, market, Kilembe mine, crater lakes, salt mining, cycling, town exploration | https://en.wikivoyage.org/wiki/Kasese | Wikivoyage (Wikimedia) | 2026-12-04 | Travel-guide inventory; not a live access source |
| Rwenzori Mountains NP: inscribed 1994, criteria (vii)(x), 99,600 ha, Margherita Peak 5,109 m, five vegetation zones, 217 bird species, Nile source | https://whc.unesco.org/en/list/684/ | UNESCO World Heritage Centre | 2026-12-04 | — |
| Rwenzori park overview, access, trailheads (Nyakalengija, Kilembe), multi-day trekking | https://www.tourismuganda.org/national-parks/rwenzori-mountains-national-park/ | Tourism Uganda | 2026-12-04 | Tourism-site inventory; not live access/booking |
| RMS is UWA concessionaire since 2013; operates Nyakalengija and Kilembe trailheads with licensed guides/porters | https://www.rwenzorimountaineering.com/ | Rwenzori Mountaineering Services | 2026-12-04 | Confirm current operator concession |
| Queen Elizabeth NP: 1,978 km², 95 mammals, 600+ birds, tree-climbing lions Ishasha, Kazinga Channel, entry fees | https://ugandawildlife.org/national-parks/queen-elizabeth-national-park/ | Uganda Wildlife Authority | 2026-12-04 | — |
| UWA rates: park entry fees (FNR USD 40, FR USD 30, EAC UGX 20,000/24h), chimpanzee permits | https://ugandawildlife.org/uwa-rates/ | Uganda Wildlife Authority | 2026-12-04 | Fees subject to change; confirm at booking |
| Uganda entry: passport 6 months, e-visa USD 50, East Africa Tourist Visa USD 100, yellow fever mandatory, malaria risk | https://www.gov.uk/foreign-travel-advice/uganda/entry-requirements | UK FCDO | 2026-12-04 | Recheck advisory before booking |
| Kasese District: location, population 533,000, main town Kasese, Kilembe mine, Lake Katwe salt works | https://www.tourismuganda.org/uganda-towns/attractions-in-kasese/ | Tourism Uganda | 2026-12-04 | Tourism-site inventory |
| Aerolink Uganda daily flights Entebbe–Kasese; bus Kampala 5–6 h, Fort Portal 1 h | — | — | — | **To verify with operator before relying** |
| UWA Rwenzori permit fees, Queen Elizabeth entry fees; Kilembe/Nyakalengija trailhead conditions; Lake Katwe visiting arrangements | — | — | — | **To verify with UWA or licensed operator** |

---

## Page structure (per Style Guide v1.1 §4.2)

**Template:** `/countries/uganda/kasese`

Required fields all present:
- `slug`: "kasese" (unique within Uganda)
- `country_slug`: "uganda"
- `name`: "Kasese"
- `category`: "Mountain gateway"
- `hero_title`: "Kasese: gateway to the Rwenzori Mountains and Queen Elizabeth National Park"
- `listing_summary`: "Plan a western Uganda stay around the Rwenzori trailheads, the Queen Elizabeth savannah and the working town that connects them."
- `overview`: (substantial, with Rwenzori + Queen Elizabeth context, trailheads, RMS, town character)
- `highlights`: 4 concrete highlights
- `access_summary`: air (Aerolink), road (Kampala 5–6h, Fort Portal 1h), local transfers, seasonal caveats
- `best_time`: split by primary activity (Rwenzori trekking windows vs Queen Elizabeth wildlife), town year-round
- `planning_tips`: 3–5 night structure, permit/fee confirmation, entry requirements, packing for dual environments
- `attraction_slugs`: ["rwenzori-mountains-national-park", "queen-elizabeth-national-park"] (both published)
- `activity_slugs`: ["rwenzori-mountains-trekking", "kazinga-channel-launch-cruise"] (both published)
- `accommodation_slugs`: ["equator-snow-lodge", "kyambura-gorge-lodge"] (both published)
- `travel_insight_slugs`: ["choose-uganda-trekking-trio-rwenzori-bwindi-kibale"] (published)
- `last_researched`: "2026-12-04"
- `research_sources`: 9 sources with label, URL, checked_at
- `sort_order`: 9 (after Fort Portal at 8, before Jinja at 28)
- `status`: "draft" (zero-image honest draft)
- `hero_image_url`: "" (empty — Image Agent follow-up)
- `hero_image_alt`: "Kasese, Uganda — Rwenzori Mountains foothills"
- `gallery`: [] (empty — Image Agent follow-up)
- `draft_notes`: documents image gap and verification items

---

## Image follow-up (Image Agent)

Target 6–7 distinct licensed photographs:
1. Kasese town / Rwenzori foothills from town
2. Rwenzori peaks (Margherita/Stanley) from Kasese
3. Queen Elizabeth savannah / Kazinga Channel view from Kasese area
4. Lake Katwe salt works
5. Kilembe mining area / historical landscape
6. Omusinga palace / Rwenzururu cultural site
7. Aerolink aircraft at Kasese airstrip or Fort Portal–Kasese road landscape

All to be sourced from Wikimedia Commons with verified CC licences. No OTA, unlicensed, or AI-generated images.

---

## Booking/affiliate links

- No booking CTA on destination page (per Style Guide: destination pages carry no hotel-booking surrogate).
- Affiliate disclosure not required.
- Related activity/accommodation pages carry their own verified Stay22/Travelpayouts links and disclosures.

---

## Internal relationships (explicit, published records only)

| Type | Slugs | Status |
|------|-------|--------|
| Attractions | rwenzori-mountains-national-park, queen-elizabeth-national-park | Published |
| Activities | rwenzori-mountains-trekking, kazinga-channel-launch-cruise | Published |
| Accommodations | equator-snow-lodge, kyambura-gorge-lodge | Published |
| Travel insights | choose-uganda-trekking-trio-rwenzori-bwindi-kibale | Published |

All links verified live on trekafricaguide.com as of 4 Dec 2026.

---

## Build verification

- `npm run check:build-inputs` — to be run after commit
- JSON syntax valid — validated locally
- No renderer gaps identified (destination template supports all fields)

---

## Claims to add to shared `claims.md`

See separate claims.md update. Each claim row: page/record, claim/fact, source URL, publisher/authority, last verified, caveat, status.

---

## Change-log entry

See separate change-log.md update. Format per Style Guide §10.3.

---

## Next actions

1. Image Agent: source/licence 6–7 location-accurate photographs
2. Verify Aerolink schedule, UWA permit fees, trailhead conditions, Lake Katwe arrangements with operator/UWA
3. Owner merge of PR
4. Next rotation type: attraction (step 2 of 5)