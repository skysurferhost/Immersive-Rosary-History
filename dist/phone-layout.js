// Measure the content and both fixed bars instead of assuming one phone height.
const phone=matchMedia('(max-width:600px),(max-width:1000px) and (max-height:520px)');
const intro=document.querySelector('#intro'),header=document.querySelector('header'),nav=header.querySelector('nav');
let pending=false;
function layout(){
 pending=false;
 if(!phone.matches||document.body.dataset.mode!=='journey'||intro.hidden)return;
 const top=header.getBoundingClientRect().bottom+16;
 const bottom=nav.getBoundingClientRect().top-20;
 const room=Math.max(0,bottom-top);
 intro.style.setProperty('--intro-room',room+'px');
 const height=intro.scrollHeight;
 const preferred=innerHeight<=520?top:innerHeight*.46;
 intro.style.setProperty('--intro-top',Math.max(top,Math.min(preferred,bottom-height))+'px');
 intro.dataset.overflow=String(height>room+1);
 intro.toggleAttribute('data-native-scroll',height>room+1);
}
const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(layout);}};
new ResizeObserver(schedule).observe(intro);
new ResizeObserver(schedule).observe(header);
new ResizeObserver(schedule).observe(nav);
new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-mode','data-chapter']});
window.addEventListener('resize',schedule);
window.visualViewport?.addEventListener('resize',schedule);
document.fonts.ready.then(schedule);
schedule();
