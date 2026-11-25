# The Rosary Through Time — multilingual update status

This revision adds a 15-option language menu to the existing English/Vietnamese Three.js site.

**Implemented:** Native-name language choices and flags; 13 added locales for core controls, historical chapter titles, countries/regions, 20 mystery titles (except Burmese, which requires verified transcription), and language-specific prayers from 11 additional PDF sources. All 15 source PDFs are available in `assets/prayer-references/` and linked from the Rosary panel. Arabic text direction is handled in visitor-facing text panels.

**Not yet complete:** The 13 new languages still show English for many long chapter paragraphs, mystery meditations, globe descriptions, prayer intentions and source notes. Burmese and Lebanese Arabic prayer text fell back to English because their supplied PDFs' extracted text is not reliable. The original language PDFs remain available for those prayer texts. Several PDF-derived prayers in other languages require human Catholic-language proofreading (including Korean spacing and Japanese extraction).

See `project-source/MULTILINGUAL-IMPLEMENTATION.md` in the full project ZIP for the detailed review report. No existing Three.js scene, prayer model, or music file was edited. The build has been checked for JS syntax and asset presence but not verified in a live mobile browser.

## Publish to GitHub Pages

Extract the GitHub-ready ZIP and copy its **contents**, including `index.html` and `assets/`, to your existing GitHub Pages repository root. Set Settings → Pages → Deploy from branch → main → /(root).

**Do not represent the 13 additional language versions as fully translated yet.**
