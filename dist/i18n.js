import extra from './vi-extra.js';
import ui from './vi-ui.js';
import content from './vi-content.js';
import places from './vi-places.js';
import sources from './vi-sources.js';
import {localizeNumbers} from './locale-numbers.js';
import {localeExtra} from './locale-extra.js';
import {languages,canonicalLanguage} from './locale-catalog.js';
export {languages};
const normalize=s=>String(s).normalize('NFC').replace(/\s+/g,' ').trim();
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const catalog=new Map(),pending=new Map();
function compile(dict){
 const translations=new Map();
 for(const [key,value] of Object.entries(dict)){
  if(typeof value!=='string'||!value.trim())throw new Error('Empty translation: '+key);
  translations.set(normalize(key),value.normalize('NFC'));
  if(/[a-z]/.test(key))translations.set(normalize(key.toUpperCase()),value.normalize('NFC').toUpperCase());
 }
 const fragments=[...translations.keys()].filter(k=>k.length>1).sort((a,b)=>b.length-a.length);
 const pattern=new RegExp('(?<![\\p{L}])('+fragments.map(escape).join('|')+')(?![\\p{L}])','gu');
 return {translations,pattern};
}
catalog.set('vi-VN',compile({...ui,...content,...places,...sources,...extra,...localeExtra['vi-VN']}));
export async function loadLocale(id,loader=async url=>{const r=await fetch(url);if(!r.ok)throw new Error('Language unavailable: '+id);return r.json();}){
 id=canonicalLanguage(id);
 if(!languages.some(l=>l.id===id))throw new Error('Unknown language');
 if(id==='en-US'||catalog.has(id))return;
 if(!pending.has(id))pending.set(id,(async()=>{const [dict,prayers]=await Promise.all([loader(new URL('./locales/'+id+'.json',import.meta.url)),loader(new URL('./locales/prayers/'+id+'.json',import.meta.url))]);catalog.set(id,compile({...dict,...prayers,...localeExtra[id]}));})().finally(()=>pending.delete(id)));
 await pending.get(id);
}
let language='en-US',savedLanguage='en-US',request=0;
try{const saved=canonicalLanguage(localStorage.getItem('rosary-language'));if(languages.some(l=>l.id===saved))savedLanguage=saved;}catch{}
export const currentLanguage=()=>language;
// Explicit locale also permits source-content audits without changing application state.
export const exactTranslation=(s,id='vi-VN')=>catalog.get(canonicalLanguage(id))?.translations.get(normalize(s));
function translatedText(s){
 if(language==='en-US')return s;
 const bundle=catalog.get(language);if(!bundle)return s;
 const exact=bundle.translations.get(normalize(s));
 if(exact!==undefined)return s.replace(s.trim(),exact);
 return s.replace(bundle.pattern,m=>bundle.translations.get(m)||m);
}
export function translate(s){return localizeNumbers(translatedText(s),language,s);}
const records=new WeakMap(),attributes=new WeakMap();
const skip=el=>el?.closest('script,style,code,pre,[data-language-selector],.photo-attribution,[id^="photo-"] a,[data-no-translate]');
function textNode(node){if(!node.parentElement||skip(node.parentElement)||!node.data.trim())return;let record=records.get(node);if(!record||node.data!==record.rendered)record={source:node.data,rendered:node.data};record.rendered=translate(record.source);if(node.data!==record.rendered)node.data=record.rendered;records.set(node,record);}
function element(el){if(skip(el))return;if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.textContent);let record=attributes.get(el)||{};for(const key of ['aria-label','title','placeholder','alt']){if(!el.hasAttribute(key))continue;const value=el.getAttribute(key);let item=record[key];if(!item||value!==item.rendered)item={source:value};item.rendered=translate(item.source);if(item.rendered!==value)el.setAttribute(key,item.rendered);record[key]=item;}attributes.set(el,record);}
function localize(root){if(root.nodeType===3){textNode(root);return;}if(root.nodeType!==1)return;element(root);const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);while(walker.nextNode()){const node=walker.currentNode;node.nodeType===3?textNode(node):element(node);}}
let observer;
const observation={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']};
export function refreshLanguage(){
 if(typeof document==='undefined')return;
 observer?.disconnect();localize(document.body);
 document.documentElement.lang=language;
 // Text direction is scoped in CSS; camera geometry and navigation order stay unchanged.
 document.documentElement.dataset.textDirection=languages.find(l=>l.id===language)?.direction||'ltr';
 document.title=translate('The Rosary Through Time');
 observer?.observe(document.body,observation);
}
export async function setLanguage(next){
 next=canonicalLanguage(next);if(!languages.some(l=>l.id===next))return false;
 const ticket=++request;
 if(language===next)return true;
 await loadLocale(next);if(ticket!==request)return false;
 language=next;
 try{localStorage.setItem('rosary-language',next);}catch{}
 refreshLanguage();
 if(typeof document!=='undefined')document.dispatchEvent(new CustomEvent('languagechange',{detail:{language}}));
 return true;
}
export async function installLanguage(){
 if(observer)return;
 observer=new MutationObserver(changes=>{
  observer.disconnect();
  for(const change of changes){if(change.type==='childList')for(const node of change.addedNodes)localize(node);else if(change.type==='characterData')textNode(change.target);else element(change.target);}
  observer.observe(document.body,observation);
 });
 refreshLanguage();
 try{await setLanguage(savedLanguage);}catch(error){console.error('Could not restore selected language',error);}
}
