# Refinement 16 — Rosary discovery and historical clarity

Implemented in the existing Three.js project. No new renderer, model, dependency, artwork or prayer session was introduced.

## Changes
- Added a separate cinematic invitation between The Rosary Today and the conclusion. The existing 59-bead Rosary instance appears along the extended golden path; its button opens the existing viewer. The historical chapters retain their indices and dates. The journey now has 17 stops including opening, invitation and conclusion.
- Added the existing golden-glow Immersive Rosary link directly beneath Return to Timeline, with a 12px gap, 44px minimum targets, the exact https://www.sky-surfer.com/immersive-rosary destination and inherited reduced-motion behavior.
- Preserved exact progress on return, including fractional positions in reduced-motion/WebGL-fallback mode, by removing rounding of the navigation target. Prayer progress and manual mystery choice remain intact.
- Replaced “Medieval prayer counters” with “Medieval prayer beads” in Origins and “Prayer counters” with “Prayer beads” in scene transition metadata. No “Counters” interface label existed in this version. The accurate “Prayer N / 75” step count remains unchanged; it is not mislabeled as 59 beads.
- Used the requested expanded Lepanto narrative, distinguishing Pope Saint Pius V’s attribution of victory to Mary’s intercession from an independently proven supernatural cause. Added Pope Gregory XIII’s renaming of the feast; retained October 7, 1571 and existing historical links. Aligned the globe’s Lepanto summary.
- Removed Latin document titles from Pius V, Leo XIII, Paul VI and John Paul II narrative paragraphs; retained their names, actions and historical dates. Preserved existing source links and added explicit document-title entries for Consueverunt Romani Pontifices (1569) and Supremi Apostolatus Officio (1883). The former is clearly linked to English Dominican historical context, not presented as an official edition of the bull.
- Expanded Saint in editorial references to Dominic, Pius V, Paul VI and John Paul II, including relevant alt text and globe descriptions. Preserved official shrine names, original source titles, filenames, URLs and credits.
- Adjusted Rosary panel placement around the stacked buttons, including compact-phone spacing. Existing manual/daily mystery selection, prayer sequencing and controls are unchanged.

## Source review
Vatican News, Memorial of Our Lady of the Rosary, confirms the 1571 battle, Pius V’s Rosary appeal and establishment of the feast (1572), followed by Gregory XIII’s renaming:
https://www.vaticannews.va/en/liturgical-holidays/memorial-of-our-lady-of-the-rosary.html
The requested paragraph describes this sequence without assigning an incorrect establishment date. Existing Vatican papal-document citations and links are preserved.

## Verification completed
- Browser UI checks at desktop 1280×800, portrait 390×844, landscape 844×390 and small-phone 320×568.
- Invitation opens existing viewer; final page reachable without entering viewer; keyboard forward/back navigation; exact return at 15.174; manual Sorrowful selection and prayer 2 retained across exit/re-entry; Previous/Next and Select Today’s Mysteries functional.
- Verified both buttons are vertically stacked, with 12px spacing and the exact external-link href. External destination content was not audited.
- Confirmed small-phone buttons and prayer controls fit their containers; landscape controls do not intersect the prayer card; Sources & Artwork Notes opens with retained document titles and credits. Globe historical/shrine tabs remain accessible; music continued during navigation.
- Passed validate-precision, validate-immersion, validate-redesign, validate-daily-session, validate-update8, validate-update10, validate-update11, validate-globe and validate.mjs. These cover 59 beads, 75 prayers, five Fatima prayers, all mystery groups, daily selection, camera continuity, reverse travel, pan/rotate/zoom input logic, corpus geometry and globe behavior.
- Compared against the preceding commit: all 20 mysteries, Scripture references, prayer texts, chapter dates/source links and location attribution fields remain unchanged. The single existing Rosary instance and absence of removed controls were checked.

## Testing limitations
The available cloud browser reports WebGL unavailable. Browser checks therefore verified responsive layout and live fallback/navigation/prayer behavior. GPU appearance, real-phone touch/pinch behavior and the final rendered 3D invitation have not been visually certified on hardware. Automated geometry/camera/input tests pass; they are not a substitute for that hardware review. No claim of physical-phone testing is made.
