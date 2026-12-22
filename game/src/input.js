// input.js — pointer and keyboard handling. Maps canvas coordinates to HUD buttons,
import { W,HUD_H,INV_Y } from './config.js';import { roomHit } from './room.js';
import {
 hudHit,inventoryHit,overlayHit,panelHit,panelDragStart,panelDragMove,panelDragEnd,
 keypadButtonRect,KEYPAD_KEYS,SAFE,
} from './panels.js';
import {
 handleHotspot,useItemOn,keypadPress,commitSafeNumber,turnSafe,setClockHand,setSafeDial,
} from './puzzles.js';import { selectItem } from './state.js';
export function attachInput(canvas,getState,handlers){
 let dragging=false;
 const toCanvas=(ev)=>{
  const r=canvas.getBoundingClientRect();const x=((ev.clientX-r.left) / r.width) * 1280;const y=((ev.clientY-r.top) / r.height) * 720;return { x,y };
 };
 const narrate=(state,result)=>{
  if(!result) return;handlers.onResult(result);
 };
 const hoverAt=(state,x,y)=>{
  if(!state.started) return null;
  if(state.flags.won||state.flags.lost||state.paused){
   const h=overlayHit(state,x,y);return h||null;
  }
  if(state.panel){
   const p=state.panel;
   if(p.kind==='keypad'){
    for(const row of KEYPAD_KEYS){
     for(const label of row){
      const b=keypadButtonRect(label);
      if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h) return `panel:key:${label}`;
     }
    }
   }else if(p.kind==='safe'&&!state.flags.safeOpen){
    const s=SAFE;if(Math.hypot(x-(s.cx-150),y-s.cy)<=28) return 'panel:safe:left';if(Math.hypot(x-(s.cx+150),y-s.cy)<=28) return 'panel:safe:right';if(x>=s.cx-88&&x<=s.cx+88&&y>=s.cy+168&&y<=s.cy+214) return 'panel:safe:turn';
   }
   return null;
  }
  const hh=hudHit(state,x,y);if(hh) return hh;
  if(y>=INV_Y){
   const slot=inventoryHit(state,x,y);
   if(slot&&slot.item) return `item:${slot.item}`;
   return null;
  }
  const rh=roomHit(state,x,y);
  if(rh){
   if(rh.startsWith('hs:')) return rh;return rh;
  }
  return null;
 };
 const onPointerMove=(ev)=>{
  const state=getState();const { x,y }=toCanvas(ev);
  if(dragging&&state.panel){
   const result=panelDragMove(state,x,y,setClockHand,setSafeDial);narrate(state,result);canvas.style.cursor='grabbing';return;
  }
  const h=hoverAt(state,x,y);state.hover=h;canvas.style.cursor=dragging ? 'grabbing' : h ? 'pointer' : 'default';
 };
 const onPointerDown=(ev)=>{
  if(ev.button!==undefined&&ev.button!==0) return;handlers.userGesture();const state=getState();const { x,y }=toCanvas(ev);
  if(!state.started){
   handlers.onStart();return;
  }
  if(state.flags.won||state.flags.lost||state.paused){
   const hit=overlayHit(state,x,y);if(hit==='win:again'||hit==='lose:retry') handlers.onRestart();else if(hit==='pause:resume') handlers.onTogglePause();return;
  }
  if(state.panel){
   const drag=panelDragStart(state,x,y);
   if(drag){
    dragging=true;canvas.style.cursor='grabbing';return;
   }
   const a=panelHit(state,x,y);if(!a) return;
   if(a.type==='close'){
    state.panel=null;state.hover=null;canvas.style.cursor='default';return;
   }
   if(a.type==='key') narrate(state,keypadPress(state,a.key));
   else if(a.type==='safeStep'){
    const sfx=turnSafe(state,a.delta);if(sfx) handlers.onResult({ message: null,sfx });
   }else if(a.type==='safeTurn') narrate(state,commitSafeNumber(state));return;
  }
  const hh=hudHit(state,x,y);
  if(hh==='hud:hint'){
   handlers.onHint();return;
  }
  if(hh==='hud:mute'){
   handlers.onToggleMute();return;
  }
  if(y>=INV_Y){
   const slot=inventoryHit(state,x,y);
   if(slot&&slot.item){
    selectItem(state,slot.item);handlers.onResult({ message: null,sfx: 'clink' });
   }
   return;
  }
  const rh=roomHit(state,x,y);if(!rh) return;
  if(rh==='arrow:left'){
   handlers.onWall(-1);return;
  }
  if(rh==='arrow:right'){
   handlers.onWall(1);return;
  }
  if(rh.startsWith('hs:')){
   const id=rh.slice(3);let result;
   if(state.selectedItem){
    result=useItemOn(state,state.selectedItem,id);state.selectedItem=null;
   }else {
    result=handleHotspot(state,id);
   }
   narrate(state,result);state.hover=hoverAt(state,x,y);
  }
 };
 const onPointerUp=()=>{
  if(!dragging) return;dragging=false;const state=getState();panelDragEnd(state);canvas.style.cursor=state.hover ? 'pointer' : 'default';
 };
 const onKeyDown=(ev)=>{
  handlers.userGesture();const state=getState();const k=ev.key;const lower=k.length===1 ? k.toLowerCase() : k;
  if(!state.started){
   if(k==='Enter'||k===' '){
    ev.preventDefault();handlers.onStart();
   }
   return;
  }
  if(state.panel){
   const p=state.panel;
   if(k==='Escape'){
    p.drag=null;state.panel=null;state.hover=null;return;
   }
   if(p.kind==='keypad'){
    if(/^[0-9]$/.test(k)){
     ev.preventDefault();narrate(state,keypadPress(state,k));return;
    }
    if(k==='Backspace'){
     ev.preventDefault();narrate(state,keypadPress(state,'CLR'));return;
    }
    if(k==='Enter'){
     ev.preventDefault();narrate(state,keypadPress(state,'OK'));return;
    }
   }
   if(p.kind==='safe'&&!state.flags.safeOpen){
    if(k==='ArrowLeft'||lower==='a'){
     ev.preventDefault();const sfx=turnSafe(state,-1);if(sfx) handlers.onResult({ message: null,sfx });return;
    }
    if(k==='ArrowRight'||lower==='d'){
     ev.preventDefault();const sfx=turnSafe(state,1);if(sfx) handlers.onResult({ message: null,sfx });return;
    }
    if(k==='Enter'||k===' '){
     ev.preventDefault();narrate(state,commitSafeNumber(state));return;
    }
   }
   return;
  }
  if(state.flags.won||state.flags.lost){
   if(lower==='r'||k==='Enter'||k===' '){
    ev.preventDefault();handlers.onRestart();
   }
   return;
  }
  if(k==='ArrowLeft'||lower==='a'){
   ev.preventDefault();if(!state.paused) handlers.onWall(-1);return;
  }
  if(k==='ArrowRight'||lower==='d'){
   ev.preventDefault();if(!state.paused) handlers.onWall(1);return;
  }
  if(lower==='h'){
   handlers.onHint();return;
  }
  if(lower==='p'){
   handlers.onTogglePause();return;
  }
  if(lower==='r'){
   handlers.onRestart();return;
  }
  if(lower==='m'){
   handlers.onToggleMute();return;
  }
  if(k==='Escape'){
   if(state.selectedItem) state.selectedItem=null;if(state.paused) handlers.onTogglePause();
  }
 };canvas.addEventListener('pointermove',onPointerMove);canvas.addEventListener('pointerdown',onPointerDown);window.addEventListener('pointerup',onPointerUp);
 canvas.addEventListener('pointerleave',()=>{
  const state=getState();if(!dragging) state.hover=null;
 });window.addEventListener('keydown',onKeyDown);canvas.addEventListener('contextmenu',(ev)=>ev.preventDefault());
}
