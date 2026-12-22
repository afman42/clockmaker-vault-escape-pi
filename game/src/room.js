// room.js — paints the three walls of the workshop as a warm 2.5D stage: shell, floor,
import { W,H,HUD_H,INV_Y,PALETTE,FONT,HOTSPOTS,ARROWS,WALLS,CODE } from './config.js';
export function roundRect(c,x,y,w,h,r){
 const rr=Math.max(0,Math.min(r,Math.min(w,h) / 2));c.beginPath();c.moveTo(x+rr,y);c.lineTo(x+w-rr,y);c.quadraticCurveTo(x+w,y,x+w,y+rr);c.lineTo(x+w,y+h-rr);c.quadraticCurveTo(x+w,y+h,x+w-rr,y+h);c.lineTo(x+rr,y+h);
 c.quadraticCurveTo(x,y+h,x,y+h-rr);c.lineTo(x,y+rr);c.quadraticCurveTo(x,y,x+rr,y);c.closePath();
}
function vgrad(c,x,y0,y1,stops){
 const g=c.createLinearGradient(x,y0,x,y1);for(const [p,v] of stops) g.addColorStop(p,v);return g;
}
function hgrad(c,x0,x1,y,stops){
 const g=c.createLinearGradient(x0,y,x1,y);for(const [p,v] of stops) g.addColorStop(p,v);return g;
}
function radial(c,cx,cy,r,stops){
 const g=c.createRadialGradient(cx,cy,0,cx,cy,r);for(const [p,v] of stops) g.addColorStop(p,v);return g;
}
function shadowEllipse(c,cx,cy,rx,ry,alpha=0.4){
 c.save();c.globalAlpha=alpha;c.fillStyle=radial(c,cx,cy,Math.max(rx,ry),[[0,'rgba(0,0,0,0.85)'],[0.65,'rgba(0,0,0,0.4)'],[1,'rgba(0,0,0,0)']]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,Math.PI * 2);c.fill();c.restore();
}
export function drawGear(c,cx,cy,r,teeth,rot,light='#e8c477',dark='#8a6420',hub='#3a2a10'){
 const outer=r;const inner=r * 0.76;const step=(Math.PI * 2) / teeth;c.save();c.translate(cx,cy);c.rotate(rot);const g=c.createRadialGradient(-r * 0.3,-r * 0.3,r * 0.15,0,0,r);g.addColorStop(0,light);g.addColorStop(0.7,dark);
 g.addColorStop(1,'#5c3f12');c.fillStyle=g;c.strokeStyle='rgba(50,30,6,0.85)';c.lineWidth=Math.max(1,r * 0.06);c.beginPath();
 for(let i=0; i < teeth; i++){
  const a=i * step;c.arc(0,0,outer,a,a+step * 0.52);c.arc(0,0,inner,a+step * 0.52,a+step);
 }
 c.closePath();c.fill();c.stroke();c.beginPath();c.arc(0,0,r * 0.3,0,Math.PI * 2);c.fillStyle=hub;c.fill();c.beginPath();c.arc(0,0,r * 0.52,0,Math.PI * 2);c.strokeStyle='rgba(255,235,180,0.35)';
 c.lineWidth=Math.max(1,r * 0.05);c.stroke();c.restore();
}
function sparkle(c,x,y,size,alpha,hue='255,232,170'){
 c.save();c.globalAlpha=alpha;c.translate(x,y);
 c.fillStyle=`rgba(${hue},0.95)`;
 c.shadowColor=`rgba(${hue},0.9)`;
 c.shadowBlur=size * 2.3;c.beginPath();c.moveTo(0,-size);c.quadraticCurveTo(size * 0.18,-size * 0.18,size,0);c.quadraticCurveTo(size * 0.18,size * 0.18,0,size);c.quadraticCurveTo(-size * 0.18,size * 0.18,-size,0);
 c.quadraticCurveTo(-size * 0.18,-size * 0.18,0,-size);c.fill();c.beginPath();c.arc(0,0,size * 0.2,0,Math.PI * 2);c.fill();c.restore();
}
function plaque(c,x,y,w,h,text,size=14,color='#e8cf98'){
 roundRect(c,x,y,w,h,3);c.fillStyle=vgrad(c,x,y,y+h,[[0,'#33240f'],[1,'#1a1108']]);c.fill();c.strokeStyle='rgba(199,154,74,0.75)';c.lineWidth=1.2;c.stroke();c.fillStyle=color;
 c.font=`${size}px ${FONT.serif}`;
 c.textAlign='center';c.textBaseline='middle';c.fillText(text,x+w / 2,y+h / 2+0.5);
}
function drawDamask(c){
 c.save();c.beginPath();c.rect(0,HUD_H,W,330-HUD_H+6);c.clip();c.strokeStyle='rgba(160,230,210,0.13)';c.lineWidth=1;
 for(let row=0; row < 8; row++){
  for(let col=0; col < 21; col++){
   const cx=col * 64+(row % 2===0 ? 0 : 32)-10;const cy=86+row * 44;const s=9;c.beginPath();c.moveTo(cx,cy-s);c.quadraticCurveTo(cx+s * 0.7,cy,cx,cy+s);c.quadraticCurveTo(cx-s * 0.7,cy,cx,cy-s);c.stroke();c.beginPath();
   c.arc(cx,cy,1.6,0,Math.PI * 2);c.fillStyle='rgba(180,235,215,0.17)';c.fill();
  }
 }
 c.restore();
}
function drawWainscot(c){
 const top=330;c.fillStyle=vgrad(c,0,top-6,top+10,[[0,'#3f7768'],[1,'#173f39']]);c.fillRect(0,top-6,W,14);c.fillStyle='rgba(255,235,190,0.22)';c.fillRect(0,top-6,W,2);const panelTop=top+12;const panelH=424-panelTop;
 for(let i=0; i < 12; i++){
  const x=24+i * 106;roundRect(c,x,panelTop,84,panelH,3);c.fillStyle=vgrad(c,0,panelTop,panelTop+panelH,[[0,'#1c4f46'],[1,'#123a33']]);c.fill();c.strokeStyle='rgba(110,180,160,0.55)';c.lineWidth=1.4;c.stroke();
  c.strokeStyle='rgba(0,0,0,0.35)';c.beginPath();c.moveTo(x+4,panelTop+4);c.lineTo(x+4,panelTop+panelH-4);c.stroke();
 }
 c.fillStyle=vgrad(c,0,424,442,[[0,'#6b4522'],[0.5,'#4a2e14'],[1,'#2a180b']]);c.fillRect(0,424,W,18);c.fillStyle='rgba(255,210,140,0.14)';c.fillRect(0,424,W,2);c.fillStyle='rgba(0,0,0,0.4)';c.fillRect(0,440,W,3);
}
function drawFloor(c,state){
 c.save();c.beginPath();c.rect(0,440,W,INV_Y-440);c.clip();c.fillStyle=vgrad(c,0,440,INV_Y,[[0,'#33200f'],[0.4,'#55351a'],[1,'#82542a']]);c.fillRect(0,440,W,INV_Y-440);const vp={ x: 640,y: 300 };
 for(let i=-14; i<=14; i++){
  const x=640+i * 150;c.beginPath();c.moveTo(vp.x,vp.y);c.lineTo(x,INV_Y+40);c.strokeStyle=i % 2===0 ? 'rgba(18,10,4,0.75)' : 'rgba(18,10,4,0.45)';c.lineWidth=i % 2===0 ? 2.2 : 1.2;c.stroke();
 }
 const ys=[452,468,490,518,552,592,636];
 for(let i=0; i < ys.length; i++){
  const y=ys[i];c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.strokeStyle='rgba(10,6,2,0.5)';c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(0,y+2);c.lineTo(W,y+2);c.strokeStyle='rgba(255,190,120,0.05)';c.lineWidth=1;
  c.stroke();
 }
 c.globalAlpha=0.16;
 for(let i=0; i < 130; i++){
  const y=448+((i * 97) % 182);const x=((i * 233) % 1360)-40;const len=30+((i * 37) % 90);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len * 0.5,y+1.5,x+len,y+0.5);c.strokeStyle=i % 3===0 ? '#8a5a2e' : '#1a0f06';c.lineWidth=1;
  c.stroke();
 }
 c.globalAlpha=1;c.fillStyle=radial(c,640,600,460,[[0,'rgba(255,205,130,0.24)'],[1,'rgba(255,205,130,0)']]);c.fillRect(0,440,W,INV_Y-440);c.restore();
}
function drawShell(c,state){
 c.fillStyle=vgrad(c,0,HUD_H,440,[[0,'#0c2c2d'],[0.35,'#1d5750'],[0.78,'#1e5a52'],[1,'#164039']]);c.fillRect(0,HUD_H,W,440-HUD_H);drawDamask(c);drawWainscot(c);drawFloor(c,state);
 c.fillStyle=radial(c,W / 2,250,780,[[0,'rgba(0,0,0,0)'],[0.65,'rgba(0,0,0,0.10)'],[1,'rgba(0,0,0,0.38)']]);c.fillRect(0,HUD_H,W,INV_Y-HUD_H);
}
function drawRug(c){
 const top=474,bot=628;const tl=452,tr=812,bl=296,br=972;c.save();c.beginPath();c.moveTo(tl,top);c.lineTo(tr,top);c.lineTo(br,bot);c.lineTo(bl,bot);c.closePath();
 c.fillStyle=vgrad(c,0,top,bot,[[0,'#7a2533'],[1,'#9c3a46']]);c.fill();c.clip();const inset=16;c.strokeStyle='rgba(240,200,120,0.8)';c.lineWidth=4;c.beginPath();c.moveTo(tl+inset,top+inset);c.lineTo(tr-inset,top+inset);
 c.lineTo(br-inset * 2,bot-inset);c.lineTo(bl+inset * 2,bot-inset);c.closePath();c.stroke();const cx=632,cy=556;
 for(let k=0; k < 3; k++){
  c.beginPath();const s=96-k * 26,sy=s * 0.52;c.moveTo(cx,cy-sy);c.lineTo(cx+s,cy);c.lineTo(cx,cy+sy);c.lineTo(cx-s,cy);c.closePath();c.strokeStyle=k===0 ? 'rgba(199,154,74,0.30)' : 'rgba(240,207,138,0.45)';c.lineWidth=2;
  c.stroke();
 }
 c.beginPath();c.moveTo(cx,cy-24);c.lineTo(cx+34,cy);c.lineTo(cx,cy+24);c.lineTo(cx-34,cy);c.closePath();c.fillStyle='rgba(199,154,74,0.35)';c.fill();c.globalAlpha=0.22;
 for(let i=0; i < 90; i++){
  const x=300+((i * 137) % 660);const y=486+((i * 71) % 132);c.fillStyle='#e8c894';c.beginPath();c.arc(x,y,2.4,0,Math.PI * 2);c.fill();
 }
 c.globalAlpha=1;c.restore();c.strokeStyle='rgba(230,205,150,0.5)';c.lineWidth=1.4;
 for(let i=0; i < 34; i++){
  const x=bl+6+i * ((br-bl-12) / 33);c.beginPath();c.moveTo(x,bot-2);c.lineTo(x-2,bot+8);c.stroke();
 }
}
function drawGrandfatherClock(c,state,t){
 const cx=150;shadowEllipse(c,cx+10,584,104,18,0.55);const woodG=vgrad(c,0,92,578,[[0,'#9a5f2c'],[0.3,'#7a451f'],[0.7,'#5a3116'],[1,'#3f210d']]);c.fillStyle='#26150a';c.fillRect(70,562,24,18);c.fillRect(206,562,24,18);
 c.fillStyle=woodG;roundRect(c,62,508,176,62,4);c.fill();c.strokeStyle='rgba(20,10,4,0.8)';c.lineWidth=2;c.stroke();c.fillStyle='rgba(255,205,140,0.14)';c.fillRect(68,512,164,3);c.fillStyle=woodG;
 c.fillRect(82,286,136,226);c.fillStyle=vgrad(c,0,292,504,[[0,'#0a1514'],[0.5,'#071010'],[1,'#0a1514']]);roundRect(c,100,292,100,212,3);c.fill();c.strokeStyle='rgba(199,154,74,0.6)';c.lineWidth=2;c.stroke();
 const angle=Math.sin(t * 1.55) * 0.26;const px=150,py=304,len=150;const bx=px+Math.sin(angle) * len;const by=py+Math.cos(angle) * len;c.save();c.strokeStyle='#c79a4a';c.lineWidth=3;c.beginPath();c.moveTo(px,py);c.lineTo(bx,by);
 c.stroke();c.fillStyle='#b8873c';c.fillRect(px-26,330,10,62);c.fillRect(px+16,352,10,52);c.fillStyle='rgba(255,240,200,0.45)';c.fillRect(px-24,330,2,60);const bob=c.createRadialGradient(bx-6,by-7,2,bx,by,19);
 bob.addColorStop(0,'#ffe7a8');bob.addColorStop(0.5,'#d8a952');bob.addColorStop(1,'#6d4c14');c.fillStyle=bob;c.beginPath();c.arc(bx,by,18,0,Math.PI * 2);c.fill();c.strokeStyle='rgba(60,38,8,0.8)';c.lineWidth=1.5;c.stroke();
 c.restore();c.save();c.globalAlpha=0.12;c.fillStyle='#cfe8ff';c.beginPath();c.moveTo(106,296);c.lineTo(126,296);c.lineTo(112,500);c.lineTo(104,500);c.closePath();c.fill();c.restore();
 c.strokeStyle='rgba(199,154,74,0.55)';c.lineWidth=1.6;roundRect(c,104,296,92,204,2);c.stroke();c.fillStyle=woodG;c.beginPath();c.moveTo(72,292);c.lineTo(72,150);c.arc(150,150,78,Math.PI,0);c.lineTo(228,292);
 c.closePath();c.fill();c.strokeStyle='rgba(20,10,4,0.9)';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,205,140,0.2)';c.lineWidth=2;c.beginPath();c.moveTo(82,288);c.lineTo(82,154);c.arc(150,154,68,Math.PI,0);
 c.lineTo(218,288);c.stroke();
 for(const fx of [78,150,222]){
  c.fillStyle='#c79a4a';c.beginPath();c.arc(fx,fx===150 ? 66 : 140,fx===150 ? 7 : 5,0,Math.PI * 2);c.fill();
 }
 const faceY=218,faceR=52;c.beginPath();c.arc(150,faceY,faceR+7,0,Math.PI * 2);c.fillStyle=vgrad(c,0,faceY-55,faceY+55,[[0,'#f0d391'],[0.5,'#a67c2e'],[1,'#5a3f12']]);c.fill();c.beginPath();c.arc(150,faceY,faceR,0,Math.PI * 2);
 c.fillStyle=radial(c,140,206,70,[[0,'#fff4d8'],[0.7,'#ead3a2'],[1,'#c9ad76']]);c.fill();c.strokeStyle='rgba(70,45,10,0.75)';c.lineWidth=1.4;c.stroke();
 for(let i=0; i < 60; i++){
  const a=(i / 60) * Math.PI * 2-Math.PI / 2;const big=i % 5===0;const r0=faceR-(big ? 8 : 4);c.beginPath();c.moveTo(150+Math.cos(a) * r0,faceY+Math.sin(a) * r0);c.lineTo(150+Math.cos(a) * (faceR-1.5),faceY+Math.sin(a) * (faceR-1.5));
  c.strokeStyle=big ? 'rgba(50,32,8,0.9)' : 'rgba(60,42,14,0.55)';c.lineWidth=big ? 1.8 : 0.9;c.stroke();
 }
 const roman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];c.fillStyle='#3a2610';
 c.font=`bold 9px ${FONT.serif}`;
 c.textAlign='center';c.textBaseline='middle';
 for(let i=0; i < 12; i++){
  const a=(i / 12) * Math.PI * 2-Math.PI / 2;c.fillText(roman[i],150+Math.cos(a) * 33,faceY+Math.sin(a) * 33+0.5);
 }
 const hA=((state.clockHour % 12)+state.clockMinute / 60) / 12 * Math.PI * 2-Math.PI / 2;const mA=(state.clockMinute / 60) * Math.PI * 2-Math.PI / 2;const sA=(t * 0.5) % (Math.PI * 2)-Math.PI / 2;c.strokeStyle='#20150a';
 c.lineCap='round';c.lineWidth=4;c.beginPath();c.moveTo(150,faceY);c.lineTo(150+Math.cos(hA) * 22,faceY+Math.sin(hA) * 22);c.stroke();c.lineWidth=2.6;c.beginPath();c.moveTo(150,faceY);
 c.lineTo(150+Math.cos(mA) * 34,faceY+Math.sin(mA) * 34);c.stroke();c.strokeStyle='#a53a2c';c.lineWidth=1.2;c.beginPath();c.moveTo(150,faceY);c.lineTo(150+Math.cos(sA) * 38,faceY+Math.sin(sA) * 38);c.stroke();
 c.fillStyle='#c79a4a';c.beginPath();c.arc(150,faceY,3.5,0,Math.PI * 2);c.fill();const compX=168,compY=330;c.fillStyle=state.flags.clockSolved ? '#120c05' : '#5a3418';c.fillRect(compX,compY,20,26);
 c.strokeStyle='rgba(199,154,74,0.7)';c.lineWidth=1.2;c.strokeRect(compX,compY,20,26);
 if(state.flags.clockSolved){
  c.fillStyle='rgba(176,124,255,0.75)';c.beginPath();c.arc(compX+10,compY+14,4,0,Math.PI * 2);c.fill();
 }
 plaque(c,112,526,76,20,'TEMPUS',13);
}
function drawWorkbench(c,state,t){
 shadowEllipse(c,545,572,250,24,0.5);c.fillStyle='#2c180c';c.fillRect(352,392,16,140);c.fillRect(734,392,16,140);c.fillStyle='#3a2010';c.fillRect(336,524,436,10);
 c.fillStyle=vgrad(c,320,398,398,[[0,'#7a4a24'],[1,'#42230f']]);c.fillRect(326,398,22,170);c.fillStyle=vgrad(c,754,398,398,[[0,'#7a4a24'],[1,'#42230f']]);c.fillRect(756,398,22,170);c.fillStyle='#2a160a';
 c.fillRect(320,562,34,10);c.fillRect(750,562,34,10);c.beginPath();c.moveTo(338,356);c.lineTo(744,356);c.lineTo(780,388);c.lineTo(302,388);c.closePath();
 c.fillStyle=vgrad(c,0,356,388,[[0,'#b0763f'],[0.6,'#8a5428'],[1,'#744520']]);c.fill();c.strokeStyle='rgba(30,15,5,0.8)';c.lineWidth=1.6;c.stroke();c.save();c.globalAlpha=0.22;c.strokeStyle='#3a2010';
 for(let i=0; i < 8; i++){
  c.beginPath();c.moveTo(346,361+i * 3.2);c.quadraticCurveTo(540,359+i * 3.4,740,362+i * 3.2);c.lineWidth=1;c.stroke();
 }
 c.restore();c.fillStyle=vgrad(c,0,388,404,[[0,'#875226'],[0.5,'#5e3618'],[1,'#3e220e']]);c.fillRect(302,388,478,15);c.fillStyle='rgba(255,220,160,0.22)';c.fillRect(302,388,478,2);const dx=356,dy=404,dw=150,dh=92;
 if(state.flags.drawerOpen){
  c.beginPath();c.moveTo(dx,dy);c.lineTo(dx+dw,dy);c.lineTo(dx+dw+6,dy+dh+14);c.lineTo(dx-6,dy+dh+14);c.closePath();c.fillStyle=vgrad(c,0,dy,dy+dh+14,[[0,'#8a5a2e'],[0.5,'#5e3a1c'],[1,'#3c220f']]);c.fill();
  c.strokeStyle='rgba(20,10,4,0.85)';c.lineWidth=1.8;c.stroke();c.beginPath();c.moveTo(dx+12,dy+8);c.lineTo(dx+dw-12,dy+8);c.lineTo(dx+dw-4,dy+40);c.lineTo(dx+4,dy+40);c.closePath();c.fillStyle='#170e06';c.fill();
  c.fillStyle='#c79a4a';c.beginPath();c.arc(dx+dw / 2,dy+dh+6,6,0,Math.PI * 2);c.fill();c.fillStyle='rgba(255,235,180,0.6)';c.beginPath();c.arc(dx+dw / 2-2,dy+dh+4,2,0,Math.PI * 2);c.fill();
 }else {
  roundRect(c,dx,dy,dw,dh,3);c.fillStyle=vgrad(c,0,dy,dy+dh,[[0,'#9a6030'],[0.55,'#74431f'],[1,'#4e2a12']]);c.fill();c.strokeStyle='rgba(20,10,4,0.85)';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,215,150,0.16)';
  c.lineWidth=1.5;roundRect(c,dx+8,dy+8,dw-16,dh-16,2);c.stroke();c.fillStyle=radial(c,dx+dw / 2-2,dy+dh / 2-2,9,[[0,'#ffe4a0'],[0.6,'#c79a4a'],[1,'#6b4a14']]);c.beginPath();c.arc(dx+dw / 2,dy+dh / 2,7,0,Math.PI * 2);
  c.fill();
 }
 const cx0=588,cy0=400,cw=160,ch=124;roundRect(c,cx0,cy0,cw,ch,3);c.fillStyle=vgrad(c,0,cy0,cy0+ch,[[0,'#8e5528'],[0.55,'#69391a'],[1,'#472510']]);c.fill();c.strokeStyle='rgba(20,10,4,0.9)';c.lineWidth=2;c.stroke();
 if(state.flags.cabinetOpen){
  c.fillStyle='#140c05';c.fillRect(cx0+22,cy0+8,cw-44,ch-16);c.save();c.translate(cx0+cw / 2,cy0+44);c.rotate(-0.1);c.fillStyle='#e9d8ad';c.fillRect(-24,-16,48,32);c.strokeStyle='rgba(90,60,20,0.6)';c.lineWidth=1;
  c.strokeRect(-24,-16,48,32);c.fillStyle='#b33a30';c.beginPath();c.arc(14,6,5,0,Math.PI * 2);c.fill();c.restore();c.fillStyle='#5a3418';c.beginPath();c.moveTo(cx0,cy0);c.lineTo(cx0+22,cy0+8);c.lineTo(cx0+22,cy0+ch-8);
  c.lineTo(cx0,cy0+ch);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(cx0+cw,cy0);c.lineTo(cx0+cw-22,cy0+8);c.lineTo(cx0+cw-22,cy0+ch-8);c.lineTo(cx0+cw,cy0+ch);c.closePath();c.fill();c.stroke();
 }else {
  c.strokeStyle='rgba(20,10,4,0.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(cx0+cw / 2,cy0+4);c.lineTo(cx0+cw / 2,cy0+ch-4);c.stroke();c.strokeStyle='rgba(255,215,150,0.15)';roundRect(c,cx0+8,cy0+8,cw / 2-14,ch-16,2);
  c.stroke();roundRect(c,cx0+cw / 2+6,cy0+8,cw / 2-14,ch-16,2);c.stroke();c.fillStyle=radial(c,cx0+cw / 2-1,cy0+ch / 2-2,8,[[0,'#ffe4a0'],[0.65,'#c79a4a'],[1,'#6b4a14']]);c.beginPath();
  c.arc(cx0+cw / 2,cy0+ch / 2,7,0,Math.PI * 2);c.fill();c.fillStyle='#1a1006';c.beginPath();c.arc(cx0+cw / 2,cy0+ch / 2-1,2.2,0,Math.PI * 2);c.fill();c.fillRect(cx0+cw / 2-1.4,cy0+ch / 2,2.8,5);c.fillStyle='#b0873c';
  c.fillRect(cx0+2,cy0+16,5,14);c.fillRect(cx0+cw-7,cy0+16,5,14);
 }
 drawGear(c,404,376,17,9,0.3,'#e8c477','#8a6420');drawGear(c,440,381,9,7,1.1,'#d9b060','#7c5a1e');drawGear(c,476,370,12,8,0.7,'#f0d08a','#94701f');drawGear(c,636,379,10,8,0.2,'#cfa958','#70521a');
 drawGear(c,668,372,14,10,0.9,'#e8c477','#8a6420');c.save();c.strokeStyle='#b0873c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(600,350);c.lineTo(616,372);c.stroke();c.beginPath();
 c.arc(589,340,14,0,Math.PI * 2);c.fillStyle='rgba(180,220,240,0.22)';c.fill();c.strokeStyle='#c79a4a';c.lineWidth=3;c.stroke();c.restore();c.fillStyle='rgba(160,180,190,0.35)';c.beginPath();c.moveTo(692,380);
 c.lineTo(730,374);c.lineTo(742,386);c.lineTo(700,388);c.closePath();c.fill();drawOilLamp(c,561,366,t,state.flags.doorOpen ? 0.55 : 1);
}
function drawOilLamp(c,x,baseY,t,strength=1){
 c.fillStyle=vgrad(c,0,baseY-14,baseY+4,[[0,'#f0d08a'],[0.5,'#b0873c'],[1,'#5c4012']]);c.beginPath();c.ellipse(x,baseY,26,7,0,0,Math.PI * 2);c.fill();c.beginPath();c.ellipse(x,baseY-12,16,12,0,0,Math.PI * 2);c.fill();
 c.strokeStyle='rgba(60,38,8,0.8)';c.lineWidth=1.4;c.stroke();c.fillStyle='#8a6420';c.fillRect(x-5,baseY-30,10,8);c.save();c.beginPath();c.moveTo(x-11,baseY-30);c.quadraticCurveTo(x-18,baseY-54,x-8,baseY-74);
 c.lineTo(x+8,baseY-74);c.quadraticCurveTo(x+18,baseY-54,x+11,baseY-30);c.closePath();c.fillStyle='rgba(190,225,240,0.16)';c.fill();c.strokeStyle='rgba(220,240,250,0.4)';c.lineWidth=1.5;c.stroke();c.restore();
 const fl=(Math.sin(t * 11.3) * 0.5+Math.sin(t * 17.7+1.3) * 0.35+Math.sin(t * 5.1) * 0.15);const h=24+fl * 4.5;const sway=Math.sin(t * 7.3) * 2.2;c.save();c.globalAlpha=strength;c.shadowColor='rgba(255,170,60,0.95)';
 c.shadowBlur=26;c.fillStyle=vgrad(c,0,baseY-40-h,baseY-34,[[0,'rgba(255,245,200,0.95)'],[0.45,'rgba(255,190,70,0.95)'],[1,'rgba(255,110,30,0.9)']]);c.beginPath();c.moveTo(x,baseY-34-h);
 c.quadraticCurveTo(x+12+sway,baseY-34-h * 0.4,x+5,baseY-32);c.quadraticCurveTo(x,baseY-28,x-5,baseY-32);c.quadraticCurveTo(x-12+sway,baseY-34-h * 0.4,x,baseY-34-h);c.fill();c.fillStyle='rgba(255,252,230,0.9)';c.beginPath();
 c.ellipse(x+sway * 0.3,baseY-44,3.4,7,0,0,Math.PI * 2);c.fill();c.restore();
}
function drawStool(c){
 const cx=878,top=486;shadowEllipse(c,cx+4,586,52,11,0.45);c.strokeStyle='#4a2b14';c.lineWidth=7;c.lineCap='round';
 for(const dx of [-32,32]){
  c.beginPath();c.moveTo(cx+dx * 0.6,top+8);c.lineTo(cx+dx,582);c.stroke();
 }
 c.lineWidth=4;c.beginPath();c.moveTo(cx-22,546);c.lineTo(cx+22,546);c.stroke();c.fillStyle=vgrad(c,0,top-14,top+14,[[0,'#8a5a30'],[1,'#553218']]);c.beginPath();c.ellipse(cx,top,42,14,0,0,Math.PI * 2);c.fill();
 c.strokeStyle='rgba(20,10,4,0.85)';c.lineWidth=2;c.stroke();c.fillStyle='rgba(255,225,170,0.18)';c.beginPath();c.ellipse(cx-6,top-4,26,6,0,0,Math.PI * 2);c.fill();
}
function drawShelves(c){
 const x0=794,x1=1048;c.fillStyle=vgrad(c,0,132,150,[[0,'rgba(0,0,0,0.25)'],[1,'rgba(0,0,0,0)']]);c.fillRect(x0,132,x1-x0,18);const shelves=[172,222,272];
 for(const sy of shelves){
  c.fillStyle=vgrad(c,0,sy,sy+12,[[0,'#a06733'],[0.5,'#74451f'],[1,'#432611']]);c.fillRect(x0,sy,x1-x0,11);c.fillStyle='rgba(255,220,160,0.22)';c.fillRect(x0,sy,x1-x0,2);c.fillStyle='#2c180b';
  for(const bx of [x0+22,x1-38]){
   c.beginPath();c.moveTo(bx,sy+11);c.lineTo(bx+16,sy+11);c.lineTo(bx,sy+30);c.closePath();c.fill();
  }
 }
 const jars=[[824,34,'#78c0b0'],[870,42,'#d6a84c'],[916,30,'#a88ad6']];
 for(const [jx,jh,tint] of jars){
  c.save();c.globalAlpha=0.42;c.fillStyle=tint;roundRect(c,jx,172-jh,30,jh,6);c.fill();c.restore();c.strokeStyle='rgba(210,240,245,0.55)';c.lineWidth=1.5;roundRect(c,jx,172-jh,30,jh,6);c.stroke();c.fillStyle='#b0873c';
  c.fillRect(jx+3,172-jh-5,24,6);c.strokeStyle='rgba(240,220,170,0.7)';c.lineWidth=1.4;
  for(let k=0; k < 4; k++){
   const yy=172-jh+10+k * 7;c.beginPath();c.moveTo(jx+7,yy);c.lineTo(jx+23,yy+2);c.stroke();
  }
 }
 c.fillStyle=radial(c,996,160,22,[[0,'#ffe9b0'],[0.5,'#d8a952'],[1,'#72501a']]);c.beginPath();c.moveTo(978,172);c.quadraticCurveTo(980,146,998,144);c.quadraticCurveTo(1016,146,1018,172);c.closePath();c.fill();
 c.fillStyle='#8a6420';c.beginPath();c.arc(998,140,4,0,Math.PI * 2);c.fill();drawGear(c,826,206,15,9,0.4);drawGear(c,858,212,10,8,1.0,'#f0d08a','#94701f');drawGear(c,892,202,19,11,0.15,'#d9b060','#7c5a1e');c.save();
 c.translate(946,196);c.fillStyle='#6b4020';c.fillRect(-16,-14,32,5);c.fillRect(-16,22,32,5);c.fillStyle='rgba(200,230,240,0.22)';c.beginPath();c.moveTo(-12,-9);c.lineTo(12,-9);c.lineTo(2,4);c.lineTo(12,22);
 c.lineTo(-12,22);c.lineTo(-2,4);c.closePath();c.fill();c.strokeStyle='rgba(220,240,250,0.55)';c.lineWidth=1.4;c.stroke();c.fillStyle='#e8c477';c.beginPath();c.moveTo(-8,20);c.lineTo(8,20);c.lineTo(2,12);
 c.lineTo(-2,12);c.closePath();c.fill();c.restore();c.fillStyle='#4c2b13';roundRect(c,812,232,40,40,4);c.fill();c.beginPath();c.arc(832,250,13,0,Math.PI * 2);c.fillStyle='#f0e0b8';c.fill();c.strokeStyle='#8a6420';
 c.lineWidth=2;c.stroke();c.strokeStyle='#20150a';c.lineWidth=2;c.beginPath();c.moveTo(832,250);c.lineTo(832,241);c.moveTo(832,250);c.lineTo(839,253);c.stroke();
 for(let i=0; i < 3; i++){
  c.fillStyle=i===1 ? '#c79a4a' : '#8a6420';roundRect(c,866+i * 22,244,16,28,3);c.fill();c.fillStyle='rgba(255,235,180,0.4)';c.fillRect(869+i * 22,247,3,22);
 }
 c.save();c.translate(1002,262);c.rotate(0.12);c.fillStyle='#d8c79a';c.fillRect(-34,-8,68,14);c.strokeStyle='rgba(90,70,30,0.6)';c.lineWidth=1.2;c.strokeRect(-34,-8,68,14);c.fillStyle='#a53a2c';c.fillRect(-4,-8,5,14);
 c.restore();
}
function drawBlueprint(c){
 const x=1062,y=142,w=176,h=196;c.fillStyle='rgba(0,0,0,0.35)';c.fillRect(x+5,y+7,w,h);c.fillStyle=vgrad(c,0,y,y+16,[[0,'#7a4a24'],[1,'#3a2010']]);c.fillRect(x,y,w,h);c.strokeStyle='rgba(15,8,3,0.9)';c.lineWidth=2;
 c.strokeRect(x,y,w,h);const px=x+12,py=y+12,pw=w-24,ph=h-24;c.fillStyle=vgrad(c,0,py,py+ph,[[0,'#28589e'],[1,'#1a3d74']]);c.fillRect(px,py,pw,ph);c.strokeStyle='rgba(190,225,255,0.22)';c.lineWidth=1;
 for(let i=1; i < 8; i++){
  c.beginPath();c.moveTo(px+(pw * i) / 8,py);c.lineTo(px+(pw * i) / 8,py+ph);c.stroke();
 }
 for(let i=1; i < 10; i++){
  c.beginPath();c.moveTo(px,py+(ph * i) / 10);c.lineTo(px+pw,py+(ph * i) / 10);c.stroke();
 }
 const cx=px+pw / 2,cy=py+ph * 0.44;c.strokeStyle='rgba(235,247,255,0.95)';c.lineWidth=2.4;c.beginPath();c.arc(cx,cy,38,0,Math.PI * 2);c.stroke();c.beginPath();c.arc(cx,cy,28,0,Math.PI * 2);c.stroke();c.beginPath();
 c.arc(cx,cy,7,0,Math.PI * 2);c.stroke();
 for(let i=0; i < 6; i++){
  const a=(i / 6) * Math.PI * 2+0.26;c.beginPath();c.moveTo(cx+Math.cos(a) * 8,cy+Math.sin(a) * 8);c.lineTo(cx+Math.cos(a) * 27,cy+Math.sin(a) * 27);c.stroke();
 }
 c.strokeStyle='rgba(200,225,255,0.6)';c.lineWidth=1.2;c.strokeRect(px+12,py+12,30,44);
 for(let r=0; r < 3; r++){
  c.strokeRect(px+17,py+17+r * 11,6,7);c.strokeRect(px+26,py+17+r * 11,6,7);
 }
 c.beginPath();c.moveTo(cx-50,cy+54);c.lineTo(cx+50,cy+54);c.moveTo(cx-50,cy+50);c.lineTo(cx-50,cy+58);c.moveTo(cx+50,cy+50);c.lineTo(cx+50,cy+58);c.stroke();c.strokeStyle='rgba(210,230,255,0.55)';c.lineWidth=1.3;
 for(let i=0; i < 4; i++){
  c.beginPath();c.moveTo(px+12,py+ph-26+i * 5);c.lineTo(px+60+(i % 2) * 30,py+ph-26+i * 5);c.stroke();
 }
 c.fillStyle='rgba(230,240,255,0.85)';
 c.font=`bold 8px ${FONT.mono}`;
 c.textAlign='center';c.fillText('VAULT — 4 PIN',cx,py+12);
}
function drawWorkshop(c,state,t){
 drawRug(c);drawShelves(c);drawBlueprint(c);drawGrandfatherClock(c,state,t);drawStool(c);drawWorkbench(c,state,t);const flick=0.95+Math.sin(t * 9.1) * 0.045+Math.sin(t * 14.3) * 0.03;c.save();
 c.globalCompositeOperation='lighter';c.fillStyle=radial(c,561,326,640 * flick,[[0,'rgba(255,205,120,0.68)'],[0.3,'rgba(255,178,78,0.36)'],[0.66,'rgba(255,145,55,0.14)'],[1,'rgba(255,130,40,0)']]);c.fillRect(0,HUD_H,W,INV_Y-HUD_H);
 c.fillStyle=radial(c,561,326,175 * flick,[[0,'rgba(255,244,200,0.85)'],[0.4,'rgba(255,200,100,0.36)'],[1,'rgba(255,190,90,0)']]);c.fillRect(400,160,320,330);c.restore();c.save();c.globalCompositeOperation='lighter';
 c.fillStyle=radial(c,561,560,400,[[0,'rgba(255,195,95,0.30)'],[1,'rgba(255,180,80,0)']]);c.fillRect(180,420,760,230);c.restore();
 c.save();c.shadowColor='rgba(255,220,150,0.9)';c.shadowBlur=5;
 for(let i=0; i < 64; i++){
  const seed=i * 137.13;const bx=300+((Math.sin(seed) * 0.5+0.5) * 620);const by=180+((Math.cos(seed * 1.7) * 0.5+0.5) * 360);const dx=Math.sin(t * 0.35+seed) * 22;const dy=((t * (6+(i % 5) * 2)+seed * 10) % 380)-180;const x=bx+dx;
  const y=by+Math.sin(t * 0.6+i) * 12+dy * 0.08;const a=0.36+0.55 * ((i * 7) % 10) / 10;
  c.fillStyle=`rgba(255,230,170,${a})`;
  c.beginPath();c.arc(x,y,1.3+(i % 3) * 0.8,0,Math.PI * 2);c.fill();
 }
 c.restore();
}
function archPath(c,cx,r,yBase,yArc){
 c.beginPath();c.moveTo(cx-r,yBase);c.lineTo(cx-r,yArc);c.arc(cx,yArc,r,Math.PI,0);c.lineTo(cx+r,yBase);
}
function rivetsAlongArch(c,cx,r,yBase,yArc,step,color='rgba(20,24,28,0.85)'){
 const pts=[];
 for(let y=yBase-12; y > yArc; y -= step){
  pts.push([cx-r,y]);pts.push([cx+r,y]);
 }
 const n=Math.ceil((Math.PI * r) / step);
 for(let i=0; i<=n; i++){
  const a=Math.PI-(i / n) * Math.PI;pts.push([cx+Math.cos(a) * r,yArc+Math.sin(a) * r]);
 }
 for(const [px,py] of pts){
  c.fillStyle=color;c.beginPath();c.arc(px,py,3.4,0,Math.PI * 2);c.fill();c.fillStyle='rgba(210,225,235,0.35)';c.beginPath();c.arc(px-1,py-1,1.2,0,Math.PI * 2);c.fill();
 }
}
function drawDawnView(c,state,t){
 c.save();archPath(c,500,182,574,300);c.clip();c.fillStyle=vgrad(c,0,120,574,[[0,'#2c2a66'],[0.36,'#a34f6a'],[0.62,'#ff9550'],[0.84,'#ffd27a'],[1,'#fff0b0']]);c.fillRect(310,110,380,470);const sunY=420-state.doorAnim * 30;
 c.fillStyle=radial(c,500,sunY,190,[[0,'rgba(255,250,220,0.98)'],[0.18,'rgba(255,225,140,0.95)'],[0.5,'rgba(255,170,80,0.45)'],[1,'rgba(255,150,60,0)']]);c.fillRect(310,110,380,470);c.fillStyle='#fff6d8';c.beginPath();
 c.arc(500,sunY,46,0,Math.PI * 2);c.fill();c.save();c.translate(500,sunY);c.globalCompositeOperation='lighter';
 for(let i=0; i < 12; i++){
  const a=(i / 12) * Math.PI * 2+t * 0.05;
  c.strokeStyle=`rgba(255,235,170,${0.16 + 0.06 * Math.sin(t * 2 + i)})`;
  c.lineWidth=8;c.beginPath();c.moveTo(Math.cos(a) * 50,Math.sin(a) * 50);c.lineTo(Math.cos(a) * 330,Math.sin(a) * 330);c.stroke();
 }
 c.restore();c.fillStyle='#2a2030';c.beginPath();c.moveTo(310,574);c.lineTo(310,496);c.lineTo(352,496);c.lineTo(352,470);c.lineTo(398,470);c.lineTo(398,506);c.lineTo(438,506);c.lineTo(438,482);c.lineTo(462,460);
 c.lineTo(486,482);c.lineTo(486,514);c.lineTo(540,514);c.lineTo(540,478);c.lineTo(576,478);c.lineTo(576,500);c.lineTo(620,500);c.lineTo(620,466);c.lineTo(660,466);c.lineTo(660,496);c.lineTo(692,496);
 c.lineTo(692,574);c.closePath();c.fill();c.fillStyle='rgba(255,220,120,0.8)';
 for(const [wx,wy] of [[368,504],[410,490],[556,492],[636,482],[668,506]]){
  c.fillRect(wx,wy,6,8);
 }
 c.strokeStyle='rgba(40,30,40,0.75)';c.lineWidth=1.6;
 for(let i=0; i < 4; i++){
  const bx=380+i * 62+Math.sin(t * 0.8+i) * 14;const by=230+i * 26+Math.cos(t * 1.1+i * 2) * 8;c.beginPath();c.moveTo(bx-6,by);c.quadraticCurveTo(bx-2,by-4,bx,by);c.quadraticCurveTo(bx+2,by-4,bx+6,by);c.stroke();
 }
 c.restore();
}
function drawVaultDoor(c,state,t){
 const f=state.flags;const cx=500,yArc=300,yBase=572;shadowEllipse(c,cx+8,588,240,22,0.55);archPath(c,cx,204,yBase+4,yArc);c.lineTo(cx+204,yBase+4);c.lineTo(cx-204,yBase+4);c.closePath();
 c.fillStyle=vgrad(c,0,96,yBase,[[0,'#5d6974'],[0.4,'#434c56'],[1,'#2c333b']]);c.fill();c.strokeStyle='rgba(8,10,12,0.9)';c.lineWidth=3;c.stroke();rivetsAlongArch(c,cx,194,yBase,yArc,44);archPath(c,cx,172,yBase,yArc);
 c.fillStyle='#07090b';c.fill();if(state.doorAnim > 0.01) drawDawnView(c,state,t);const a=Math.min(1,state.doorAnim) * 1.16;const k=Math.cos(a);
 if(k > 0.04){
  c.save();c.translate(330,0);c.scale(k,1);c.translate(-330,0);c.save();archPath(c,cx,168,yBase-4,yArc);c.clip();const steelG=vgrad(c,0,120,yBase,[[0,'#aab6c4'],[0.28,'#7c8794'],[0.62,'#5a6470'],[1,'#3e4752']]);
  c.fillStyle=steelG;c.fillRect(330,120,360,456);c.fillStyle=hgrad(c,340,680,0,[[0,'rgba(255,255,255,0.22)'],[0.3,'rgba(255,255,255,0.04)'],[0.62,'rgba(255,255,255,0.14)'],[0.8,'rgba(255,255,255,0)'],[1,'rgba(0,0,0,0.25)']]);
  c.fillRect(330,120,360,456);c.strokeStyle='rgba(12,14,18,0.6)';c.lineWidth=2;
  for(const sy of [210,300,420,500]){
   c.beginPath();c.moveTo(340,sy);c.lineTo(670,sy);c.stroke();
  }
  c.beginPath();c.moveTo(500,130);c.lineTo(500,566);c.stroke();
  for(let ry=160; ry<=550; ry += 46){
   for(let rx=354; rx<=650; rx += 58){
    if(Math.hypot(rx-cx,ry-yArc) > 182&&ry < yArc) continue;c.fillStyle='rgba(14,18,22,0.85)';c.beginPath();c.arc(rx,ry,4,0,Math.PI * 2);c.fill();c.fillStyle='rgba(220,235,245,0.4)';c.beginPath();
    c.arc(rx-1.2,ry-1.2,1.5,0,Math.PI * 2);c.fill();
   }
  }
  c.save();c.beginPath();c.rect(348,526,306,22);c.clip();c.fillStyle='#d8a52c';c.fillRect(348,526,306,22);c.fillStyle='#1c1a14';
  for(let i=-2; i < 12; i++){
   c.beginPath();c.moveTo(348+i * 30,548);c.lineTo(348+i * 30+16,548);c.lineTo(348+i * 30+34,526);c.lineTo(348+i * 30+18,526);c.closePath();c.fill();
  }
  c.restore();c.restore();c.strokeStyle='rgba(10,12,15,0.9)';c.lineWidth=3;archPath(c,cx,168,yBase-4,yArc);c.stroke();drawVaultWheel(c,cx,330,f.gearFitted,state.wheelAngle,f.codeEntered);c.restore();
 }
 c.strokeStyle='rgba(200,215,225,0.22)';c.lineWidth=2.5;archPath(c,cx,204,yBase,yArc);c.stroke();c.fillStyle='#1c2128';
 for(const hy of [236,420,540]){
  roundRect(c,288,hy,22,34,4);c.fill();c.fillStyle='#59636e';c.beginPath();c.arc(299,hy+9,3,0,Math.PI * 2);c.arc(299,hy+25,3,0,Math.PI * 2);c.fill();c.fillStyle='#1c2128';
 }
 c.fillStyle=vgrad(c,0,572,600,[[0,'#4b525c'],[1,'#22262b']]);c.beginPath();c.moveTo(318,572);c.lineTo(682,572);c.lineTo(644,600);c.lineTo(356,600);c.closePath();c.fill();c.strokeStyle='rgba(10,12,14,0.8)';
 c.lineWidth=1.6;c.stroke();c.fillStyle='rgba(0,0,0,0.5)';
 for(let i=0; i < 8; i++){
  c.beginPath();c.arc(350+i * 43,580,2.2,0,Math.PI * 2);c.fill();
 }
}
function drawVaultWheel(c,cx,cy,gearFitted,angle,unlocked){
 c.save();c.translate(cx,cy);c.shadowColor='rgba(0,0,0,0.55)';c.shadowBlur=14;c.shadowOffsetY=5;const rimG=c.createRadialGradient(-20,-24,10,0,0,82);rimG.addColorStop(0,'#ffffff');rimG.addColorStop(0.55,'#c2ccd8');
 rimG.addColorStop(1,'#5c6672');c.strokeStyle=rimG;c.lineWidth=14;c.beginPath();c.arc(0,0,72,0,Math.PI * 2);c.stroke();c.shadowColor='transparent';c.strokeStyle='rgba(12,15,20,0.8)';c.lineWidth=2;c.beginPath();
 c.arc(0,0,79,0,Math.PI * 2);c.stroke();c.beginPath();c.arc(0,0,65,0,Math.PI * 2);c.stroke();c.save();c.rotate(angle);
 for(let i=0; i < 6; i++){
  const a=(i / 6) * Math.PI * 2;c.strokeStyle='#aab6c2';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(Math.cos(a) * 20,Math.sin(a) * 20);c.lineTo(Math.cos(a) * 68,Math.sin(a) * 68);c.stroke();
  c.strokeStyle='rgba(20,24,30,0.6)';c.lineWidth=2;c.beginPath();c.moveTo(Math.cos(a) * 22,Math.sin(a) * 22+3);c.lineTo(Math.cos(a) * 66,Math.sin(a) * 66+3);c.stroke();const kx=Math.cos(a) * 86,ky=Math.sin(a) * 86;
  const knob=c.createRadialGradient(kx-3,ky-4,2,kx,ky,12);knob.addColorStop(0,'#ffe9b0');knob.addColorStop(0.5,'#d2a548');knob.addColorStop(1,'#6b4a14');c.fillStyle=knob;c.beginPath();c.arc(kx,ky,10,0,Math.PI * 2);c.fill();
  c.strokeStyle='rgba(40,26,8,0.8)';c.lineWidth=1.5;c.stroke();
 }
 c.restore();const hub=c.createRadialGradient(-8,-10,4,0,0,32);hub.addColorStop(0,'#e6edf3');hub.addColorStop(0.5,'#7c8794');hub.addColorStop(1,'#2a3038');c.fillStyle=hub;c.beginPath();c.arc(0,0,30,0,Math.PI * 2);c.fill();
 c.strokeStyle='rgba(10,12,16,0.85)';c.lineWidth=2.5;c.stroke();
 for(let i=0; i < 6; i++){
  const a=(i / 6) * Math.PI * 2+0.3;c.fillStyle='#1b2027';c.beginPath();c.arc(Math.cos(a) * 22,Math.sin(a) * 22,3,0,Math.PI * 2);c.fill();
 }
 if(gearFitted){
  drawGear(c,0,0,15,9,angle * 0.9+0.2,'#ffe09a','#b07f26','#3a2810');
 }else {
  c.fillStyle='#14181d';c.beginPath();c.arc(0,0,13,0,Math.PI * 2);c.fill();c.strokeStyle='rgba(255,190,90,0.75)';c.setLineDash([4,3]);c.lineWidth=2;c.beginPath();c.arc(0,0,13,0,Math.PI * 2);c.stroke();
  c.setLineDash([]);
 }
 c.restore();
 if(unlocked){
  c.save();c.shadowColor='rgba(110,255,160,0.9)';c.shadowBlur=14;c.fillStyle='#8dffb8';c.beginPath();c.arc(cx,cy-104,5,0,Math.PI * 2);c.fill();c.restore();
 }
}
function drawFuseBox(c,state){
 const x=96,y=180,w=120,h=150;const f=state.flags;c.fillStyle='#3c434c';c.fillRect(148,y+h,12,424-(y+h));c.fillStyle='rgba(255,255,255,0.12)';c.fillRect(149,y+h,3,424-(y+h));c.fillStyle='rgba(0,0,0,0.4)';
 roundRect(c,x+5,y+6,w,h,6);c.fill();roundRect(c,x,y,w,h,6);c.fillStyle=vgrad(c,0,y,y+h,[[0,'#aeb9c5'],[0.4,'#7c8794'],[1,'#4e5761']]);c.fill();c.strokeStyle='rgba(10,12,16,0.9)';c.lineWidth=2.4;c.stroke();
 c.strokeStyle='rgba(230,240,250,0.25)';c.lineWidth=1.5;roundRect(c,x+5,y+5,w-10,h-10,4);c.stroke();c.save();roundRect(c,x+8,y+10,w-16,20,3);c.clip();c.fillStyle='#e0ad2b';c.fillRect(x+8,y+10,w-16,20);
 c.fillStyle='#1c1a14';
 for(let i=-1; i < 9; i++){
  c.beginPath();c.moveTo(x+8+i * 20,y+30);c.lineTo(x+8+i * 20+10,y+30);c.lineTo(x+8+i * 20+22,y+10);c.lineTo(x+8+i * 20+12,y+10);c.closePath();c.fill();
 }
 c.restore();c.save();c.translate(x+w / 2,y+58);c.fillStyle='#f0d040';c.beginPath();c.moveTo(2,-16);c.lineTo(-10,2);c.lineTo(-1,2);c.lineTo(-4,16);c.lineTo(10,-3);c.lineTo(1,-3);c.closePath();c.fill();
 c.restore();const wx=x+22,wy=y+84,ww=w-44,wh=34;roundRect(c,wx,wy,ww,wh,4);c.fillStyle=f.fuseIn ? vgrad(c,0,wy,wy+wh,[[0,'#3a2a12'],[1,'#5a4018']]) : '#151a20';c.fill();c.strokeStyle='rgba(12,14,18,0.9)';c.lineWidth=1.8;
 c.stroke();
 if(f.fuseIn){
  c.save();c.shadowColor='rgba(255,200,90,0.9)';c.shadowBlur=12;c.fillStyle='#f0d89a';roundRect(c,wx+14,wy+10,ww-28,14,6);c.fill();c.fillStyle='#c79a4a';c.fillRect(wx+10,wy+8,8,18);c.fillRect(wx+ww-18,wy+8,8,18);
  c.restore();c.strokeStyle='rgba(255,220,140,0.7)';c.lineWidth=1.2;c.beginPath();c.moveTo(wx+22,wy+17);c.lineTo(wx+34,wy+14);c.lineTo(wx+46,wy+20);c.stroke();
 }else {
  c.fillStyle='#7c8692';c.fillRect(wx+12,wy+11,8,12);c.fillRect(wx+ww-20,wy+11,8,12);c.strokeStyle='rgba(160,175,190,0.55)';c.setLineDash([3,3]);c.lineWidth=1.5;c.beginPath();c.moveTo(wx+24,wy+17);c.lineTo(wx+ww-24,wy+17);
  c.stroke();c.setLineDash([]);
 }
 c.save();c.shadowColor=f.fuseIn ? 'rgba(110,255,160,0.95)' : 'rgba(255,70,50,0.8)';c.shadowBlur=f.fuseIn ? 14 : 8;c.fillStyle=f.fuseIn ? '#8dffb8' : '#d0463a';c.beginPath();c.arc(x+w-18,y+44,5,0,Math.PI * 2);c.fill();
 c.restore();c.fillStyle='#c79a4a';c.fillRect(x+w-12,y+96,6,18);
}
function drawWallKeypad(c,state){
 const x=716,y=256,w=78,h=110;const powered=state.flags.keypadPowered;c.fillStyle='#3c434c';c.fillRect(x+33,y+h,10,560-(y+h));c.fillStyle='rgba(255,255,255,0.1)';c.fillRect(x+34,y+h,2,560-(y+h));c.fillStyle='rgba(0,0,0,0.4)';
 roundRect(c,x+4,y+5,w,h,5);c.fill();roundRect(c,x,y,w,h,5);c.fillStyle=vgrad(c,0,y,y+h,[[0,'#95a1ae'],[0.5,'#6a7480'],[1,'#434c56']]);c.fill();c.strokeStyle='rgba(8,10,14,0.9)';c.lineWidth=2.2;c.stroke();
 roundRect(c,x+10,y+10,w-20,22,3);c.fillStyle=powered ? '#0d2c2a' : '#1a0f0f';c.fill();c.strokeStyle='rgba(8,10,12,0.9)';c.lineWidth=1.4;c.stroke();
 c.font=`bold 11px ${FONT.mono}`;
 c.textAlign='center';c.textBaseline='middle';
 if(powered){
  c.save();c.shadowColor='rgba(111,230,216,0.9)';c.shadowBlur=8;c.fillStyle='#8ff3e6';c.fillText('- - - -',x+w / 2,y+21.5);c.restore();
 }else {
  c.fillStyle='#8a4a44';c.fillText('NO PWR',x+w / 2,y+21.5);
 }
 for(let r=0; r < 4; r++){
  for(let j=0; j < 3; j++){
   const bx=x+12+j * 19,by=y+40+r * 15;roundRect(c,bx,by,15,11,2);c.fillStyle=powered ? '#9fb0bd' : '#4a5159';c.fill();c.strokeStyle='rgba(8,10,12,0.8)';c.lineWidth=1;c.stroke();
  }
 }
 if(powered){
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=radial(c,x+w / 2,y+44,86,[[0,'rgba(110,230,215,0.22)'],[1,'rgba(110,230,215,0)']]);c.fillRect(x-60,y-40,w+120,h+90);c.restore();
 }
}
function drawPipes(c,state,t){
 const pipeG=vgrad(c,0,108,124,[[0,'#ffd09a'],[0.4,'#d07c44'],[1,'#7a3e1c']]);c.fillStyle=pipeG;c.fillRect(24,108,250,16);c.fillRect(724,108,532,16);
 for(const jx of [64,150,236,760,980,1160,1232]){
  c.fillStyle=hgrad(c,jx,jx+14,0,[[0,'#8a4a24'],[0.5,'#e0a06a'],[1,'#6a3418']]);c.fillRect(jx,104,14,24);
 }
 const vx=824;c.fillStyle=hgrad(c,vx,vx+16,0,[[0,'#ffd09a'],[0.45,'#d07c44'],[1,'#7a3e1c']]);c.fillRect(vx,124,16,462);
 for(const by of [170,430,548]){
  c.fillStyle='#2c333b';c.fillRect(vx-7,by,30,12);c.fillStyle='#7d8794';c.fillRect(vx-5,by+2,4,8);c.fillRect(vx+21,by+2,4,8);
 }
 const vy=301;c.save();c.translate(vx+8,vy);c.shadowColor='rgba(0,0,0,0.5)';c.shadowBlur=8;c.shadowOffsetY=3;c.strokeStyle='#b23a2c';c.lineWidth=8;c.beginPath();c.arc(0,0,22,0,Math.PI * 2);c.stroke();
 c.shadowColor='transparent';c.strokeStyle='rgba(60,16,10,0.8)';c.lineWidth=1.6;c.beginPath();c.arc(0,0,26,0,Math.PI * 2);c.stroke();c.beginPath();c.arc(0,0,18,0,Math.PI * 2);c.stroke();c.strokeStyle='#c94a38';
 c.lineWidth=5;
 for(let i=0; i < 4; i++){
  const a=(i / 4) * Math.PI * 2+0.4;c.beginPath();c.moveTo(Math.cos(a) * 4,Math.sin(a) * 4);c.lineTo(Math.cos(a) * 20,Math.sin(a) * 20);c.stroke();
 }
 c.fillStyle=radial(c,-3,-3,8,[[0,'#ffe4a0'],[0.6,'#c79a4a'],[1,'#6b4a14']]);c.beginPath();c.arc(0,0,5,0,Math.PI * 2);c.fill();c.restore();c.save();c.globalAlpha=0.10+0.05 * Math.sin(t * 1.3);c.fillStyle='#dff2ff';
 for(let i=0; i < 3; i++){
  const py=vy-40-((t * 16+i * 22) % 80);c.beginPath();c.arc(vx+8+Math.sin(t+i) * 8,py,8+i * 4,0,Math.PI * 2);c.fill();
 }
 c.restore();
}
function drawVent(c,state){
 const x=898,y=510,w=134,h=78;roundRect(c,x-4,y-4,w+8,h+8,4);c.fillStyle=vgrad(c,0,y,y+h,[[0,'#8794a2'],[1,'#48525c']]);c.fill();c.strokeStyle='rgba(8,10,12,0.9)';c.lineWidth=2;c.stroke();roundRect(c,x+3,y+3,w-6,h-6,2);
 c.fillStyle=state.flags.ventOpen ? '#080c0e' : '#161b20';c.fill();
 if(state.flags.ventOpen){
  c.fillStyle=radial(c,x+w / 2,y+h / 2,70,[[0,'rgba(90,130,140,0.20)'],[1,'rgba(0,0,0,0)']]);c.fillRect(x+3,y+3,w-6,h-6);c.save();c.translate(x+8,y+h-8);c.rotate(-0.22);c.fillStyle='#5b646e';c.fillRect(0,-8,w-22,8);
  c.restore();c.fillStyle='rgba(0,0,0,0.7)';
  for(const [sx,sy] of [[x+9,y+9],[x+w-9,y+9],[x+9,y+h-9],[x+w-9,y+h-9]]){
   c.beginPath();c.arc(sx,sy,2.5,0,Math.PI * 2);c.fill();
  }
 }else {
  for(let i=0; i < 6; i++){
   const sy=y+9+i * 10.5;c.fillStyle=vgrad(c,0,sy,sy+7,[[0,'#8a95a2'],[1,'#3b434c']]);roundRect(c,x+8,sy,w-16,7,2);c.fill();c.strokeStyle='rgba(8,10,12,0.7)';c.lineWidth=1;c.stroke();
  }
  for(const [sx,sy] of [[x+5,y+5],[x+w-5,y+5],[x+5,y+h-5],[x+w-5,y+h-5]]){
   c.fillStyle='#c9b06a';c.beginPath();c.arc(sx,sy,3.2,0,Math.PI * 2);c.fill();c.strokeStyle='rgba(30,20,8,0.9)';c.lineWidth=1.2;c.beginPath();c.moveTo(sx-2,sy-1.5);c.lineTo(sx+2,sy+1.5);c.stroke();
  }
 }
}
function drawCrates(c){
 shadowEllipse(c,1140,600,130,16,0.5);
 const crate=(x,y,w,h,label)=>{
  c.fillStyle=vgrad(c,0,y,y+h,[[0,'#b77c47'],[0.5,'#8e5a2c'],[1,'#5e3919']]);c.fillRect(x,y,w,h);c.strokeStyle='rgba(18,10,4,0.9)';c.lineWidth=2.4;c.strokeRect(x,y,w,h);c.strokeStyle='rgba(20,12,5,0.55)';c.lineWidth=1.4;
  for(let py=y+h / 3; py < y+h-4; py += h / 3){
   c.beginPath();c.moveTo(x+2,py);c.lineTo(x+w-2,py);c.stroke();
  }
  c.strokeStyle='rgba(40,24,10,0.75)';c.lineWidth=5;c.beginPath();c.moveTo(x+6,y+6);c.lineTo(x+w-6,y+h-6);c.stroke();c.strokeStyle='rgba(255,210,150,0.18)';c.lineWidth=1.5;c.beginPath();c.moveTo(x+6,y+6);
  c.lineTo(x+w-6,y+h-6);c.stroke();c.fillStyle='#2a1c0c';
  for(const [nx,ny] of [[x+6,y+6],[x+w-6,y+6],[x+6,y+h-6],[x+w-6,y+h-6]]){
   c.beginPath();c.arc(nx,ny,2.6,0,Math.PI * 2);c.fill();
  }
  if(label){
   c.save();c.translate(x+w / 2,y+h / 2+2);c.rotate(-0.05);c.fillStyle='rgba(26,16,8,0.72)';
   c.font=`bold 14px ${FONT.mono}`;
   c.textAlign='center';c.textBaseline='middle';c.fillText(label,0,0);c.restore();
  }
 };crate(1044,474,190,124,'CLOCK PARTS');crate(1062,396,122,78,'FRAGILE');crate(1186,424,58,50,'');drawGear(c,1036,586,15,9,0.5,'#d9b060','#7c5a1e');
}
function drawWallLantern(c,x,y,t){
 c.fillStyle='#2a2f36';c.fillRect(x-3,y-34,6,16);roundRect(c,x-16,y-18,32,42,5);c.fillStyle='rgba(255,190,90,0.25)';c.fill();c.strokeStyle='#c79a4a';c.lineWidth=2.4;c.stroke();
 const fl=1+Math.sin(t * 8.7) * 0.12+Math.sin(t * 13.1) * 0.06;c.save();c.shadowColor='rgba(255,180,80,0.95)';c.shadowBlur=18;c.fillStyle='#ffe9b0';c.beginPath();c.ellipse(x,y-2,6 * fl,10 * fl,0,0,Math.PI * 2);c.fill();
 c.restore();c.strokeStyle='#2a2f36';c.lineWidth=1.6;c.beginPath();c.moveTo(x-8,y-18);c.lineTo(x-8,y+24);c.moveTo(x+8,y-18);c.lineTo(x+8,y+24);c.stroke();
}
function drawVault(c,state,t){
 c.fillStyle=vgrad(c,0,88,108,[[0,'#3a414a'],[0.5,'#262c33'],[1,'#15191e']]);c.fillRect(0,88,W,20);c.fillStyle='rgba(220,235,245,0.12)';c.fillRect(0,88,W,2);c.fillStyle='rgba(8,10,12,0.8)';
 for(let rx=20; rx < W; rx += 38){
  c.beginPath();c.arc(rx,98,2.6,0,Math.PI * 2);c.fill();
 }
 drawPipes(c,state,t);drawDawnFloorLight(c,state);drawVaultDoor(c,state,t);drawWallKeypad(c,state);drawFuseBox(c,state);drawWallLantern(c,52,150,t);drawVent(c,state);drawCrates(c);c.save();
 c.globalCompositeOperation='lighter';c.fillStyle=radial(c,52,150,380,[[0,'rgba(255,190,90,0.34)'],[0.5,'rgba(255,160,70,0.12)'],[1,'rgba(255,150,60,0)']]);c.fillRect(0,HUD_H,360,560);
 c.fillStyle=radial(c,500,330,380,[[0,'rgba(160,200,235,0.20)'],[1,'rgba(140,180,220,0)']]);c.fillRect(160,100,680,500);c.restore();
 if(state.doorAnim > 0.01){
  const a=state.doorAnim;c.save();c.globalCompositeOperation='lighter';
  c.fillStyle=radial(c,500,600,560,[[0,`rgba(255,214,130,${0.5 * a})`],[0.4,`rgba(255,170,80,${0.22 * a})`],[1,'rgba(255,150,60,0)']]);
  c.fillRect(0,440,W,200);c.save();c.beginPath();c.rect(0,440,W,200);c.clip();
  for(let i=0; i < 7; i++){
   const spread=(i-3) * 0.2;const x0=500+Math.sin(spread) * 80;const x1=500+Math.sin(spread) * 640;
   c.fillStyle=`rgba(255,225,150,${(0.07 + 0.03 * Math.sin(t * 1.4 + i)) * a})`;
   c.beginPath();c.moveTo(x0-26,574);c.lineTo(x0+26,574);c.lineTo(x1+90,660);c.lineTo(x1-90,660);c.closePath();c.fill();
  }
  c.restore();
  for(let i=0; i < 22; i++){
   const seed=i * 91.7;const x=500+Math.sin(seed) * 300+Math.sin(t * 0.5+i) * 14;const y=420+Math.cos(seed * 1.3) * 90+Math.sin(t * 0.7+i * 2) * 10;
   c.fillStyle=`rgba(255,240,190,${(0.25 + 0.2 * Math.sin(t * 2 + i)) * a})`;
   c.beginPath();c.arc(x,y,1.5+(i % 3) * 0.7,0,Math.PI * 2);c.fill();
  }
  c.restore();
 }
}
function drawDawnFloorLight(c,state){
 if(state.doorAnim > 0.01) return;c.save();c.globalCompositeOperation='lighter';c.fillStyle=radial(c,500,578,120,[[0,'rgba(255,210,130,0.14)'],[1,'rgba(255,210,130,0)']]);c.fillRect(340,540,320,80);c.restore();
}
function archRectPath(c,cx,r,yArc,yBase){
 c.beginPath();c.moveTo(cx-r,yBase);c.lineTo(cx-r,yArc);c.arc(cx,yArc,r,Math.PI,0);c.lineTo(cx+r,yBase);c.closePath();
}
function drawWindow(c,state,t,rainOn){
 const cx=590,rArc=170,yArc=254,yBase=404;archRectPath(c,cx,rArc,yArc,yBase);c.fillStyle=vgrad(c,0,84,yBase,[[0,'#734427'],[0.5,'#58321a'],[1,'#341b0d']]);c.fill();c.strokeStyle='rgba(10,6,3,0.9)';c.lineWidth=3;c.stroke();
 c.save();archRectPath(c,cx,rArc-22,yArc,yBase-12);c.clip();c.fillStyle=vgrad(c,0,90,392,[[0,'#0f2344'],[0.45,'#1f4680'],[0.78,'#3c6fa8'],[1,'#5c8cb8']]);c.fillRect(420,80,340,320);
 for(let i=0; i < 26; i++){
  const sx=440+((i * 97) % 300);const sy=100+((i * 53) % 190);const tw=0.35+0.35 * Math.sin(t * 1.7+i * 1.9);
  c.fillStyle=`rgba(220,235,255,${tw})`;
  c.beginPath();c.arc(sx,sy,1+(i % 3) * 0.4,0,Math.PI * 2);c.fill();
 }
 const mx=668,my=160;c.fillStyle=radial(c,mx,my,76,[[0,'rgba(210,235,255,0.36)'],[0.4,'rgba(180,215,255,0.14)'],[1,'rgba(180,215,255,0)']]);c.fillRect(mx-80,my-80,160,160);c.fillStyle='#eef4ff';c.beginPath();
 c.arc(mx,my,24,0,Math.PI * 2);c.fill();c.fillStyle='rgba(180,200,225,0.55)';c.beginPath();c.arc(mx-8,my-5,4.5,0,Math.PI * 2);c.arc(mx+7,my+6,3.4,0,Math.PI * 2);c.arc(mx+2,my-11,2.4,0,Math.PI * 2);c.fill();
 c.fillStyle='rgba(140,170,205,0.22)';
 for(let i=0; i < 4; i++){
  const cxx=400+((i * 88+t * 5) % 380);const cyy=176+(i % 2) * 42;c.beginPath();c.ellipse(cxx,cyy,46,12,0,0,Math.PI * 2);c.ellipse(cxx+28,cyy-6,30,10,0,0,Math.PI * 2);c.fill();
 }
 c.fillStyle='#141b2c';c.beginPath();c.moveTo(420,392);c.lineTo(420,356);c.lineTo(452,356);c.lineTo(452,336);c.lineTo(484,336);c.lineTo(484,362);c.lineTo(520,362);c.lineTo(520,344);c.lineTo(560,344);
 c.lineTo(560,368);c.lineTo(608,368);c.lineTo(608,340);c.lineTo(644,340);c.lineTo(644,358);c.lineTo(690,358);c.lineTo(690,332);c.lineTo(730,332);c.lineTo(730,392);c.closePath();c.fill();
 c.fillStyle='rgba(255,200,110,0.75)';for(const [wx,wy] of [[466,346],[538,352],[622,350],[702,342]]) c.fillRect(wx,wy,5,6);
 if(rainOn){
  c.strokeStyle='rgba(190,220,255,0.42)';c.lineWidth=1.3;
  for(let i=0; i < 78; i++){
   const seed=i * 37.7;const sp=260+(i % 5) * 90;const x=430+((seed * 13.1) % 330);const y=80+((t * sp+seed * 7.3) % 340);const len=12+(i % 4) * 5;c.beginPath();c.moveTo(x,y);c.lineTo(x-len * 0.28,y+len);c.stroke();
  }
  c.strokeStyle='rgba(220,238,255,0.6)';c.lineWidth=2;
  for(let i=0; i < 18; i++){
   const seed=i * 71.3;const x=432+((seed * 17.7) % 320);const y=80+((t * 540+seed * 9.1) % 330);c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+22);c.stroke();
  }
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(235,246,255,0.55)';c.lineWidth=1;
  for(let i=0; i < 30; i++){
   const seed=i * 53.1;const sp=420+(i % 4) * 130;const x=434+((seed * 11.3) % 322);const y=82+((t * sp+seed * 5.7) % 336);const len=8+(i % 3) * 4;c.beginPath();c.moveTo(x,y);c.lineTo(x-len * 0.3,y+len);c.stroke();
  }
  for(let i=0; i < 12; i++){
   const x=440+((i * 47) % 304);const y=96+((i * 59) % 290);const tw=0.35+0.3 * Math.sin(t * 3.1+i * 1.7);c.fillStyle=`rgba(240,250,255,${tw})`;c.beginPath();c.arc(x,y,1.4,0,Math.PI * 2);c.fill();
  }
  c.restore();
  for(let i=0; i < 16; i++){
   const x=436+((i * 83) % 310);const y=120+((i * 61) % 240);c.fillStyle='rgba(220,238,255,0.42)';c.beginPath();c.ellipse(x,y,2,3.6,0,0,Math.PI * 2);c.fill();
  }
 }else {
  c.fillStyle=vgrad(c,0,100,392,[[0,'rgba(255,190,110,0.30)'],[1,'rgba(255,225,150,0.42)']]);c.fillRect(420,80,340,320);
 }
 c.restore();c.strokeStyle='#3a200e';c.lineWidth=9;c.beginPath();c.moveTo(cx,90);c.lineTo(cx,yBase-12);c.moveTo(cx-rArc+22,254);c.lineTo(cx+rArc-22,254);c.moveTo(cx-rArc+22,326);c.lineTo(cx+rArc-22,326);c.stroke();
 c.strokeStyle='rgba(255,205,140,0.25)';c.lineWidth=1.5;c.beginPath();c.moveTo(cx-3,92);c.lineTo(cx-3,yBase-14);c.moveTo(cx-rArc+24,251);c.lineTo(cx+rArc-24,251);c.stroke();c.strokeStyle='rgba(190,225,255,0.28)';
 c.lineWidth=2;archRectPath(c,cx,rArc-22,yArc,yBase-12);c.stroke();c.fillStyle=vgrad(c,0,402,420,[[0,'#7a4a24'],[0.5,'#553219'],[1,'#2c180b']]);c.fillRect(406,402,368,16);c.fillStyle='rgba(255,220,160,0.22)';
 c.fillRect(406,402,368,2);
 for(const side of [-1,1]){
  const bx=cx+side * 196;c.save();c.fillStyle=vgrad(c,0,96,430,[[0,'#a83440'],[0.5,'#7c2632'],[1,'#521622']]);c.beginPath();c.moveTo(bx-side * 8,96);c.lineTo(bx+side * 46,96);
  c.quadraticCurveTo(bx+side * 30,240,bx+side * 22,330);c.quadraticCurveTo(bx+side * 34,380,bx+side * 42,428);c.lineTo(bx-side * 6,428);c.quadraticCurveTo(bx+side * 6,330,bx-side * 8,96);c.closePath();c.fill();
  c.strokeStyle='rgba(20,6,10,0.5)';c.lineWidth=2;
  for(let i=1; i<=3; i++){
   c.beginPath();c.moveTo(bx+side * (2+i * 9),100+i * 4);c.quadraticCurveTo(bx+side * (10+i * 6),240,bx+side * (6+i * 5),426);c.stroke();
  }
  c.fillStyle='#c79a4a';roundRect(c,bx+side * 4-14,322,28,10,4);c.fill();c.restore();
 }
}
function drawPortrait(c,state){
 const x=210,y=140,w=152,h=232;c.fillStyle='rgba(0,0,0,0.4)';c.fillRect(x+5,y+6,w,h);c.fillStyle=vgrad(c,0,y,y+h,[[0,'#ffe4a0'],[0.3,'#d0a24a'],[0.65,'#a67c2a'],[1,'#e4bc60']]);roundRect(c,x,y,w,h,4);c.fill();
 c.strokeStyle='rgba(40,24,6,0.9)';c.lineWidth=2;c.stroke();roundRect(c,x+6,y+6,w-12,h-12,2);c.strokeStyle='rgba(60,40,10,0.9)';c.lineWidth=2;c.stroke();const cx0=x+13,cy0=y+13,cw=w-26,ch=h-26;
 c.fillStyle=radial(c,cx0+cw / 2,cy0+70,130,[[0,'#3a3a2e'],[0.6,'#22261f'],[1,'#12140f']]);c.fillRect(cx0,cy0,cw,ch);const px=cx0+cw / 2;c.fillStyle='#1c1a18';c.beginPath();c.moveTo(cx0+4,cy0+ch);
 c.quadraticCurveTo(px-40,cy0+128,px-14,cy0+116);c.lineTo(px+14,cy0+116);c.quadraticCurveTo(px+40,cy0+128,cx0+cw-4,cy0+ch);c.closePath();c.fill();c.fillStyle='#e8e2d0';c.beginPath();c.moveTo(px-14,cy0+116);
 c.lineTo(px,cy0+138);c.lineTo(px+14,cy0+116);c.lineTo(px+8,cy0+110);c.lineTo(px-8,cy0+110);c.closePath();c.fill();c.fillStyle='#6d2230';c.beginPath();c.moveTo(px-7,cy0+124);c.lineTo(px,cy0+142);c.lineTo(px+7,cy0+124);
 c.closePath();c.fill();c.fillStyle='#d6a57e';c.beginPath();c.ellipse(px,cy0+86,21,27,0,0,Math.PI * 2);c.fill();c.fillStyle='#b8b4a8';c.beginPath();c.ellipse(px-20,cy0+82,7,18,0.1,0,Math.PI * 2);
 c.ellipse(px+20,cy0+82,7,18,-0.1,0,Math.PI * 2);c.fill();c.beginPath();c.moveTo(px-16,cy0+96);c.quadraticCurveTo(px,cy0+140,px+16,cy0+96);c.quadraticCurveTo(px,cy0+112,px-16,cy0+96);c.fill();c.strokeStyle='#2a2218';
 c.lineWidth=2;c.beginPath();c.arc(px-8,cy0+84,6,0,Math.PI * 2);c.arc(px+8,cy0+84,6,0,Math.PI * 2);c.moveTo(px-2,cy0+84);c.lineTo(px+2,cy0+84);c.stroke();c.fillStyle='#1c1610';c.beginPath();
 c.arc(px-8,cy0+84,1.8,0,Math.PI * 2);c.arc(px+8,cy0+84,1.8,0,Math.PI * 2);c.fill();c.strokeStyle='rgba(110,70,45,0.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(px,cy0+86);c.lineTo(px-1,cy0+94);c.stroke();c.beginPath();
 c.moveTo(px-6,cy0+102);c.lineTo(px+6,cy0+102);c.stroke();plaque(c,x+24,y+h+6,w-48,18,'E. THORNE',10);
 if(state.flags.codeKnown){
  c.save();c.fillStyle='rgba(150,90,255,0.32)';c.fillRect(cx0,cy0,cw,ch);c.shadowColor='rgba(200,145,255,1)';c.shadowBlur=22;c.fillStyle='#f6ecff';
  c.font=`bold 18px ${FONT.mono}`;
  c.textAlign='center';c.textBaseline='middle';c.fillText(CODE.join(' '),px,cy0+148);c.fillText(CODE.join(' '),px,cy0+148);c.restore();c.fillStyle='rgba(195,135,255,0.45)';c.beginPath();c.arc(x+w / 2,y+h / 2,100,0,Math.PI * 2);c.fill();
 }
}
function drawSafe(c,state){
 const x=820,y=372,w=140,h=150;shadowEllipse(c,892,594,86,12,0.4);c.fillStyle=vgrad(c,0,520,532,[[0,'#7a4a24'],[1,'#3e220e']]);c.fillRect(810,518,164,12);c.fillStyle='#3a200e';c.fillRect(822,530,12,66);
 c.fillRect(950,530,12,66);c.fillStyle='rgba(0,0,0,0.4)';roundRect(c,x+4,y+5,w,h,6);c.fill();roundRect(c,x,y,w,h,6);c.fillStyle=vgrad(c,0,y,y+h,[[0,'#6ba588'],[0.45,'#44725e'],[1,'#254438']]);c.fill();
 c.strokeStyle='rgba(8,14,10,0.9)';c.lineWidth=2.4;c.stroke();const dx=x+10,dy=y+10,dw=w-20,dh=h-20;
 if(state.flags.safeOpen){
  roundRect(c,dx,dy,dw,dh,3);c.fillStyle='#0d1410';c.fill();c.fillStyle='#e8dcc0';c.save();c.translate(dx+dw / 2,dy+dh / 2);c.rotate(-0.12);c.fillRect(-26,-30,52,60);c.strokeStyle='rgba(90,70,30,0.5)';c.lineWidth=1.2;
  for(let i=0; i < 4; i++){
   c.beginPath();c.moveTo(-18,-16+i * 10);c.lineTo(18,-16+i * 10);c.stroke();
  }
  c.restore();c.fillStyle='#3d6552';c.beginPath();c.moveTo(dx,dy);c.lineTo(dx-22,dy+8);c.lineTo(dx-22,dy+dh-8);c.lineTo(dx,dy+dh);c.closePath();c.fill();c.stroke();
 }else {
  roundRect(c,dx,dy,dw,dh,3);c.fillStyle=vgrad(c,0,dy,dy+dh,[[0,'#5a8a70'],[0.5,'#3a6150'],[1,'#244034']]);c.fill();c.strokeStyle='rgba(8,14,10,0.9)';c.lineWidth=1.8;c.stroke();c.fillStyle='#b0873c';
  c.fillRect(dx-2,dy+16,8,16);c.fillRect(dx-2,dy+dh-32,8,16);const dcx=x+w / 2-6,dcy=y+h / 2;c.fillStyle=radial(c,dcx-6,dcy-8,28,[[0,'#ffe9b0'],[0.5,'#c79a4a'],[1,'#5c4012']]);c.beginPath();c.arc(dcx,dcy,26,0,Math.PI * 2);
  c.fill();c.strokeStyle='rgba(30,20,6,0.9)';c.lineWidth=2;c.stroke();c.fillStyle='#2a1e0a';
  for(let i=0; i < 12; i++){
   const a=(i / 12) * Math.PI * 2;c.beginPath();c.arc(dcx+Math.cos(a) * 19,dcy+Math.sin(a) * 19,1.7,0,Math.PI * 2);c.fill();
  }
  c.fillStyle='#3a2810';c.beginPath();c.arc(dcx,dcy,9,0,Math.PI * 2);c.fill();c.fillStyle='#ffe9b0';c.fillRect(dcx-1.5,dcy-22,3,9);c.fillStyle='#c79a4a';roundRect(c,dx+dw-20,dcy-4,12,26,4);c.fill();
  c.strokeStyle='rgba(40,26,8,0.9)';c.lineWidth=1.5;c.stroke();
 }
}
function rng(seed){
 let a=seed >>> 0;
 return ()=>{
  a=(a+0x6d2b79f5) >>> 0;let t=a;t=Math.imul(t ^ (t >>> 15),t | 1);t ^= t+Math.imul(t ^ (t >>> 7),t | 61);return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
 };
}
function drawBookshelf(c,state){
 const x=1004,y=148,w=212,h=386;
 const BOOK_ORDER=[
  { colour: 'amber',hex: '#e0a020',digit: '4' },
  { colour: 'cobalt',hex: '#2b6fd6',digit: '1' },
  { colour: 'emerald',hex: '#1e9c5a',digit: '9' },
  { colour: 'ruby',hex: '#c23a3a',digit: '3' },
 ];const shelfRows=[2,0,3,1];shadowEllipse(c,x+w / 2+4,y+h+12,120,14,0.5);c.fillStyle=vgrad(c,0,y,y+h,[[0,'#86522a'],[0.5,'#603819'],[1,'#3e220f']]);c.fillRect(x,y,w,h);c.strokeStyle='rgba(12,7,3,0.9)';c.lineWidth=2.6;
 c.strokeRect(x,y,w,h);c.fillStyle='rgba(255,210,150,0.16)';c.fillRect(x+3,y+3,w-6,3);c.fillStyle='#1a0f07';c.fillRect(x+12,y+38,w-24,h-56);c.fillStyle=vgrad(c,0,y-14,y+2,[[0,'#a06733'],[1,'#5a3418']]);
 c.fillRect(x-8,y-14,w+16,18);c.strokeStyle='rgba(12,7,3,0.9)';c.lineWidth=2;c.strokeRect(x-8,y-14,w+16,18);plaque(c,x+14,y+12,w-28,20,'AMBER · COBALT · EMERALD · RUBY',8.5,'#f0d68c');
 const shelfY=[y+38+88,y+38+88 * 2,y+38+88 * 3];const rand=rng(20261221);const palette=['#7a3a2a','#2f5a5e','#5a3a6a','#6a5a2a','#3a4a6a','#7a4a1a','#2f4a3a','#8a6a4a','#4a2a3a','#3a5a7a'];
 for(let row=0; row < 4; row++){
  const baseY=y+38+88 * (row+1)-4;let bx=x+16;const right=x+w-16;let special=0;
  while(bx < right-6){
   const isSpecialRow=row===1;
   if(isSpecialRow&&special < 4&&bx>=x+20+special * 44){
    const ord=shelfRows[special];const b=BOOK_ORDER[ord];const bw=36,bh=74;c.fillStyle=vgrad(c,bx,baseY-bh,baseY,[[0,b.hex],[0.7,b.hex],[1,'rgba(0,0,0,0.45)']]);roundRect(c,bx,baseY-bh,bw,bh,2);c.fill();
    c.strokeStyle='rgba(10,6,3,0.85)';c.lineWidth=1.6;c.stroke();c.fillStyle='rgba(255,225,150,0.75)';c.fillRect(bx+3,baseY-bh+8,bw-6,2);c.fillRect(bx+3,baseY-14,bw-6,2);c.fillStyle='#fff0c0';
    c.font=`bold 20px ${FONT.serif}`;
    c.textAlign='center';c.textBaseline='middle';c.fillText(b.digit,bx+bw / 2,baseY-bh / 2+2);bx += bw+4;special++;continue;
   }
   const bw=8+Math.floor(rand() * 9);const bh=48+Math.floor(rand() * 32);const col=palette[Math.floor(rand() * palette.length)];c.fillStyle=col;roundRect(c,bx,baseY-bh,bw,bh,1.5);c.fill();c.strokeStyle='rgba(10,6,3,0.8)';
   c.lineWidth=1.2;c.stroke();c.fillStyle='rgba(255,225,160,0.4)';c.fillRect(bx+2,baseY-bh+7,bw-4,2);c.fillRect(bx+2,baseY-10,bw-4,2);c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(bx+bw-2,baseY-bh+2,2,bh-4);
   bx += bw+1.5+rand() * 1.6;
  }
  c.fillStyle=vgrad(c,0,baseY,baseY+9,[[0,'#7a4a24'],[0.5,'#4e2d14'],[1,'#2a160a']]);c.fillRect(x+10,baseY,w-20,9);c.fillStyle='rgba(255,220,160,0.2)';c.fillRect(x+10,baseY,w-20,2);c.fillStyle='rgba(0,0,0,0.28)';
  c.fillRect(x+12,baseY+9,w-24,6);
 }
 c.fillStyle=vgrad(c,x,0,x+12,[[0,'#6b4020'],[1,'#3c210e']]);c.fillRect(x,y,12,h);c.fillStyle=vgrad(c,x+w-12,0,x+w,[[0,'#6b4020'],[1,'#3c210e']]);c.fillRect(x+w-12,y,12,h);
 c.fillStyle=vgrad(c,0,y+h-14,y+h+4,[[0,'#5c361d'],[1,'#241208']]);c.fillRect(x-6,y+h-12,w+12,16);c.strokeStyle='rgba(12,7,3,0.9)';c.lineWidth=2;c.strokeRect(x-6,y+h-12,w+12,16);
}
function drawPlant(c,t){
 const cx=164,potTop=540,potBot=598;shadowEllipse(c,cx+4,potBot+2,52,10,0.45);
 for(let i=0; i < 9; i++){
  const a=-Math.PI / 2+(i-4) * 0.24+Math.sin(t * 0.8+i) * 0.025;const len=78+(i % 3) * 22;const tipX=cx+Math.cos(a) * len;const tipY=potTop-6+Math.sin(a) * len;const midX=cx+Math.cos(a * 0.7+(i < 4 ? -0.25 : 0.25)) * len * 0.62;
  const midY=potTop-6+Math.sin(a) * len * 0.66;c.strokeStyle=i % 2===0 ? '#1f6b4a' : '#2f8a5e';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(cx,potTop-2);c.quadraticCurveTo(midX,midY,tipX,tipY);c.stroke();
  c.fillStyle=i % 2===0 ? '#2a8058' : '#3aa06c';
  for(let k=2; k<=7; k++){
   const u=k / 8;const lx=(1-u) * (1-u) * cx+2 * (1-u) * u * midX+u * u * tipX;const ly=(1-u) * (1-u) * (potTop-2)+2 * (1-u) * u * midY+u * u * tipY;c.save();c.translate(lx,ly);c.rotate(a+(k % 2===0 ? 0.9 : -0.9));c.beginPath();
   c.ellipse(0,0,9,3.2,0,0,Math.PI * 2);c.fill();c.restore();
  }
 }
 c.fillStyle=vgrad(c,0,potTop,potBot,[[0,'#f0c878'],[0.4,'#c0904a'],[1,'#7a5620']]);c.beginPath();c.moveTo(cx-32,potTop);c.lineTo(cx+32,potTop);c.lineTo(cx+24,potBot);c.lineTo(cx-24,potBot);c.closePath();c.fill();
 c.strokeStyle='rgba(30,18,6,0.85)';c.lineWidth=2;c.stroke();roundRect(c,cx-36,potTop-8,72,12,4);c.fillStyle=vgrad(c,0,potTop-8,potTop+4,[[0,'#f0d08a'],[1,'#8a6420']]);c.fill();c.stroke();
 c.fillStyle='rgba(255,235,180,0.3)';c.fillRect(cx-22,potTop+6,5,potBot-potTop-14);
}
function drawCoatStand(c){
 const cx=60;shadowEllipse(c,cx+4,596,44,9,0.5);c.strokeStyle='#3a2410';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(cx,210);c.lineTo(cx,586);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(cx,582);
 c.lineTo(cx-30,600);c.moveTo(cx,582);c.lineTo(cx+30,600);c.moveTo(cx,582);c.lineTo(cx,604);c.stroke();c.strokeStyle='#7c5a1e';c.lineWidth=4;
 for(const [dx,dy] of [[-18,226],[18,232],[0,214]]){
  c.beginPath();c.moveTo(cx,dy);c.quadraticCurveTo(cx+dx,dy-8,cx+dx * 1.2,dy+6);c.stroke();
 }
 c.fillStyle=vgrad(c,0,232,480,[[0,'#2c4a3e'],[0.6,'#1e352d'],[1,'#12211c']]);c.beginPath();c.moveTo(cx-24,240);c.quadraticCurveTo(cx-40,330,cx-34,470);c.lineTo(cx-6,478);c.lineTo(cx-2,320);c.lineTo(cx+2,320);
 c.lineTo(cx+6,478);c.lineTo(cx+34,470);c.quadraticCurveTo(cx+40,330,cx+24,240);c.quadraticCurveTo(cx,232,cx-24,240);c.closePath();c.fill();c.strokeStyle='rgba(6,10,8,0.85)';c.lineWidth=2;c.stroke();
 c.strokeStyle='rgba(140,180,160,0.3)';c.lineWidth=1.6;c.beginPath();c.moveTo(cx-8,246);c.lineTo(cx-2,320);c.stroke();c.fillStyle='#c79a4a';
 for(let i=0; i < 3; i++){
  c.beginPath();c.arc(cx,340+i * 36,3,0,Math.PI * 2);c.fill();
 }
 c.fillStyle=vgrad(c,0,186,212,[[0,'#2a2a30'],[1,'#141418']]);c.beginPath();c.ellipse(cx,204,34,8,0,0,Math.PI * 2);c.fill();roundRect(c,cx-20,180,40,26,6);c.fill();c.fillStyle='#7c3a2a';c.fillRect(cx-20,198,40,5);
}
function drawAlcove(c,state,t){
 const rainOn=!state.flags.won;c.save();c.globalCompositeOperation='lighter';c.fillStyle=radial(c,590,250,520,[[0,'rgba(130,180,255,0.30)'],[0.45,'rgba(100,150,240,0.12)'],[1,'rgba(90,140,230,0)']]);
 c.fillRect(0,HUD_H,W,INV_Y-HUD_H);c.restore();c.save();const beam=c.createLinearGradient(590,260,590,640);
 if(rainOn){
  beam.addColorStop(0,'rgba(120,170,255,0.14)');beam.addColorStop(1,'rgba(120,170,255,0)');
 }else {
  beam.addColorStop(0,'rgba(255,200,130,0.22)');beam.addColorStop(1,'rgba(255,200,130,0)');
 }
 c.fillStyle=beam;c.beginPath();c.moveTo(450,380);c.lineTo(730,380);c.lineTo(880,660);c.lineTo(300,660);c.closePath();c.fill();c.restore();drawCoatStand(c);drawWindow(c,state,t,rainOn);drawPortrait(c,state);
 drawSafe(c,state);drawBookshelf(c,state);drawPlant(c,t);c.save();c.globalCompositeOperation='lighter';
 if(rainOn){
  c.fillStyle=radial(c,590,240,230,[[0,'rgba(150,195,255,0.16)'],[1,'rgba(150,195,255,0)']]);c.fillRect(360,80,460,360);
 }else {
  c.fillStyle=radial(c,590,240,320,[[0,'rgba(255,200,120,0.26)'],[1,'rgba(255,200,120,0)']]);c.fillRect(270,80,640,500);
 }
 c.restore();
 for(let i=0; i < 22; i++){
  const seed=i * 61.3;const x=590+Math.sin(seed) * 170+Math.sin(t * 0.4+i) * 16;const y=420+Math.cos(seed * 1.4) * 80+Math.sin(t * 0.55+i * 1.7) * 10;
  c.fillStyle=rainOn ? `rgba(190,220,255,${0.16 + 0.12 * Math.sin(t * 1.3 + i)})` : `rgba(255,230,170,${0.2 + 0.14 * Math.sin(t * 1.3 + i)})`;
  c.beginPath();c.arc(x,y,1.4+(i % 3) * 0.7,0,Math.PI * 2);c.fill();
 }
}
function drawGlints(c,state,t){
 const wall=WALLS[state.wall];const list=HOTSPOTS[wall];
 for(let i=0; i < list.length; i++){
  const h=list[i];const pulse=0.62+0.38 * Math.sin(t * 2.4+i * 1.37);const [gx,gy]=h.glint;
  const hovered=state.hover===`hs:${h.id}`;
  c.save();c.globalAlpha=(hovered ? 0.72 : 0.36) * pulse;c.strokeStyle='rgba(255,232,160,0.95)';c.lineWidth=2;c.beginPath();c.arc(gx,gy,15+pulse * 5,0,Math.PI * 2);c.stroke();c.restore();
  sparkle(c,gx,gy,hovered ? 15 : 10+pulse * 3,(0.7+0.38 * pulse) * (hovered ? 1 : 0.94),'255,238,185');
 }
}
function drawArrows(c,state){
 for(const side of ['left','right']){
  const a=ARROWS[side];
  const hov=state.hover===`arrow:${side}`;
  c.save();c.globalAlpha=hov ? 1 : 0.82;c.fillStyle=radial(c,a.x,a.y,a.r+6,[[0,hov ? 'rgba(90,70,34,0.95)' : 'rgba(30,24,14,0.85)'],[1,'rgba(12,9,5,0.9)']]);c.beginPath();c.arc(a.x,a.y,a.r,0,Math.PI * 2);c.fill();
  c.strokeStyle=hov ? '#ffe0a0' : 'rgba(199,154,74,0.85)';c.lineWidth=hov ? 3 : 2;c.stroke();c.strokeStyle=hov ? '#fff0c8' : '#e8cf98';c.lineWidth=4.5;c.lineCap='round';c.lineJoin='round';const dir=side==='left' ? -1 : 1;
  c.beginPath();c.moveTo(a.x+dir * 5,a.y-9);c.lineTo(a.x-dir * 4,a.y);c.lineTo(a.x+dir * 5,a.y+9);c.stroke();c.restore();
 }
}
function drawVignette(c){
 c.save();c.beginPath();c.rect(0,HUD_H,W,INV_Y-HUD_H);c.clip();c.fillStyle=radial(c,W / 2,HUD_H+280,780,[[0,'rgba(0,0,0,0)'],[0.55,'rgba(0,0,0,0.08)'],[0.8,'rgba(0,0,0,0.34)'],[1,'rgba(0,0,0,0.7)']]);
 c.fillRect(0,HUD_H,W,INV_Y-HUD_H);c.restore();
}
function drawHoverTooltip(c,state){
 if(!state.hover||!state.hover.startsWith('hs:')) return;const id=state.hover.slice(3);const wall=WALLS[state.wall];const h=HOTSPOTS[wall].find((x)=>x.id===id);if(!h) return;const text=h.label;
 c.font=`15px ${FONT.sans}`;
 const tw=c.measureText(text).width;const pw=tw+26,ph=28;let px=h.rect[0]+h.rect[2] / 2-pw / 2;px=Math.max(8,Math.min(W-pw-8,px));let py=h.rect[1]-ph-8;if(py < HUD_H+6) py=h.rect[1]+h.rect[3]+8;if(py > INV_Y-ph-6) py=INV_Y-ph-8;
 roundRect(c,px,py,pw,ph,6);c.fillStyle='rgba(10,14,14,0.92)';c.fill();c.strokeStyle='rgba(255,215,140,0.85)';c.lineWidth=1.6;c.stroke();c.fillStyle='#ffedc4';c.textAlign='center';c.textBaseline='middle';
 c.fillText(text,px+pw / 2,py+ph / 2+0.5);
}
function drawSelectedBanner(c,state){
 if(!state.selectedItem) return;const names={ screwdriver: 'Screwdriver',brassKey: 'Brass Key',fuse: 'Spare Fuse',uvTorch: 'UV Torch',gear: 'Brass Gear' };
 const text=`Using ${names[state.selectedItem] || state.selectedItem} — click a hotspot to use it, or click the item again to put it away`;
 c.font=`14px ${FONT.sans}`;
 const tw=c.measureText(text).width;const pw=tw+32,ph=30;const px=W / 2-pw / 2,py=HUD_H+10;roundRect(c,px,py,pw,ph,8);c.fillStyle='rgba(10,16,16,0.82)';c.fill();c.strokeStyle='rgba(255,215,140,0.6)';c.lineWidth=1.4;c.stroke();
 c.fillStyle='#ffe6b0';c.textAlign='center';c.textBaseline='middle';c.fillText(text,W / 2,py+ph / 2+0.5);
}
export function drawRoom(c,state){
 const t=state.time;c.save();drawShell(c,state);if(state.wall===0) drawWorkshop(c,state,t);else if(state.wall===1) drawVault(c,state,t);else drawAlcove(c,state,t);drawVignette(c);drawGlints(c,state,t);
 drawSelectedBanner(c,state);drawArrows(c,state);drawHoverTooltip(c,state);c.restore();
}
export function roomHit(state,x,y){
 if(y < HUD_H||y > INV_Y) return null;
 for(const side of ['left','right']){
  const a=ARROWS[side];
  if(Math.hypot(x-a.x,y-a.y)<=a.r+6) return `arrow:${side}`;
 }
 const list=HOTSPOTS[WALLS[state.wall]];
 for(const h of list){
  const [rx,ry,rw,rh]=h.rect;
  if(x>=rx&&x<=rx+rw&&y>=ry&&y<=ry+rh) return `hs:${h.id}`;
 }
 return null;
}
export function hotspotAt(state,x,y){
 const list=HOTSPOTS[WALLS[state.wall]];
 for(const h of list){
  const [rx,ry,rw,rh]=h.rect;if(x>=rx&&x<=rx+rw&&y>=ry&&y<=ry+rh) return h;
 }
 return null;
}
