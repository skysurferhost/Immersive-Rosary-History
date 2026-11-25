import viExtra from './vi-extra.js';
import viUI from './vi-ui.js';
import viContent from './vi-content.js';
import viPlaces from './vi-places.js';
import viSources from './vi-sources.js';
import {localeDictionary,localeMeta} from './locale-data.js';

export const languages=[
 {id:'en',name:'English',code:'EN',flag:'us'},
 {id:'vi',name:'Tiếng Việt',code:'VI',flag:'vn'},
 ...Object.entries(localeMeta).map(([id,m])=>({id,name:m.name,code:id.startsWith('zh-')?id.split('-').pop():id.split('-')[0].toUpperCase(),flag:m.flag.toLowerCase()}))
];
const normalize=s=>String(s).normalize('NFC').replace(/\s+/g,' ').trim();
const localeMaps=new Map();
const vietnamese={...viUI,...viContent,...viPlaces,...viSources,...viExtra};
function add(id,data){const map=new Map();for(const [source,value] of Object.entries(data)){
 if(typeof value!=='string'||!source.trim()||!value.trim())continue;
 map.set(normalize(source),value.normalize('NFC'));
 if(/[a-z]/.test(source)&&source.toUpperCase()!==source)map.set(normalize(source.toUpperCase()),value.toUpperCase().normalize('NFC'));
}localeMaps.set(id,map);}
add('vi',vietnamese);
for(const [id,d] of Object.entries(localeDictionary))add(id,d);
const fragmentPatterns=new Map();
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function getFragments(id){if(fragmentPatterns.has(id))return fragmentPatterns.get(id);const map=localeMaps.get(id);if(!map)return null;
 const keys=[...map.keys()].filter(k=>k.length>1&&k.length<145).sort((a,b)=>b.length-a.length);
 const compiled=keys.length?new RegExp('(?<![\\p{L}])('+keys.map(escape).join('|')+')(?![\\p{L}])','gu'):null;
 fragmentPatterns.set(id,compiled);return compiled;}
let language='en';try{const saved=localStorage.getItem('rosary-language');if(languages.some(l=>l.id===saved))language=saved;}catch{}
export const currentLanguage=()=>language;
export const exactTranslation=s=>localeMaps.get(language)?.get(normalize(s));
export function translate(s){if(language==='en')return s;const map=localeMaps.get(language);if(!map)return s;
 const n=normalize(s),exact=map.get(n);if(exact!==undefined)return s.replace(s.trim(),exact);
 const re=getFragments(language);return re?s.replace(re,m=>map.get(m)||m):s;}
const records=new WeakMap(),attributes=new WeakMap();
const skip=el=>el?.closest('script,style,code,pre,[data-language-selector],.photo-attribution,[id^="photo-"] a,[data-no-translate]');
function textNode(node){if(!node.parentElement||skip(node.parentElement)||!node.data.trim())return;
 let item=records.get(node);if(!item||node.data!==item.rendered)item={source:node.data,rendered:node.data};
 item.rendered=translate(item.source);if(node.data!==item.rendered)node.data=item.rendered;records.set(node,item);}
function element(el){if(skip(el))return;if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.textContent);
 let record=attributes.get(el)||{};for(const key of ['aria-label','title','placeholder','alt']){if(!el.hasAttribute(key))continue;const value=el.getAttribute(key);let item=record[key];if(!item||value!==item.rendered)item={source:value};item.rendered=translate(item.source);if(item.rendered!==value)el.setAttribute(key,item.rendered);record[key]=item;}attributes.set(el,record);}
function localize(root){if(root.nodeType===3){textNode(root);return;}if(root.nodeType!==1)return;element(root);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);while(walker.nextNode())walker.currentNode.nodeType===3?textNode(walker.currentNode):element(walker.currentNode);}
let observer=null;
export function refreshLanguage(){observer?.disconnect();localize(document.body);document.documentElement.lang=language;
 document.documentElement.dataset.rosaryLocale=language;
 document.documentElement.dir='ltr'; // Arabic direction is scoped to text panels, never the Three.js canvas.
 document.title=translate('The Rosary Through Time');
 observer?.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});}
export function setLanguage(next){if(!languages.some(l=>l.id===next)||language===next)return;language=next;
 try{localStorage.setItem('rosary-language',next);}catch{}refreshLanguage();document.dispatchEvent(new CustomEvent('languagechange',{detail:{language}}));}
export function installLanguage(){refreshLanguage();observer=new MutationObserver(changes=>{observer.disconnect();for(const change of changes){if(change.type==='childList')for(const node of change.addedNodes)localize(node);else if(change.type==='characterData')textNode(change.target);else element(change.target);}observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});});refreshLanguage();}
export {localeMeta};
