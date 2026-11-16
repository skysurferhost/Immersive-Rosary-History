# Earth entrance and Rosary layout refinement

The final Earth previously became visible at progress > 15.5. Its parent followed a raw path parameter while the camera used eased travel, causing a sudden appearance and size surge.

The existing Earth now uses a deterministic scroll-progress reveal. Surface, clouds and atmosphere fade in at staggered intervals, with smooth endpoint derivatives. Scale increases from 52% and depth approaches from -18 to -7. The parent follows the same camera pose, eliminating the mismatched movement. Reverse scrolling evaluates exactly the same state. Cinematic idle rotation was removed so this transition does not advance independently of scrolling. Existing lighting, blue-ocean textures and golden path are retained. Destination pins remain hidden during the cinematic reveal and are restored for the active map. Clicking the cinematic Earth activates the map only at the reveal endpoint; explicit map navigation remains available.

Reduced motion retains the scroll-controlled layer fade while suppressing added scale, depth and rotation travel. Historical Development and shrine dataset logic is unchanged.

The Rosary heading's oversized glow came from a static-position button whose absolute pseudo-element anchored to the heading. Restored the prayer link's relative positioning, original desktop heading typography and spacing, and original controls baseline. The prayer link sits above Return to Timeline with a 12px gap. Only the prayer link glows; its exact destination remains https://www.sky-surfer.com/immersive-rosary. No Rosary geometry or prayer progression code changed.

## Verification

- validate-earth-reveal.mjs: 1,001 forward/reverse samples; monotonic layer fades and approach; interaction endpoint; reduced motion; material and marker restoration; continuous projected scale at 1280x800, 390x844, 844x390 and 320x568.
- Passed existing globe, daily prayer session, Rosary input, bead structure, precision and immersion validations; JavaScript syntax and whitespace checks passed.
- Live browser navigation verified progress 15 -> 16 -> 15, opacity 0 -> 1 -> 0 and interaction disabled -> enabled -> disabled.
- Browser layout checks verified desktop, portrait and landscape arrangements; final DOM check confirms button order, 12px gap, exact destination and no Return-button shadow.
- Limitation: this browser does not provide WebGL. Actual GPU-rendered Earth appearance, physical-phone touch gestures and device performance could not be visually certified. Responsive dimensions and transition mathematics are not a substitute for those device tests.
