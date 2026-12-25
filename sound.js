// Everything you hear is made live with Web Audio: original songs + sound effects.
const Snd=(()=>{
let ac,mus,fx,nb,on=true,tune=0,timer,step=0,nt=0,loop=0,lastTick=0;
const N={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,Bb:10,B:11},f=m=>440*2**((m-69)/12),
mid=s=>{const o=+s.slice(-1);return N[s.slice(0,-1)]+12*(o+1)},
CH={C:[48,52,55],Am:[45,48,52],F:[41,45,48],G:[43,47,50],D:[50,54,57],Dm:[50,53,57],Bb:[46,50,53],Em:[52,55,59]};
const tunes=[
{n:'Bouncy Kitchen',bpm:126,c:'C Am F G C Am F C',m:'G5 E5 . C5 E5 . G5 . A5 . E5 . C5 . E5 . F5 A5 . C6 A5 . F5 . G5 . F5 E5 D5 . . . G5 E5 . C5 E5 . G5 . A5 . C6 . B5 A5 E5 . F5 . A5 . G5 . B4 D5 C5 . E5 G5 C6 . . .'},
{n:'Mango Party',bpm:112,c:'G C D G G C D G',m:'D5 . B4 D5 . G5 . B5 C6 . A5 . E5 . G5 . F#5 . A5 F#5 . D5 . E5 G5 . . D5 B4 . . . B5 . B5 A5 . G5 . A5 G5 E5 . C5 . E5 G5 . A5 . F#5 . D5 E5 F#5 . G5 . B5 . G5 . . .'},
{n:'Cupcake Clouds',bpm:92,c:'F Dm Bb C F Dm Bb F',m:'C5 . F5 . A5 . . G5 F5 . D5 . F5 . A5 . D6 . C6 . A5 . F5 . G5 . . . C5 . . . C5 . F5 . A5 . C6 . D6 . A5 . F5 . D5 . Bb4 . D5 . G5 . E5 . F5 . . . . . . .'}].map(t=>({...t,m:t.m.split(' '),c:t.c.split(' ')}));
function init(){if(ac){if(ac.state!='running')ac.resume();return}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();
 const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);
 mus=ac.createGain();mus.gain.value=on?.34:0;fx=ac.createGain();fx.gain.value=.75;mus.connect(cp);fx.connect(cp);
 const cv=ac.createConvolver(),L=ac.sampleRate*1.1|0,b=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3}
 cv.buffer=b;const w=ac.createGain();w.gain.value=.16;mus.connect(cv);fx.connect(cv);cv.connect(w);w.connect(cp);
 nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 nt=ac.currentTime+.1;timer=setInterval(tick,30);document.addEventListener('visibilitychange',()=>document.hidden?ac.suspend():ac.resume())}
function tone(o,fr,t,d,v,ty='sine',to){const s=ac.createOscillator(),g=ac.createGain();s.type=ty;s.frequency.setValueAtTime(fr,t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(o);s.start(t);s.stop(t+d+.03)}
function noise(o,t,d,v,ty,fr,q=1,to){const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter();s.buffer=nb;l.type=ty;l.frequency.setValueAtTime(fr,t);if(to)l.frequency.exponentialRampToValueAtTime(to,t+d);l.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(l);l.connect(g);g.connect(o);s.start(t,Math.random());s.stop(t+d+.02)}
const marimba=(o,m,t,v)=>{tone(o,f(m),t,.42,v);tone(o,f(m)*4,t,.1,v*.35);tone(o,f(m)*2,t,.2,v*.12,'triangle')},
whistle=(o,m,t,v)=>{tone(o,f(m)*.98,t,.34,v*.8,'triangle',f(m));tone(o,f(m+12),t,.18,v*.2)},
bell=(o,m,t,v)=>{tone(o,f(m),t,.9,v);tone(o,f(m)*2.76,t,.4,v*.3);tone(o,f(m)*5.4,t,.2,v*.12)};
function tick(){if(!ac||ac.state!='running')return;if(nt<ac.currentTime)nt=ac.currentTime+.05;const T=tunes[tune],e=60/T.bpm/2;
 while(nt<ac.currentTime+.14){const i=step%64,b=i%8,ch=CH[T.c[i/8|0]],t=nt+(b%2?e*.12:0),m=T.m[i];
  if(on){if(m!='.'){const k=mid(m),v=loop%4;[marimba,whistle,bell,marimba][v](mus,k,t,v==1?.3:.36);if(v==3)marimba(mus,k-12,t,.16)}
  if(b==0||b==3||b==4||b==6)tone(mus,f(ch[b==4||b==6?2:0]-(b==4?12:0)),t,.28,.42,'triangle');
  if(b%2)ch.forEach((n,j)=>tone(mus,f(n+12),t+j*.012,.16,.1,'triangle'));
  if(b%4==0)tone(mus,120,t,.16,.55,'sine',45);if(b==2||b==6){noise(mus,t,.09,.22,'bandpass',1800,.8)}noise(mus,t,.04,b%2?.13:.07,'highpass',7000);
  if(i%32==31)[72,76,79].forEach((n,j)=>bell(mus,n,t+j*.05,.08))}
  nt+=e;step++;if(step%64==0)loop++}}
let hum,siz;
const go=fn=>(...a)=>{if(!ac||ac.state!='running')return;fn(ac.currentTime,...a)};
return{init,tunes,get tune(){return tune},get on(){return on},get ready(){return !!ac&&ac.state=='running'},get ctx(){return ac},get out(){return fx},
 setOn(v){on=v;if(mus)mus.gain.setTargetAtTime(v?.34:0,ac.currentTime,.05)},next(){tune=(tune+1)%tunes.length;step=0;loop=0},
 duck(v){if(mus&&on)mus.gain.setTargetAtTime(v?.13:.34,ac.currentTime,.12)},
 pop:go(t=>tone(fx,300,t,.12,.5,'sine',900)),
 plop:go(t=>{tone(fx,620,t,.16,.55,'sine',150);tone(fx,240,t+.08,.14,.35,'sine',700);noise(fx,t,.12,.18,'lowpass',900)}),
 chop:go((t,n=0)=>{noise(fx,t,.05,.9,'bandpass',2600,1.2);tone(fx,210,t,.09,.7,'triangle',90);noise(fx,t+.03,.09,.3,'highpass',4200);tone(fx,f(72+[0,2,4,7,9,12][n%6]),t+.02,.14,.12)}),
 swish:go(t=>noise(fx,t,.2,.22,'bandpass',500,1.4,1500)),
 squish:go(t=>{noise(fx,t,.12,.25,'lowpass',700,4,260)}),
 roll:go(t=>{tone(fx,90,t,.14,.35,'triangle',70);noise(fx,t,.12,.14,'lowpass',400)}),
 no:go(t=>{tone(fx,260,t,.18,.35,'triangle',180);tone(fx,190,t+.17,.28,.35,'triangle',120)}),
 boing:go(t=>{tone(fx,180,t,.34,.45,'triangle',620);tone(fx,540,t+.16,.3,.2,'sine',220)}),
 flip:go(t=>{tone(fx,320,t,.4,.35,'sine',1500);tone(fx,1400,t+.4,.3,.25,'sine',280);noise(fx,t+.72,.4,.4,'highpass',3600)}),
 ding:go(t=>{bell(fx,88,t,.5);bell(fx,88,t+.22,.4)}),
 good:go(t=>[72,76,79,84].forEach((n,i)=>bell(fx,n,t+i*.08,.28))),
 star:go((t,i=0)=>{bell(fx,76+i*4,t,.45);bell(fx,83+i*4,t+.09,.35)}),
 munch:go(t=>[0,.17,.34].forEach(d=>{noise(fx,t+d,.09,.65,'bandpass',1300,1);tone(fx,170,t+d,.08,.35,'triangle',95)})),
 burp:go(t=>tone(fx,130,t,.38,.4,'sawtooth',70)),
 cheer:go(t=>{[60,64,67,72,76,79,84].forEach((n,i)=>{marimba(fx,n,t+i*.09,.4);bell(fx,n+12,t+i*.09,.14)});[72,76,79,84].forEach(n=>bell(fx,n,t+.75,.22));for(let i=0;i<34;i++)noise(fx,t+.7+Math.random()*1.5,.04,.13+Math.random()*.16,'bandpass',1100+Math.random()*1500,1)}),
 note:go((t,m)=>bell(fx,m,t,.55)),marimba:go((t,m)=>marimba(fx,m,t,.6)),
 drum:go((t,i)=>[()=>{tone(fx,130,t,.4,.95,'sine',42);noise(fx,t,.03,.3,'lowpass',1200)},()=>{noise(fx,t,.17,.6,'bandpass',1900,.7);tone(fx,220,t,.1,.35,'triangle',120)},()=>{[523,1187,1723].forEach(h=>tone(fx,h,t,.55,.16,'triangle'))},()=>noise(fx,t,.6,.35,'highpass',6200)][i]()),
 hum:go((t,k='blend')=>{if(hum)return;const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter(),b=k=='blend'?150:k=='ice'?95:75;o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(b*.5,t);o.frequency.linearRampToValueAtTime(b,t+.4);o2.frequency.setValueAtTime(b*.75,t);o2.frequency.linearRampToValueAtTime(b*1.51,t+.4);l.type='lowpass';l.frequency.value=k=='blend'?1100:600;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16,t+.12);o.connect(l);o2.connect(l);l.connect(g);g.connect(fx);o.start();o2.start();hum={s:[o,o2],g}}),
 humOff(){if(!hum)return;const t=ac.currentTime,h=hum;hum=null;h.g.gain.cancelScheduledValues(t);h.g.gain.setTargetAtTime(0,t,.06);h.s.forEach(o=>{o.frequency.setTargetAtTime(40,t,.1);o.stop(t+.4)})},
 sizzle:go((t,v=.13,fr=4200)=>{if(siz)return;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();s.buffer=nb;s.loop=true;l.type='highpass';l.frequency.value=fr;g.gain.value=v;lf.frequency.value=9;lg.gain.value=v*.35;lf.connect(lg);lg.connect(g.gain);s.connect(l);l.connect(g);g.connect(fx);s.start();lf.start();siz={s,lf,g}}),
 sizzleOff(){if(!siz)return;const t=ac.currentTime;siz.s.stop(t+.05);siz.lf.stop(t+.05);siz=null}}})();
