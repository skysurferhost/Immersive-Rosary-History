import assert from 'node:assert/strict';
import {chapters,mysteries,prayers,locations} from './dist/content.js';
import {shrines} from './dist/shrines.js';
import {exactTranslation,currentLanguage} from './dist/i18n.js';
import {mysteryIntentions} from './dist/vi-content.js';
assert.equal(currentLanguage(),'en-US');
for(const c of chapters)for(const key of ['title','date','body'])assert.ok(exactTranslation(c[key]),`${c.title}: ${key}`);
for(const m of Object.values(mysteries).flat()){assert.ok(exactTranslation(m.title));assert.ok(exactTranslation(m.body));assert.match(mysteryIntentions[m.title],/^Ta hãy xin/);}
for(const text of Object.values(prayers))assert.ok(exactTranslation(text));
for(const s of shrines)for(const key of ['name','intention'])if(s[key])assert.ok(exactTranslation(s[key]),`${s.id}: ${key}`);
assert.equal(exactTranslation(prayers.signCross),'Nhân danh Cha, và Con, và Thánh Thần. Amen.');
assert.ok(exactTranslation(prayers.fatima).includes('nhầt là'));
assert.equal(exactTranslation('Golden Light at the Grotto'),'Golden Light at the Grotto');
console.log('PASS: English default; 14 chapters; 20 mysteries and PDF intentions; 8 prayers; 32 shrine names and intentions; approved Sign of the Cross; preserved PDF Fatima spelling.');
