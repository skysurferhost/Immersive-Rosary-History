# Mobile Luminous Mysteries, Vietnamese typography, and acknowledgments

## Layout cause and correction
The five medallions used a separate fixed overlay with coordinates derived from the 3D portrait, while the chapter and selected description occupied another fixed region. The two regions could intersect on phones, especially with expanded Vietnamese text. Mobile now uses one grid: a fixed-height medallion row followed by a single vertically scrollable reader. The text cannot enter the medallion row. Portrait uses the area below the portrait; landscape places the reader left of the existing portrait. Desktop retains the original parents and layout. Selecting a mystery reduces repeated chapter metadata and resets only the reader's scroll position. Resizing previously reset the selected mystery through updateUI; it now preserves the selection within this chapter.

## Typography
The previous version mixed remote decorative fonts and platform Georgia/Arial fallbacks with tight title line boxes. This allowed inconsistent Vietnamese glyph appearance across platforms; the exact font fallback on the recorded phone could not be inspected. Vietnamese now uses locally bundled Noto Serif and Noto Sans (400/500/600), with verified Vietnamese glyph coverage, more generous line height, normal title tracking and NFC normalization. English font rules remain unchanged. PDF prayer text is byte-for-byte unchanged. Font SIL OFL licenses are bundled and linked.

## Acknowledgment
AI-Assisted Creative Work

AI-assisted creative tools were used in developing selected historical illustrations and visual elements for this experience. These artistic representations are intended to support historical storytelling and devotional reflection.

The equivalent Vietnamese paragraph is included. Specific Higgsfield/GPT references are removed from the general acknowledgment. All pre-existing historical and attribution URLs remain present; photographer and license labels are preserved.

## Verification
- All five Luminous Mysteries selected in English and Vietnamese.
- Responsive browser checks at 390×844, 320×568, 844×390, and 1280×800.
- Measured 12px gap between portrait medallion region and reader; 8px landscape gap. Reader bounded above bottom navigation.
- Selected Eucharist retained through desktop-to-landscape resize and English-to-Vietnamese switch.
- Vietnamese source acknowledgment inspected in the existing Sources overlay.
- All six font files checked for upper/lower Vietnamese glyphs and requested sample phrases.
- Existing 59-bead, 20-mystery, daily-selection, translation-coverage and numerical forward/reverse Earth-reveal tests passed.
- Original content, Vietnamese prayers, prayer sequence, models and music files unchanged.

Limitations: cloud browser WebGL is unavailable; artwork layout was inspected using the site's existing fallback imagery. Real-device touch/pinch and GPU rendering remain unverified. No claim of physical-phone testing is made.
