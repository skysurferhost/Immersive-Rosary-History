import {languages,currentLanguage,setLanguage,installLanguage} from './i18n.js';
// Inline flags remain visible on platforms that render emoji as country codes.
const flag=id=>!['us','vn'].includes(id)?`<img src="assets/flags/${id}.png" width="21" height="14" alt="" aria-hidden="true">`:id==='vn'?'<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#da251d" d="M0 0h30v20H0z"/><path fill="#ff0" d="m15 3 1.6 5h5.2l-4.2 3 1.6 5-4.2-3-4.2 3 1.6-5-4.2-3h5.2z"/></svg>':'<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#fff" d="M0 0h30v20H0z"/><path stroke="#b22234" stroke-width="1.54" d="M0 .77h30M0 3.85h30M0 6.93h30M0 10h30M0 13.08h30M0 16.16h30M0 19.23h30"/><path fill="#3c3b6e" d="M0 0h13v10.77H0z"/><g fill="white">'+Array.from({length:9},(_,r)=>Array.from({length:r%2?5:6},(_,c)=>`<circle cx="${1.1+c*2.15+(r%2?1.07:0)}" cy="${.7+r*1.16}" r=".35"/>`).join('')).join('')+'</g></svg>';
let serial=0;
function createSelector(parent,before=null){const box=document.createElement('div');box.className='language-selector';box.dataset.languageSelector='';box.dataset.nativeScroll='';const id='language-options-'+(++serial);box.innerHTML=`<button class="language-toggle" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="${id}"></button><div class="language-menu" id="${id}" role="menu" hidden></div>`;parent.insertBefore(box,before);const button=box.querySelector('button'),menu=box.querySelector('[role=menu]');let pinned=false;
 function render(){button.removeAttribute('aria-busy');button.removeAttribute('title');const active=languages.find(l=>l.id===currentLanguage());button.innerHTML=flag(active.flag)+`<span class="language-name">${active.name}</span><span class="language-code">${active.code}</span><span aria-hidden="true">▾</span>`;button.setAttribute('aria-label',active.label+': '+active.name);menu.innerHTML=languages.map(l=>`<button type="button" role="menuitemradio" aria-checked="${l.id===active.id}" data-language="${l.id}" lang="${l.id}">${flag(l.flag)}<span>${l.name}</span><span class="language-check" aria-hidden="true">${l.id===active.id?'✓':''}</span></button>`).join('');menu.querySelectorAll('button').forEach(b=>b.onclick=async()=>{button.setAttribute('aria-busy','true');try{const changed=await setLanguage(b.dataset.language);if(changed){close();button.focus({preventScroll:true});}}catch(error){console.error(error);const active=languages.find(l=>l.id===currentLanguage());button.title=active.loadError;button.setAttribute('aria-label',active.loadError);open();}finally{button.removeAttribute('aria-busy');}});}
 let touchStart=null,dragged=false;
 menu.addEventListener('pointerdown',e=>{dragged=false;touchStart={x:e.clientX,y:e.clientY};},{passive:true});
 menu.addEventListener('pointermove',e=>{if(touchStart&&Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y)>8)dragged=true;},{passive:true});
 menu.addEventListener('pointercancel',()=>{dragged=true;touchStart=null;});
 menu.addEventListener('click',e=>{if(dragged&&e.detail){e.preventDefault();e.stopImmediatePropagation();}touchStart=null;},true);
 function open(){menu.hidden=false;button.setAttribute('aria-expanded','true');}
 function close(){menu.hidden=true;pinned=false;button.setAttribute('aria-expanded','false');}
 box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open();});box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!pinned&&!box.contains(document.activeElement))close();});
 button.onclick=()=>{if(pinned)close();else{pinned=true;open();}};
 box.addEventListener('focusout',e=>{if(!pinned&&!box.contains(e.relatedTarget))close();});
 document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))close();});
 box.addEventListener('keydown',e=>{const items=[...menu.querySelectorAll('button')],i=items.indexOf(document.activeElement);if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();button.focus({preventScroll:true});}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();pinned=true;open();let n=e.key==='Home'?0:e.key==='End'?items.length-1:i<0?(e.key==='ArrowUp'?items.length-1:0):(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[n]?.focus();}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopImmediatePropagation();close();button.focus({preventScroll:true});}},true);
 document.addEventListener('languagechange',()=>{render();close();});render();return box;
}
createSelector(document.querySelector('.utilities'),document.querySelector('#sound'));
// Modal dialogs make the header inert: the same compact selector remains available inside.
const modalSelector=createSelector(document.querySelector('#panel'),document.querySelector('#panel .close'));modalSelector.classList.add('language-in-panel');
installLanguage();
