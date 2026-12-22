// shots.js — deterministic ?shot=cover|clock|vault|escape scenes. Each builds a fresh
import { createState } from './state.js';import { WALLS } from './config.js';
export function buildShotState(name){
 const s=createState();s.started=true;s.frozen=true;s.shot=name;s.soundOn=false;s.selectedItem=null;s.hover=null;const f=s.flags;
 if(name==='cover'){
  s.wall=WALLS.indexOf('workshop');s.timeLeft=462;s.inventory=['screwdriver','brassKey'];s.clockHour=12;s.clockMinute=0;f.drawerOpen=true;f.ventOpen=true;s.time=0.57;return s;
 }
 if(name==='clock'){
  s.wall=WALLS.indexOf('workshop');s.timeLeft=431;s.inventory=['screwdriver','brassKey','uvTorch','gear'];s.clockHour=7;s.clockMinute=25;f.drawerOpen=true;f.ventOpen=true;f.cabinetOpen=true;f.clockSolved=true;
  s.panel={ kind: 'clock',hour: 7,minute: 25,drag: null,compartment: true };s.toast={ text: 'A hidden compartment clicks open!',until: 99999 };s.time=0.4;return s;
 }
 if(name==='vault'){
  s.wall=WALLS.indexOf('vault');s.timeLeft=343;s.inventory=['screwdriver','brassKey','uvTorch','gear'];s.clockHour=7;s.clockMinute=25;f.drawerOpen=true;f.ventOpen=true;f.cabinetOpen=true;f.clockSolved=true;f.fuseIn=true;
  f.keypadPowered=true;f.codeKnown=true;s.panel={ kind: 'keypad',entered: [4,1] };s.toast={ text: 'The keypad hums, its digits lit faint green.',until: 99999 };s.time=0.3;return s;
 }
 if(name==='escape'){
  s.wall=WALLS.indexOf('vault');s.timeLeft=402;s.inventory=['screwdriver','brassKey','uvTorch'];s.clockHour=7;s.clockMinute=25;f.drawerOpen=true;f.ventOpen=true;f.cabinetOpen=true;f.clockSolved=true;f.fuseIn=true;f.keypadPowered=true;
  f.codeKnown=true;f.codeEntered=true;f.gearFitted=true;f.safeOpen=true;f.booksRead=true;f.doorOpen=true;f.won=true;f.lost=false;s.doorAnim=1;s.wheelAngle=Math.PI * 0.75;s.hintsUsed=0;s.panel=null;s.toast=null;s.time=0.6;return s;
 }
 return s;
}
