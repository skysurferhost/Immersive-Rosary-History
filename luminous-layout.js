/** Keep phone artwork and text in a single ordered layout, without recreating either. */
export function createLuminousLayout(chapter,medallions){
 const anchor=document.createComment('chapter-layout-anchor');chapter.before(anchor);
 const shell=document.createElement('section');shell.id='luminous-mobile';shell.hidden=true;document.body.append(shell);
 const compact=matchMedia('(max-width:900px), (max-height:520px)');let placed=false;
 return active=>{const needed=active&&compact.matches;if(needed!==placed){placed=needed;if(needed){shell.append(medallions,chapter);chapter.dataset.nativeScroll='';}else{anchor.after(chapter);document.body.append(medallions);delete chapter.dataset.nativeScroll;}shell.hidden=!needed;}return needed;};
}
