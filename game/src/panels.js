// panels.js — everything drawn over the room: the HUD bar, the inventory belt, the toast
import { W,H,HUD_H,INV_Y,PALETTE,FONT,ITEMS,SLOT,CODE,CLUES,BOOK_ORDER,BOOK_SHELF_ORDER,CLOCK_TARGET } from './config.js';export const CLOCK={ cx: 480,cy: 348,faceR: 180,bezelR: 198,ringR: 218,comp: { x: 760,y: 300,w: 442,h: 246 } };
export const KEYPAD={ x: 796,y: 100,w: 436,h: 516,sw: 372,sx: 828,sy: 148,sh: 64,bx: 844,by: 232,bw: 104,bh: 66,gx: 14,gy: 12,uvY: 548 };export const SAFE={ x: 400,y: 116,w: 480,h: 492,cx: 640,cy: 296,r: 92 };
export const CARD={ letter: { x: 370,y: 100,w: 540,h: 516 },bookshelf: { x: 336,y: 104,w: 608,h: 512 },portrait: { x: 396,y: 100,w: 488,h: 520 } };
export const HUD_BTN={
 hint: { x: 872,y: 14,w: 146,h: 44 },
 wall: { x: 1030,y: 14,w: 152,h: 44 },
 mute: { x: 1194,y: 14,w: 64,h: 44 },
};
export const KEYPAD_KEYS=[
 ['1','2','3'],
 ['4','5','6'],
 ['7','8','9'],
 ['CLR','0','OK'],
];
export function slotRect(i){
 return { x: SLOT.x0+i * (SLOT.w+SLOT.gap),y: SLOT.y,w: SLOT.w,h: SLOT.h };
}
export function keypadButtonRect(label){
 for(let r=0; r < 4; r++){
  for(let c=0; c < 3; c++){
   if(KEYPAD_KEYS[r][c]===label){
    return { x: KEYPAD.bx+c * (KEYPAD.bw+KEYPAD.gx),y: KEYPAD.by+r * (KEYPAD.bh+KEYPAD.gy),w: KEYPAD.bw,h: KEYPAD.bh };
   }
  }
 }
 return null;
}
function inside(r,x,y){
 return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
}
function drawTimerPlaque(ctx,state){
 const x=18,y=12,w=154,h=48;roundRect(ctx,x,y,w,h,7);ctx.fillStyle='rgba(8,12,12,0.85)';ctx.fill();ctx.strokeStyle='rgba(199,154,74,0.85)';ctx.lineWidth=1.8;ctx.stroke();const low=state.timeLeft<=60&&state.started&&!state.flags.won;
 const pulse=low ? 0.65+0.35 * Math.sin(state.time * 7) : 1;const s=Math.max(0,Math.ceil(state.timeLeft));
 const txt=`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
 ctx.fillStyle=low ? `rgba(255,${Math.round(70 + 40 * pulse)},50,1)` : '#ffe9b0';
 ctx.font=`bold 33px ${FONT.mono}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x+w / 2,y+h / 2+2);ctx.strokeStyle=low ? 'rgba(255,90,60,0.9)' : 'rgba(199,154,74,0.9)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x+15,y+13,5.5,0,Math.PI * 2);
 ctx.moveTo(x+15,y+13);ctx.lineTo(x+15,y+9.5);ctx.moveTo(x+15,y+13);ctx.lineTo(x+18,y+14);ctx.stroke();ctx.fillStyle='rgba(255,215,150,0.65)';
 ctx.font=`bold 8px ${FONT.sans}`;
 ctx.textAlign='left';ctx.fillText('NIGHT WATCH',x+25,y+14);
}
function drawObjective(ctx,state,objective){
 const x=184,y=12,w=676,h=48;roundRect(ctx,x,y,w,h,7);ctx.fillStyle='rgba(20,44,40,0.88)';ctx.fill();ctx.strokeStyle='rgba(199,154,74,0.5)';ctx.lineWidth=1.4;ctx.stroke();roundRect(ctx,x+10,y+8,88,32,4);
 ctx.fillStyle='rgba(199,154,74,0.22)';ctx.fill();ctx.strokeStyle='rgba(199,154,74,0.8)';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle='#ffd98a';
 ctx.font=`bold 10.5px ${FONT.sans}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('OBJECTIVE',x+54,y+24.5);ctx.fillStyle='#fff6e2';
 ctx.font=`bold 16.5px ${FONT.sans}`;
 ctx.textAlign='left';ctx.fillText(objective,x+110,y+25);
}
function drawBulb(ctx,cx,cy,s,color){
 ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(cx,cy-s * 0.15,s * 0.42,0,Math.PI * 2);ctx.stroke();ctx.beginPath();ctx.moveTo(cx-s * 0.16,cy+s * 0.28);ctx.lineTo(cx+s * 0.16,cy+s * 0.28);
 ctx.lineTo(cx+s * 0.12,cy+s * 0.52);ctx.lineTo(cx-s * 0.12,cy+s * 0.52);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(cx,cy+s * 0.52);ctx.lineTo(cx,cy+s * 0.74);ctx.stroke();
 for(let i=0; i < 5; i++){
  const a=-Math.PI * 0.9+i * Math.PI * 0.2;ctx.beginPath();ctx.moveTo(cx+Math.cos(a) * s * 0.62,cy-s * 0.15+Math.sin(a) * s * 0.62);ctx.lineTo(cx+Math.cos(a) * s * 0.86,cy-s * 0.15+Math.sin(a) * s * 0.86);ctx.stroke();
 }
 ctx.restore();
}
function drawSpeaker(ctx,cx,cy,s,muted){
 ctx.save();ctx.fillStyle=muted ? '#a08c6a' : '#ffe0a0';ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(cx-s * 0.6,cy-s * 0.18);ctx.lineTo(cx-s * 0.3,cy-s * 0.18);ctx.lineTo(cx,cy-s * 0.5);
 ctx.lineTo(cx,cy+s * 0.5);ctx.lineTo(cx-s * 0.3,cy+s * 0.18);ctx.lineTo(cx-s * 0.6,cy+s * 0.18);ctx.closePath();ctx.fill();
 if(muted){
  ctx.strokeStyle='#ff6a55';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(cx+s * 0.18,cy-s * 0.28);ctx.lineTo(cx+s * 0.62,cy+s * 0.28);ctx.moveTo(cx+s * 0.62,cy-s * 0.28);ctx.lineTo(cx+s * 0.18,cy+s * 0.28);ctx.stroke();
 }else {
  ctx.beginPath();ctx.arc(cx+s * 0.06,cy,s * 0.28,-0.8,0.8);ctx.stroke();ctx.beginPath();ctx.arc(cx+s * 0.06,cy,s * 0.5,-0.8,0.8);ctx.stroke();
 }
 ctx.restore();
}
export function drawHUD(ctx,state,objective,hintsLeft){
 const hudG=ctx.createLinearGradient(0,0,0,HUD_H);hudG.addColorStop(0,'#402c15');hudG.addColorStop(0.45,'#2c1d0e');hudG.addColorStop(1,'#1c1208');ctx.fillStyle=hudG;ctx.fillRect(0,0,W,HUD_H);ctx.fillStyle='rgba(255,215,160,0.11)';
 for(let i=0; i < 9; i++){
  const y=6+i * 8;ctx.fillRect(0,y,W,1);
 }
 ctx.fillStyle='#d8ab56';ctx.fillRect(0,HUD_H-3,W,3);ctx.fillStyle='rgba(255,235,190,0.55)';ctx.fillRect(0,HUD_H-3,W,1);ctx.fillStyle='rgba(0,0,0,0.55)';ctx.fillRect(0,HUD_H,W,5);drawTimerPlaque(ctx,state);
 drawObjective(ctx,state,objective);const hb=HUD_BTN.hint;const hHover=state.hover==='hud:hint';roundRect(ctx,hb.x,hb.y,hb.w,hb.h,7);ctx.fillStyle=hHover ? 'rgba(96,68,28,0.97)' : 'rgba(38,28,14,0.92)';ctx.fill();
 ctx.strokeStyle=hHover ? '#ffe4a4' : 'rgba(199,154,74,0.85)';ctx.lineWidth=hHover ? 2.2 : 1.6;ctx.stroke();drawBulb(ctx,hb.x+22,hb.y+23,16,hHover ? '#fff0c0' : '#ffd98a');ctx.textAlign='left';ctx.textBaseline='middle';
 ctx.fillStyle=hHover ? '#fff0c8' : '#f3e1b4';
 ctx.font=`bold 14px ${FONT.sans}`;
 ctx.fillText('HINT',hb.x+42,hb.y+18);
 ctx.font=`11px ${FONT.sans}`;
 ctx.fillStyle=hintsLeft > 0 ? '#9fe0bd' : '#ffb27a';
 ctx.fillText(hintsLeft > 0 ? `${hintsLeft} free · H` : `−150 pts · H`,hb.x+42,hb.y+34);
 const wb=HUD_BTN.wall;roundRect(ctx,wb.x,wb.y,wb.w,wb.h,7);ctx.fillStyle='rgba(18,42,38,0.92)';ctx.fill();ctx.strokeStyle='rgba(199,154,74,0.6)';ctx.lineWidth=1.4;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='rgba(232,196,119,0.85)';
 ctx.font=`bold 8.5px ${FONT.sans}`;
 ctx.fillText('LOCATION',wb.x+wb.w / 2,wb.y+13);ctx.fillStyle='#f0e2c2';
 ctx.font=`bold 13.5px ${FONT.serif}`;
 ctx.fillText(['WORKSHOP WALL','THE VAULT WALL','WINDOW ALCOVE'][state.wall],wb.x+wb.w / 2,wb.y+30);const mb=HUD_BTN.mute;const mHover=state.hover==='hud:mute';roundRect(ctx,mb.x,mb.y,mb.w,mb.h,7);
 ctx.fillStyle=mHover ? 'rgba(96,68,28,0.97)' : 'rgba(38,28,14,0.92)';ctx.fill();ctx.strokeStyle=mHover ? '#ffe4a4' : 'rgba(199,154,74,0.85)';ctx.lineWidth=mHover ? 2.2 : 1.6;ctx.stroke();
 drawSpeaker(ctx,mb.x+mb.w / 2,mb.y+mb.h / 2,22,state.muted||!state.soundOn);
}
export function drawItemIcon(ctx,id,cx,cy,s){
 ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);ctx.lineCap='round';ctx.lineJoin='round';
 if(id==='screwdriver'){
  ctx.strokeStyle='#c9d4de';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-2,2);ctx.lineTo(20,-20);ctx.stroke();ctx.strokeStyle='#8a96a3';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(19,-19);ctx.stroke();ctx.fillStyle='#dfe8f0';
  ctx.beginPath();ctx.moveTo(18,-18);ctx.lineTo(26,-26);ctx.lineTo(30,-22);ctx.lineTo(22,-14);ctx.closePath();ctx.fill();ctx.save();ctx.rotate(-Math.PI / 4);ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(-26,-7);ctx.lineTo(4,-8);
  ctx.lineTo(4,8);ctx.lineTo(-26,7);ctx.quadraticCurveTo(-32,0,-26,-7);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(40,10,6,0.8)';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='rgba(255,200,180,0.45)';ctx.fillRect(-22,-4,20,2.4);
  ctx.fillStyle='#e8d9b0';ctx.fillRect(0,-9,5,18);ctx.restore();
 }else if(id==='brassKey'){
  const g=ctx.createLinearGradient(-22,-20,22,20);g.addColorStop(0,'#ffe4a0');g.addColorStop(0.5,'#c79a4a');g.addColorStop(1,'#7c5a1e');ctx.strokeStyle=g;ctx.fillStyle=g;ctx.lineWidth=5;ctx.beginPath();ctx.arc(-14,-14,11,0,Math.PI * 2);
  ctx.stroke();ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(20,20);ctx.stroke();ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(12,12);ctx.lineTo(20,4);ctx.moveTo(18,18);ctx.lineTo(26,10);ctx.stroke();ctx.fillStyle='rgba(30,18,4,0.9)';
  ctx.beginPath();ctx.arc(-14,-14,4,0,Math.PI * 2);ctx.fill();
 }else if(id==='fuse'){
  ctx.save();ctx.rotate(-0.35);ctx.fillStyle='#aab6c2';ctx.fillRect(-26,-8,10,16);ctx.fillRect(16,-8,10,16);ctx.fillStyle='rgba(240,220,170,0.85)';ctx.fillRect(-17,-6,34,12);ctx.strokeStyle='rgba(120,100,50,0.8)';ctx.lineWidth=1.6;
  ctx.strokeRect(-17,-6,34,12);ctx.strokeStyle='#c0392b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(-6,-3);ctx.lineTo(0,3);ctx.lineTo(6,-3);ctx.lineTo(12,0);ctx.stroke();ctx.fillStyle='rgba(255,245,210,0.5)';
  ctx.fillRect(-14,-4.5,28,2);ctx.restore();
 }else if(id==='uvTorch'){
  ctx.save();ctx.globalAlpha=0.55;ctx.fillStyle='rgba(176,124,255,0.8)';ctx.beginPath();ctx.moveTo(10,-6);ctx.lineTo(34,-18);ctx.lineTo(34,14);ctx.lineTo(10,8);ctx.closePath();ctx.fill();ctx.restore();ctx.save();ctx.rotate(-0.5);
  ctx.fillStyle='#2c2a36';roundRectPath(ctx,-26,-8,40,16,4);ctx.fill();ctx.strokeStyle='rgba(10,8,14,0.9)';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#b07cff';roundRectPath(ctx,12,-9,9,18,2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fillRect(14,-6,3,12);ctx.fillStyle='#7c6a9a';ctx.fillRect(-14,-8,5,16);ctx.restore();ctx.save();ctx.shadowColor='rgba(176,124,255,0.9)';ctx.shadowBlur=12;ctx.fillStyle='rgba(210,170,255,0.9)';
  ctx.beginPath();ctx.arc(18,-6,8,0,Math.PI * 2);ctx.fill();ctx.restore();
 }else if(id==='gear'){
  drawGearShape(ctx,0,0,22,10,0.3);
 }
 ctx.restore();
}
function roundRect(ctx,x,y,w,h,r){
 roundRectPath(ctx,x,y,w,h,r);ctx.closePath();
}
function roundRectPath(ctx,x,y,w,h,r){
 const rr=Math.min(r,w / 2,h / 2);ctx.beginPath();ctx.moveTo(x+rr,y);ctx.lineTo(x+w-rr,y);ctx.quadraticCurveTo(x+w,y,x+w,y+rr);ctx.lineTo(x+w,y+h-rr);ctx.quadraticCurveTo(x+w,y+h,x+w-rr,y+h);ctx.lineTo(x+rr,y+h);
 ctx.quadraticCurveTo(x,y+h,x,y+h-rr);ctx.lineTo(x,y+rr);ctx.quadraticCurveTo(x,y,x+rr,y);ctx.closePath();
}
function drawGearShape(ctx,cx,cy,r,teeth,rot){
 ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);const g=ctx.createRadialGradient(-r * 0.3,-r * 0.3,r * 0.15,0,0,r);g.addColorStop(0,'#ffe4a0');g.addColorStop(0.6,'#c79a4a');g.addColorStop(1,'#6b4a14');ctx.fillStyle=g;
 ctx.strokeStyle='rgba(40,26,6,0.9)';ctx.lineWidth=1.8;ctx.beginPath();const step=(Math.PI * 2) / teeth;
 for(let i=0; i < teeth; i++){
  const a=i * step;ctx.arc(0,0,r,a,a+step * 0.52);ctx.arc(0,0,r * 0.74,a+step * 0.52,a+step);
 }
 ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,0,r * 0.3,0,Math.PI * 2);ctx.fillStyle='#2a1c0a';ctx.fill();ctx.restore();
}
export function drawInventory(ctx,state){
 const g=ctx.createLinearGradient(0,INV_Y,0,H);g.addColorStop(0,'#2e1e0e');g.addColorStop(0.5,'#382310');g.addColorStop(1,'#1c1208');ctx.fillStyle=g;ctx.fillRect(0,INV_Y,W,H-INV_Y);ctx.fillStyle='#d8ab56';ctx.fillRect(0,INV_Y,W,3);
 ctx.fillStyle='rgba(255,235,190,0.5)';ctx.fillRect(0,INV_Y,W,1);ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(0,INV_Y+2,W,4);ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#ffd98a';
 ctx.font=`bold 13px ${FONT.sans}`;
 ctx.fillText('INVENTORY',30,INV_Y+26);ctx.fillStyle='rgba(225,232,220,0.8)';
 ctx.font=`11.5px ${FONT.sans}`;
 ctx.fillText('click an item, then a hotspot',30,INV_Y+46);ctx.fillStyle='rgba(200,215,205,0.45)';
 ctx.font=`10px ${FONT.sans}`;
 ctx.fillText('to use it on the room',30,INV_Y+62);
 for(let i=0; i < SLOT.n; i++){
  const r=slotRect(i);const id=state.inventory[i]||null;const selected=id&&state.selectedItem===id;
  const hov=id&&state.hover===`item:${id}`;
  ctx.save();
  if(selected){
   ctx.shadowColor='rgba(255,200,100,0.9)';ctx.shadowBlur=16;
  }
  roundRect(ctx,r.x,r.y,r.w,r.h,8);ctx.fillStyle=selected ? 'rgba(104,74,30,0.98)' : hov ? 'rgba(64,50,28,0.98)' : 'rgba(40,28,14,0.95)';ctx.fill();ctx.restore();
  ctx.strokeStyle=selected ? '#ffe4a4' : hov ? 'rgba(255,230,170,0.95)' : id ? 'rgba(225,185,105,0.9)' : 'rgba(199,154,74,0.32)';ctx.lineWidth=selected ? 2.6 : hov ? 2 : 1.5;roundRect(ctx,r.x,r.y,r.w,r.h,8);ctx.stroke();
  ctx.strokeStyle=selected ? 'rgba(255,240,200,0.55)' : 'rgba(255,225,170,0.08)';ctx.lineWidth=1;roundRect(ctx,r.x+4,r.y+4,r.w-8,r.h-8,5);ctx.stroke();
  if(id){
   drawItemIcon(ctx,id,r.x+r.w / 2,r.y+r.h / 2+(selected ? -2 : 0),1.16);
   if(selected){
    ctx.fillStyle='#ffe4a4';
    ctx.font=`bold 10px ${FONT.sans}`;
    ctx.textAlign='center';ctx.fillText('SELECTED',r.x+r.w / 2,r.y+r.h-8);
   }
  }else {
   ctx.strokeStyle='rgba(199,154,74,0.16)';ctx.setLineDash([3,4]);ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(r.x+r.w / 2,r.y+r.h / 2,13,0,Math.PI * 2);ctx.stroke();ctx.setLineDash([]);
  }
 }
 if(state.hover&&state.hover.startsWith('item:')){
  const id=state.hover.slice(5);const idx=state.inventory.indexOf(id);
  if(idx>=0){
   const r=slotRect(idx);const label=ITEMS[id] ? ITEMS[id].name : id;
   ctx.font=`14px ${FONT.sans}`;
   const tw=ctx.measureText(label).width;const pw=tw+24,ph=28;let px=r.x+r.w / 2-pw / 2;px=Math.max(8,Math.min(W-pw-8,px));const py=r.y-ph-8;roundRect(ctx,px,py,pw,ph,6);ctx.fillStyle='rgba(10,14,14,0.94)';ctx.fill();
   ctx.strokeStyle='rgba(255,215,140,0.9)';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#ffedc4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,px+pw / 2,py+ph / 2+0.5);
  }
 }
 ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillStyle='rgba(230,224,205,0.8)';
 ctx.font=`12px ${FONT.sans}`;
 ctx.fillText('← →  turn walls    H  hint    P  pause',W-26,INV_Y+28);ctx.fillText('M  mute    R  restart    Esc  close panel',W-26,INV_Y+48);ctx.fillStyle='rgba(232,196,119,0.6)';
 ctx.font=`10.5px ${FONT.sans}`;
 ctx.fillText("THE CLOCKMAKER'S VAULT",W-26,INV_Y+70);
}
export function drawToast(ctx,state,text){
 if(!text) return;
 ctx.font=`bold 17px ${FONT.sans}`;
 const tw=ctx.measureText(text).width;const pw=Math.min(W-120,tw+46),ph=36;const px=W / 2-pw / 2,py=INV_Y-ph-14;ctx.save();ctx.shadowColor='rgba(0,0,0,0.6)';ctx.shadowBlur=12;roundRect(ctx,px,py,pw,ph,10);
 ctx.fillStyle='rgba(12,20,20,0.94)';ctx.fill();ctx.restore();ctx.strokeStyle='rgba(255,210,130,0.9)';ctx.lineWidth=1.8;roundRect(ctx,px,py,pw,ph,10);ctx.stroke();ctx.fillStyle='#ffe9b8';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(text,W / 2,py+ph / 2+1);
}
function dimRoom(ctx,alpha){
 ctx.fillStyle=`rgba(4,8,10,${alpha})`;
 ctx.fillRect(0,HUD_H,W,INV_Y-HUD_H);
}
function panelTitle(ctx,text,cx,y,size=24){
 ctx.save();
 ctx.font=`bold ${size}px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillText(text,cx+2,y+2);ctx.fillStyle='#ffe4a4';ctx.fillText(text,cx,y);ctx.restore();
}
function vgrad2(ctx,y0,y1,stops){
 const g=ctx.createLinearGradient(0,y0,0,y1);for(const [p,c] of stops) g.addColorStop(p,c);return g;
}
function radial2(ctx,cx,cy,r,stops){
 const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r);for(const [p,c] of stops) g.addColorStop(p,c);return g;
}
function clockAngles(hour,minute){
 const hA=(((hour % 12)+minute / 60) / 12) * Math.PI * 2-Math.PI / 2;const mA=(minute / 60) * Math.PI * 2-Math.PI / 2;return { hA,mA };
}
function drawCompartment(ctx,state,panel){
 const c=CLOCK.comp;const solved=state.flags.clockSolved;roundRect(ctx,c.x,c.y,c.w,c.h,10);ctx.fillStyle='rgba(24,22,36,0.95)';ctx.fill();ctx.strokeStyle='rgba(210,170,110,0.9)';ctx.lineWidth=2;ctx.stroke();
 ctx.font=`bold 12px ${FONT.sans}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=solved ? '#ffe4a4' : 'rgba(232,196,119,0.7)';ctx.fillText(solved ? 'SECRET COMPARTMENT — OPEN' : 'SECRET COMPARTMENT',c.x+c.w / 2,c.y+26);
 const bx=c.x+22,by=c.y+46,bw=c.w-44,bh=c.h-72;
 if(!solved){
  roundRect(ctx,bx,by,bw,bh,6);ctx.fillStyle=vgrad2(ctx,by,by+bh,[[0,'#5c361d'],[0.6,'#3c220f'],[1,'#241208']]);ctx.fill();ctx.strokeStyle='rgba(10,6,3,0.9)';ctx.lineWidth=2;ctx.stroke();roundRect(ctx,bx+16,by+16,bw-32,bh-32,4);
  ctx.strokeStyle='rgba(199,154,74,0.55)';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle=radial2(ctx,bx+bw / 2-3,by+bh / 2-3,20,[[0,'#ffe4a0'],[0.6,'#c79a4a'],[1,'#6b4a14']]);ctx.beginPath();ctx.arc(bx+bw / 2,by+bh / 2,15,0,Math.PI * 2);
  ctx.fill();ctx.fillStyle='#1a1006';ctx.beginPath();ctx.arc(bx+bw / 2,by+bh / 2-2,4.5,0,Math.PI * 2);ctx.fill();ctx.fillRect(bx+bw / 2-3,by+bh / 2+1,6,10);ctx.fillStyle='rgba(220,225,210,0.72)';
  ctx.font=`13px ${FONT.sans}`;
  ctx.fillText('A small brass hatch, flush with',c.x+c.w / 2,by+bh-46);ctx.fillText('the case. It will not budge.',c.x+c.w / 2,by+bh-26);
 }else {
  roundRect(ctx,bx,by,bw,bh,6);ctx.fillStyle=vgrad2(ctx,by,by+bh,[[0,'#33264f'],[0.5,'#1d1433'],[1,'#100b1e']]);ctx.fill();ctx.strokeStyle='rgba(176,124,255,0.8)';ctx.lineWidth=2.4;ctx.stroke();const glow=0.85+0.15 * Math.sin(state.time * 3.2);
  ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.fillStyle=radial2(ctx,bx+bw * 0.3,by+bh * 0.52,230,[[0,`rgba(195,145,255,${0.85 * glow})`],[0.5,`rgba(150,100,245,${0.35 * glow})`],[1,'rgba(120,70,220,0)']]);
  ctx.fillRect(bx,by,bw,bh);ctx.restore();ctx.save();ctx.translate(bx+bw * 0.28,by+bh * 0.52);ctx.rotate(-0.5);ctx.scale(1.25,1.25);ctx.fillStyle='#3a3550';roundRectPath(ctx,-46,-13,72,26,6);ctx.fill();ctx.strokeStyle='rgba(150,120,220,0.7)';ctx.lineWidth=2;
  ctx.stroke();ctx.fillStyle='#b07cff';roundRectPath(ctx,26,-14,14,28,3);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.85)';ctx.fillRect(30,-9,5,18);ctx.restore();ctx.save();ctx.shadowColor='rgba(176,124,255,0.95)';ctx.shadowBlur=26;
  ctx.fillStyle='rgba(225,195,255,0.95)';ctx.beginPath();ctx.arc(bx+bw * 0.37,by+bh * 0.44,21,0,Math.PI * 2);ctx.fill();ctx.restore();drawGearShape(ctx,bx+bw * 0.72,by+bh * 0.52,42,11,0.35);ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.fillStyle=radial2(ctx,bx+bw * 0.72,by+bh * 0.52,84,[[0,'rgba(255,215,130,0.5)'],[1,'rgba(255,210,120,0)']]);ctx.fillRect(bx+bw * 0.72-84,by+bh * 0.52-84,168,168);ctx.restore();
  ctx.font=`bold 11px ${FONT.sans}`;
  ctx.fillStyle='#f0e2ff';ctx.font=`bold 12px ${FONT.sans}`;ctx.fillText('UV TORCH',bx+bw * 0.28,by+bh-15);ctx.fillStyle='#ffe9b8';ctx.fillText('BRASS GEAR',bx+bw * 0.72,by+bh-15);
  for(let i=0; i < 4; i++){
   const sx=bx+34+((i * 97) % (bw-60));const sy=by+22+((i * 53) % (bh-60));const a=0.4+0.5 * Math.abs(Math.sin(state.time * 2.2+i * 1.4));ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#f0e2ff';ctx.beginPath();ctx.arc(sx,sy,2.2,0,Math.PI * 2);
   ctx.fill();ctx.restore();
  }
 }
}
function drawClockPanel(ctx,state,panel){
 dimRoom(ctx,0.62);const { cx,cy,faceR,bezelR,ringR }=CLOCK;panelTitle(ctx,'THE GRANDFATHER CLOCK',cx,100,24);ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;
 ctx.fillStyle=radial2(ctx,cx-60,cy-80,ringR * 1.4,[[0,'#7a4a25'],[0.55,'#4a2813'],[1,'#221108']]);ctx.beginPath();ctx.arc(cx,cy,ringR,0,Math.PI * 2);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(10,6,3,0.9)';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(cx,cy,ringR,0,Math.PI * 2);ctx.stroke();ctx.save();ctx.globalAlpha=0.25;ctx.strokeStyle='#2a1608';ctx.lineWidth=1.4;
 for(let i=0; i < 5; i++){
  ctx.beginPath();ctx.arc(cx,cy,ringR-4-i * 3,0.4+i * 0.3,2.2+i * 0.4);ctx.stroke();
 }
 ctx.restore();const bez=ctx.createLinearGradient(cx-bezelR,cy-bezelR,cx+bezelR,cy+bezelR);bez.addColorStop(0,'#ffe4a0');bez.addColorStop(0.35,'#c79a4a');bez.addColorStop(0.65,'#8a6420');bez.addColorStop(1,'#e0b866');ctx.fillStyle=bez;
 ctx.beginPath();ctx.arc(cx,cy,bezelR,0,Math.PI * 2);ctx.fill();ctx.strokeStyle='rgba(40,26,6,0.9)';ctx.lineWidth=2.5;ctx.stroke();
 for(let i=0; i < 24; i++){
  const a=(i / 24) * Math.PI * 2;ctx.fillStyle='rgba(60,38,8,0.7)';ctx.beginPath();ctx.arc(cx+Math.cos(a) * (bezelR-7),cy+Math.sin(a) * (bezelR-7),2.6,0,Math.PI * 2);ctx.fill();
 }
 ctx.fillStyle=radial2(ctx,cx-50,cy-70,faceR * 1.5,[[0,'#fff6dc'],[0.6,'#f0e0b8'],[1,'#cdb182']]);ctx.beginPath();ctx.arc(cx,cy,faceR,0,Math.PI * 2);ctx.fill();ctx.strokeStyle='rgba(70,45,10,0.8)';ctx.lineWidth=2;ctx.stroke();
 ctx.strokeStyle='rgba(120,90,40,0.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,faceR * 0.62,0,Math.PI * 2);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,faceR * 0.84,0,Math.PI * 2);ctx.stroke();
 for(let i=0; i < 60; i++){
  const a=(i / 60) * Math.PI * 2-Math.PI / 2;const big=i % 5===0;const r0=faceR-(big ? 22 : 11);ctx.beginPath();ctx.moveTo(cx+Math.cos(a) * r0,cy+Math.sin(a) * r0);ctx.lineTo(cx+Math.cos(a) * (faceR-4),cy+Math.sin(a) * (faceR-4));
  ctx.strokeStyle=big ? '#2a1c0a' : 'rgba(70,50,20,0.55)';ctx.lineWidth=big ? 4 : 1.6;ctx.stroke();
 }
 const roman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];ctx.fillStyle='#2a1c0a';
 ctx.font=`bold 27px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(let i=0; i < 12; i++){
  const a=(i / 12) * Math.PI * 2-Math.PI / 2;ctx.fillText(roman[i],cx+Math.cos(a) * 136,cy+Math.sin(a) * 136+1);
 }
 ctx.fillStyle='rgba(90,64,26,0.75)';
 ctx.font=`italic 13px ${FONT.serif}`;
 ctx.fillText('Thorne & Son',cx,cy-58);
 ctx.font=`9px ${FONT.sans}`;
 ctx.fillText('CLOCKMAKERS',cx,cy-44);const { hA,mA }=clockAngles(panel.hour,panel.minute);const hourLen=98,minLen=146;const sA=(state.time * 0.9) % (Math.PI * 2)-Math.PI / 2;ctx.strokeStyle='rgba(170,50,36,0.85)';ctx.lineWidth=2.4;
 ctx.beginPath();ctx.moveTo(cx-Math.cos(sA) * 26,cy-Math.sin(sA) * 26);ctx.lineTo(cx+Math.cos(sA) * 156,cy+Math.sin(sA) * 156);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,faceR-22,sA-0.05,sA+0.05);ctx.strokeStyle='rgba(170,50,36,0.5)';
 ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(cx+Math.cos(sA) * 150,cy+Math.sin(sA) * 150);ctx.lineTo(cx+Math.cos(sA) * 162,cy+Math.sin(sA) * 162);ctx.stroke();ctx.save();ctx.translate(cx,cy);ctx.rotate(mA+Math.PI / 2);
 ctx.shadowColor='rgba(0,0,0,0.3)';ctx.shadowBlur=6;ctx.shadowOffsetX=3;ctx.shadowOffsetY=4;ctx.fillStyle='#2a1c0e';ctx.beginPath();ctx.moveTo(-7,16);ctx.lineTo(-5,-minLen+18);ctx.lineTo(0,-minLen);ctx.lineTo(5,-minLen+18);ctx.lineTo(7,16);
 ctx.closePath();ctx.fill();ctx.fillStyle='#c79a4a';ctx.beginPath();ctx.ellipse(0,-minLen+30,9,16,0,0,Math.PI * 2);ctx.fill();ctx.restore();ctx.save();ctx.translate(cx,cy);ctx.rotate(hA+Math.PI / 2);ctx.shadowColor='rgba(0,0,0,0.3)';
 ctx.shadowBlur=6;ctx.shadowOffsetX=3;ctx.shadowOffsetY=4;ctx.fillStyle='#1e1408';ctx.beginPath();ctx.moveTo(-10,18);ctx.lineTo(-8,-hourLen+24);ctx.lineTo(0,-hourLen);ctx.lineTo(8,-hourLen+24);ctx.lineTo(10,18);ctx.closePath();ctx.fill();
 ctx.fillStyle='#c79a4a';ctx.beginPath();ctx.ellipse(0,-hourLen+36,12,20,0,0,Math.PI * 2);ctx.fill();ctx.fillStyle='#2a1c0e';ctx.beginPath();ctx.arc(0,-hourLen+36,5,0,Math.PI * 2);ctx.fill();ctx.restore();
 ctx.fillStyle=radial2(ctx,cx-4,cy-4,20,[[0,'#ffe4a0'],[0.6,'#c79a4a'],[1,'#6b4a14']]);ctx.beginPath();ctx.arc(cx,cy,17,0,Math.PI * 2);ctx.fill();ctx.strokeStyle='rgba(40,26,6,0.9)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#2a1c0e';
 ctx.beginPath();ctx.arc(cx,cy,6,0,Math.PI * 2);ctx.fill();const hx=cx+Math.cos(hA) * hourLen,hy=cy+Math.sin(hA) * hourLen;const mx=cx+Math.cos(mA) * minLen,my=cy+Math.sin(mA) * minLen;
 for(const [tx,ty,active] of [[hx,hy,panel.drag==='hour'],[mx,my,panel.drag==='minute']]){
  ctx.save();ctx.globalAlpha=active ? 1 : 0.75;ctx.strokeStyle=active ? '#ff6a55' : '#ffe4a0';ctx.lineWidth=active ? 3 : 2;ctx.beginPath();ctx.arc(tx,ty,active ? 15 : 12,0,Math.PI * 2);ctx.stroke();
  ctx.fillStyle=active ? 'rgba(255,106,85,0.35)' : 'rgba(255,228,160,0.3)';ctx.fill();ctx.restore();
 }
 drawCompartment(ctx,state,panel);const hh=String(panel.hour).padStart(2,'0');const mm=String(panel.minute).padStart(2,'0');roundRect(ctx,760,568,220,40,7);ctx.fillStyle='rgba(8,12,12,0.9)';ctx.fill();
 ctx.strokeStyle='rgba(199,154,74,0.75)';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#ffe9b0';
 ctx.font=`bold 24px ${FONT.mono}`;
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(`${hh}:${mm}`,870,589);
 ctx.fillStyle='rgba(232,220,195,0.85)';
 ctx.font=`13px ${FONT.sans}`;
 ctx.textAlign='left';ctx.fillText('Drag the hands to set the time.',996,580);ctx.fillText('Esc closes the close-up.',996,598);ctx.textAlign='center';ctx.fillStyle='rgba(232,220,195,0.75)';
 ctx.font=`13px ${FONT.sans}`;
 ctx.fillText('Drag either hand around the face',480,612);
 if(state.flags.clockSolved){
  ctx.save();ctx.shadowColor='rgba(255,210,120,0.8)';ctx.shadowBlur=16;ctx.fillStyle='#ffe9b0';
  ctx.font=`bold 15px ${FONT.sans}`;
  ctx.textAlign='center';ctx.fillText('7:25 — the compartment stands open',cx,612);ctx.restore();
 }
}
function drawKeypadPanel(ctx,state,panel){
 dimRoom(ctx,0.24);const k=KEYPAD;const powered=state.flags.keypadPowered;ctx.save();if(state.time < state.shakeUntil) ctx.translate(Math.sin(state.time * 70) * 6,0);ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=30;
 ctx.shadowOffsetY=12;roundRect(ctx,k.x,k.y,k.w,k.h,14);ctx.fillStyle=vgrad2(ctx,k.y,k.y+k.h,[[0,'#6c7682'],[0.35,'#48515c'],[0.75,'#333b44'],[1,'#242a31']]);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(8,10,14,0.95)';ctx.lineWidth=3;
 roundRect(ctx,k.x,k.y,k.w,k.h,14);ctx.stroke();ctx.strokeStyle='rgba(230,240,250,0.22)';ctx.lineWidth=1.5;roundRect(ctx,k.x+6,k.y+6,k.w-12,k.h-12,10);ctx.stroke();
 for(const [rx,ry] of [[k.x+18,k.y+18],[k.x+k.w-18,k.y+18],[k.x+18,k.y+k.h-18],[k.x+k.w-18,k.y+k.h-18]]){
  ctx.fillStyle='#1a2026';ctx.beginPath();ctx.arc(rx,ry,5,0,Math.PI * 2);ctx.fill();ctx.fillStyle='rgba(220,235,245,0.5)';ctx.beginPath();ctx.arc(rx-1.5,ry-1.5,1.8,0,Math.PI * 2);ctx.fill();
 }
 ctx.font=`bold 22px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f2e6cc';ctx.fillText('VAULT KEYPAD',k.x+168,k.y+28);ctx.save();ctx.shadowColor=powered ? 'rgba(110,255,170,0.95)' : 'rgba(255,80,60,0.8)';ctx.shadowBlur=12;
 ctx.fillStyle=powered ? '#8dffb8' : '#d0463a';ctx.beginPath();ctx.arc(k.x+k.w-100,k.y+28,5.5,0,Math.PI * 2);ctx.fill();ctx.restore();
 ctx.font=`bold 10px ${FONT.sans}`;
 ctx.textAlign='left';ctx.fillStyle=powered ? '#9fe0bd' : '#e09a8a';ctx.fillText(powered ? 'POWER ON' : 'NO POWER',k.x+k.w-88,k.y+29);const dx=k.sx,dy=k.sy,dw=k.sw,dh=k.sh;roundRect(ctx,dx,dy,dw,dh,8);ctx.fillStyle='#0a1614';ctx.fill();
 ctx.strokeStyle='rgba(10,12,14,0.95)';ctx.lineWidth=2.4;ctx.stroke();roundRect(ctx,dx+5,dy+5,dw-10,dh-10,5);ctx.fillStyle=powered ? vgrad2(ctx,dy,dy+dh,[[0,'#0d2f2c'],[1,'#08201f']]) : '#140c0c';ctx.fill();
 if(powered){
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=radial2(ctx,dx+dw / 2,dy+dh / 2,220,[[0,'rgba(90,220,205,0.22)'],[1,'rgba(90,220,205,0)']]);ctx.fillRect(dx,dy,dw,dh);ctx.restore();
 }
 for(let i=0; i < 4; i++){
  const cxp=dx+(dw * (i+0.5)) / 4;roundRect(ctx,cxp-34,dy+9,68,dh-18,5);ctx.fillStyle=powered ? 'rgba(14,50,46,0.7)' : 'rgba(28,16,16,0.8)';ctx.fill();ctx.strokeStyle=powered ? 'rgba(111,230,216,0.35)' : 'rgba(120,70,70,0.4)';
  ctx.lineWidth=1.2;ctx.stroke();
  ctx.font=`bold 36px ${FONT.mono}`;
  ctx.textAlign='center';ctx.textBaseline='middle';
  if(powered&&i < panel.entered.length){
   ctx.save();ctx.shadowColor='rgba(111,230,216,0.95)';ctx.shadowBlur=14;ctx.fillStyle='#c8fff6';ctx.fillText(String(panel.entered[i]),cxp,dy+dh / 2+2);ctx.restore();
  }else {
   ctx.fillStyle=powered ? 'rgba(111,230,216,0.22)' : 'rgba(150,90,90,0.3)';ctx.fillText('·',cxp,dy+dh / 2-4);
  }
 }
 for(let r=0; r < 4; r++){
  for(let c=0; c < 3; c++){
   const label=KEYPAD_KEYS[r][c];const b=keypadButtonRect(label);
   const hover=state.hover===`panel:key:${label}`;
   const pressed=state.pressedKey===label&&state.time < state.flashUntil;const isClr=label==='CLR',isOk=label==='OK';ctx.save();
   if(pressed){
    ctx.shadowColor='rgba(150,255,235,0.9)';ctx.shadowBlur=18;
   }
   roundRect(ctx,b.x,b.y,b.w,b.h,8);
   if(!powered){
    ctx.fillStyle=vgrad2(ctx,b.y,b.y+b.h,[[0,'#3a4048'],[1,'#22262c']]);
   }else if(pressed){
    ctx.fillStyle=vgrad2(ctx,b.y,b.y+b.h,[[0,'#c8fff6'],[1,'#7fe0d2']]);
   }else if(hover){
    ctx.fillStyle=vgrad2(ctx,b.y,b.y+b.h,[[0,'#dfe9f0'],[1,'#a8b6c4']]);
   }else if(isClr){
    ctx.fillStyle=vgrad2(ctx,b.y,b.y+b.h,[[0,'#d68a72'],[1,'#9a4a38']]);
   }else if(isOk){
    ctx.fillStyle=vgrad2(ctx,b.y,b.y+b.h,[[0,'#8fd6a8'],[1,'#4a9a68']]);
   }else {
    ctx.fillStyle=vgrad2(ctx,b.y,b.y+b.h,[[0,'#c2ced8'],[1,'#8a98a6']]);
   }
   ctx.fill();ctx.restore();ctx.strokeStyle='rgba(8,10,14,0.9)';ctx.lineWidth=2;roundRect(ctx,b.x,b.y,b.w,b.h,8);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.lineWidth=1;roundRect(ctx,b.x+4,b.y+4,b.w-8,5,2);ctx.stroke();
   ctx.textAlign='center';ctx.textBaseline='middle';
   if(isClr||isOk){
    ctx.fillStyle=powered ? '#1a1208' : '#5c646c';
    ctx.font=`bold 16px ${FONT.sans}`;
   }else {
    ctx.fillStyle=powered ? '#141a20' : '#4a5259';
    ctx.font=`bold 28px ${FONT.mono}`;
   }
   ctx.fillText(label,b.x+b.w / 2,b.y+b.h / 2+2);
  }
 }
 const uy=k.y+k.h-72;roundRect(ctx,k.sx,uy,k.sw,46,7);ctx.fillStyle=state.flags.codeKnown ? 'rgba(22,12,40,0.95)' : 'rgba(14,12,16,0.85)';ctx.fill();ctx.strokeStyle=state.flags.codeKnown ? 'rgba(176,124,255,0.9)' : 'rgba(120,110,140,0.4)';
 ctx.lineWidth=1.8;ctx.stroke();ctx.textAlign='left';
 ctx.font=`bold 10px ${FONT.sans}`;
 if(state.flags.codeKnown){
  ctx.fillStyle='#b99bff';ctx.fillText('UV REVEAL',k.sx+14,uy+15);ctx.save();ctx.shadowColor='rgba(176,124,255,0.95)';ctx.shadowBlur=12;ctx.fillStyle='#f0e2ff';
  ctx.font=`bold 23px ${FONT.mono}`;
  ctx.fillText('4 · 1 · 9 · 3',k.sx+14,uy+32);ctx.restore();ctx.fillStyle='rgba(232,214,255,0.65)';
  ctx.font=`10px ${FONT.sans}`;
  ctx.textAlign='right';ctx.fillText('amber · cobalt · emerald · ruby',k.sx+k.sw-12,uy+29);
 }else {
  ctx.fillStyle='rgba(170,160,190,0.6)';ctx.fillText('UV REVEAL — nothing yet',k.sx+14,uy+15);
  ctx.font=`bold 18px ${FONT.mono}`;
  ctx.fillStyle='rgba(170,160,190,0.5)';ctx.fillText('· · · ·',k.sx+14,uy+32);
 }
 ctx.textAlign='center';ctx.fillStyle='rgba(232,225,210,0.75)';
 ctx.font=`11.5px ${FONT.sans}`;
 ctx.fillText('Click or type 0–9 · four digits submit · CLR clears · Esc closes',k.x+k.w / 2,k.y+k.h-12);ctx.restore();
}
export function drawSafePanel(ctx,state,panel){
 dimRoom(ctx,0.62);const s=SAFE;const f=state.flags;ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;roundRect(ctx,s.x,s.y,s.w,s.h,14);
 ctx.fillStyle=vgrad2(ctx,s.y,s.y+s.h,[[0,'#3f6a54'],[0.45,'#2a4a3c'],[1,'#16291f']]);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(6,12,8,0.95)';ctx.lineWidth=3;roundRect(ctx,s.x,s.y,s.w,s.h,14);ctx.stroke();
 ctx.strokeStyle='rgba(199,154,74,0.55)';ctx.lineWidth=1.8;roundRect(ctx,s.x+8,s.y+8,s.w-16,s.h-16,10);ctx.stroke();panelTitle(ctx,'THE SMALL SAFE',640,s.y+30,22);
 if(f.safeOpen){
  roundRect(ctx,s.x+48,s.y+60,s.w-96,s.h-100,8);ctx.fillStyle=vgrad2(ctx,s.y+60,s.y+s.h-40,[[0,'#0b1210'],[1,'#101a16']]);ctx.fill();ctx.strokeStyle='rgba(8,14,10,0.9)';ctx.lineWidth=2;ctx.stroke();const px=640-150,py=s.y+82,pw=300,ph=250;
  ctx.save();ctx.shadowColor='rgba(0,0,0,0.6)';ctx.shadowBlur=14;roundRect(ctx,px,py,pw,ph,4);ctx.fillStyle=vgrad2(ctx,py,py+ph,[[0,'#f2e6c6'],[1,'#dcc99f']]);ctx.fill();ctx.restore();ctx.fillStyle='rgba(60,40,14,0.75)';
  ctx.font=`italic 15px ${FONT.serif}`;
  ctx.textAlign='left';ctx.textBaseline='top';wrapText(ctx,'A diary page: “Violet light shows what the eye cannot see. Read the glow, then the books in the order of the light: amber, cobalt, emerald, ruby.”',px+18,py+20,pw-36,24);
  ctx.fillStyle='#ffe4a4';
  ctx.font=`bold 13px ${FONT.sans}`;
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('The safe hangs open. Esc closes it.',640,s.y+s.h-28);return;
 }
 const { cx,cy,r }=s;ctx.save();ctx.shadowColor='rgba(0,0,0,0.6)';ctx.shadowBlur=18;ctx.shadowOffsetY=6;ctx.fillStyle=radial2(ctx,cx-30,cy-34,r * 1.5,[[0,'#ffe4a0'],[0.55,'#c79a4a'],[0.85,'#8a6420'],[1,'#5c4012']]);ctx.beginPath();
 ctx.arc(cx,cy,r,0,Math.PI * 2);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(30,18,4,0.9)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI * 2);ctx.stroke();ctx.fillStyle='#241708';
 ctx.font=`bold 12px ${FONT.mono}`;
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(let i=0; i < 40; i++){
  const a=(i / 40) * Math.PI * 2-Math.PI / 2;const isMajor=i % 5===0;ctx.beginPath();ctx.moveTo(cx+Math.cos(a) * (r-6),cy+Math.sin(a) * (r-6));ctx.lineTo(cx+Math.cos(a) * (r-(isMajor ? 16 : 11)),cy+Math.sin(a) * (r-(isMajor ? 16 : 11)));
  ctx.strokeStyle='rgba(40,26,8,0.85)';ctx.lineWidth=isMajor ? 2.4 : 1.2;ctx.stroke();
  if(isMajor){
   ctx.save();ctx.translate(cx+Math.cos(a) * (r-26),cy+Math.sin(a) * (r-26));ctx.rotate(a+Math.PI / 2);ctx.fillText(String(i),0,0);ctx.restore();
  }
 }
 const dialA=(panel.dial / 40) * Math.PI * 2-Math.PI / 2;ctx.save();ctx.translate(cx,cy);ctx.rotate(dialA);const knob=ctx.createRadialGradient(-10,-12,6,0,0,52);knob.addColorStop(0,'#f2f6fa');knob.addColorStop(0.55,'#9aa6b2');
 knob.addColorStop(1,'#3e4752');ctx.fillStyle=knob;ctx.beginPath();ctx.arc(0,0,50,0,Math.PI * 2);ctx.fill();ctx.strokeStyle='rgba(10,12,16,0.9)';ctx.lineWidth=2.4;ctx.stroke();
 for(let i=0; i < 8; i++){
  const a=(i / 8) * Math.PI * 2;ctx.strokeStyle='rgba(30,36,44,0.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(Math.cos(a) * 36,Math.sin(a) * 36);ctx.lineTo(Math.cos(a) * 46,Math.sin(a) * 46);ctx.stroke();
 }
 ctx.fillStyle='#ff6a55';ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(-8,-30);ctx.lineTo(8,-30);ctx.closePath();ctx.fill();ctx.restore();ctx.fillStyle='#ffe4a0';ctx.beginPath();ctx.moveTo(cx,cy-r-16);ctx.lineTo(cx-11,cy-r-2);
 ctx.lineTo(cx+11,cy-r-2);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(30,18,4,0.9)';ctx.lineWidth=1.8;ctx.stroke();
 for(const [side,sx] of [['left',cx-150],['right',cx+150]]){
  const hov=state.hover===`panel:safe:${side}`;
  ctx.save();ctx.fillStyle=hov ? 'rgba(90,70,30,0.95)' : 'rgba(14,24,20,0.85)';ctx.beginPath();ctx.arc(sx,cy,24,0,Math.PI * 2);ctx.fill();ctx.strokeStyle=hov ? '#ffe4a0' : 'rgba(199,154,74,0.85)';ctx.lineWidth=2;ctx.stroke();
  ctx.strokeStyle='#ffe4a0';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';const d=side==='left' ? -1 : 1;ctx.beginPath();ctx.moveTo(sx+d * 6,cy-9);ctx.lineTo(sx-d * 5,cy);ctx.lineTo(sx+d * 6,cy+9);ctx.stroke();ctx.restore();
 }
 roundRect(ctx,cx-160,cy+110,320,42,7);ctx.fillStyle='rgba(8,14,10,0.9)';ctx.fill();ctx.strokeStyle='rgba(199,154,74,0.8)';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#ffe9b0';
 ctx.font=`bold 24px ${FONT.mono}`;
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(`DIAL ${String(panel.dial).padStart(2, '0')}`,cx-76,cy+132);
 ctx.fillStyle='rgba(255,230,180,0.85)';
 ctx.font=`bold 16px ${FONT.mono}`;
 ctx.fillText(panel.entered.length ? `LOCKED ${panel.entered.join(' · ')}` : 'LOCKED —',cx+78,cy+132);
 const hovT=state.hover==='panel:safe:turn';roundRect(ctx,cx-88,cy+168,176,46,9);ctx.fillStyle=hovT ? vgrad2(ctx,cy+168,cy+214,[[0,'#ffe4a0'],[1,'#c79a4a']]) : vgrad2(ctx,cy+168,cy+214,[[0,'#3c5a4a'],[1,'#22382c']]);ctx.fill();
 ctx.strokeStyle=hovT ? '#fff0c8' : 'rgba(199,154,74,0.9)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=hovT ? '#20160a' : '#ffe9c0';
 ctx.font=`bold 16px ${FONT.sans}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TURN',cx,cy+192);ctx.fillStyle='rgba(232,225,205,0.82)';
 ctx.font=`13px ${FONT.sans}`;
 ctx.fillText('Two numbers open it — the hour and minute she stopped at.',cx,cy+240);ctx.fillStyle='rgba(232,225,205,0.6)';
 ctx.font=`12px ${FONT.sans}`;
 ctx.fillText('Drag the dial, use ← →, or click the arrows · TURN locks each number · Esc closes',cx,cy+262);
}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){
 const words=text.split(' ');let line='';let yy=y;
 for(const w of words){
  const test=line ? line+' '+w : w;
  if(ctx.measureText(test).width > maxWidth&&line){
   ctx.fillText(line,x,yy);line=w;yy += lineHeight;
  }else {
   line=test;
  }
 }
 if(line) ctx.fillText(line,x,yy);return yy+lineHeight;
}
function drawLetterPanel(ctx,state){
 dimRoom(ctx,0.64);const c=CARD.letter;ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;roundRect(ctx,c.x,c.y,c.w,c.h,6);ctx.fillStyle=vgrad2(ctx,c.y,c.y+c.h,[[0,'#f4e8c8'],[0.5,'#ead9b0'],[1,'#d6c091']]);
 ctx.fill();ctx.restore();ctx.strokeStyle='rgba(90,64,26,0.75)';ctx.lineWidth=2.5;roundRect(ctx,c.x,c.y,c.w,c.h,6);ctx.stroke();ctx.strokeStyle='rgba(120,90,40,0.25)';ctx.lineWidth=1;roundRect(ctx,c.x+10,c.y+10,c.w-20,c.h-20,3);
 ctx.stroke();ctx.strokeStyle='rgba(120,90,50,0.16)';
 for(let i=0; i < 13; i++){
  const ly=c.y+108+i * 34;ctx.beginPath();ctx.moveTo(c.x+34,ly);ctx.lineTo(c.x+c.w-34,ly);ctx.stroke();
 }
 ctx.fillStyle='#5a3218';
 ctx.font=`italic bold 22px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('A letter, sealed in wax',c.x+c.w / 2,c.y+44);ctx.strokeStyle='rgba(90,50,24,0.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(c.x+110,c.y+62);ctx.lineTo(c.x+c.w-110,c.y+62);
 ctx.stroke();ctx.fillStyle='#261a0c';
 ctx.font=`italic 20px ${FONT.serif}`;
 ctx.textAlign='left';ctx.textBaseline='top';let y=c.y+84;
 for(const para of CLUES.letter){
  if(para.startsWith('—')){
   ctx.font=`italic bold 19px ${FONT.serif}`;
   ctx.textAlign='right';ctx.fillStyle='#4a2c12';ctx.fillText(para,c.x+c.w-44,y+8);ctx.textAlign='left';
   ctx.font=`italic 20px ${FONT.serif}`;
   ctx.fillStyle='#261a0c';y += 34;
  }else {
   y=wrapText(ctx,para,c.x+40,y,c.w-80,32)+4;
  }
 }
 const sx=c.x+c.w-72,sy=c.y+c.h-68;ctx.save();ctx.shadowColor='rgba(0,0,0,0.45)';ctx.shadowBlur=8;ctx.shadowOffsetY=3;ctx.fillStyle=radial2(ctx,sx-8,sy-8,26,[[0,'#e06a5a'],[0.6,'#a52a24'],[1,'#641410']]);ctx.beginPath();
 ctx.arc(sx,sy,23,0,Math.PI * 2);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(255,180,150,0.4)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx,sy,16,0,Math.PI * 2);ctx.stroke();ctx.fillStyle='#ffd9c0';
 ctx.font=`bold 18px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('T',sx,sy+1);ctx.fillStyle='rgba(60,42,20,0.7)';
 ctx.font=`12px ${FONT.sans}`;
 ctx.fillText('Esc or click outside to close',c.x+c.w / 2,c.y+c.h-18);
}
function drawBookshelfPanel(ctx,state){
 dimRoom(ctx,0.64);const c=CARD.bookshelf;ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;roundRect(ctx,c.x,c.y,c.w,c.h,10);
 ctx.fillStyle=vgrad2(ctx,c.y,c.y+c.h,[[0,'#3e2612'],[0.5,'#2a180c'],[1,'#1a0e06']]);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(199,154,74,0.85)';ctx.lineWidth=2.5;roundRect(ctx,c.x,c.y,c.w,c.h,10);ctx.stroke();
 panelTitle(ctx,'THE CLOCKMAKER’S BOOKS',640,c.y+32,22);roundRect(ctx,640-230,c.y+52,460,30,4);ctx.fillStyle=vgrad2(ctx,c.y+52,c.y+82,[[0,'#33240f'],[1,'#1a1108']]);ctx.fill();ctx.strokeStyle='rgba(199,154,74,0.85)';ctx.lineWidth=1.4;
 ctx.stroke();ctx.fillStyle='#f0d68c';
 ctx.font=`bold 13px ${FONT.sans}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(CLUES.bookshelfPlaque,640,c.y+67.5);const w=92,h=210,gap=28;const startX=640-(4 * w+3 * gap) / 2;const topY=c.y+106;
 for(let i=0; i < 4; i++){
  const book=BOOK_ORDER[BOOK_SHELF_ORDER[i]];const x=startX+i * (w+gap);ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fillRect(x+6,topY+h,w,10);ctx.save();ctx.shadowColor='rgba(0,0,0,0.5)';ctx.shadowBlur=10;ctx.shadowOffsetY=5;
  roundRect(ctx,x,topY,w,h,5);ctx.fillStyle=vgrad2(ctx,topY,topY+h,[[0,book.hex],[0.75,book.hex],[1,'rgba(0,0,0,0.5)']]);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(10,6,3,0.9)';ctx.lineWidth=2.4;roundRect(ctx,x,topY,w,h,5);ctx.stroke();
  ctx.fillStyle='rgba(255,230,160,0.85)';ctx.fillRect(x+8,topY+18,w-16,4);ctx.fillRect(x+8,topY+32,w-16,2);ctx.fillRect(x+8,topY+h-34,w-16,2);ctx.fillRect(x+8,topY+h-22,w-16,4);ctx.fillStyle='rgba(255,255,255,0.16)';
  ctx.fillRect(x+6,topY+6,6,h-12);ctx.save();ctx.shadowColor='rgba(0,0,0,0.6)';ctx.shadowBlur=6;ctx.fillStyle='#fff2cc';
  ctx.font=`bold 58px ${FONT.serif}`;
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(book.digit,x+w / 2,topY+h / 2+2);ctx.restore();ctx.fillStyle='rgba(240,222,180,0.9)';
  ctx.font=`bold 13px ${FONT.sans}`;
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(book.colour.toUpperCase(),x+w / 2,topY+h+30);
 }
 ctx.fillStyle=vgrad2(ctx,topY+h,topY+h+12,[[0,'#7a4a24'],[1,'#3a200e']]);ctx.fillRect(startX-26,topY+h,4 * w+3 * gap+52,12);ctx.strokeStyle='rgba(10,6,3,0.9)';ctx.lineWidth=1.8;ctx.strokeRect(startX-26,topY+h,4 * w+3 * gap+52,12);
 ctx.fillStyle='rgba(240,228,200,0.9)';
 ctx.font=`15px ${FONT.sans}`;
 ctx.textAlign='center';ctx.fillText('The plaque names the order of the light.',640,c.y+378);ctx.fillStyle='rgba(232,196,119,0.95)';
 ctx.font=`bold 15px ${FONT.sans}`;
 ctx.fillText('Shine the UV torch on the portrait to see the colours glow.',640,c.y+404);ctx.fillStyle='rgba(232,225,205,0.6)';
 ctx.font=`12px ${FONT.sans}`;
 ctx.fillText('Esc or click outside to close',640,c.y+c.h-20);
}
function drawPortraitPanel(ctx,state,panel){
 dimRoom(ctx,0.64);const c=CARD.portrait;const uv=!!panel.uv&&state.flags.codeKnown;ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;roundRect(ctx,c.x,c.y,c.w,c.h,10);
 ctx.fillStyle=vgrad2(ctx,c.y,c.y+c.h,[[0,'#1f3530'],[1,'#0c1a18']]);ctx.fill();ctx.restore();ctx.strokeStyle=uv ? 'rgba(176,124,255,0.9)' : 'rgba(199,154,74,0.85)';ctx.lineWidth=2.5;roundRect(ctx,c.x,c.y,c.w,c.h,10);ctx.stroke();
 panelTitle(ctx,'THE CLOCKMAKER',640,c.y+30,22);const fx=456,fy=c.y+52,fw=368,fh=362;ctx.fillStyle=vgrad2(ctx,fy,fy+fh,[[0,'#f0cf8a'],[0.3,'#b0873c'],[0.65,'#8a6420'],[1,'#d0a850']]);roundRect(ctx,fx,fy,fw,fh,5);ctx.fill();
 ctx.strokeStyle='rgba(40,24,6,0.9)';ctx.lineWidth=2.5;ctx.stroke();roundRect(ctx,fx+14,fy+14,fw-28,fh-28,3);ctx.strokeStyle='rgba(60,40,10,0.9)';ctx.lineWidth=2;ctx.stroke();const x0=fx+28,y0=fy+28,cw=fw-56,ch=fh-56;ctx.save();
 roundRect(ctx,x0,y0,cw,ch,2);ctx.clip();ctx.fillStyle=radial2(ctx,640,y0+100,260,[[0,'#4a4636'],[0.55,'#262a22'],[1,'#11140f']]);ctx.fillRect(x0,y0,cw,ch);const px=640;ctx.fillStyle='#1c1a18';ctx.beginPath();ctx.moveTo(x0,y0+ch);
 ctx.quadraticCurveTo(px-104,y0+250,px-40,y0+232);ctx.lineTo(px+40,y0+232);ctx.quadraticCurveTo(px+104,y0+250,x0+cw,y0+ch);ctx.closePath();ctx.fill();ctx.fillStyle='#e8e2d0';ctx.beginPath();ctx.moveTo(px-40,y0+232);ctx.lineTo(px,y0+282);
 ctx.lineTo(px+40,y0+232);ctx.lineTo(px+20,y0+222);ctx.lineTo(px-20,y0+222);ctx.closePath();ctx.fill();ctx.fillStyle='#6d2230';ctx.beginPath();ctx.moveTo(px-18,y0+246);ctx.lineTo(px,y0+292);ctx.lineTo(px+18,y0+246);ctx.closePath();
 ctx.fill();ctx.fillStyle='#d6a57e';ctx.beginPath();ctx.ellipse(px,y0+160,50,63,0,0,Math.PI * 2);ctx.fill();ctx.fillStyle='rgba(120,80,50,0.25)';ctx.beginPath();ctx.ellipse(px+18,y0+166,26,46,0.1,0,Math.PI * 2);ctx.fill();
 ctx.fillStyle='#b8b4a8';ctx.beginPath();ctx.ellipse(px-48,y0+150,16,42,0.12,0,Math.PI * 2);ctx.ellipse(px+48,y0+150,16,42,-0.12,0,Math.PI * 2);ctx.fill();ctx.beginPath();ctx.ellipse(px,y0+104,50,20,0,Math.PI,0);ctx.fill();ctx.beginPath();
 ctx.moveTo(px-38,y0+186);ctx.quadraticCurveTo(px,y0+262,px+38,y0+186);ctx.quadraticCurveTo(px,y0+214,px-38,y0+186);ctx.fill();ctx.strokeStyle='#2a2218';ctx.lineWidth=3.4;ctx.beginPath();ctx.arc(px-19,y0+156,13,0,Math.PI * 2);
 ctx.arc(px+19,y0+156,13,0,Math.PI * 2);ctx.moveTo(px-6,y0+156);ctx.lineTo(px+6,y0+156);ctx.stroke();ctx.fillStyle='#1c1610';ctx.beginPath();ctx.arc(px-19,y0+156,4,0,Math.PI * 2);ctx.arc(px+19,y0+156,4,0,Math.PI * 2);ctx.fill();
 ctx.strokeStyle='#6a6660';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px-32,y0+136);ctx.lineTo(px-8,y0+140);ctx.moveTo(px+32,y0+136);ctx.lineTo(px+8,y0+140);ctx.stroke();ctx.strokeStyle='rgba(110,70,45,0.85)';ctx.lineWidth=2.6;
 ctx.beginPath();ctx.moveTo(px,y0+160);ctx.lineTo(px-3,y0+180);ctx.lineTo(px+5,y0+183);ctx.stroke();ctx.beginPath();ctx.moveTo(px-14,y0+200);ctx.lineTo(px+14,y0+200);ctx.stroke();
 if(uv){
  const glow=0.85+0.15 * Math.sin(state.time * 3.1);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(120,70,230,0.34)';ctx.beginPath();ctx.moveTo(x0+cw+10,y0-10);ctx.lineTo(x0+cw+10,y0+120);ctx.lineTo(x0+20,y0+ch);
  ctx.lineTo(x0+20,y0+120);ctx.closePath();ctx.fill();
  ctx.fillStyle=radial2(ctx,px,y0+258,170,[[0,`rgba(176,124,255,${0.42 * glow})`],[0.6,`rgba(140,90,240,${0.18 * glow})`],[1,'rgba(120,70,220,0)']]);
  ctx.fillRect(x0,y0,cw,ch);ctx.restore();const digits=CODE;const cols=['#e0a020','#2b6fd6','#1e9c5a','#c23a3a'];const names=['amber','cobalt','emerald','ruby'];
  for(let i=0; i < 4; i++){
   const dxp=px-126+i * 84;const dyp=y0+262;ctx.save();ctx.shadowColor='rgba(200,150,255,1)';ctx.shadowBlur=18;ctx.fillStyle='#fbf2ff';
   ctx.font=`bold 46px ${FONT.mono}`;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(digits[i]),dxp,dyp);ctx.restore();ctx.save();ctx.shadowColor=cols[i];ctx.shadowBlur=10;ctx.fillStyle=cols[i];ctx.beginPath();ctx.arc(dxp,dyp+36,8,0,Math.PI * 2);
   ctx.fill();ctx.restore();ctx.fillStyle=cols[i];
   ctx.font=`bold 10px ${FONT.sans}`;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(names[i],dxp,dyp+54);
  }
 }else {
  ctx.fillStyle='rgba(10,10,10,0.22)';ctx.fillRect(x0,y0,cw,ch);
 }
 ctx.restore();roundRect(ctx,x0,y0,cw,ch,2);ctx.strokeStyle='rgba(0,0,0,0.65)';ctx.lineWidth=4;ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';
 if(uv){
  ctx.fillStyle='#e8d6ff';
  ctx.font=`bold 16px ${FONT.sans}`;
  ctx.fillText('Violet light reveals: 4 · 1 · 9 · 3',640,c.y+436);ctx.fillStyle='rgba(220,205,245,0.75)';
  ctx.font=`12.5px ${FONT.sans}`;
  ctx.fillText('Read the bookshelf spines in the order of the light.',640,c.y+458);
 }else {
  ctx.fillStyle='rgba(240,228,200,0.9)';
  ctx.font=`15px ${FONT.sans}`;
  ctx.fillText('Ordinary light hides what the clockmaker sealed.',640,c.y+436);ctx.fillStyle='rgba(232,196,119,0.85)';
  ctx.font=`12.5px ${FONT.sans}`;
  ctx.fillText('A different kind of light might show more.',640,c.y+458);
 }
 ctx.fillStyle='rgba(232,225,205,0.55)';
 ctx.font=`12px ${FONT.sans}`;
 ctx.fillText('Esc or click outside to close',640,c.y+c.h-20);
}
export const WIN_CARD={ x: 684,y: 108,w: 552,h: 504,btn: { x: 800,y: 452,w: 320,h: 52 } };export const LOSE_CARD={ x: 420,y: 204,w: 440,h: 286,btn: { x: 560,y: 408,w: 160,h: 46 } };
function drawWinPanel(ctx,state){
 const c=WIN_CARD;const score=Math.max(0,Math.floor(state.timeLeft)) * 10-Math.max(0,state.hintsUsed-3) * 150;const veil=ctx.createLinearGradient(640,0,W,0);veil.addColorStop(0,'rgba(6,14,12,0)');
 veil.addColorStop(0.35,'rgba(6,14,12,0.72)');veil.addColorStop(1,'rgba(6,14,12,0.86)');ctx.fillStyle=veil;ctx.fillRect(620,HUD_H,W-620,INV_Y-HUD_H);ctx.save();ctx.shadowColor='rgba(0,0,0,0.75)';ctx.shadowBlur=34;ctx.shadowOffsetY=12;
 roundRect(ctx,c.x,c.y,c.w,c.h,14);ctx.fillStyle=vgrad2(ctx,c.y,c.y+c.h,[[0,'#1c3a32'],[0.5,'#102622'],[1,'#081512']]);ctx.fill();ctx.restore();ctx.strokeStyle='#c79a4a';ctx.lineWidth=3;roundRect(ctx,c.x,c.y,c.w,c.h,14);ctx.stroke();
 ctx.strokeStyle='rgba(255,225,160,0.35)';ctx.lineWidth=1.2;roundRect(ctx,c.x+8,c.y+8,c.w-16,c.h-16,9);ctx.stroke();const cx=c.x+c.w / 2;ctx.save();ctx.translate(cx,c.y+62);ctx.globalCompositeOperation='lighter';
 for(let i=0; i < 14; i++){
  const a=(i / 14) * Math.PI * 2+state.time * 0.15;
  ctx.strokeStyle=`rgba(255,210,120,${0.06 + 0.03 * Math.sin(state.time * 2 + i)})`;
  ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(Math.cos(a) * 40,Math.sin(a) * 40);ctx.lineTo(Math.cos(a) * 230,Math.sin(a) * 230);ctx.stroke();
 }
 ctx.restore();ctx.save();ctx.shadowColor='rgba(255,190,90,0.95)';ctx.shadowBlur=24;ctx.fillStyle='#ffe9b0';
 ctx.font=`bold 46px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('VAULT OPEN!',cx,c.y+66);ctx.restore();ctx.fillStyle='rgba(240,228,200,0.9)';
 ctx.font=`italic 15px ${FONT.serif}`;
 ctx.fillText('The steel swings wide and dawn pours in.',cx,c.y+104);ctx.strokeStyle='rgba(199,154,74,0.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(c.x+54,c.y+124);ctx.lineTo(c.x+c.w-54,c.y+124);ctx.stroke();
 const rows=[
  ['TIME REMAINING',fmt(state.timeLeft)],
  ['HINTS USED',String(state.hintsUsed)],
  ['SCORE',String(score)],
 ];
 for(let i=0; i < rows.length; i++){
  const ry=c.y+152+i * 58;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='rgba(210,225,215,0.75)';
  ctx.font=`bold 12px ${FONT.sans}`;
  ctx.fillText(rows[i][0],c.x+58,ry);ctx.textAlign='right';ctx.fillStyle=i===2 ? '#ffe4a4' : '#f3e6c8';
  ctx.font=`bold ${i === 2 ? 32 : 28}px ${FONT.mono}`;
  ctx.fillText(rows[i][1],c.x+c.w-58,ry+2);ctx.strokeStyle='rgba(199,154,74,0.28)';ctx.lineWidth=1;ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(c.x+54,ry+26);ctx.lineTo(c.x+c.w-54,ry+26);ctx.stroke();ctx.setLineDash([]);
 }
 const b=c.btn;const hov=state.hover==='win:again';ctx.save();
 if(hov){
  ctx.shadowColor='rgba(255,200,110,0.9)';ctx.shadowBlur=20;
 }
 roundRect(ctx,b.x,b.y,b.w,b.h,9);ctx.fillStyle=hov ? vgrad2(ctx,b.y,b.y+b.h,[[0,'#fff0c0'],[1,'#e0b05a']]) : vgrad2(ctx,b.y,b.y+b.h,[[0,'#ffd987'],[0.55,'#d99f3c'],[1,'#a8701f']]);ctx.fill();ctx.restore();ctx.strokeStyle='#ffe9b0';
 ctx.lineWidth=1.6;roundRect(ctx,b.x,b.y,b.w,b.h,9);ctx.stroke();ctx.fillStyle='#1d1306';
 ctx.font=`bold 17px ${FONT.sans}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('PLAY AGAIN  ·  R',b.x+b.w / 2,b.y+b.h / 2+1);ctx.fillStyle='rgba(220,230,220,0.62)';
 ctx.font=`12px ${FONT.sans}`;
 ctx.fillText('You escaped the Clockmaker’s Vault.',cx,c.y+c.h-34);ctx.fillStyle='rgba(232,196,119,0.75)';
 ctx.font=`11px ${FONT.sans}`;
 ctx.fillText('Thanks for playing.',cx,c.y+c.h-16);
}
function fmt(seconds){
 const s=Math.max(0,Math.ceil(seconds));
 return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function drawLosePanel(ctx,state){
 dimRoom(ctx,0.72);const c=LOSE_CARD;ctx.save();ctx.shadowColor='rgba(0,0,0,0.8)';ctx.shadowBlur=34;ctx.shadowOffsetY=12;roundRect(ctx,c.x,c.y,c.w,c.h,14);ctx.fillStyle=vgrad2(ctx,c.y,c.y+c.h,[[0,'#341a18'],[0.5,'#1e0e0d'],[1,'#100706']]);
 ctx.fill();ctx.restore();ctx.strokeStyle='rgba(200,80,64,0.9)';ctx.lineWidth=3;roundRect(ctx,c.x,c.y,c.w,c.h,14);ctx.stroke();const cx=c.x+c.w / 2;ctx.save();ctx.shadowColor='rgba(255,90,60,0.85)';ctx.shadowBlur=20;ctx.fillStyle='#ff8a70';
 ctx.font=`bold 44px ${FONT.serif}`;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TIME’S UP',cx,c.y+62);ctx.restore();ctx.fillStyle='rgba(240,220,205,0.9)';
 ctx.font=`italic 15px ${FONT.serif}`;
 ctx.textAlign='center';ctx.fillText('The night watch unlocks the door and finds you at the workbench.',cx,c.y+108);ctx.fillText('The vault keeps its secret — for now.',cx,c.y+132);ctx.fillStyle='rgba(232,196,119,0.85)';
 ctx.font=`bold 13px ${FONT.sans}`;
 ctx.fillText(`HINTS USED  ${state.hintsUsed}`,cx,c.y+168);
 const b=c.btn;const hov=state.hover==='lose:retry';roundRect(ctx,b.x,b.y,b.w,b.h,9);ctx.fillStyle=hov ? vgrad2(ctx,b.y,b.y+b.h,[[0,'#fff0c0'],[1,'#e0b05a']]) : vgrad2(ctx,b.y,b.y+b.h,[[0,'#ffd987'],[0.55,'#d99f3c'],[1,'#a8701f']]);
 ctx.fill();ctx.strokeStyle='#ffe9b0';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#1d1306';
 ctx.font=`bold 17px ${FONT.sans}`;
 ctx.fillText('RETRY  ·  R',cx,b.y+b.h / 2+1);
}
function drawPauseVeil(ctx,state){
 dimRoom(ctx,0.58);ctx.textAlign='center';ctx.textBaseline='middle';ctx.save();ctx.shadowColor='rgba(0,0,0,0.8)';ctx.shadowBlur=16;ctx.fillStyle='#ffe9b0';
 ctx.font=`bold 52px ${FONT.serif}`;
 ctx.fillText('PAUSED',W / 2,320);ctx.restore();ctx.fillStyle='rgba(240,228,200,0.85)';
 ctx.font=`16px ${FONT.sans}`;
 ctx.fillText('Press P to resume — the night watch waits.',W / 2,372);
}
export function drawPanel(ctx,state){
 const p=state.panel;if(!p) return;if(p.kind==='clock') drawClockPanel(ctx,state,p);else if(p.kind==='keypad') drawKeypadPanel(ctx,state,p);else if(p.kind==='safe') drawSafePanel(ctx,state,p);
 else if(p.kind==='letter') drawLetterPanel(ctx,state);else if(p.kind==='bookshelf') drawBookshelfPanel(ctx,state);else if(p.kind==='portrait') drawPortraitPanel(ctx,state,p);
}
export function drawOverlays(ctx,state){
 if(state.flags.lost) drawLosePanel(ctx,state);else if(state.flags.won) drawWinPanel(ctx,state);else if(state.paused) drawPauseVeil(ctx,state);
}
export function hudHit(state,x,y){
 if(y > HUD_H) return null;if(inside(HUD_BTN.hint,x,y)) return 'hud:hint';if(inside(HUD_BTN.mute,x,y)) return 'hud:mute';return null;
}
export function inventoryHit(state,x,y){
 if(y < INV_Y) return null;
 for(let i=0; i < SLOT.n; i++){
  const r=slotRect(i);if(inside(r,x,y)) return { index: i,item: state.inventory[i]||null };
 }
 return null;
}
export function overlayHit(state,x,y){
 if(state.flags.won&&inside(WIN_CARD.btn,x,y)) return 'win:again';if(state.flags.lost&&inside(LOSE_CARD.btn,x,y)) return 'lose:retry';if(state.paused) return 'pause:resume';return null;
}
export function clockHandAt(state,x,y){
 const p=state.panel;if(!p||p.kind!=='clock') return null;const { cx,cy,faceR,ringR }=CLOCK;const { hA,mA }=clockAngles(p.hour,p.minute);const hx=cx+Math.cos(hA) * 98,hy=cy+Math.sin(hA) * 98;
 const mx=cx+Math.cos(mA) * 146,my=cy+Math.sin(mA) * 146;const dh=Math.hypot(x-hx,y-hy);const dm=Math.hypot(x-mx,y-my);if(dh < 46||dm < 46) return dh<=dm ? 'hour' : 'minute';const dist=Math.hypot(x-cx,y-cy);if(dist > ringR) return null;
 if(dist < 14) return 'minute';const ang=Math.atan2(y-cy,x-cx);
 const norm=(a)=>{
  let d=a-ang;while(d > Math.PI) d -= Math.PI * 2;while(d < -Math.PI) d += Math.PI * 2;return Math.abs(d);
 };return norm(mA)<=norm(hA) ? 'minute' : 'hour';
}
export function panelHit(state,x,y){
 const p=state.panel;if(!p) return null;
 if(p.kind==='keypad'){
  for(const row of KEYPAD_KEYS){
   for(const label of row){
    const b=keypadButtonRect(label);if(inside(b,x,y)) return { type: 'key',key: label };
   }
  }
  if(x>=KEYPAD.x&&x<=KEYPAD.x+KEYPAD.w&&y>=KEYPAD.y&&y<=KEYPAD.y+KEYPAD.h) return { type: 'none' };return { type: 'close' };
 }
 if(p.kind==='clock'){
  const hand=clockHandAt(state,x,y);if(hand) return { type: 'drag',hand };const c=CLOCK.comp;if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h) return { type: 'none' };if(x>=760&&x<=980&&y>=568&&y<=608) return { type: 'none' };
  return { type: 'close' };
 }
 if(p.kind==='safe'){
  if(state.flags.safeOpen) return { type: 'close' };const s=SAFE;if(Math.hypot(x-(s.cx-150),y-s.cy)<=28) return { type: 'safeStep',delta: -1 };if(Math.hypot(x-(s.cx+150),y-s.cy)<=28) return { type: 'safeStep',delta: 1 };
  if(x>=s.cx-88&&x<=s.cx+88&&y>=s.cy+168&&y<=s.cy+214) return { type: 'safeTurn' };if(Math.hypot(x-s.cx,y-s.cy)<=s.r+8) return { type: 'dragDial' };if(x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h) return { type: 'none' };return { type: 'close' };
 }
 const c=CARD[p.kind];if(c&&x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h) return { type: 'none' };return { type: 'close' };
}
export function panelDragStart(state,x,y){
 const p=state.panel;if(!p) return null;
 if(p.kind==='clock'){
  const hand=clockHandAt(state,x,y);
  if(hand){
   p.drag=hand;return hand;
  }
 }
 if(p.kind==='safe'&&!state.flags.safeOpen&&Math.hypot(x-SAFE.cx,y-SAFE.cy)<=SAFE.r+8){
  p.drag='dial';return 'dial';
 }
 return null;
}
export function panelDragMove(state,x,y,setClockHand,setSafeDial){
 const p=state.panel;if(!p||!p.drag) return null;
 if(p.kind==='clock'||(p.kind==='clock'&&p.drag==='dial')){
  const angle=Math.atan2(y-CLOCK.cy,x-CLOCK.cx)+Math.PI / 2;return setClockHand(state,p.drag,angle);
 }
 if(p.kind==='safe'&&p.drag==='dial'){
  let angle=Math.atan2(y-SAFE.cy,x-SAFE.cx)+Math.PI / 2;if(angle < 0) angle += Math.PI * 2;const n=Math.round((angle / (Math.PI * 2)) * 40) % 40;return setSafeDial(state,n);
 }
 return null;
}
export function panelDragEnd(state){
 if(state.panel) state.panel.drag=null;
}
