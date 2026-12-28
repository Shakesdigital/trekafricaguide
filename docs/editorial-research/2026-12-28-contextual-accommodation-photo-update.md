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

## Desert Luxury Camp, Morocco

- Live page: https://trekafricaguide.com/accommodations/desert-luxury-camp/; gallery had 1 image before the update.
- Added contextual landscape by Elena Tatiana Chis, "Merzouga desert Erg Chebbi.jpg", photographed 2015-11-03. Commons: https://commons.wikimedia.org/wiki/File:Merzouga_desert_Erg_Chebbi.jpg
- Direct original: https://upload.wikimedia.org/wikipedia/commons/5/53/Merzouga_desert_Erg_Chebbi.jpg. License: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/.
- Original JPEG is 3216 by 2136; SHA-256 `D7000274F39CE9E1DD42A2159047ECAB96CCC9FD8543FC2A3EAB0E69428F0979`. Public asset: `public/images/editorial/desert-luxury-camp/merzouga-erg-chebbi-elena-tatiana-chis-2015.jpg`; used without edits.
- Alt and caption: "Illustrative Erg Chebbi dunes at sunrise in Morocco; not Desert Luxury Camp or its tents."
- Guarded CMS update: `editorial_documents` / `accommodations` / `desert-luxury-camp`, matched revision 4, source commit `ac677f7c6e0df4210c82fdda11f5256ea9c65e7b`, and the exact existing one-image gallery before appending. Result revision 5, two images; the existing Pexels image and all other content fields were preserved. A published `media_assets` gallery record was added with creator/source/license/dimensions/alt/caption details.
- Local production build completed successfully; the generated accommodation page contains the second image and contextual wording, and `/photo-credits/` contains the creator, source, CC BY-SA 4.0 link, date, and unchanged-original note.
- Main commit: `1aecaafb577ae2091980b93f2ec917de68177b4e`. Cloudflare Pages production deployment `4a85ffdb-dbe4-4002-95ca-1ee58df2f036` succeeded at `2026-12-28T00:24:40Z`; deployment source was this commit on `main`.
- Live verification: the accommodation page now displays `See all 2 images`; image 2 has the contextual caption above. The Photography credits page lists Elena Tatiana Chis, the Commons file/source link, CC BY-SA 4.0 license link, 2015-11-03 date, and no-edits/share-alike credit.
- CMS after baseline reconciliation: revision 6, source commit `1aecaafb577ae2091980b93f2ec917de68177b4e`; two-image gallery matches its automation baseline and conflicts remain empty.

## Desert Luxury Camp image withdrawal, 28 December 2026

- The contextual Erg Chebbi landscape credited to Elena Tatiana Chis was withdrawn after the image-research owner re-evaluated the listing fit and requested that it not remain published. The prior publication entry above is retained as history; this withdrawal supersedes it.
- Removed from the public accommodation gallery and photo credits. The original Pexels image remains. Do not reuse this candidate for Desert Luxury Camp without a location-specific match or explicit operator permission.
- Guarded CMS reconciliation matched revision 6, source commit `4b7e325880c9b599650b3c99a7515d918790ebdb`, and the exact two-image gallery/baseline. Result: revision 7, one-image gallery/baseline, source commit `80c86416d6348c5bac481054e7568743c13b2ba4`, no conflicts. The associated media record is now `draft`, so it is no longer published.
- Withdrawal commit `80c86416d6348c5bac481054e7568743c13b2ba4` was deployed to Cloudflare Pages production as deployment `5d31f175-af3c-4727-afc3-6697cceea981` (success, 2026-12-28 00:32:58 UTC).
- Fresh production checks confirm Desert Luxury Camp displays one image and the Photography credits page no longer lists Elena Tatiana Chis or this Erg Chebbi photograph. The earlier entry above remains as publication history and is superseded by this withdrawal.
