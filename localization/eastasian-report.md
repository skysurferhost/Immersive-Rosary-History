# Japanese and Korean localization audit

Date: 2026-11-29. Scope: translation content only; no 3D, prayer progression, camera, music or display-engine changes.

## Coverage

- `ja-JP.json`: all 694 canonical English source keys translated; 723 entries including 29 additional geographic locality labels.
- `ko-KR.json`: all 694 canonical English source keys translated; 723 entries including 29 additional geographic locality labels.
- Completed the final 45 missing entries per language: location-specific May 2021 participation sentences and location/photo labels. Used existing translated proper shrine names and explicitly translated localities.
- All 20 mystery names, all 20 contemplation paragraphs, eight prayer texts, historical prose, shrine prose, prayer intentions, interface and source text have entries. No empty canonical values or English-identical canonical values remain.
- Presence/count checks establish coverage, not professional native-language certification.

## Primary prayer sources visually inspected

1. `How-to-Pray-the-Rosary-Instructions-Japanese.pdf`, both pages: diagram/prayers and all twenty mystery names/citations.
2. `How-to-Pray-the-Rosary-Instructions-Korea.pdf`, one page: diagram, prayers and all twenty mystery names/citations.

All twenty localized mystery names were compared with the rendered pages, including the five Luminous Mysteries. Existing Scripture ranges/order remain associated with the same English mystery keys; no changes made to content.js or sequence data. Neither source supplies a separate set of twenty devotional fruits/intentions. Do not claim such fruits were extracted from these PDFs. The full Sign of the Cross is not printed; the existing conventional formula is supplemental.

## Korean source fidelity

Preserved the source's traditional Fatima/구원을 비는 기도 formula, including prayer for the souls in purgatory and the most abandoned souls. It intentionally differs in wording from the English prayer. Preserved all other supplied prayer texts with readable spacing. The PDF has a graphic stage-label typo around stage 18; the functioning application sequence was not changed to reproduce it.

## Japanese source defects and documented corrections

The rendered PDF—not merely its text extraction—has duplicated `わたしたちたち` in the Our Father and an inserted Creed heading mid-sentence. Those literal artifacts were already removed in the saved dictionary and were checked against the visual page.

The supplied Salve Regina has unnatural and misleading wording (including an address to the children of Eve in the wrong grammatical person and an anatomical rendering of “womb”). Its heading `あられ聖女王` is also erroneous. Replaced it with the conventional Japanese `元后あわれみの母` text printed by the official Catholic Hiratsuka parish, preserving the application's concluding intercession and Amen. Updated the prayer's display name to `元后あわれみの母`.

The supplied closing prayer omits the petition concerning meditation on the Rosary and leaves dangling pronouns. Replaced it with the complete published Japanese Rosary closing collect from My Catholic Life!, restoring the petition to imitate the mysteries and obtain their promises. This is a Catholic publisher's supplementary Japanese version, not a claim of a Japanese episcopal-conference-approved text.

Sources opened and read on 2026-11-29:

- Catholic Hiratsuka parish, 16 May 2021, Salve Regina: https://hiratsuka.catholic.ne.jp/mass/%E4%B8%BB%E3%81%AE%E6%98%87%E5%A4%A9-3/ — text at the section `サルベ・レジナの祈り`.
- My Catholic Life!, Japanese Rosary prayers: https://mycatholic.life/ja/katorikku-no-inori/shisei-naru-rozario/rozario-no-inori/ — concluding intercession and first collect beneath `結びの祈り`. The additional second collect and Saint Michael prayer were not inserted into the application's existing sequence.

The remaining Japanese PDF prayer formulas and all mystery names were retained, including their regional wording. Native-speaking Catholic proofreading is still advisable, especially for proper-place transliteration and the supplied Japanese prayer variants.

## Verification limits

JSON parsed successfully; 694/694 coverage verified separately for each locale. All twenty names visually checked against the PDF and all eight stored prayer entries inspected. Browser, font shaping, mobile layout, state-preservation and device checks are integration responsibilities; no such tests are claimed by this content audit.
