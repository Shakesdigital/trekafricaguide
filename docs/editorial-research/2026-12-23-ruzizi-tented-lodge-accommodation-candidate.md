# Accommodation candidate: Ruzizi Tented Lodge

**Research checked:** 23 December 2026 (Africa/Kampala)  
**Status:** Draft research only; not added to the content model or published.  
**Candidate slug:** `ruzizi-tented-lodge`

## Why this is a reader gap

The Trek Africa Guide route `/accommodations/ruzizi-tented-lodge/` returned HTTP 404 on 23 December 2026. GitHub `main` has no Ruzizi accommodation override and no `accommodations["ruzizi-tented-lodge"]` booking registry entry. A read-only query of the Trek Africa Guide Supabase `public.accommodations` table also returned no matching slug or name. This is a property-specific gap for travellers planning a stay inside Akagera National Park.

## Property and relationship

Akagera National Park’s official visitor site identifies Ruzizi Tented Lodge and places it on the shore of Lake Ihema. It describes nine tents, en-suite bathrooms and shaded verandas, and says the park designed, built and operates the lodge. Its accommodation page lists lodge guest access to Lake Ihema boat excursions and night drives. The official site’s booking form includes Ruzizi Tented Lodge as a selectable stay.

**Relationship:** `attraction_id = repo:attractions:akagera-national-park` if a new editorial record is added. This is the canonical current-main repository ID for the published attraction. Confirm any existing CMS record before using this relationship in a content write.

## Booking path

The exact property booking page is `https://bookings.akagerasafari.com/ruzizi/`. It loads with the heading “Ruzizi Tented Lodge” and a date-selection flow. The official visitor site also links its “Book Now” form and lists Ruzizi as a stay choice. This is a direct property booking route, not a verified Stay22/Travelpayouts link. No affiliate booking registry mapping exists in current GitHub main. Do not add an affiliate CTA unless a separate exact-property wrapped booking link is verified.

The booking page displays date-dependent rates and booking conditions. Do not carry those values into a draft without rechecking them for the intended dates and guest type. No dates were selected and no booking was made.

## Image treatment

The official visitor-site page shows multiple photos labelled for Ruzizi and its facilities, but no reuse licence was found. No exact-property open-licence image was verified in this pass. Use the approved honest zero-image treatment for the draft; do not copy the official-site photos or substitute general Akagera wildlife/landscape images as property photos. Revisit image sourcing only if exact identity and reuse rights can be documented.

## Drafting notes

- Keep the page focused on an overnight stay on Lake Ihema within Akagera, not a generic park guide.
- Distinguish property information from optional park activities; confirm which activities are included with the selected booking.
- Avoid unverified rates, opening hours, transfer logistics, current room inventory, and availability claims.
- The property’s official page says nine tents, while the booking page currently labels its inventory as five tents. This source conflict must be resolved with the operator before stating capacity or tent count.
- Keep unpublished until content review, exact booking choice, and the tent-count discrepancy are resolved.

## Sources checked

1. Akagera National Park, “Ruzizi Tented Lodge”: https://visitakagera.org/ruzizi-tented-lodge — property identity, location, property description, park relationship, activities and official image gallery.
2. Akagera National Park, “Book Now”: https://visitakagera.org/book-now — official visitor site’s booking form and Ruzizi selectable stay.
3. Akagera Safari booking page, “Book Your Stay — Ruzizi Tented Lodge”: https://bookings.akagerasafari.com/ruzizi/ — exact property booking route, date-selection flow and currently displayed inventory; no date-specific booking details asserted.
4. Trek Africa Guide current production route: https://trekafricaguide.com/accommodations/ruzizi-tented-lodge/ — HTTP 404 checked 23 December 2026.

**Open checks for the next cycle:** Ask the operator to resolve the five-versus-nine-tent discrepancy; verify if Stay22 has an exact wrapped listing if affiliate booking is desired; seek exact-property images with documented reuse rights or retain the zero-image presentation.
