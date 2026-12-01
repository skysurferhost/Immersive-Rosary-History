# Locally hosted multilingual fonts

Noto Sans/Serif CJK regional faces (JP, KR, SC, TC, HK), Noto Naskh Arabic, Noto Sans Myanmar, Noto Sans/Serif and Noto Sans Symbols/ Symbols 2 are bundled as WOFF. Sources are the installed Debian Noto font packages. Noto is licensed under SIL Open Font License 1.1; retained license texts are in dist/assets/fonts/notosans-OFL.txt and notoserif-OFL.txt.

CJK font subsets include the actual dictionary and prayer glyphs with shaping features retained. Arabic and Myanmar retain complete shaping tables. Browser fonts are loaded locally; the site has no external translation service. Run localization/build-fonts.py after introducing new CJK characters. English and Vietnamese retain their existing font stacks.
