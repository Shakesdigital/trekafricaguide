# Contextual accommodation photo update, 28 December 2026

## Lemon Beach Resort, Elmina

- Live route checked before update: https://trekafricaguide.com/accommodations/lemon-beach-resort-elmina/; gallery empty.
- Image: Abby Imani, “Beach in Elmina, Cape-Coast, Ghana.jpg”, captured 5 September 2023. Commons source: https://commons.wikimedia.org/wiki/File:Beach_in_Elmina,_Cape-Coast,_Ghana.jpg.
- License: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/.
- Original: 4032×3024. Original endpoint was rate limited (HTTP 429); used the unchanged 3840×2880 Commons derivative at https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Beach_in_Elmina%2C_Cape-Coast%2C_Ghana.jpg/3840px-Beach_in_Elmina%2C_Cape-Coast%2C_Ghana.jpg.
- Local public asset: `public/images/editorial/lemon-beach-resort-elmina/elmina-shoreline-abby-imani-2023-3840px.jpg`.
- SHA-256: `405FA83347EFA34587F65AD76D605EFFBAB2462FBE2BD365138E44E56A95A5A2`.
- Caption and alt: “Illustrative Elmina shoreline; not Lemon Beach Resort.” Full creator, Commons source, and CC BY-SA 4.0 link are in the image credit metadata; unchanged derivative recorded as the change statement.
- CMS guard: existing `editorial_documents` row was revision 4, source commit `7da66b999cb116b69e7483a936221aea606e89fa`, gallery `[]`, baseline gallery `[]`, conflicts `{}`. Production `sync_editorial_documents` performs baseline-checked source sync; no manual overwrite.

## Wilderness Sabyinyo, Rwanda

- Live route checked before update: https://trekafricaguide.com/accommodations/sabyinyo-silverback-lodge/; one existing image.
- Image: Maxime Ishmax, “View from afar the Volcanoes Park in Kinigi sector, Musanze district, Rwanda.jpg”, captured 16 December 2018. Commons source: https://commons.wikimedia.org/wiki/File:View_from_afar_the_Volcanoes_Park_in_Kinigi_sector,_Musanze_district,_Rwanda.jpg.
- License: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/.
- Original: 1280×843. SHA-256: `7F6534D319BAEA9230C174322F898837DEEA38BA443E6027DF4316E757519B69`.
- Local public asset: `public/images/editorial/sabyinyo-silverback-lodge/volcanoes-park-muhabura-2018-maxime-ishmax.jpg`.
- Alt: “Illustrative view of Muhabura volcano from Kinigi, Rwanda; not Wilderness Sabyinyo Lodge.” Caption includes the contextual-only clarification, creator, license link, and unchanged-original statement.
- CMS guard: existing `editorial_documents` row was revision 4, source commit `7da66b999cb116b69e7483a936221aea606e89fa`, with the original sign image in both current and baseline gallery and conflicts `{}`. The new context photo is appended without replacing the existing image; production sync uses the baseline check.

## Build and deployment record

- Local production build completed successfully on 28 December 2026 after loading the public Supabase URL, public publishable key, and Stay22 affiliate ID from the existing Cloudflare production configuration.
- Rendered build contains Lemon's one-image gallery and Sabyinyo's two-image gallery, with the intended alt text; photo credits include both creators and CC BY-SA links.
- Published to GitHub `main` at `dfeba9411df2777466065391992f00fe0073cb06`; Cloudflare Pages production deployment `80000ecd-0e8a-410d-b8c4-e977c90b1f72` completed successfully at `2026-12-27T23:17:21Z` (Africa/Kampala 02:17 on 28 Dec).
- Supabase guarded sync advanced both existing CMS rows from revision 4 to revision 5 and set the source commit to `dfeba9411df2777466065391992f00fe0073cb06`; the existing galleries were preserved and the intended images appended.
- Fresh live-page checks: Lemon displays “See all 1 image” with Abby Imani, CC BY-SA 4.0 and unchanged-derivative credit; Sabyinyo displays “See all 2 images” with the Maxime Ishmax contextual caption and credit after its existing sign image. The public Photography credits page contains both creators, property labels, Commons-source links, and license links.
