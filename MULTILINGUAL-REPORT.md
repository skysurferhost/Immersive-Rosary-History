# The Rosary Through Time — multilingual implementation report

Completed integration: 30 November 2026. Built on the existing English/Vietnamese Three.js project, without replacing its scenes or prayer engine.

## Languages and supplied sources

All 15 choices are available. English remains the first-visit default; the visitor's explicit selection is remembered. Legacy English/Vietnamese preferences migrate to canonical identifiers.

Every PDF below is included under `dist/assets/prayer-references/` and linked discreetly from Sources & Credits. Filenames use the prefix `How-to-Pray-the-Rosary-Instructions-`.

| Language | Identifier | PDF suffix |
|---|---|---|
| English | en-US | United-States.pdf |
| Vietnamese | vi-VN | Viet-Nam.pdf |
| Traditional Chinese, Hong Kong | zh-Hant-HK | Hong-Kong-Traditional-Chinese.pdf |
| Traditional Chinese, Taiwan | zh-Hant-TW | Taiwan-Traditional-Chinese.pdf |
| Simplified Chinese | zh-Hans | Simplified-Chinese.pdf |
| Korean | ko-KR | Korea.pdf |
| Japanese | ja-JP | Japanese.pdf |
| French | fr | French.pdf |
| Latin | la | Latin.pdf |
| Mexican Spanish | es-MX | Mexico-Spanish.pdf |
| Polish | pl-PL | Poland-Polish.pdf |
| Croatian | hr-HR | Croatia-Croatian.pdf |
| Burmese | my-MM | Myanmar-Burmese.pdf |
| Russian | ru-RU | Russian.pdf |
| Lebanese Arabic | ar-LB | Lebanon-Arabic.pdf |

## Implemented

- All 694 canonical text entries have nonempty translations in each of the 14 non-English locales: interface, 14 chapters, 20 mystery names and contemplations, eight prayer texts, historical globe locations, 32 prayer-program locations, intentions, captions, accessible descriptions and source explanations. Original attribution names, license names and destination URLs remain intact.
- Locale files and prayer files load on demand and are cached in the session. Switching translates the existing interface without rebuilding the application or resetting its state. Competing asynchronous selections resolve to the latest choice.
- Flag menu supports hover, pinned click, keyboard navigation, Escape, outside dismissal and a scrollable list. A movement threshold prevents menu drags being mistaken for selection. A matching selector remains accessible inside modal dialogs.
- Locally hosted fonts support all dictionary/prayer characters, regional Chinese/Japanese/Korean glyph forms, Myanmar shaping, Arabic shaping, Cyrillic and diacritics. Arabic text direction is scoped to reading surfaces; numerical Scripture/prayer ranges retain their order and the 3D scene is not mirrored.
- Fixed translated mystery headings overlapping the language/close controls. Added symbol fallback fonts after browser testing exposed missing arrow glyphs.
- Kept the Vietnamese title `Chuỗi Mân Côi Tương Tác` and all existing English titles.

## Source fidelity and ambiguities

The supplied PDFs are the primary sources for established prayer wording and mystery names. Newly translated historical and contemplation prose is not presented as extracted from those PDFs. Regional prayer variants are intentionally retained; their wording need not be a literal translation of the English prayer.

Detailed reviews are in `localization/completed-locales-report.md`, `eastasian-report.md`, `arabic-report.md` and `burmese-report.md`.

- Corrected clear French and Mexican Spanish printing errors and Simplified Chinese mixed-script/stray-letter artifacts. Hong Kong and Taiwan remain separate choices even though their supplied prayer texts are substantially identical.
- Japanese source defects required supplementary Catholic sources for the Salve Regina and concluding collect; the audit records the exact sources and distinguishes them from episcopal approval.
- Arabic retains the twenty devotional fruits supplied in its PDF. PDFs that do not supply twenty fruits were not represented as doing so.
- Burmese prayers were retranscribed from the visual PDF, correcting serious earlier Creed and Hail Mary errors. Sixteen mystery-name values were aligned with the supplied page; all twenty were reviewed. The supplied Salve Regina ends before the extra versicle/response in the English version, and its collect omits an explicit mention of the Blessed Virgin Mary. Those source variants are documented rather than silently invented. The full Sign of the Cross is supplemental where the PDF labels but does not print it.
- Croatian's diagram mislabels the Fatima prayer; the application retains its correct identity and decade placement. The Russian source's Coronation reference differs at its final verse; the application's existing Revelation 12:1–18 reference is preserved as instructed.

This is a source-fidelity and coverage review, not certification by native-speaking clergy. Native Catholic proofreading remains advisable, particularly for the supplied Japanese/Burmese variants and longer historical prose.

## Verification

- Automated checks passed for 15 options, 694 entries per non-English locale, eight prayers, twenty mysteries, fourteen chapters, globe content, citation ranges, legacy preferences, default English, latest-selection behavior and Arabic numerical isolation.
- Rosary checks passed: 59 beads, 53 Hail Mary beads, six Our Father beads, 75 prayer steps across 22 stages, and five Fatima prayers. Daily-selection/manual-selection tests passed.
- Existing Earth reveal checks passed in both directions, including endpoint interaction, reduced motion and four aspect ratios. Three.js architecture checks passed; no Spline was introduced.
- Browser checks covered desktop and 360×780, 430×932 and 844×390 responsive frames. Reviewed Arabic/Burmese typography, Chinese rendering, language selection, translated mystery details and independently scrolling shrine details. Switching languages preserved prayer step 2/75 and selected mystery group; the music control remained in its playing state. Both globe modes remained accessible.
- `app.js`, scene/model files, prayer sequence, content data, shrine data, music assets and existing images were unchanged. No global touch-control workaround was added.

**Verification limit:** the available cloud browser reports WebGL unavailable. These browser checks exercised the graceful fallback and responsive layouts, not actual phone touch/pinch gestures or GPU rendering. Real-phone portrait/landscape, 3D dragging/zooming and GPU performance still require device verification. Responsive frame checks are not represented as physical-phone tests.

## Maintenance

`validate-multilingual.mjs` checks content coverage. `localization/import-dictionaries.mjs` imports reviewed combined dictionaries, separating prayer text from interface content. `localization/build-fonts.py` regenerates bundled fonts after new CJK characters are introduced. All functioning Three.js and prayer data remain in their existing modules.

## PDF-aligned numbering update — 30 November 2026

- Arabic displays Arabic-Indic digits (٠–٩), and Burmese displays Myanmar digits (၀–၉), including mystery numbers, prayer counters and Scripture references. Numeric values are unchanged.
- Hong Kong Traditional Chinese, Taiwan Traditional Chinese and Simplified Chinese use 一、二… for mystery lists and Chinese numbers for prayer stages, decades, Hail Mary counts, timeline counters and destination-result counts. Compound values use 十二 and 二十二, rather than digit substitution. Scripture references and historical dates retain the PDFs' 0–9 convention.
- Japanese, Korean, French, Latin, Mexican Spanish, Polish, Croatian and Russian retain 0–9, as shown in their supplied PDFs. English and Vietnamese remain unchanged.
- Formatting is applied only to displayed text and accessible text. It does not alter sequence indices, DOM IDs, URLs, option values, saved prayer progress or 3D objects. Arabic numeric separators have explicit left-to-right anchors to prevent reversing current/total values and verse ranges inside RTL text.
- Font subsets now include all Chinese counter characters, including 零 and 八.
- Validation: all 15 locales, 20 Scripture reference values, multi-digit counters, protected links/identifiers, English restoration and multilingual dictionary coverage passed. Browser checks covered desktop, 360×780 and 430×932 portrait layouts and 844×390 landscape. Arabic current/total visual order was verified by rendered glyph positions; Chinese and Burmese counters had no horizontal overflow. Changing language retained the current prayer and Next Prayer continued correctly. These were browser responsive checks, not physical-device tests. The browser lacked WebGL, so the existing readable/guided-prayer fallback was used; no 3D code changed.

## Fátima history update — December 1, 2026

Expanded the Our Lady of Fátima history in all fifteen locale versions. The approved account now appears consistently in the chapter, historical globe, shrine history and Sources & Artwork Notes, including July 13, 1917 and the custom of praying the Fatima Prayer after the Glory Be. Established prayers, Scripture references, models and camera behavior remain unchanged. Canonical content keys now total 692 after three former summaries were consolidated into one shared description. See `localization/fatima-update-report.md` for each language, test results and verification limits.

## Mobile prayer instructions panel — December 2, 2026

- The lower-right prayer card shown in the supplied phone screenshot now uses an automatic height and a 288px minimum, replacing the 245px fixed phone height (17.6% increase). Vertical padding rises from 13px to 18px. Existing fonts, font sizes, line heights, colors, border, wording and translations are preserved.
- Longer content grows naturally up to 360px on portrait phones, subject to available dynamic viewport height and safe-area insets. Short landscape viewports respect their existing available height rather than forcing an increase that would overlap the header. A single scrolling card and sticky Previous/Next row keep the complete prayer and controls reachable. Opening another prayer resets the card's scroll position; it does not reset Guided Prayer progress.
- Shared responsive rules apply to English, Vietnamese, Traditional Chinese (Hong Kong and Taiwan), Simplified Chinese, Korean, Japanese, French, Latin, Mexican Spanish, Polish, Croatian, Burmese, Russian and Lebanese Arabic. No per-language hardcoded heights were added.
- Browser review: all fifteen locales checked with the Sign of the Cross at 360×780 and 844×390, and with the longer Apostles' Creed at 360×780, 844×390 and 320×568. All checked cards had no horizontal overflow; the prayer controls remained visible. After setting the final 360px portrait cap, the long-prayer check was repeated for every locale. Arabic and Burmese scrolling and shaping were visually reviewed, including the final lines of their longer prayer texts. Next Prayer returned the card to its top while advancing normally.
- English at 430×932 measured 245px before and 288px after, with the same 18px gap above bottom navigation. At 1280×800, both old and new styles measured the same 270.484375px card height, 200px top offset and 25px padding. Desktop CSS stays outside the new media queries.
- Multilingual coverage, JavaScript syntax, Rosary topology and prayer-sequence checks passed. Only mobile card styles and the card-scroll reset changed in the running application. No scene, model, camera, globe, translation or prayer data was edited.
- Verification limit: browser checks used responsive frames, not physical phones. The available browser reported 3D graphics unavailable; actual GPU rendering, pinch/rotation, physical-phone swiping and nonzero device safe-area insets were not tested. Existing gesture handlers were unchanged; the prayer card retains native vertical scrolling through scoped touch-action:pan-y.

## Mobile Mystery-column alignment — December 3, 2026

- On phone layouts up to 600px wide, the left Mystery controls and list now match the prayer card's actual rendered height and bottom safe-area offset. A ResizeObserver follows prayer changes, translations, font loading and viewport resizing; no per-frame measurements were added.
- The additional height belongs to the scrollable Mystery list. Existing typography and transparent appearance remain; no decorative container was added. Long select labels stay within the column, and Reset view retains its original alignment.
- The right prayer card, desktop and wider landscape layouts, language strings, Three.js scenes and prayer progression are unchanged.
- Browser verification: all 15 languages at 360×780 aligned at both edges with no horizontal overflow; also inspected 430×780, long Arabic and Burmese prayers at 320×568, and preserved layouts at 844×390 and 1280×800. English list scrolling reached the last entries, Previous/Next worked, and manual Mystery selection plus daily restoration worked without resetting prayer progress.
- Automated checks: JavaScript syntax, multilingual validation, precision validation (59 beads, 75 prayers, 22 stages), and whitespace checks passed.
- Limits: responsive browser viewports, not a physical phone. WebGL was unavailable in this browser, so 3D rendering and physical touch/pinch gestures were not retested. Wider landscape retains its existing layout because the heading occupies the left column above the controls.

## Stable prayer-area heights — December 4, 2026

- The supplied recording showed the auto-height prayer card growing with longer prayers, with the Mystery column following it and changing the Rosary viewport. Replaced content-driven sizing and its ResizeObserver with shared viewport-based CSS sizing. Phone columns remain aligned and equal in height; long content scrolls inside them.
- Desktop columns now reserve equal heights based on the available space below the existing left-side heading. Existing desktop positions remain. Both keep their heights throughout prayer progression. Short landscape layouts retain their existing positions and stable available heights.
- Phone height is 360px where space permits, reduced responsively on shorter viewports (288px at 320×568). Height responds to actual viewport/orientation changes, not prayer length. Text, translations, prayer sequence and Three.js models are unchanged.
- Browser checks: prayers 1–26 at 430×880 stayed at 360px on both sides; prayers 26–75 at 1280×800 stayed at 249px on both sides. All 15 languages at 360×780 stayed aligned at 360px without horizontal overflow. Arabic long prayers at 320×568 stayed at 288px. Arabic landscape prayers at 844×390 retained stable 297px right and 111px left areas; desktop Arabic areas matched at 300px. Scrollable overflow remains available for long prayers.
- Verification is through responsive browser viewports, not a physical phone. WebGL was unavailable, so 3D rendering and physical touch gestures were not verified. No model, camera, bead-count or prayer-sequence changes were made.

## Slightly shorter phone information areas — December 4, 2026

- Reduced the shared phone-column height by 10%, from a 360px maximum to 324px, freeing 36px for the existing Rosary viewport. Shorter screens receive the same proportional reduction. Both columns remain equal and stable across prayer changes; long text scrolls internally.
- One shared CSS rule applies across all languages at widths up to 600px. Desktop and wider landscape rules, typography, text, interactions and 3D code are unchanged.
- Browser verification with short and long Arabic prayers: 430×780 columns stayed at 324px; 320×568 columns measured 259.19px (previously 288px). Wider landscape 844×390 and desktop 1280×800 retained their prior dimensions. Long prayer overflow remained scrollable.
- Checks used responsive browser viewports; physical-phone gestures and WebGL rendering were not verified.
