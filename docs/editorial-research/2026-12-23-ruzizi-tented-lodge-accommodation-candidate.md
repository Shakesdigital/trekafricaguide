# Accommodation candidate: Ruzizi Tented Lodge

**Research checked:** 23 December 2026 (Africa/Kampala)  
**Status:** Published on 23 December 2026 without room-count or rate claims.
**Candidate slug:** `ruzizi-tented-lodge`

## Why this is a reader gap

The Trek Africa Guide route `/accommodations/ruzizi-tented-lodge/` returned HTTP 404 on 23 December 2026. GitHub `main` has no Ruzizi accommodation override and no `accommodations["ruzizi-tented-lodge"]` booking registry entry. A read-only query of the Trek Africa Guide Supabase `public.accommodations` table also returned no matching slug or name. This is a property-specific gap for travellers planning a stay inside Akagera National Park.

## Property and relationship

Akagera National Park’s official visitor site identifies Ruzizi Tented Lodge and places it on the shore of Lake Ihema. It describes nine tents, en-suite bathrooms and shaded verandas, and says the park designed, built and operates the lodge. Its accommodation page lists lodge guest access to Lake Ihema boat excursions and night drives. The official site’s booking form includes Ruzizi Tented Lodge as a selectable stay.

**Relationship:** The published accommodation record uses `attraction_id = repo:attractions:akagera-national-park`, the canonical current-main repository ID for the published attraction. A read-only CMS query found no pre-existing Ruzizi record.

## Booking path

The exact property booking page is `https://bookings.akagerasafari.com/ruzizi/`. It loads with the heading “Ruzizi Tented Lodge” and a date-selection flow. The official visitor site also links its “Book Now” form and lists Ruzizi as a stay choice. This is a direct property booking route, not a verified Stay22/Travelpayouts link. The production accommodation page CTA was verified to point to this exact URL. It is labeled as a direct booking option, and the affiliate disclosure is not shown for this non-affiliate link.

The booking page displays date-dependent rates and booking conditions. Do not carry those values into a draft without rechecking them for the intended dates and guest type. No dates were selected and no booking was made.

## Image treatment

The official visitor-site page shows multiple photos labelled for Ruzizi and its facilities, but no reuse licence was found. No exact-property open-licence image was verified in this pass. The published record uses the approved honest zero-image treatment; it does not copy official-site photos or substitute general Akagera wildlife/landscape images as property photos. Revisit image sourcing only if exact identity and reuse rights can be documented.

## Drafting notes

- Keep the page focused on an overnight stay on Lake Ihema within Akagera, not a generic park guide.
- Distinguish property information from optional park activities; confirm which activities are included with the selected booking.
- Avoid unverified rates, opening hours, transfer logistics, current room inventory, and availability claims.
- The property’s official page says nine tents, while the booking page currently labels its inventory as five tents. This source conflict must be resolved with the operator before stating capacity or tent count.
- Published with no tent-count or rate statements. The discrepancy remains a research caveat and must be resolved before adding capacity.

## Sources checked

1. Akagera National Park, “Ruzizi Tented Lodge”: https://visitakagera.org/ruzizi-tented-lodge — property identity, location, property description, park relationship, activities and official image gallery.
2. Akagera National Park, “Book Now”: https://visitakagera.org/book-now — official visitor site’s booking form and Ruzizi selectable stay.
3. Akagera Safari booking page, “Book Your Stay — Ruzizi Tented Lodge”: https://bookings.akagerasafari.com/ruzizi/ — exact property booking route, date-selection flow and currently displayed inventory; no date-specific booking details asserted.
4. Trek Africa Guide current production route: https://trekafricaguide.com/accommodations/ruzizi-tented-lodge/ — HTTP 404 checked 23 December 2026.

**Production verification:** The live route returned HTTP 200 with H1 `Ruzizi Tented Lodge`, metadata description matching the published listing summary, and the direct booking CTA pointing to the exact booking page. The page contains no tent-count or rate claim and no affiliate disclosure for this direct link. Cloudflare production deployment `5fb5ed4b-2b4f-411c-9bd8-39cb3a1c9fc0` succeeded from commit `c6ca14b`.

**Remaining research:** Resolve the five-versus-nine tent discrepancy before ever using capacity; exact-property images remain unavailable under a verified reuse licence, so keep the zero-image treatment. No Stay22 wrapper is configured.
