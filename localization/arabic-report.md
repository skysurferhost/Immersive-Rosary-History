# Lebanese Arabic localization review

- Completed all **694 canonical English source entries** in `dist/locales/ar-LB.json`; the dictionary contains **723 entries** including 29 additional locality labels for dynamic map text.
- Added the remaining 180 shrine entries: proper names, historical descriptions, prayer intentions, participation sentences, image alternative text and May 2021 dates. Dates, participants, theological content and geographical distinctions were retained.
- All 20 mystery names and contemplation paragraphs are present. Each paragraph retains its PDF's devotional fruit. All four mystery groups, eight prayer texts, historical chapters, both globe datasets, interface labels and source explanations now have Arabic entries.
- No canonical English prose remains as its own translation. The single intentional identical value is the original soundtrack title, `Golden Light at the Grotto`.

## Prayer source verification

Primary source: `How-to-Pray-the-Rosary-Instructions-Lebanon-Arabic.pdf`, both rendered pages visually inspected on 29 November 2026. Page 1 supplies the prayer sequence and seven full prayer texts; page 2 supplies all 20 mystery titles, references and fruits. Existing Arabic transcriptions were checked against both pages rather than relying on the corrupt PDF text layer.

The Creed, Our Father, Hail Mary, Glory Be, Fatima Prayer, Hail Holy Queen and concluding prayer agree substantively with the supplied visual source. Punctuation and Arabic diacritics are normalized for readable display. The Fatima prayer and Hail Holy Queen end where the PDF ends; an additional Amen was not inserted merely to copy the English text. The source's expressions such as `الجنة` in the Fatima prayer and `لذّتنا ورجانا` in Hail Holy Queen are retained.

The PDF labels but does not spell out the Sign of the Cross. Its supplemented form is:

> باسم الآب والابن والروح القدس، الإله الواحد. آمين.

This matches the Catholic Archdiocese of Vienna's Arabic basic-prayers page, heading `رسم اشارة الصليب`:
https://www.erzdioezese-wien.at/unit/virc/de/home/infos/grundgebete/article/89699.html

The site was opened and the complete Sign of the Cross read (lines 5–13). This supplemental text is not represented as extracted from the user's PDF. The Vatican also uses the same Arabic formula, but the Archdiocese's explicit prayer heading is the clearer provenance.

## Preserved boundaries and remaining review

- No changes to the English canonical text, Scripture reference destinations, Three.js geometry, prayer sequence or UI logic.
- The application's existing Scripture citations are retained even where source editions differ; only book names are localized.
- Arabic native-language pastoral proofreading remains advisable for publication-level style. This review does not claim independent ecclesiastical approval.
- This task checked textual coverage and primary-source prayer correspondence. Font shaping, RTL layout, state preservation and device interactions require the main integration's running-site tests.
