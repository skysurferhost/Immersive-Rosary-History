/** Pure scroll state: no clock, timers, or accumulated animation state. */
const ease=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*t*(t*(t*6-15)+10);};
export function earthRevealState(progress,reduced=false){
 const travel=ease(progress,15.10,15.96);
 return {
  surface:ease(progress,15.10,15.86),
  clouds:ease(progress,15.22,15.94),
  atmosphere:ease(progress,15.30,15.96),
  scale:reduced?1:.52+.48*travel,
  depth:reduced?-7:-18+11*travel,
  turn:reduced?0:-.08*(1-travel),
  interactive:progress>=15.96
 };
}
export function createEarthReveal(globe){
 const surface=globe.earth.material,clouds=globe.clouds.material;
 const original={opacity:surface.opacity,transparent:surface.transparent,depthWrite:surface.depthWrite,cloudOpacity:clouds.opacity};
 const markers=globe.markers.flatMap(m=>[m,...(m.userData.accents||[])]);
 let visibility=null;
 return {
  update(progress,reduced=false){
   const state=earthRevealState(progress,reduced);
   if(!visibility){visibility=markers.map(m=>m.visible);surface.transparent=true;surface.depthWrite=false;surface.needsUpdate=true;}
   surface.opacity=original.opacity*state.surface;
   clouds.opacity=original.cloudOpacity*state.clouds;
   globe.atmosphere.material.uniforms.reveal.value=state.atmosphere;
   // Destination pins belong to the active map; the cinematic Earth is quiet.
   markers.forEach(m=>m.visible=false);
   return state;
  },
  restore(){
   if(!visibility)return;
   surface.opacity=original.opacity;surface.transparent=original.transparent;surface.depthWrite=original.depthWrite;surface.needsUpdate=true;
   clouds.opacity=original.cloudOpacity;globe.atmosphere.material.uniforms.reveal.value=1;
   markers.forEach((m,i)=>m.visible=visibility[i]);visibility=null;
  }
 };
}
