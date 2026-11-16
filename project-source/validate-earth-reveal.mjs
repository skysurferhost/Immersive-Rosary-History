import assert from 'node:assert/strict';
import * as THREE from './dist/three.module.js';
import {earthRevealState,createEarthReveal} from './dist/earth-reveal.js';
import {cameraPose} from './dist/timeline.js';
import {createGlobe} from './dist/models.js';
const T={...THREE,TextureLoader:class{load(){return new THREE.Texture();}}};
const points=Array.from({length:17},(_,i)=>new T.Vector3(Math.sin(i*.76)*14,Math.sin(i*1.09)*8,-i*31));
const curve=new T.CatmullRomCurve3(points,false,'catmullrom',.5);
for(const reduced of [false,true]){
 const samples=Array.from({length:1001},(_,i)=>earthRevealState(15+i/1000,reduced));
 for(let i=1;i<samples.length;i++)for(const field of ['surface','clouds','atmosphere','scale'])assert(samples[i][field]>=samples[i-1][field]);
 for(let i=1000;i>=0;i--)assert.deepEqual(earthRevealState(15+i/1000,reduced),samples[i]);
 assert.equal(earthRevealState(15.959,reduced).interactive,false);assert.equal(earthRevealState(15.96,reduced).interactive,true);
 assert.equal(samples[0].surface,0);assert.equal(samples.at(-1).surface,1);assert.equal(samples.at(-1).clouds,1);assert.equal(samples.at(-1).atmosphere,1);
 if(reduced){assert(samples.every(s=>s.scale===1&&s.depth===-7&&s.turn===0));}
}
for(const [w,h] of [[1280,800],[390,844],[844,390],[320,568]]){
 const mobile=w/h<.85;let previous=null;
 for(let i=0;i<=1000;i++){
  const p=15+i/1000,s=earthRevealState(p),pose=cameraPose(T,curve,p,mobile,w/h);
  const root=pose.look.clone().add(new T.Vector3(0,mobile?-2.3:0,2));
  const center=root.clone().add(new T.Vector3(mobile?-.7:5.2,mobile?5.9:2,s.depth));
  const distance=center.distanceTo(pose.position),radius=3*(mobile?1.1:1.5)*s.scale;
  assert(distance>radius+10,'camera never intersects Earth');
  const projected=radius/distance;
  if(previous!==null){assert(Math.abs(projected-previous)<.002,'no apparent-size discontinuity');assert(projected+1e-6>=previous,'Earth approaches steadily');}
  previous=projected;
 }
}
const globe=createGlobe(T,[{id:'test',name:'Test',lat:0,lon:0}]),reveal=createEarthReveal(globe);
const before=globe.group.children.map(m=>m.visible);
reveal.update(15.5);assert(globe.earth.material.opacity>0&&globe.earth.material.opacity<1);assert.equal(globe.markers[0].visible,false);assert(globe.atmosphere.material.uniforms.reveal.value<1);
reveal.update(15);assert.equal(globe.earth.material.opacity,0);reveal.update(16);assert.equal(globe.clouds.material.opacity,.4);
reveal.restore();assert.equal(globe.earth.material.opacity,1);assert.equal(globe.earth.material.transparent,false);assert.equal(globe.earth.material.depthWrite,true);assert.equal(globe.atmosphere.material.uniforms.reveal.value,1);assert.deepEqual(globe.group.children.map(m=>m.visible),before);
console.log('PASS: 1001 forward/reverse samples; smooth surface/cloud/atmosphere reveal; endpoint-only interaction; reduced-motion fade; four aspect ratios without size jumps or camera collisions; exact interactive-map material/pin restoration.');
