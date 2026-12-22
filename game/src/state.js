// state.js — the game's save-free state and the pure rules that change it.
import { ITEMS,HINT_STEPS,WALLS,CLOCK_TARGET } from './config.js';export const START_TIME=600;export const FREE_HINTS=3;export const HINT_PENALTY=150;
export function createState(){
 return {
  started: false,
  paused: false,
  soundOn: true,
  muted: false,
  wall: 0,
  timeLeft: START_TIME,
  time: 0,
  inventory: [],
  selectedItem: null,
  flags: {
   drawerOpen: false,
   ventOpen: false,
   cabinetOpen: false,
   clockSolved: false,
   fuseIn: false,
   keypadPowered: false,
   codeKnown: false,
   codeEntered: false,
   gearFitted: false,
   safeOpen: false,
   safeStep: 0,
   booksRead: false,
   doorOpen: false,
   won: false,
   lost: false,
  },
  hintsUsed: 0,
  hintStage: 0,
  panel: null,
  toast: null,
  hover: null,
  clockHour: 12,
  clockMinute: 0,
  doorAnim: 0,
  wheelAngle: 0,
  shot: null,
  frozen: false,
  flashUntil: 0,
  pressedKey: null,
  shakeUntil: 0,
 };
}
export function hasItem(state,id){
 return state.inventory.includes(id);
}
export function addItem(state,id){
 if(!ITEMS[id]||state.inventory.includes(id)) return false;if(state.inventory.length>=5) return false;state.inventory.push(id);return true;
}
export function removeItem(state,id){
 const i=state.inventory.indexOf(id);if(i < 0) return false;state.inventory.splice(i,1);if(state.selectedItem===id) state.selectedItem=null;return true;
}
export function selectItem(state,id){
 if(!id){ state.selectedItem=null; return null; }
 if(!hasItem(state,id)) return null;state.selectedItem=state.selectedItem===id ? null : id;return state.selectedItem;
}
export function toast(state,text,seconds=4.2){
 state.toast={ text,until: state.time+seconds };
}
export function activeToast(state){
 return state.toast&&state.time < state.toast.until ? state.toast.text : null;
}
export function freeHintsLeft(state){
 return Math.max(0,FREE_HINTS-state.hintsUsed);
}
export function nextHint(state){
 for(const step of HINT_STEPS){
  if(step.test(state)) return step;
 }
 return null;
}
export function takeHint(state){
 const step=nextHint(state);if(!step) return { text: 'Nothing left to hint — the way out is open!',id: null };state.hintsUsed += 1;state.hintStage += 1;return { text: step.text,id: step.id };
}
export function computeScore(state){
 const base=Math.max(0,Math.floor(state.timeLeft)) * 10;const penalty=Math.max(0,state.hintsUsed-FREE_HINTS) * HINT_PENALTY;return Math.max(0,base-penalty);
}
export function clockSolvedNow(state){
 return state.clockHour===CLOCK_TARGET.hour&&state.clockMinute===CLOCK_TARGET.minute;
}
export function advanceDoor(state,dt){
 if(state.flags.doorOpen&&state.doorAnim < 1){
  state.doorAnim=Math.min(1,state.doorAnim+dt * 1.25);
 }
 if(state.flags.won&&state.doorAnim < 1){
  state.doorAnim=Math.min(1,state.doorAnim+dt * 1.25);
 }
 if(state.flags.codeEntered&&state.wheelAngle < Math.PI * 0.75){
  state.wheelAngle=Math.min(Math.PI * 0.75,state.wheelAngle+dt * 2.4);
 }
}
export function tick(state,dt){
 if(!state.started||state.paused||state.frozen) return false;if(state.flags.won||state.flags.lost) return false;state.timeLeft=Math.max(0,state.timeLeft-dt);
 if(state.timeLeft<=0){
  state.flags.lost=true;state.panel=null;return true;
 }
 return false;
}
export function fmtTime(seconds){
 const s=Math.max(0,Math.ceil(seconds));const m=Math.floor(s / 60);const r=s % 60;
 return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
export function wallIndex(name){
 const i=WALLS.indexOf(name);return i < 0 ? 0 : i;
}
export function objectiveFor(state){
 const f=state.flags;if(f.won) return 'You escaped the Clockmaker’s Vault!';if(f.lost) return 'The night watch found you — try again';if(f.doorOpen) return 'Step through the vault into the dawn';
 if(f.codeEntered) return 'Turn the spoked wheel to open the vault';
 if(f.keypadPowered){
  return f.codeKnown ? 'Enter the four-digit code on the keypad' : 'Find the vault code hidden in the portrait';
 }
 if(f.cabinetOpen||f.clockSolved||(f.drawerOpen&&f.ventOpen)) return 'The vault needs power — and a code';return 'Find a way to open the vault';
}
export function restartState(prev){
 const s=createState();s.started=true;s.soundOn=prev ? prev.soundOn : true;s.muted=prev ? prev.muted : false;s.wall=0;return s;
}
