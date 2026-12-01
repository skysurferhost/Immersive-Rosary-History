# Burmese prayer and mystery-name review

Reviewed the supplied two-page `How-to-Pray-the-Rosary-Instructions-Myanmar-Burmese.pdf` visually, using high-resolution PDF crops rather than its corrupted extracted text.

- Seven printed prayer bodies were compared and corrected: Apostles’ Creed, Our Father, Hail Mary, Glory Be, Fatima Prayer, Hail Holy Queen, and closing collect. Line breaks and spacing were normalized for display.
- Critical Creed corrections restore heaven and earth (`မိုး၊မြေတို့ကို`) and Jesus Christ’s name (`ယေဇူးခရစ္စတူး`), replacing the unrelated `ပေးသနားရာ`. Other omitted source clauses were restored.
- Hail Mary now follows the supplied wording, removing the erroneous `အင်္ဂလာ` spellings. Our Father, Salve Regina, and the collect now follow the printed text rather than the prior paraphrases.
- The eighth prayer, Sign of the Cross, remains the existing supplemental Burmese formula: the PDF labels that step but does not print its complete prayer. It must not be represented as a direct transcription.
- All 20 mystery display names were visually checked against page 2; 16 values changed, four already matched. The page’s `ယေရှု` spelling and its shorter event names were preserved. English keys, descriptions, Scripture references, prayer order, and interface logic were not edited.

## Source limitations

- The PDF’s Salve Regina ends after “sweet Virgin Mary”; it does not supply the additional “Pray for us … promises of Christ” versicle/response present in the English key. The Burmese value follows the supplied source and therefore still lacks that response. A separately sourced Catholic Burmese response is needed for exact English-sequence equivalence.
- The printed closing collect does not explicitly name the Blessed Virgin Mary, unlike the English source key; this is a source omission, not a lost transcription.
- The Creed prints `တတ်တော်မူ` at the Ascension clause. The clear verb typo was corrected to `တက်တော်မူ` (ascended), rather than propagated silently.
- The source itself uses different Jesus-name forms between its prayer page and mystery-name page; these were not globally homogenized.
- This is a visual transcription audit, not certification by a native Burmese Catholic language editor. Unfamiliar source terminology remains subject to that final review.

Validation: dictionary parses as UTF-8 JSON; 723 keys retained; edits restricted to seven complete prayer values and 16 mystery-name values. No English keys, references, body descriptions, or application code changed.

Integration cross-check: the supplemented Sign of the Cross was checked against Risen Christ Catholic Parish, Colorado Myanmar American Catholic Community, https://risenchristchurch.org/rccp-myanmar-community/myanmar-prayers (30 November 2026). The parish prints the same formula with minor punctuation/particle variants. No additional Salve Regina response was found there; the supplied PDF ending remains.
