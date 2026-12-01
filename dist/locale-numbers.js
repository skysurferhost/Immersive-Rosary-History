// Numbering follows the supplied How to Pray the Rosary PDFs. This module
// formats display text only; sequence indices, values, links and saved state stay numeric.
const digitSets={'ar-LB':'٠١٢٣٤٥٦٧٨٩','my-MM':'၀၁၂၃၄၅၆၇၈၉'};
const chineseLocales=new Set(['zh-Hant-HK','zh-Hant-TW','zh-Hans']);
export function chineseCount(value){
 const n=Number(value),digits='零一二三四五六七八九';
 if(!Number.isInteger(n)||n<0||n>999)return String(value);
 if(n<10)return digits[n];
 if(n<100)return (n<20?'':digits[Math.floor(n/10)])+'十'+(n%10?digits[n%10]:'');
 return digits[Math.floor(n/100)]+'百'+(n%100?(n%100<10?'零'+digits[n%10]:n%100<20?'一'+chineseCount(n%100):chineseCount(n%100)):'');
}
function countedText(source){
 return /^\s*\d+\s*\/\s*\d+\s*$/.test(source)
  || /^\s*\d+\.\s+/.test(source)
  || /^(?:Stage \d+|Conclusion · Prayer |Decade \d+|(?:Introductory )?Hail Mary \d+ of |CHAPTER \d+|\d+ of \d+ destinations)/.test(source.trim());
}
export function localizeNumbers(text,locale,source=text){
 const digits=digitSets[locale];
 if(digits){
  // Preserve literal URLs, identifiers (e.g. 3D), and licence/version labels.
  const protectedText=/(https?:\/\/[^\s<>]+|www\.[^\s<>]+|CC\s+BY(?:-[A-Z]+)*\s+\d+(?:\.\d+)?|[A-Za-z]+[\w.-]*\d[\w.-]*|\d+[A-Za-z][\w.-]*)/g;
  return text.split(protectedText).map((part,i)=>i%2?part:part.replace(/[0-9٠-٩၀-၉]+(?:\s*[/：:–—-]\s*[0-9٠-٩၀-၉]+)*/g,number=>{
   const localized=number.replace(/\d/g,d=>digits[Number(d)]);
   return locale==='ar-LB'?'\u2066'+localized.replace(/([/：:–—-])/g,'\u200E$1\u200E')+'\u2069':localized;
  })).join('');
 }
 // Chinese PDFs number prayer stages and mysteries with 一、二…二十二,
 // but use 0–9 for Scripture references. Never convert references or dates globally.
 if(chineseLocales.has(locale)&&countedText(source))return text.replace(/\d+/g,chineseCount).replace(/^(\s*[零一二三四五六七八九十百]+)\.\s*/, '$1、');
 return text;
}
