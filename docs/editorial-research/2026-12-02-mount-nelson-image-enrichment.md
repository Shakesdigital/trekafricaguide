# Mount Nelson, A Belmond Hotel — image sourcing run (2026-12-02)

- Page: https://trekafricaguide.com/accommodations/mount-nelson-a-belmond-hotel/
- CMS record: accommodation `mount-nelson-a-belmond-hotel`, record ID `61`.
- Previous-run check: no Mount Nelson image-enrichment entry was present in `docs/image-enrichment-progress.json` or the image-run ledger; the live page had six exact-property images.
- Result: assembled 12 exact-property images, six already present and six newly added from Wikimedia Commons. No AI generation was used because licensed property photography was available and a fictional hotel image would be misleading.
- CMS status: queued package; `/admin/content-manager/` redirected to `/admin/auth/` and reported missing Supabase configuration, so no CMS write was attempted.

## Newly added image sources

| Image | Creator | Licence | Source |
|---|---|---|---|
| Entrance to Mount Nelson Hotel, Cape Town | Pavel Špindler | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Entrance_to_Mount_Nelson_Hotel,_Cape_Town.jpg |
| AHI Treasures of Southern Africa C 059 | Joe Ross | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:AHI_Treasures_of_Southern_Africa_C_059_(556308917).jpg |
| AHI Treasures of Southern Africa C 061 | Joe Ross | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:AHI_Treasures_of_Southern_Africa_C_061_(556014118).jpg |
| AHI Treasures of Southern Africa C 065 | Joe Ross | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:AHI_Treasures_of_Southern_Africa_C_065_(556014918).jpg |
| AHI Treasures of Southern Africa C 067 | Joe Ross | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:AHI_Treasures_of_Southern_Africa_C_067_(556015420).jpg |
| AHI Treasures of Southern Africa C 069 | Joe Ross | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:AHI_Treasures_of_Southern_Africa_C_069_(556015856).jpg |

The six existing images retain their previously recorded Commons credits. All twelve sources are exact Mount Nelson property views; captions and attribution metadata are stored in `src/lib/photo-library.js` and mirrored to `public/photo-library.js`.
