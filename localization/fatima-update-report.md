# Fátima historical description update — December 1, 2026

The Our Lady of Fátima chapter now uses the approved three-paragraph English description. The Historical Development globe entry, shrine history, and Sources & Artwork Notes use the same account. All fourteen non-English versions were translated in full; none falls back to English for this description.

## Historical content

The description preserves Cova da Iria, the Sanctuary, and the three children. It attributes the July 13, 1917 account to Sister Lúcia and explains the prayer’s request for forgiveness and mercy, its association with each Rosary mystery, and the widespread custom of praying it after the Glory Be at the end of each decade. It does not claim that the prayer belonged to the medieval Rosary or is universally required.

Source checked: [Sanctuary of Fátima — Narrative of the apparitions](https://www.fatima.pt/en/pages/narrative-of-the-apparitions-), third apparition, July 13, 1917; the Sanctuary attributes this passage to Lúcia’s Fourth Memoir. The existing official link remains in the chapter, globe entries, and Sources & Artwork Notes.

## Individual language verification

“Checked” means the complete translation was reviewed against the approved content, resolved through the actual locale loader, and displayed through the website’s language selector. It does not mean independent native-speaker or ecclesiastical certification.

| Language | Locale | Updated and checked | Browser views |
| --- | --- | --- | --- |
| English | en-US | Yes — approved wording matched exactly | Desktop, phone landscape |
| Vietnamese | vi-VN | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Traditional Chinese — Hong Kong | zh-Hant-HK | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Traditional Chinese — Taiwan | zh-Hant-TW | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Simplified Chinese | zh-Hans | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Korean | ko-KR | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Japanese | ja-JP | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| French | fr | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Latin | la | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Mexican Spanish | es-MX | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Polish | pl-PL | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Croatian | hr-HR | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Burmese | my-MM | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Russian | ru-RU | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |
| Lebanese Arabic | ar-LB | Yes — complete three-paragraph history | Desktop, phone portrait, phone landscape |

## Preservation and tests

- Approved English matched exactly; all translations contain three paragraphs and retain the date, attribution, mercy/forgiveness, and Glory Be/decade context.
- Historical chapter, map entry and shrine history share the same approved source text. HTML entity decoding confirms that Sources & Artwork Notes contains that exact text.
- All established non-English prayer JSON files are byte-for-byte unchanged. English prayers and all twenty mysteries (including Scripture citations) are unchanged. Vietnamese edits are confined to the three Fátima historical descriptions.
- Multilingual validation passed: fifteen locales, 692 canonical content keys, eight prayers, twenty mysteries, fourteen chapters, globe entries, reference ranges and language-preference behavior.
- Native numbering tests and daily/manual mystery-selection tests passed.
- Rosary precision tests passed: fifty-nine beads, seventy-five prayer steps across twenty-two stages, four mystery groups and reversible sequence joins.
- Regional CJK font subsets were regenerated. Both Sans and Serif fonts contain every character in the new Chinese, Japanese and Korean descriptions. Other font families were preserved.
- Browser checks exercised the actual language selector in all fifteen versions at 1060×740 and 844×390. Fourteen translated versions were also checked at 360×780; English was checked at desktop. The same responsive panel layout is used for English.
- Visual spot checks covered Vietnamese accents, Burmese shaping and right-to-left Arabic. The landscape panel scrolled to the final paragraph, source link and scene button. Language changes kept the Fátima chapter open throughout.
- Three-paragraph spacing is scoped to Fátima description elements. Artwork, models, camera transitions, music, prayer controls and language-switching logic were not changed.

## Verification limits

The available browser reports WebGL unavailable. These checks validate the readable fallback and responsive text panels, not GPU rendering, real-phone touch gestures, or cinematic motion. There was no physical-phone test or independent native Catholic proofreader. No locale was left incomplete or replaced with English; independent linguistic certification remains unverified for every translated version.

## Maintenance

`localization/fatima-history.json` contains the fifteen reviewed descriptions. Runtime copies live in `dist/content.js`, `dist/shrines.js`, the locale dictionaries, Vietnamese content/place mappings, and `dist/sources.html`. Keep those surfaces synchronized when revising this account.
