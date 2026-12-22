// main.js — boots the canvas, wires input to the puzzle logic and the procedural audio,
import { W,H,SHOTS } from './config.js';
import {
 createState,restartState,objectiveFor,freeHintsLeft,activeToast,toast,
 takeHint,tick,advanceDoor,selectItem,
} from './state.js';import { drawRoom } from './room.js';
import {
 drawHUD,drawInventory,drawToast,drawPanel,drawOverlays,
} from './panels.js';import { attachInput } from './input.js';import { buildShotState } from './shots.js';import * as audio from './audio.js';const canvas=document.getElementById('game');const ctx=canvas.getContext('2d',{ alpha: false });
const overlay=document.getElementById('start');const dpr=Math.min(window.devicePixelRatio||1,1.5);canvas.width=Math.round(W * dpr);canvas.height=Math.round(H * dpr);const params=new URLSearchParams(window.location.search);
const shotName=params.get('shot');let state=shotName&&SHOTS.includes(shotName) ? buildShotState(shotName) : createState();let wasWon=false;let wasLost=false;
function syncOverlay(){
 if(!overlay) return;overlay.hidden=state.started||!!state.shot;
}
function narrate(s,result){
 if(!result) return;if(result.sfx&&!s.shot) audio.sfx(result.sfx);
 if(result.message){
  const stale=!s.toast||s.time>=s.toast.until||s.toast.text!==result.message;
  if(stale){
   const dur=Math.min(8.5,Math.max(4.2,result.message.length / 24));toast(s,result.message,dur);
  }
 }
}
function startGame(){
 if(state.started) return;state.started=true;syncOverlay();audio.unlockAudio();audio.setEnabled(state.soundOn&&!state.muted);audio.startRain();audio.sfx('clink');
 toast(state,'The workshop door locks behind you. Ten minutes until the night watch returns.',7);
}
function restartGame(){
 const prev=state;state=restartState(prev);wasWon=false;wasLost=false;syncOverlay();
 if(!state.shot){
  audio.unlockAudio();audio.setEnabled(state.soundOn&&!state.muted);audio.startRain();audio.sfx('slide');
 }
 toast(state,'A fresh night. Ten minutes on the clock.',4.5);
}
const handlers={
 userGesture(){
  if(state.shot) return;audio.unlockAudio();audio.setEnabled(state.soundOn&&!state.muted);
 },
 onStart(){
  startGame();
 },
 onRestart(){
  restartGame();
 },
 onResult(result){
  narrate(state,result);
 },
 onWall(dir){
  if(state.panel||state.paused||state.flags.won||state.flags.lost) return;state.wall=(state.wall+dir+3) % 3;state.hover=null;state.selectedItem=state.selectedItem||null;if(!state.shot) audio.sfx('tick');
 },
 onHint(){
  if(state.paused||state.flags.won||state.flags.lost) return;const h=takeHint(state);if(!state.shot) audio.sfx('hint');
  if(h.id===null){
   toast(state,h.text,5);
  }else {
   const cost=state.hintsUsed > 3 ? '  (−150 pts)' : '';toast(state,'Hint: '+h.text+cost,9);
  }
 },
 onToggleMute(){
  state.muted=!state.muted;
  if(!state.shot){
   audio.unlockAudio();audio.setMuted(state.muted);
  }
  toast(state,state.muted ? 'Sound muted.' : 'Sound on.',2.2);
 },
 onTogglePause(){
  if(state.flags.won||state.flags.lost) return;state.paused=!state.paused;if(state.paused&&state.panel) state.panel=null;state.hover=null;
 },
};attachInput(canvas,()=>state,handlers);
if(overlay){
 overlay.addEventListener('click',()=>{
  handlers.userGesture();startGame();
 });
}
syncOverlay();
function update(dt){
 const s=state;if(s.paused) return;const lostNow=tick(s,dt);
 if(lostNow){
  wasLost=true;s.panel=null;
  if(!s.shot){
   audio.stopRain();audio.sfx('lose');
  }
 }
 advanceDoor(s,dt);
 if(s.flags.won&&!wasWon){
  wasWon=true;s.panel=null;s.toast=null;
  if(!s.shot){
   audio.stopRain();audio.sfx('win');
  }
 }
 if(!s.flags.won) wasWon=false;if(!s.flags.lost) wasLost=false;
 if(!s.shot){
  audio.ambientTick(dt,s.started&&!s.paused&&!s.flags.won&&!s.flags.lost);
 }
}
function render(){
 const s=state;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);drawRoom(ctx,s);if(s.panel) drawPanel(ctx,s);drawOverlays(ctx,s);drawHUD(ctx,s,objectiveFor(s),freeHintsLeft(s),s.hintsUsed);drawInventory(ctx,s);
 drawToast(ctx,s,activeToast(s));
}
let last=performance.now();
function frame(now){
 const dt=Math.min(0.05,Math.max(0,(now-last) / 1000));last=now;state.time += dt;update(dt);render();requestAnimationFrame(frame);
}
render();requestAnimationFrame(frame);
window.__vault={
 get state(){
  return state;
 },
 start: startGame,
 restart: restartGame,
};
