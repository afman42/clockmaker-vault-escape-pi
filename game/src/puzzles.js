// puzzles.js — the puzzle chain. Each handler takes state, changes it through the helpers,
import { CODE,CLOCK_TARGET,SAFE_TARGET,CLUES,HOTSPOTS } from './config.js';import { addItem,removeItem,hasItem,toast } from './state.js';
const say=(state,text,seconds)=>{
 toast(state,text,seconds);return text;
};
function autoUse(state,item){
 return hasItem(state,item);
}
export function handleHotspot(state,id){
 const f=state.flags;
 switch(id){
  case 'clock':
   state.panel={ kind: 'clock',hour: state.clockHour,minute: state.clockMinute,drag: null };
   return { message: state.flags.clockSolved ? 'The little brass compartment stands open.' : 'A grandfather clock. Its hands can be moved.',sfx: 'tick' };
  case 'lamp':
   return { message: 'The oil lamp burns steadily — warm light, and a smell of paraffin.',sfx: null };
  case 'drawer':
   if(!f.drawerOpen){
    f.drawerOpen=true;addItem(state,'screwdriver');return { message: say(state,'The desk drawer slides open — a flat-head screwdriver!'),sfx: 'slide' };
   }
   return { message: 'The drawer is empty now, save for a little sawdust.',sfx: null };
  case 'cabinet':
   return cabinet(state);
  case 'shelves':
   return { message: 'Jars of springs, tiny cogs, a broken mainspring. Everything a clockmaker hoards.',sfx: null };
  case 'blueprint':
   return { message: say(state,CLUES.blueprint,6),sfx: null };
  case 'fusebox':
   return fusebox(state);
  case 'vaultdoor':
   return vaultDoor(state);
  case 'keypad':
   if(!f.keypadPowered) return { message: 'The keypad is dead — no power reaches it.',sfx: null };state.panel={ kind: 'keypad',entered: [] };return { message: 'The keypad hums, its digits lit faint green.',sfx: 'beep' };
  case 'valve':
   return { message: 'A copper valve. Turning it only makes the pipes knock and hiss.',sfx: 'clink' };
  case 'vent':
   return vent(state);
  case 'crates':
   return { message: 'Crates stencilled CLOCK PARTS. Empty, every one — someone cleared them out.',sfx: null };
  case 'window':
   return { message: 'Rain streams down the glass. Out there the town sleeps, and dawn is still far off.',sfx: null };
  case 'portrait':
   return portrait(state);
  case 'safe':
   state.panel={ kind: 'safe',dial: state.flags.safeOpen ? 25 : 0,entered: [],drag: null };return { message: state.flags.safeOpen ? 'The little safe hangs open.' : 'A small green safe with a brass dial.',sfx: 'clink' };
  case 'bookshelf':
   f.booksRead=true;state.panel={ kind: 'bookshelf' };return { message: 'Four spines are marked with digits. A brass plaque names the order of the light.',sfx: null };
  case 'plant':
   return { message: 'A fern in a brass pot. Rainwater beads on its leaves.',sfx: null };
  case 'coat':
   return { message: 'A hat and a long coat. The night watch will be back for them soon.',sfx: null };
  default:
   return { message: null,sfx: null };
 }
}
export function useItemOn(state,item,id){
 switch(id){
  case 'vent':
   if(item==='screwdriver') return vent(state,true);break;
  case 'cabinet':
   if(item==='brassKey') return cabinet(state,true);break;
  case 'fusebox':
   if(item==='fuse') return fusebox(state,true);break;
  case 'portrait':
   if(item==='uvTorch') return portrait(state,true);break;
  case 'vaultdoor':
   if(item==='gear') return fitGear(state,true);break;
  case 'clock':
   if(item==='gear') return { message: 'The gear fits a hub, not a clock face. The vault wheel is missing one.',sfx: null };break;
  default:
   break;
 }
 return { message: 'That doesn’t fit there.',sfx: null };
}
function cabinet(state,explicit){
 const f=state.flags;
 if(f.cabinetOpen){
  state.panel={ kind: 'letter' };return { message: 'You re-read the clockmaker’s letter.',sfx: 'slide' };
 }
 if(hasItem(state,'brassKey')||explicit){
  if(!hasItem(state,'brassKey')) return { message: 'The cabinet is locked. A small brass keyhole.',sfx: null };f.cabinetOpen=true;addItem(state,'fuse');state.panel={ kind: 'letter' };
  return { message: say(state,'The key turns. Inside: a letter, and a spare fuse.',5),sfx: 'clink' };
 }
 return { message: 'The cabinet is locked. A small brass keyhole, warm to the touch.',sfx: null };
}
function vent(state,explicit){
 const f=state.flags;if(f.ventOpen) return { message: 'The vent is empty now, a draught of cold air rising from it.',sfx: null };
 if(hasItem(state,'screwdriver')||explicit){
  if(!hasItem(state,'screwdriver')) return { message: 'Four rusty screws hold the grille. If only you had a screwdriver.',sfx: null };f.ventOpen=true;addItem(state,'brassKey');
  return { message: say(state,'The grille comes away with a scrape — a brass key was hidden inside!'),sfx: 'slide' };
 }
 return { message: 'A vent grille, screwed shut with four rusty screws.',sfx: null };
}
function fusebox(state,explicit){
 const f=state.flags;if(f.fuseIn) return { message: 'The fuse sits warm in its clip. The keypad has power.',sfx: null };
 if(hasItem(state,'fuse')||explicit){
  if(!hasItem(state,'fuse')) return { message: 'The fuse box is empty. A spare fuse would fit in the clip.',sfx: null };removeItem(state,'fuse');f.fuseIn=true;f.keypadPowered=true;
  return { message: say(state,'The fuse clicks home. Somewhere behind the wall, the keypad wakes with a hum.',5),sfx: 'success' };
 }
 return { message: 'A grey fuse box, warning-striped. Its fuse clip is empty.',sfx: null };
}
function portrait(state,explicit){
 const f=state.flags;
 if(hasItem(state,'uvTorch')||f.codeKnown||explicit){
  if(!hasItem(state,'uvTorch')&&!f.codeKnown) return { message: CLUES.portraitPlain,sfx: null };
  if(!f.codeKnown){
   f.codeKnown=true;state.panel={ kind: 'portrait',uv: true };return { message: say(state,'Violet light spills over the portrait — glowing digits appear: 4 1 9 3!',6),sfx: 'chime' };
  }
  state.panel={ kind: 'portrait',uv: true };return { message: 'The violet digits still glow: 4 1 9 3.',sfx: null };
 }
 state.panel={ kind: 'portrait',uv: false };return { message: CLUES.portraitPlain,sfx: null };
}
function fitGear(state,explicit){
 const f=state.flags;if(f.gearFitted) return { message: 'The gear is seated in the wheel’s hub.',sfx: null };
 if(hasItem(state,'gear')||explicit){
  if(!hasItem(state,'gear')) return { message: 'The wheel’s hub is missing a brass gear.',sfx: null };removeItem(state,'gear');f.gearFitted=true;
  return { message: say(state,'The brass gear clicks into the vault wheel’s hub.',4),sfx: 'clink' };
 }
 return { message: 'The wheel’s hub is missing a brass gear.',sfx: null };
}
function vaultDoor(state){
 const f=state.flags;if(f.doorOpen) return { message: 'Daylight pours through the open vault.',sfx: null };
 if(!f.codeEntered){
  return { message: 'Steel, rivets and a great spoked wheel. The wheel is locked; a keypad waits beside it.',sfx: null };
 }
 if(!f.gearFitted){
  if(hasItem(state,'gear')){
   const r=fitGear(state);f.doorOpen=true;f.won=true;return { message: 'The gear seats, the wheel turns, and the vault door swings open onto the dawn!',sfx: 'open' };
  }
  return { message: 'The wheel turns freely now — but its hub is missing a brass gear.',sfx: null };
 }
 f.doorOpen=true;f.won=true;return { message: 'The spoked wheel turns with a deep rumble. The vault door swings open onto the dawn!',sfx: 'open' };
}
export function setClockHand(state,hand,angle){
 const panel=state.panel;if(!panel||panel.kind!=='clock') return { message: null,sfx: null };const deg=((angle * 180) / Math.PI+360) % 360;
 if(hand==='minute'){
  const m=Math.round(deg / 6) % 60;panel.minute=m;state.clockMinute=m;
 }else {
  let h=Math.round(deg / 30) % 12;if(h===0) h=12;panel.hour=h;state.clockHour=h;
 }
 if(state.clockHour===CLOCK_TARGET.hour&&state.clockMinute===CLOCK_TARGET.minute&&!state.flags.clockSolved){
  state.flags.clockSolved=true;addItem(state,'uvTorch');if(state.inventory.length < 5) addItem(state,'gear');state.panel.compartment=true;
  return { message: say(state,'A hidden compartment clicks open! Inside: a UV torch and a brass gear.',7),sfx: 'chime' };
 }
 return { message: null,sfx: null };
}
export function keypadPress(state,key){
 const panel=state.panel;if(!panel||panel.kind!=='keypad') return { message: null,sfx: null };if(!state.flags.keypadPowered) return { message: 'The keypad is dark.',sfx: 'buzz' };
 if(key==='CLR'){
  panel.entered=[];state.pressedKey=null;return { message: 'The display clears.',sfx: 'beepLow' };
 }
 if(key==='OK') return submitCode(state);if(!/^[0-9]$/.test(key)) return { message: null,sfx: null };if(panel.entered.length>=4) panel.entered=[];panel.entered.push(Number(key));state.pressedKey=key;state.flashUntil=state.time+0.16;
 if(panel.entered.length===4) return submitCode(state);return { message: null,sfx: 'beep' };
}
function submitCode(state){
 const panel=state.panel;const entered=panel.entered;
 if(entered.length < 4){
  return { message: 'The keypad wants four digits.',sfx: 'beepLow' };
 }
 if(entered.every((d,i)=>d===CODE[i])){
  state.flags.codeEntered=true;panel.entered=[];state.panel=null;return { message: say(state,'The vault wheel unlocks with a heavy clunk. Turn it now.',6),sfx: 'success' };
 }
 panel.entered=[];state.shakeUntil=state.time+0.45;return { message: 'The keypad buzzes — wrong code. The display clears.',sfx: 'buzz' };
}
export function turnSafe(state,delta){
 const panel=state.panel;if(!panel||panel.kind!=='safe'||state.flags.safeOpen) return null;panel.dial=(panel.dial+delta+40) % 40;return 'beep';
}
export function setSafeDial(state,n){
 const panel=state.panel;if(!panel||panel.kind!=='safe'||state.flags.safeOpen) return null;panel.dial=((Math.round(n) % 40)+40) % 40;return 'beep';
}
export function commitSafeNumber(state){
 const panel=state.panel;const f=state.flags;if(!panel||panel.kind!=='safe'||f.safeOpen) return { message: null,sfx: null };const want=SAFE_TARGET[panel.entered.length];
 if(panel.dial===want){
  panel.entered.push(panel.dial);
  if(panel.entered.length===SAFE_TARGET.length){
   f.safeOpen=true;panel.entered=[];panel.note=true;return { message: say(state,CLUES.safeNote,7),sfx: 'chime' };
  }
  return { message: `Click. The dial holds ${panel.dial}. One more number…`,sfx: 'clink' };
 }
 panel.entered=[];return { message: 'The dial slips — wrong number. It resets.',sfx: 'buzz' };
}
export function hasToolFor(state,id){
 if(id==='vent') return autoUse(state,'screwdriver');if(id==='cabinet') return autoUse(state,'brassKey');if(id==='fusebox') return autoUse(state,'fuse');if(id==='portrait') return autoUse(state,'uvTorch');
 if(id==='vaultdoor') return autoUse(state,'gear');return false;
}
export function hotspotLabel(id){
 for(const wall of Object.keys(HOTSPOTS)){
  const h=HOTSPOTS[wall].find((x)=>x.id===id);if(h) return h.label;
 }
 return id;
}
