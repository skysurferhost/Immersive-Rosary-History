import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {prayers} from '../dist/content.js';
import {languages} from '../dist/locale-catalog.js';
const input=process.argv[2];if(!input)throw Error('Pass the reviewed dictionary directory.');
await mkdir(new URL('../dist/locales/prayers/',import.meta.url),{recursive:true});
const prayerKeys=new Set(Object.values(prayers));
for(const {id} of languages.filter(l=>!['en-US','vi-VN'].includes(l.id))){
 const source=JSON.parse(await readFile(resolve(input,id+'.json'),'utf8'));
 const ui={},prayer={};for(const [key,value] of Object.entries(source))(prayerKeys.has(key)?prayer:ui)[key]=value.normalize('NFC');
 await writeFile(new URL('../dist/locales/'+id+'.json',import.meta.url),JSON.stringify(ui,null,2)+'\n');
 await writeFile(new URL('../dist/locales/prayers/'+id+'.json',import.meta.url),JSON.stringify(prayer,null,2)+'\n');
 console.log(id+': '+Object.keys(ui).length+' interface/content entries; '+Object.keys(prayer).length+' prayer texts');
}
