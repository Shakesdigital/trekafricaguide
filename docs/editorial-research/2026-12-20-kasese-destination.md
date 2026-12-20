# Kasese local destination guide — source record

**Checked:** 20 December 2026  
**Route:** `/countries/uganda/kasese/`  
**Status:** prepared for production publication; zero-image treatment

## Why the route was not live

The route returned HTTP 404 because the current-main `content/local-destinations.json` had no `kasese` record. An older branch contained a draft record, but its copy included time-sensitive fees, visa claims, flight details and transfer estimates that were not refreshed for this publication. The current record keeps only claims supported by current official pages and does not restore those volatile details.

## Claims retained

| Claim | Source | Publisher | Checked | Limit |
|---|---|---|---|---|
| Kasese District’s tourism directory lists Kasese town, Rwenzori, Queen Elizabeth and the Kazinga Channel among its visitor destinations. | https://www.kasese.go.ug/tour-destinations/ | Kasese District local government | 2026-12-20 | District tourism overview, not an access or schedule source. |
| Rwenzori Mountains National Park is in western Uganda and UNESCO lists Kasese among the districts containing the property. | https://whc.unesco.org/en/list/684/ | UNESCO World Heritage Centre | 2026-12-20 | Heritage and location context; not current trail access or conditions. |
| Uganda Wildlife Authority’s Queen Elizabeth page describes the park’s savannah, lakes, Kazinga Channel and lists Kasese among nearby airstrips. | https://ugandawildlife.org/national-parks/queen-elizabeth-national-park/ | Uganda Wildlife Authority | 2026-12-20 | No current flight schedule, fare, travel time or local transfer claim is made. |
| GetYourGuide product 367050 is a Queen Elizabeth National Park game drive; the corresponding Travelpayouts shortlink resolved to this exact product with account tracking. | https://www.getyourguide.com/kasese-l118985/queen-elizabeth-national-park-4-hour-game-drive-t367050/ | GetYourGuide / Travelpayouts | 2026-12-19 | No date selected or purchase completed. Confirm pickup, inclusions, availability and park charges with the provider. |

## Editorial choices

- The route’s prior cause was a missing current-main content record, not a failed CMS update.
- The page distinguishes Kasese town from park gates, trailheads and operator meeting points.
- It does not publish old transport, permit, visa, fee, weather or opening-hour claims.
- It relates only to the published Rwenzori and Queen Elizabeth attraction guides. The Queen Elizabeth page contains the exact tracked Travelpayouts offer; no accommodation link is added because the current Kasese-area accommodation inventory does not offer a verified active Stay22 link.
- No image is claimed or displayed. The approved zero-image treatment is used.
- The destination page itself has no direct affiliate CTA, so it does not duplicate affiliate copy. The linked Queen Elizabeth page retains its affiliate disclosure.

## Production record

The local-destination record was added to `content/local-destinations.json` with required title/description metadata, explicit published attraction relationships, source notes, and the date checked. Production publication and route checks are recorded in the shared change log after deployment.
