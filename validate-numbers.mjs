import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {localizeNumbers as fmt,chineseCount} from './dist/locale-numbers.js';
import {loadLocale,setLanguage,translate} from './dist/i18n.js';
import {languages} from './dist/locale-catalog.js';
import {mysteries} from './dist/content.js';
const plain=s=>s.replace(/[\u200E\u2066-\u2069]/g,'');
const ascii=s=>plain(s).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-0x660).replace(/[၀-၉]/g,d=>d.charCodeAt(0)-0x1040);
for(const [n,v] of [[0,'零'],[8,'八'],[10,'十'],[12,'十二'],[22,'二十二'],[59,'五十九'],[75,'七十五'],[100,'一百'],[101,'一百零一'],[110,'一百一十'],[150,'一百五十']])assert.equal(chineseCount(n),v);
for(const locale of languages){
 await loadLocale(locale.id,async url=>JSON.parse(await readFile(url,'utf8')));await setLanguage(locale.id);
 const counter=translate('Stage 12 / 22 · Prayer 59 / 75');
 if(locale.id.startsWith('zh-')){
  for(const n of ['十二','二十二','五十九','七十五'])assert.ok(counter.includes(n),locale.id+n);
  assert.equal(translate('01 / 17'),'一 / 十七');
  assert.ok(translate('1. The Annunciation').startsWith('一、'));
  assert.ok(translate('Hail Mary 8 of 10').includes('八'));
 }else{
  assert.deepEqual(ascii(counter).match(/\d+/g),['12','22','59','75']);
  if(['ar-LB','my-MM'].includes(locale.id))assert.ok(!/[0-9]/.test(counter));
 }
 for(const m of Object.values(mysteries).flat()){
  const ref=m.scripture||m.reference;
  assert.deepEqual(ascii(fmt(ref,locale.id)).match(/\d+/g),ref.match(/\d+/g),`${locale.id} ${m.title}: reference value`);
 }
 for(const id of ['https://example.org/2002/10/file-1.html','CC BY-SA 3.0','3D'])assert.equal(fmt(id,locale.id),id);
}
assert.equal(plain(fmt('Luke 1:46–55','ar-LB')),'Luke ١:٤٦–٥٥');
assert.equal(fmt('Luke 1:46–55','my-MM'),'Luke ၁:၄၆–၅၅');
assert.ok(fmt('2 / 75','ar-LB').includes('٢ \u200E/\u200E ٧٥'),'Arabic separators have left-to-right anchors');
await setLanguage('en-US');assert.equal(translate('Stage 12 / 22 · Prayer 59 / 75'),'Stage 12 / 22 · Prayer 59 / 75');
console.log('PASS: all 15 locales; count values; all 20 Scripture references; Arabic bidi anchors; preserved URLs/identifiers; English restoration.');
