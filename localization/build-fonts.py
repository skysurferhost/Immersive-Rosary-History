from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset
import json
root=Path(__file__).resolve().parents[1]
fonts=root/'dist/assets/fonts'
css=[]
regions={'ja-JP':('JP',0),'ko-KR':('KR',1),'zh-Hans':('SC',2),'zh-Hant-TW':('TC',3),'zh-Hant-HK':('HK',4)}
for lang,(tag,index) in regions.items():
 data=json.loads((root/'dist/locales'/f'{lang}.json').read_text())
 data.update(json.loads((root/'dist/locales/prayers'/f'{lang}.json').read_text()))
 text=''.join(data.values())+('零一二三四五六七八九十百' if lang.startswith('zh-') else '')+'繁體中文香港台灣简体中文한국어日本語0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz —·↗←→×✓▾'
 for kind in ['Sans','Serif']:
  font=TTFont(f'/usr/share/fonts/opentype/noto/Noto{kind}CJK-Regular.ttc',fontNumber=index)
  options=subset.Options();options.layout_features=['*'];options.name_IDs=['*'];options.name_legacy=True
  sub=subset.Subsetter(options=options);sub.populate(text=text);sub.subset(font)
  filename=f'noto-{kind.lower()}-{tag.lower()}.woff';font.flavor='woff';font.save(fonts/filename)
  css.append(f"@font-face{{font-family:'Rosary {tag} {kind}';font-weight:400;font-display:swap;src:url('assets/fonts/{filename}') format('woff')}}")
for family,path,file in [('Arrows','NotoSansSymbols','arrows'),('Symbols','NotoSansSymbols2','symbols'),('Global Sans','NotoSans','global-sans'),('Global Serif','NotoSerif','global-serif'),('Arabic','NotoNaskhArabic','arabic'),('Myanmar','NotoSansMyanmar','myanmar')]:
 for weight,style in ([(400,'Regular')] if family in ['Symbols','Arrows'] else [(400,'Regular'),(700,'Bold')]):
  font=TTFont(f'/usr/share/fonts/truetype/noto/{path}-{style}.ttf');font.flavor='woff';name=f'noto-{file}-{weight}.woff';font.save(fonts/name)
  css.append(f"@font-face{{font-family:'Rosary {family}';font-weight:{weight};font-display:swap;src:url('assets/fonts/{name}') format('woff')}}")
(root/'dist/multilingual-fonts.css').write_text('\n'.join(css)+'\n')
print('Built local regional CJK, Arabic, Myanmar, Latin/Cyrillic fonts.')
