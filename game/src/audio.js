// audio.js — procedural WebAudio for the workshop. No files, no network: oscillators and
let ctx=null;let master=null;let rainGain=null;let rainSource=null;let enabled=true;let tickTimer=0;
function ensure(){
 if(ctx) return ctx;const AC=typeof window!=='undefined' ? (window.AudioContext||window.webkitAudioContext) : null;if(!AC) return null;ctx=new AC();master=ctx.createGain();master.gain.value=0.5;master.connect(ctx.destination);return ctx;
}
export function unlockAudio(){
 const c=ensure();if(c&&c.state==='suspended') c.resume();startRain();
}
export function setMuted(muted){
 enabled=!muted;if(master) master.gain.setTargetAtTime(enabled ? 0.5 : 0,ctx.currentTime,0.05);
}
export function setEnabled(on){
 enabled=on;if(master) master.gain.setTargetAtTime(on ? 0.5 : 0,ctx.currentTime,0.05);
}
function noiseBuffer(seconds=2){
 const c=ensure();const n=Math.floor(c.sampleRate * seconds);const buf=c.createBuffer(1,n,c.sampleRate);const d=buf.getChannelData(0);let last=0;
 for(let i=0; i < n; i++){
  const white=Math.random() * 2-1;last=0.97 * last+0.03 * white;d[i]=white * 0.5+last * 4.2;
 }
 return buf;
}
export function startRain(){
 const c=ensure();if(!c||rainSource||!enabled) return;const src=c.createBufferSource();src.buffer=noiseBuffer(3);src.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1700;const hp=c.createBiquadFilter();
 hp.type='highpass';hp.frequency.value=380;const g=c.createGain();g.gain.value=0.11;src.connect(lp).connect(hp).connect(g).connect(master);src.start();rainSource=src;rainGain=g;
}
export function stopRain(){
 if(!rainSource) return;
 try {
  rainGain.gain.setTargetAtTime(0,ctx.currentTime,0.5);rainSource.stop(ctx.currentTime+2.2);
 } catch(e){
 }
 rainSource=null;rainGain=null;
}
function tone(freq,dur,type='sine',gain=0.2,when=0,slideTo=null){
 const c=ensure();if(!c||!enabled) return;const t=c.currentTime+when;const o=c.createOscillator();const g=c.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+0.05);
}
function burst(dur,freq,gain=0.2,type='bandpass',when=0){
 const c=ensure();if(!c||!enabled) return;const t=c.currentTime+when;const src=c.createBufferSource();src.buffer=noiseBuffer(0.5);const f=c.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=0.9;const g=c.createGain();
 g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);src.connect(f).connect(g).connect(master);src.start(t);src.stop(t+dur+0.05);
}
export function sfx(name){
 const c=ensure();if(!c||!enabled) return;if(c.state==='suspended') c.resume();
 switch(name){
  case 'tick':
   tone(2400,0.03,'square',0.05);tone(1400,0.02,'sine',0.04);break;
  case 'pickup':
   tone(880,0.1,'triangle',0.14);tone(1320,0.14,'sine',0.1,0.05);break;
  case 'slide':
   burst(0.34,900,0.16);tone(180,0.22,'sine',0.06,0,120);break;
  case 'clink':
   tone(1180,0.16,'triangle',0.16);tone(1760,0.22,'sine',0.1,0.03);break;
  case 'beep':
   tone(940,0.07,'square',0.1);break;
  case 'beepLow':
   tone(620,0.08,'square',0.09);break;
  case 'buzz':
   tone(150,0.32,'sawtooth',0.12,0,110);burst(0.2,400,0.05);break;
  case 'chime':
   tone(523,0.5,'sine',0.16);tone(659,0.5,'sine',0.14,0.12);tone(784,0.7,'sine',0.14,0.24);tone(1046,0.9,'sine',0.1,0.36);break;
  case 'success':
   [523,659,784,1046].forEach((f,i)=>tone(f,0.5,'triangle',0.13,i * 0.1));break;
  case 'rumble':
   burst(1.1,120,0.3,'lowpass');tone(50,1.1,'sine',0.2,0,30);tone(80,0.8,'triangle',0.1,0.1,45);break;
  case 'open':
   burst(1.6,260,0.22,'lowpass');[392,523,659,784].forEach((f,i)=>tone(f,1.1,'sine',0.1,0.25+i * 0.14));break;
  case 'win':
   [523,659,784,1046,1318].forEach((f,i)=>tone(f,1.2,'triangle',0.12,i * 0.13));break;
  case 'lose':
   [330,294,262,196].forEach((f,i)=>tone(f,0.6,'sawtooth',0.08,i * 0.18));break;
  case 'hint':
   tone(1318,0.09,'sine',0.09);tone(1760,0.12,'sine',0.07,0.07);break;
  default:
   break;
 }
}
export function ambientTick(dt,running){
 if(!ctx||!enabled) return;tickTimer += dt;
 if(tickTimer>=1){
  tickTimer -= 1;if(running) tone(1800,0.025,'square',0.03);
 }
}
export function isAudioReady(){
 return !!ctx;
}
