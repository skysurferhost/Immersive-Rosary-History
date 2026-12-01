# Completed locale audit: French, Mexican Spanish, Latin and Chinese

Audit date: 2026-11-29. Scope: bounded source-text review of six existing dictionaries; no geometry, engine, prayer sequence, source URLs or interface changes.

## Coverage and visual source review

Each of `fr`, `es-MX`, `la`, `zh-Hant-HK`, `zh-Hant-TW` and `zh-Hans` has a nonempty value for all **694 canonical source entries**. All six JSON files parsed successfully; no replacement characters were found. Identical English/source values in French, Spanish and Latin are legitimate shared words, proper names, dates or original document titles, not untranslated prose. The three Chinese files have no identical canonical values.

Every page of the following supplied PDFs was visually inspected against its rendered PNG, including the prayer blocks and the complete twenty-name mystery lists:

| Locale | Primary PDF | Pages inspected |
|---|---|---|
| French | How-to-Pray-the-Rosary-Instructions-French.pdf | 1–2 |
| Mexican Spanish | How-to-Pray-the-Rosary-Instructions-Mexico-Spanish.pdf | 1–2 |
| Latin | How-to-Pray-the-Rosary-Instructions-Latin.pdf | 1–2 |
| Traditional Chinese, Hong Kong | How-to-Pray-the-Rosary-Instructions-Hong-Kong-Traditional-Chinese.pdf | 1 |
| Traditional Chinese, Taiwan | How-to-Pray-the-Rosary-Instructions-Taiwan-Traditional-Chinese.pdf | 1 |
| Simplified Chinese | How-to-Pray-the-Rosary-Instructions-Simplified-Chinese.pdf | 1 |

All twenty stored mystery names in each file were compared with the corresponding visual lists. Their mapping and ordering remain the application's canonical mapping; biblical book names are localized and the application's Scripture ranges remain intact. All eight prayer entries were inspected. The PDFs display seven complete prayers and label, but do not spell out, the Sign of the Cross. Its full conventional formula is therefore supplemental, not a direct PDF extraction. None of these six PDFs supplies a separate list of twenty devotional fruits/intentions. The translated contemplation paragraphs must not be described as extracted from the PDFs.

## Existing corrections verified

The saved dictionaries already incorporated the following clear source defects. This audit confirmed them; it did not re-edit the dictionaries merely to recreate changes already present.

- French Our Father: the printed `au cieux` is correctly `aux cieux` in the dictionary. The source's older `ne nous soumets pas à la tentation` wording remains intact, as requested for source fidelity. The PDF's Gloria combines two doxological formulas; both remain, rather than silently replacing the supplied wording with a preferred edition. The Salve Regina display label uses grammatical `Salut ô Reine` rather than the diagram's `Salut au Reine`.
- Mexican Spanish Hail Mary: the printed `en la ahora de nuestra muerte` is correctly `en la hora de nuestra muerte`. Page 1 contains Latin group/day labels; the application correctly follows the Spanish group names and weekdays on page 2. Other source prayer formulas, including their wording and regional register, remain intact.
- Latin: the supplied accented prayer texts and traditional Latin titles remain. The Fatima Prayer begins `Dómine Iesu` as in the source; no extra concluding Amen was inserted solely to match the English version.
- Traditional Chinese: both independent PDFs contain substantively identical prayers and mystery lists. The files remain distinct locale dictionaries rather than merging the regional choices. Clear typographic variants were normalized: the Creed uses `祂` consistently and the Salve Regina uses `甘飴` rather than the source's first `甘貽`. These are character corrections, not replacement prayer translations.
- Simplified Chinese: the source's mixed Traditional characters in the Creed have been normalized to Simplified Chinese. The stray Latin `T` before the first Luminous Mystery is absent. The regional Hail Mary wording `满圣宠`, Fatima wording beginning `主耶稣，请宽赦我们的罪过`, and `法蒂玛祷词` label are preserved. Pronouns such as `祂` and `妳` follow the supplied devotional source and are not misclassified as accidental Traditional-script leakage.

The supplied prayer endings are respected. French, Spanish, Latin and Chinese Fatima formulas are not given an extra Amen simply because the canonical English prayer has one.

## Content spot checks and limitations

Inspected the Assumption contemplations and Lepanto historical paragraphs in all six languages: the Assumption retains Mary's body-and-soul glorification and Christian hope in resurrection; Lepanto retains Pope Saint Pius V, the Holy League, October 7, 1571, Marian intercession, and the succession of the feasts of Our Lady of Victory and Our Lady of the Rosary. No technical Catechism qualifications were reintroduced.

This is a source-fidelity and coverage audit, not certification by native-speaking clergy or professional translators. Regional style, proper-name transliteration and longer historical prose should still receive native Catholic proofreading. Browser shaping, phone layouts, state preservation and Three.js behavior are integration tests outside this content audit; no device test is claimed here.
