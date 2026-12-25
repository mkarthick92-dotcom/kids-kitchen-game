{
const $=i=>document.getElementById(i),app=$('app'),stage=$('stage'),work=$('work'),fx=$('fx'),tray=$('tray'),win=$('win');
const NM=['Niviksha','Yugan'],nm1=i=>tr(NM[i]),names2=()=>who<2?nm1(who):NM.map(tr).join(tr(' and ')),SH=['#f0337f','#ffc61a'],TC=['#fff','#4a1238'],AN=Object.keys(K);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const frame=f=>setTimeout(()=>f(performance.now()),16);
const rnd=n=>Math.random()*n|0,pick=a=>a[rnd(a.length)],shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
let sv={a:['bunny','tiger'],stars:{},tot:[0,0],voice:true,mus:true,lang:/^ta/i.test(navigator.language)?'ta':'en'};
try{const o=JSON.parse(localStorage.getItem('kitchen1'));if(o)sv={...sv,...o}}catch(e){}
const save=()=>{try{localStorage.setItem('kitchen1',JSON.stringify(sv))}catch(e){}};
Snd.setOn(sv.mus);lang=sv.lang=='ta'?'ta':'en';

// ---------- icons ----------
const ic=h=>`<svg viewBox="-50 -50 100 100" aria-hidden="true">${h}</svg>`,X='#4a1238';
const icons={home:P('M-46 2L0-42L46 2L34 2L34 42L-34 42L-34 2Z',X)+R(-11,10,22,32,4,'#fff'),mus:L('M-16 30L-16-32L34-40L34 20',X,11)+E(-28,30,15,12,X)+E(22,21,15,12,X),voice:P('M-46-16L-22-16L4-40L4 40L-22 16L-46 16Z',X)+L('M20-18Q32 0 20 18M34-32Q58 0 34 32',X,9),wand:L('M-34 38L10-8',X,14)+G(18,-18,.8,P(starP,'#f0337f')),tune:L('M-40-16L22-16M40 16L-22 16',X,11)+P('M18-38L46-16L18 6Z',X)+P('M-18 38L-46 16L-18-6Z',X),back:L('M14-32L-20 0L14 32',X,15),undo:L('M-32-14L12-14Q38-12 38 12Q36 34 10 34L-14 34',X,12)+P('M-14-42L-46-14L-14 12Z',X)};
const slash=L('M-40 40L40-40','#e0143c',11);
$('bHome').innerHTML=$('mBack').innerHTML=$('kBack').innerHTML=ic(icons.back);$('bWand').innerHTML=ic(icons.wand);$('bTune').innerHTML=ic(icons.tune);
const paintIc=()=>{$('bMus').innerHTML=ic(icons.mus+(sv.mus?'':slash));$('bVoice').innerHTML=ic(icons.voice+(sv.voice?'':slash));$('bMus').classList.toggle('off',!sv.mus);$('bVoice').classList.toggle('off',!sv.voice);$('bMus').setAttribute('aria-pressed',sv.mus);$('bVoice').setAttribute('aria-pressed',sv.voice)};paintIc();

// ---------- voice ----------
let vc,noTa=false;const findV=()=>{try{const v=speechSynthesis.getVoices();if(lang=='ta'){vc=v.find(x=>/^ta([-_]|$)/i.test(x.lang));noTa=v.length>0&&!vc;return}noTa=false;vc=v.find(x=>/en[-_]IN/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))}catch(e){}};
if('speechSynthesis' in window){findV();speechSynthesis.addEventListener?.('voiceschanged',findV)}
let ears=false;
function speak(t){if(ears||noTa||!sv.voice||!('speechSynthesis' in window)||!Snd.ready)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tr(t).replaceAll('\u200b',''));if(vc)u.voice=vc;u.lang=vc?vc.lang.replace('_','-'):lang+'-IN';u.pitch=1.25;u.rate=.95;Snd.duck(1);u.onend=u.onerror=()=>Snd.duck(0);speechSynthesis.speak(u)}catch(e){}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}Snd.duck(0)};

// ---------- recipes ----------
const add=(into,items,say)=>({t:'add',into,items,say}),mix=(into,say,nm)=>({t:'mix',into,say}),hold=(into,btn,say)=>({t:'hold',into,btn,say}),chop=items=>({t:'chop',items,say:'Chop chop! Tap the food to cut it'}),deco=(items,say,area,min=0)=>({t:'deco',items,say,area,min});
const flat={x:0,y:0,rx:105,ry:105};
const REC=[
{id:'pizza',n:'Pizza',c:'#e8301c',s:[add('bowl',['flour','water','oil','salt'],'Put the dough things in the bowl'),mix('bowl','Stir round and round'),{t:'roll',say:'Roll the dough! Slide left and right'},{t:'spread',cols:['#e8301c','#5fae2e','#ffb01f'],names:['Tomato','Pesto','Cheesy'],say:'Pick a sauce and rub it all over'},deco(['tChee','tTom','tMush','tCaps','tOlive','tCorn','tOnion','tBasil'],'Put on your toppings',flat),{t:'bake',say:'Take it out when the arrow is on green'}]},
{id:'dosa',ind:1,n:'Masala dosa',c:'#0b7a77',s:[add('blender',['rice','lentil','water','salt'],'Fill the blender for dosa batter'),hold('blender','Hold to blend','Press and hold the button to blend'),{t:'spread',cols:['#fff0cf'],pan:1,say:'Spread the batter round the hot pan'},{t:'fry',n:1,kind:'dosa',say:'Wait for it to sizzle, then tap to flip'},deco(['tPotato','tOnion','tCarrot','tChee','tTom','tBasil'],'Add masala and yummy fillings',flat)]},
{id:'cake',n:'Rainbow cake',c:'#7b4bd8',s:[add('mixer',['flour','sugar','egg','butter','milk'],'Fill the big mixer for our cake'),hold('mixer','Hold to mix','Press and hold the button to mix'),{t:'bake',say:'Take it out when the arrow is on green'},{t:'spread',cols:['#ff8fc0','#8fdcff','#8f4d26','#ffe08a','#b79bff','#9fe6b8'],names:['Pink','Sky','Chocolate','Lemon','Violet','Mint'],say:'Pick a colour and rub on the frosting'},deco(['tCand','tStraw','tSprk','tHeart','tStar','tCherry','tChoc','tBlue','tCream'],'Decorate the cake',{x:0,y:30,rx:105,ry:75,top:-92})]},
{id:'smoothie',n:'Fruit smoothie',c:'#ff7a14',s:[chop(['mango','banana','berry']),add('blender',['mango','banana','berry','milk','ice'],'Drop the fruit in the blender'),hold('blender','Hold to blend','Press and hold the button to blend'),deco(['tPipe','tUmb','tOrng','tStraw','tMint','tCherry','tStar'],'Make the glass look fancy',{x:0,y:-100,rx:58,ry:8})]},
{id:'burger',n:'Tall burger',c:'#c2408f',s:[chop(['tomato','onion','lettuce']),{t:'fry',n:2,kind:'patty',say:'Wait for it to sizzle, then tap to flip'},{t:'stack',items:['lPatty','lLett','lTom','lChee','lOnion','lEgg'],max:8,say:'Stack your burger as tall as you like'}]},
{id:'sundae',n:'Ice cream sundae',c:'#1f8fd6',s:[add('ice',['milk','cream','sugar','ice'],'Fill the ice cream machine'),hold('ice','Hold to swirl','Press and hold to make ice cream'),{t:'stack',items:['sVan','sStr','sCho','sMan','sMin','sBub'],max:4,say:'Scoop up to four flavours'},deco(['tWafer','tCherry','tSprk','tChoc','tStraw','tCream','tHeart','tSyr'],'Add your sweet toppings',{x:0,y:-60,rx:75,ry:45})]},
{id:'noodles',n:'Veggie noodles',c:'#2f9e44',s:[add('pot',['water','noodle','salt'],'Put water and noodles in the pot'),mix('pot','Stir the bubbling noodles'),chop(['carrot','caps','broc']),add('wok',['noodle','carrot','caps','broc','soy'],'Now everything goes in the wok'),mix('wok','Toss it round and round'),deco(['tCarrot','tBroc','tCaps','tEgg','tCorn','tMush','tOnion'],'Top off the noodles',flat)]},
{id:'pancake',n:'Pancake tower',c:'#8f4d26',s:[add('bowl',['flour','egg','milk','butter'],'Put the pancake things in the bowl'),mix('bowl','Stir round and round'),{t:'fry',n:3,kind:'pancake',say:'Wait for it to sizzle, then tap to flip'},deco(['tSyr','tBan','tStraw','tBlue','tCream','tChoc','tStar'],'Pile on the toppings',{x:0,y:26,rx:85,ry:14})]},
{id:'idli',ind:1,n:'Idli',c:'#1f8fd6',s:[add('blender',['rice','lentil','water','salt'],'Fill the blender for idli batter'),hold('blender','Hold to blend','Press and hold the button to blend'),{t:'shape',look:'mould',btn:'Pour!',say:'Tap to pour batter in each hole'},{t:'bake',steam:1,say:'Steam it! Take it out when the arrow is on green'},deco(['tSamb','tChut','tPodi','tLeaf','tGhee','tCarrot','tCash'],'Add chutney, sambar and more',flat)]},
{id:'vada',ind:1,n:'Medu vada',c:'#7b4bd8',s:[add('blender',['lentil','chilli','water','salt'],'Fill the blender for vada batter'),hold('blender','Hold to blend','Press and hold the button to blend'),{t:'shape',look:'ring',btn:'Shape!',say:'Tap to shape vadas with a hole'},{t:'fry',n:2,kind:'vada',say:'Wait for it to sizzle, then tap to flip'},deco(['tChut','tSamb','tLeaf','tOnion','tCori','tChil','tPodi'],'Add chutney, sambar and more',flat)]},
{id:'poori',ind:1,n:'Poori masala',c:'#e8301c',s:[add('bowl',['wheat','water','salt','oil'],'Put the dough things in the bowl'),mix('bowl','Stir round and round'),{t:'roll',say:'Roll the dough! Slide left and right'},{t:'fry',n:2,kind:'poori',say:'Watch it puff up, then tap to flip'},deco(['tPotato','tOnion','tCori','tPea','tChil','tLemon','tCarrot'],'Add masala and yummy fillings',flat)]},
{id:'biryani',ind:1,n:'Veg biryani',c:'#2f9e44',s:[chop(['carrot','onion','tomato']),add('pot',['rice','carrot','onion','tomato','spice','ghee'],'Put everything in the big pot'),mix('pot','Stir gently, it smells so good'),{t:'bake',steam:2,say:'Cook it slowly! Take it out when the arrow is on green'},deco(['tCash','tRais','tPea','tMint','tOnion','tCarrot','tLemon','tEgg'],'Decorate the biryani',flat)]},
{id:'laddu',ind:1,n:'Laddu',c:'#c2408f',s:[add('bowl',['gram','ghee','sugar','cashew'],'Put the laddu things in the bowl'),mix('bowl','Stir round and round'),{t:'shape',look:'ball',btn:'Roll one!',say:'Tap to roll round laddus'},deco(['tCash','tRais','tPista','tStar','tHeart','tSprk'],'Decorate the laddus',{x:0,y:30,rx:95,ry:80})]},
{id:'lassi',ind:1,n:'Mango lassi',c:'#0b7a77',s:[chop(['mango']),add('blender',['mango','yogurt','sugar','milk','ice'],'Drop everything in the blender'),hold('blender','Hold to blend','Press and hold the button to blend'),deco(['tPista','tPipe','tMint','tCherry','tCash','tUmb','tRais'],'Make the lassi look fancy',{x:0,y:-88,rx:58,ry:8})]},
{id:'soup',n:'Magic pot',c:'#f0337f',s:[{t:'add',into:'pot',free:1,items:Object.keys(I),say:'Put in anything you like!'},mix('pot','Stir the magic soup')]}];
const demo={pizza:{sauce:'#e8301c',baked:1,tops:[['tChee',-60,-50],['tTom',50,-50],['tCaps',-40,50],['tMush',60,40],['tOlive',0,0],['tBasil',5,-90],['tCorn',5,90]]},dosa:{sauce:1,gold:1,tops:[['tPotato',-30,0],['tPotato',30,20],['tOnion',10,-50],['tBasil',-40,-50]]},cake:{sauce:'#ff8fc0',tops:[['tCand',-40,-96],['tCand',0,-96],['tCand',40,-96],['tHeart',-60,90],['tStar',0,90],['tHeart',60,90],['tStraw',0,-10]]},smoothie:{col:'#ff9d3b',tops:[['tPipe',-20,-110],['tOrng',50,-96]]},burger:{top:1,layers:['lLett','lPatty','lChee','lTom','lLett']},sundae:{layers:['sStr','sMin','sVan'],tops:[['tCherry',0,-134],['tWafer',62,-80],['tSprk',0,-84]]},noodles:{tops:[['tEgg',0,-10],['tCarrot',-70,40],['tBroc',70,40],['tCaps',-50,-70],['tCorn',60,-60]]},pancake:{tops:[['tSyr',0,30],['tStraw',-30,8],['tBlue',14,14],['tCream',40,6]]},idli:{tops:[['tLeaf',0,-62],['tPodi',68,-14],['tChut',-42,62]]},vada:{tops:[['tLeaf',0,0],['tCori',-56,56]]},poori:{tops:[['tCori',-8,84]]},biryani:{tops:[['tEgg',0,-6],['tCash',-70,-40],['tMint',70,-44],['tRais',-60,60],['tPea',64,56],['tLemon',0,86]]},laddu:{tops:[['tCash',0,-76],['tPista',-46,2],['tRais',46,4]]},lassi:{tops:[['tPista',0,-82],['tPipe',44,-104]]},
soup:{col:'#8bd450',tops:[['tStar',-60,-16],['berry',0,-22],['tHeart',60,-16]]}};
for(const k in demo)demo[k].tops=(demo[k].tops||[]).map(t=>({id:t[0],x:t[1],y:t[2]}));

// ---------- state ----------
let who=2,rec=null,si=0,st={},cur=null,busy=false,scr='home',gid=0;
const isT=id=>T[id]?T[id]:I[id]?[I[id][0],I[id][2]]:0,art=id=>T[id]?T[id][1]():I[id]?I[id][2]():S[id]?(typeof S[id][1]=='number'?`<g transform="translate(0 14) scale(.4 1.15)">${S[id][2]()}</g>`:G(0,-4,.62,scoop(S[id][1],0,0))):'';
const later=(f,ms)=>{const g=gid;setTimeout(()=>g==gid&&f(),ms)};
const blend=ids=>{let r=0,g=0,b=0,n=0;ids.forEach(i=>{const h=parseInt(COLS[i].slice(1),16),w=['salt','water','ice','oil'].includes(i)?.35:1;r+=(h>>16)*w;g+=(h>>8&255)*w;b+=(h&255)*w;n+=w});return n?`rgb(${r/n|0},${g/n|0},${b/n|0})`:'#fff'};
const turn=()=>who<2?who:si%2;
function chefs(big,cls){const o=(i,x,y,s,c)=>`<g data-c="${i}" style="cursor:pointer">${G(x,y,s,animal(sv.a[i],{hat:nm1(i),shirt:SH[i],tc:TC[i],cls:c||(i?'bob2':'bob'),mouth:cls?'open':''}))}</g>`;
 if(big)return $('chefs').innerHTML=o(0,235,225,1.35)+o(1,565,225,1.35);
 const t=turn();$('chefs').innerHTML=who<2?o(who,92,238,.8,cls):o(t,92,238,.8,cls)+o(1-t,716,262,.6)}
const cheerChef=()=>{chefs(false,'jump');later(()=>chefs(),600)};
function tell(t,name=true){t=tr(t);const s=$('say');s.hidden=false;s.textContent='';if(name){const b=document.createElement('b');b.textContent=nm1(turn())+', ';s.append(b)}s.append(name?t[0].toLowerCase()+t.slice(1):t);speak((name?nm1(turn())+', ':'')+t)}
const prog=v=>{$('prog').hidden=scr!='play';$('prog').style.visibility=v==null?'hidden':'';if(v!=null)$('prog').firstChild.style.width=Math.min(1,v)*100+'%'};
function sparks(x,y,n=10){if(calm)return;for(let i=0;i<n;i++){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=G(0,0,.35+Math.random()*.4,P(i%3?starP:heartP,pick(['#ffd21f','#fff','#f0337f','#8fdcff'])));fx.append(g);const a=Math.random()*6.3,r=90+Math.random()*120;g.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:1},{transform:`translate(${x+Math.cos(a)*r}px,${y+Math.sin(a)*r-40}px) scale(1.2)`,opacity:0}],{duration:800,easing:'ease-out'}).onfinish=()=>g.remove()}}
function confetti(){if(calm)return;for(let i=0;i<70;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${rnd(100)}%;background:${pick(['#ffc61a','#f0337f','#fff','#7b4bd8','#6cc63e','#35bdf5'])};animation-delay:${Math.random()*1.4}s`;document.body.append(e);setTimeout(()=>e.remove(),4800)}}
const pt=e=>{const m=stage.getScreenCTM().inverse();return{x:e.clientX*m.a+m.e,y:e.clientY*m.d+m.f}};

// ---------- tray ----------
const itBtn=(id,n)=>`<button class="it" data-id="${id}" data-en="${n}"><svg viewBox="-55 -55 110 110">${art(id)}</svg>${tr(n)}</button>`;
function setTray(h){tray.className=h.split('class="it"').length>14?'many':'';tray.innerHTML=h;tray.scrollLeft=0;tray.scrollTop=0}
let dr=null,skip=0;
tray.addEventListener('pointerdown',e=>{const b=e.target.closest('.it');if(!b||busy||b.dataset.col)return;dr={b,id:b.dataset.id,x:e.clientX,y:e.clientY,g:null,p:e.pointerId}});
addEventListener('pointermove',e=>{if(!dr||e.pointerId!=dr.p)return;if(!dr.g){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<12)return;dr.g=ghost(dr.id)}dr.g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
addEventListener('pointerup',e=>{if(!dr||e.pointerId!=dr.p)return;const d=dr;dr=null;if(!d.g)return;d.g.remove();skip=performance.now();const r=tray.getBoundingClientRect(),inT=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;if(!inT&&!busy&&cur?.drop)cur.drop(d.id,d.b,pt(e))});
addEventListener('pointercancel',()=>{dr?.g?.remove();dr=null});
function ghost(id){const g=document.createElement('div');g.id='gh';g.innerHTML=`<svg viewBox="-55 -55 110 110">${art(id)}</svg>`;document.body.append(g);return g}
tray.addEventListener('click',e=>{if(performance.now()-skip<80)return;const b=e.target.closest('.it');if(!b||busy||!cur)return;if(b.dataset.col)return cur.color(+b.dataset.col);const id=b.dataset.id,c=cur;if(!c.drop)return;const to=c.aim(id);if(!to)return c.drop(id,b,null);
 if(calm)return c.drop(id,b,to);const r=b.getBoundingClientRect(),m=stage.getScreenCTM(),x=r.left+r.width/2,y=r.top+r.height/2,X=to.x*m.a+m.e,Y=to.y*m.d+m.f,g=ghost(id);g.removeAttribute('id');g.style.cssText='position:fixed;z-index:9;width:96px;height:96px;margin:-48px 0 0 -48px;left:0;top:0;pointer-events:none';if(c.once)b.classList.add('used');Snd.pop();
 g.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${(x+X)/2}px,${Math.min(y,Y)-70}px) scale(1.2)`,offset:.5},{transform:`translate(${X}px,${Y}px) scale(.8)`}],{duration:380,easing:'ease-in-out',fill:'forwards'});setTimeout(()=>{g.remove();if(cur==c&&!busy)c.drop(id,b,to)},380)});

// ---------- steps ----------
function finish(msg){if(busy)return;busy=true;hush();Snd.humOff();Snd.sizzleOff();Snd.good();sparks(400,360,14);cheerChef();prog(null);const s=$('say');s.textContent=tr(msg||pick(['Great job!','Super chef!','Wow, well done!','Yummy!','Perfect!']));speak(s.textContent);later(()=>{si++;run()},1250)}
const dish=(s=1,x=400,y=420)=>G(x,y,s,D[rec.id](st),'id="dish"');
const FL=['flour','gram','wheat'];
const STEP={
shape(s){const h=SHAPE[s.look],n=h.at.length;let k=0;const draw=()=>{work.innerHTML=G(400,430,1,h.bg()+h.at.slice(0,k).map(h.one).join(''));prog(k/n)};draw();setTray(`<button class="big" id="sb">${tr(s.btn)}</button>`);
 const one=()=>{if(busy||k>=n)return;const p=h.at[k++];Snd.squish();Snd.marimba(67+k*2);draw();sparks(400+p[0],430+p[1],4);if(k>=n)finish()};$('sb').onclick=one;cur={down:one,auto(){k=n;draw();finish()}}},
add(s){st.in=[];st.p=0;const v=V[s.into],need=new Set(s.items);
 const items=s.free?s.items:shuf([...s.items,...shuf(Object.keys(I).filter(k=>!s.items.includes(k)&&k!='cocoa'&&!(FL.includes(k)&&s.items.some(i=>FL.includes(i))))).slice(0,3)]);
 const draw=()=>{st.col=s.into=='wok'?'#e0a93e':blend(st.in);work.innerHTML=v.d(st)};draw();setTray((s.free?`<button class="big" id="ok" disabled style="opacity:.4">${tr('Stir it!')}</button>`:'')+items.map(i=>itBtn(i,I[i][0])).join(''));
 if(s.free)$('ok').onclick=()=>st.in.length>=3&&finish('Ooh, magic!');else{const l=s.items.map(i=>tr(I[i][0]).toLowerCase());tell(tr(s.say)+': '+l.slice(0,-1).join(', ')+tr(' and ')+l.at(-1));}
 cur={once:!s.free,aim:id=>s.free||need.has(id)?{x:v.mid[0],y:v.mid[1]}:null,drop(id,b){if(!s.free&&!need.has(id)){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');Snd.no();st.wrong=(st.wrong||0)+1;return speak(tf('Not {x}. Try another one!',tr(I[id][0])))}
  if(s.free&&st.in.length>=12){Snd.boing();return speak('The pot is full! Time to stir.')}
  st.in.push(id);need.delete(id);if(!s.free)b.classList.add('used');Snd.plop();draw();sparks(...v.mid,5);if(s.free){if(st.in.length>=3){$('ok').disabled=false;$('ok').style.opacity=1}}else if(!need.size)finish()},
  auto(){if(s.free){while(st.in.length<4)st.in.push(pick(s.items));draw();finish('Ooh, magic!')}else{st.in=[...s.items];draw();finish()}}}},
mix(s){st.p=.01;work.innerHTML=V[s.into].d(st)+`<g id="tool" transform="translate(400 372)">${s.into=='bowl'?L('M0 0L46-190','#e8722a',18)+L('M0 0Q-34-30 12-60Q40-20 0 0M0 0L12-60','#eef3f7',6):L('M4-20L50-200','#b87324',16)+E(0,-6,26,18,'#d9954a')}</g>`;
 prog(0);let a=0,lp=null,sn=0;if(s.into!='bowl')Snd.sizzle(.07,s.into=='pot'?900:4200);
 const upd=()=>{prog(st.p);$('sw')?.setAttribute('transform',`rotate(${a})`);$('spr')?.setAttribute('opacity',Math.max(s.into=='wok'?.8:0,1-st.p*1.2));if($('spr'))$('spr').setAttribute('transform',`rotate(${Math.sin(a/40)*8})`)};
 cur={down:p=>lp=p,move(p){if(!lp)lp=p;const d=Math.hypot(p.x-lp.x,p.y-lp.y);lp=p;const dx=(p.x-400)/130,dy=(p.y-376)/34,r=Math.max(1,Math.hypot(dx,dy));$('tool').setAttribute('transform',`translate(${400+dx/r*130} ${376+dy/r*34})`);a+=d*.8;st.p+=d/3600;if((sn+=d)>150){sn=0;Snd.swish()}upd();if(st.p>=1)finish()},auto(){st.p=1;upd();finish()}}},
hold(s){let on=false,last=0;st.p=0;const draw=()=>work.innerHTML=V[s.into].d(st,on);draw();prog(0);setTray(`<button class="big" id="hb">${tr(s.btn)}</button>`);const b=$('hb'),me={auto(){st.p=1;on=false;draw();finish()}};cur=me;
 const loop=t=>{if(cur!=me||!on||busy)return;const o=st.p;st.p+=Math.min(250,t-(last||t))/2800;last=t;prog(st.p);if((o*10|0)!=(st.p*10|0))draw();if(st.p>=1){on=false;draw();return finish()}frame(loop)};
 const go=()=>{if(on||busy)return;on=true;last=0;Snd.init();Snd.hum(s.into=='blender'?'blend':s.into);draw();frame(loop)},stop=()=>{if(!on)return;on=false;Snd.humOff();draw()};
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);go()};b.onpointerup=b.onpointercancel=b.onblur=stop;b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();go()}};b.onkeyup=stop},
chop(s){let i=0,k=0;const n=5;const draw=()=>{const id=s.items[i],g=k*3.2;let h=G(400,440,1,E(0,86,250,30,'#0002')+R(-240,-100,480,180,30,'#d9954a')+R(-240,-100,480,166,30,'#f0b56a')+L('M-200-60Q0-76 200-60M-210 0Q0-14 210 0M-190 40Q0 30 190 40','#dd9c4c',5)+C(205,-66,12,'#b87324'));
  const w=100/(n+1);h+=`<g transform="translate(400 420) scale(2.1)">`+[...Array(k+1)].map((_,j)=>{const x0=j?-50+w*j:-60,x1=j==k?60:-50+w*(j+1);return `<clipPath id="c${j}"><rect x="${x0}" y="-60" width="${x1-x0}" height="120"/></clipPath><g transform="translate(${(j-k/2)*g/1.6} ${j%2?2:0})"><g clip-path="url(#c${j})">${art(id)}</g></g>`}).join('')+'</g>';
  h+=`<g id="kn" transform="translate(${400+(-50+w*(k+1))*2.1} 300)">${P('M-10-90L10-90Q40-20 6 40L-10 40Z','#e8eef3')+P('M-10-90L-2-90L-4 40L-10 40Z','#b8c4d0')+R(-14,-170,26,84,12,'#f0337f')}</g>`;work.innerHTML=h;prog((i*n+k)/(s.items.length*n))};draw();
 const cut=()=>{if(busy||cur.wait)return;k++;Snd.chop(k);draw();if(!calm)$('kn').animate([{translate:'0 0'},{translate:'0 90px'},{translate:'0 0'}],{duration:150});sparks(400,420,2);if(k>=n){if(i+1>=s.items.length)return finish();cur.wait=true;const me=cur;later(()=>{if(cur!=me)return;i++;k=0;me.wait=false;Snd.pop();speak(tf('Now the {x}',tr(I[s.items[i]][0])));draw()},700)}};
 setTray(`<button class="big" id="cb">${tr('Chop!')}</button>`);$('cb').onclick=cut;cur={down:cut,auto:()=>finish()}},
roll(){let p=0,lp=null,sn=0;const draw=(x=400)=>work.innerHTML=G(400,430,1,E(0,20,250,150,'#fff','opacity=".55"')+E(0,10,90+p*70,60+p*82,'#0002')+E(0,0,90+p*70,60+p*82,'#fdebc8')+E(-14,-12,(90+p*70)*.7,(60+p*82)*.6,'#fff7e4'))+G(x,430,1,R(-32,-190,64,350,30,'#0002')+R(-30,-150,60,300,26,'#e8a653')+R(-20,-140,14,280,7,'#ffd9a0')+R(-13,-200,26,56,12,'#f0337f')+R(-13,144,26,56,12,'#f0337f'));draw();prog(0);
 cur={down:q=>lp=q,move(q){if(!lp)lp=q;const d=Math.abs(q.x-lp.x);lp=q;p=Math.min(1,p+d/3200);if((sn+=d)>110){sn=0;Snd.roll()}draw(Math.max(210,Math.min(590,q.x)));prog(p);if(p>=1)finish()},auto(){p=1;draw(560);finish()}}},
spread(s){let col=s.cols[0],lp=0;if(s.pan)st.pan=1;st.sauce=null;const cake=rec.id=='cake',cx=400,cy=cake?400:420,R0=s.pan?140:126;
 const inside=cake?(x,y)=>(Math.abs(x)<92&&y>-76&&y<130)||(Math.abs(x)<130&&y>14&&y<130):(x,y)=>Math.hypot(x,y)<R0;let cells=[];for(let x=-125;x<=125;x+=42)for(let y=-125;y<=125;y+=42)if(inside(x,y))cells.push([x,y]);const tot=cells.length;
 work.innerHTML=`<clipPath id="sp">${cake?`<path d="${cakeP}"/>`:`<circle r="${R0}"/>`}</clipPath>`+dish(1,cx,cy)+`<g transform="translate(${cx} ${cy})"><g id="pt2" clip-path="url(#sp)" fill="${col}"></g></g><g id="tool" transform="translate(560 300)">${s.pan?L('M0 0L60-110','#8a97a6',14)+E(0,0,34,20,'#c9d4de'):P('M-14 6Q-26-40 0-60Q26-40 14 6Z','#dfe6ec')+L('M0-60L20-150','#f0337f',20)}</g>`;prog(0);if(s.pan)Snd.sizzle(.07);
 setTray(s.cols.length>1?s.cols.map((c,i)=>`<button class="it ${i?'':'on'}" data-col="${i}" data-en="${s.names[i]}"><svg viewBox="-55 -55 110 110">${E(0,30,40,12,sh)+P('M-40-20L40-20L30 38L-30 38Z','#fff')+P('M-40-20Q-44-40-18-36Q-10-54 6-44Q34-52 40-20Q0-8-40-20Z',c)+R(-34,2,68,16,0,c)}</svg>${tr(s.names[i])}</button>`).join(''):'');
 const done=()=>{st.sauce=col;work.innerHTML=dish(1,cx,cy);finish()};
 cur={color(i){col=s.cols[i];$('pt2').setAttribute('fill',col);[...tray.children].forEach((b,j)=>b.classList.toggle('on',i==j));Snd.pop();speak(s.names[i])},
 move(q){const x=q.x-cx,y=q.y-cy;$('tool').setAttribute('transform',`translate(${q.x} ${q.y})`);if(lp&&Math.hypot(x-lp.x,y-lp.y)<12)return;
  const from=lp&&Math.hypot(x-lp.x,y-lp.y)<200?lp:{x,y},n=Math.ceil(Math.hypot(x-from.x,y-from.y)/22)||1;let h='';for(let i=1;i<=n;i++){const a=from.x+(x-from.x)*i/n,b=from.y+(y-from.y)*i/n;h+=`<circle cx="${a}" cy="${b}" r="36"/>`;cells=cells.filter(c=>Math.hypot(c[0]-a,c[1]-b)>40)}$('pt2').insertAdjacentHTML('beforeend',h);lp={x,y};if(rnd(4)==0)Snd.squish();const v=1-cells.length/tot;prog(v/.9);if(v>=.9)done()},down(q){lp=null;this.move(q)},auto:done}},
deco(s){st.pan=0;st.tops=st.tops||[];const a=s.area,cy=420;const draw=()=>work.innerHTML=dish(1,400,cy);draw();
 const u=()=>{const b=$('un');b.disabled=!st.tops.length;b.style.opacity=st.tops.length?1:.4};
 setTray(`<button class="big" id="ok">${tr('Done')}</button><button class="ic" id="un" aria-label="${tr('Undo')}" style="align-self:center">${ic(icons.undo)}</button>`+s.items.map(i=>itBtn(i,T[i][0])).join(''));u();
 $('ok').onclick=()=>{st.tops.length?finish('Beautiful!'):(Snd.boing(),speak('Put something on first!'))};$('un').onclick=()=>{st.tops.pop();Snd.boing();draw();u()};
 cur={aim(id){let best,bd=-1;for(let i=0;i<10;i++){const q=this.spot(id),d=Math.min(999,...st.tops.map(t=>Math.hypot(t.x+400-q.x,t.y+cy-q.y)));if(d>bd){bd=d;best=q}}return best},
 spot(id){const r=Math.sqrt(Math.random()),t=Math.random()*6.3;if(a.top&&(id=='tCand'||Math.random()<.35))return{x:400+(Math.random()*2-1)*72,y:cy+a.top};return{x:400+a.x+Math.cos(t)*r*a.rx,y:cy+a.y+Math.sin(t)*r*a.ry}},
 drop(id,b,q){let x=q.x-400,y=q.y-cy;const m=Math.hypot(x,y);if(m>260)return Snd.boing();if(m>165){x*=165/m;y*=165/m}if(st.tops.length>=45){Snd.boing();return speak('Wow, it is full! Press done.')}st.tops.push({id,x:x|0,y:y|0,s:a==flat?1.3:1});Snd.plop();Snd.marimba(72+[0,2,4,7,9,12,14,16][st.tops.length%8]);draw();u()},
 auto(){for(let i=0;i<6;i++){const id=pick(s.items),q=this.aim(id);st.tops.push({id,x:q.x-400|0,y:q.y-cy|0,s:a==flat?1.3:1})}draw();finish('Beautiful!')}}},
stack(s){st.layers=[];const y0=rec.id=='burger'?450:430;const draw=()=>work.innerHTML=dish(1,400,y0);draw();setTray(`<button class="big" id="ok">${tr('Done')}</button><button class="ic" id="un" aria-label="${tr('Undo')}" style="align-self:center">${ic(icons.undo)}</button>`+s.items.map(i=>itBtn(i,S[i][0])).join(''));
 const done=()=>{if(rec.id=='burger')st.top=1;draw();finish(rec.id=='burger'?'What a tall burger!':'Yummy scoops!')};
 $('ok').onclick=()=>st.layers.length?done():(Snd.boing(),speak('Put something on first!'));$('un').onclick=()=>{st.layers.pop();Snd.boing();draw()};
 cur={aim:()=>({x:400,y:y0-40-st.layers.length*18}),drop(id){if(st.layers.length>=s.max){Snd.boing();return speak('That is all it can hold! Press done.')}st.layers.push(id);Snd.squish();Snd.marimba(60+st.layers.length*2);draw();if(!calm)$('dish').firstChild&&work.animate([{translate:'0 -8px'},{translate:'0 0'}],{duration:160})},auto(){while(st.layers.length<Math.min(4,s.max))st.layers.push(pick(s.items));done()}}},
bake(s){let t=0,last=0,ready=false;work.innerHTML=s.steam?steamer(s.steam>1):oven(D[rec.id](st),0);Snd.sizzle(.05,700);setTray(`<button class="big" id="bk">${tr('Take it out')}</button>`);const me=cur={auto(){t=.65;out()}};
 const out=()=>{if(busy)return;if(t<.55){Snd.boing();return speak('Not yet! Wait for green.')}st.baked=1;st.perfect=t<.8;me.end=1;Snd.ding();work.innerHTML=dish();finish(t>=.8?(s.steam?'Extra soft!':'Extra crispy!'):s.steam?'Perfectly cooked!':'Perfectly baked!')};$('bk').onclick=out;
 const loop=n=>{if(cur!=me||me.end)return;t=Math.min(.97,t+Math.min(250,n-(last||n))/(t>.55&&t<.8?14000:8000));last=n;$('ndl')?.setAttribute('transform',`translate(${-150+300*t} 0)`);$('glow')?.setAttribute('opacity',.25+t*.6);if(t>=.55&&!ready){ready=true;Snd.ding();speak('Green! Take it out!');$('bk').classList.add('pulse')}frame(loop)};frame(loop)},
fry(s){let n=0,t=0,last=0,hot=false,fly=false;const c={dosa:['#fff0cf','#eda63a'],patty:['#b98a5a','#7a3e1d'],pancake:['#fdeab8','#e39b3f'],vada:['#fbf1d6','#d98a2e'],poori:['#f3dcae','#f2b54e']}[s.kind],deep=s.kind=='vada'||s.kind=='poori',oilC='#f0b52e',r=s.kind=='dosa'?140:s.kind=='patty'?96:112;Snd.sizzle();prog(0);
 const face=k=>E(0,8,r,r,'#0003')+C(0,0,r,k?c[1]:c[0])+`<circle r="${r-9}" fill="none" stroke="#fff" stroke-width="5" opacity=".25"/>`+(k?[[-30,-20],[24,-34],[34,24],[-18,36]].map(p=>E(p[0],p[1],15,10,'#0000001c')).join(''):'')+(s.kind=='vada'?C(0,0,32,k?'#b5651d':'#e3d3a8')+C(0,2,25,oilC):'')+(s.kind=='poori'&&k?E(-26,-40,44,24,'#fff','opacity=".35" transform="rotate(-25 -26 -40)"'):'');
 const draw=()=>work.innerHTML=G(400,430,1,PAN()+(deep?C(0,0,152,oilC)+hi(-90,-90,30,12,-45):'')+`<g id="fd">${face(n>0)}</g><g id="bub"></g>`)+`<g id="flp" style="display:none" transform="translate(400 210)"><g class="pulse">${R(-86,-36,172,72,36,'#ffc61a')}<text text-anchor="middle" y="14" font-size="${lang=='ta'?32:42}" font-weight="800" fill="#4a1238">${tr('Flip!')}</text></g></g>`;draw();
 const me=cur={down(){if(fly||busy)return;if(!hot){Snd.boing();return speak('Wait for the bubbles!')}fly=true;hot=false;$('flp').style.display='none';$('bub').innerHTML='';Snd.flip();n++;prog(n/s.n);const e=$('fd'),land=()=>{fly=false;t=0;if(cur!=me)return;draw();if(n>=s.n){st.gold=1;finish('What a flip!')}};
   if(calm)return land();e.animate([{transform:'translateY(0) scaleY(1)'},{transform:'translateY(-190px) scaleY(.05)',offset:.3},{transform:'translateY(-260px) scaleY(1)',offset:.5},{transform:'translateY(-150px) scaleY(.05)',offset:.72},{transform:'translateY(0) scaleY(1)'}],{duration:760,easing:'ease-in-out'});later(land,760)},auto(){n=s.n;draw();st.gold=1;finish('What a flip!')}};
 setTray(`<button class="big" id="fb">${tr('Flip!')}</button>`);$('fb').onclick=()=>me.down();let bt=0;
 const loop=q=>{if(cur!=me||busy)return;const d=Math.min(250,q-(last||q));last=q;if(!fly){t+=d;bt+=d;if(bt>260&&!hot){bt=0;const a=Math.random()*6.3,m=Math.random()*r*.8;$('bub').insertAdjacentHTML('beforeend',C(Math.cos(a)*m,Math.sin(a)*m,6+rnd(8),'#fff','opacity=".6"'))}if(t>2600&&!hot){hot=true;$('flp').style.display='';Snd.star();speak('Flip!')}}frame(loop)};frame(loop)}};

// ---------- serving ----------
function serve(){st.pan=0;prog(null);const guest=st.guest||(st.guest=pick(AN.filter(k=>!sv.a.includes(k))));let bites=0;const spots=[[120,-90],[-120,-70],[110,70],[-100,90],[0,-20]];
 if(rec.id=='soup'&&!st.tops){st.tops=[...new Set(st.in)].slice(0,5).map((id,i)=>({id,x:-84+i*42,y:-22+(i%2)*10}))}
 $('chefs').innerHTML='';const nm=tr(guest[0].toUpperCase()+guest.slice(1));
 const draw=(m,c)=>{$('chefs').innerHTML=G(400,205,1.35,animal(guest,{mouth:m,cls:c||'bob',shirt:'#7b4bd8'}))+(who==1?'':G(110,262,.62,animal(sv.a[0],{hat:nm1(0),shirt:SH[0],tc:TC[0],cls:'bob2'})))+(who==0?'':G(690,262,.62,animal(sv.a[1],{hat:nm1(1),shirt:SH[1],tc:TC[1],cls:'bob'})));
  work.innerHTML=`<mask id="bm" maskUnits="userSpaceOnUse" x="-400" y="-500" width="800" height="900"><rect x="-400" y="-500" width="800" height="900" fill="#fff"/>${spots.slice(0,bites).map(p=>[0,1,2,3,4].map(i=>C(p[0]+Math.cos(i*1.3)*42,p[1]+Math.sin(i*1.3)*42,46,'#000')).join('')+C(p[0],p[1],52,'#000')).join('')}</mask>`+(bites<5?`<g transform="translate(400 470) scale(.72)" style="cursor:pointer"><g mask="url(#bm)">${D[rec.id](st)}</g></g>`:G(400,470,.72,plate(60)))};draw('open');
 tell(tf('Hello! {x} is hungry. Tap the food to feed {x}!',nm),false);setTray(`<button class="big" id="fd2">${tf('Feed {x}',nm)}</button>`);
 const bite=()=>{if(busy)return;bites++;Snd.munch();draw(bites%2?'yum':'open');sparks(400,400,4);if(bites>=5)party(nm,draw)};$('fd2').onclick=bite;cur={down:bite,auto(){bites=5;party(nm,draw)}}}
function party(nm,draw){busy=true;setTray('');draw('yum','dance');
 const hasTop=rec.s.some(s=>s.t=='deco'||s.t=='stack'||s.free),cnt=rec.id=='soup'?st.in.length:(st.tops||[]).length+(st.layers||[]).length;
 const got=[1,(st.wrong||0)<3,!hasTop||cnt>=4],n=got.filter(Boolean).length,first=n>(sv.stars[rec.id]||0);sv.stars[rec.id]=Math.max(n,sv.stars[rec.id]||0);(who==2?[0,1]:[who]).forEach(i=>sv.tot[i]+=n);save();
 const line=tr(rec.id=='soup'?pick(['Whoa! My tummy is doing a dance!','Hic! I can taste a rainbow!','That is the silliest soup ever!']):pick(['Delicious! Thank you!','Yum yum yum! More please!',tf('Best {x} in the world!',tr(rec.n).toLowerCase())]));
 $('say').textContent=line;speak(line);Snd.cheer();confetti();later(()=>{if(rec.id=='soup')Snd.burp();win.hidden=false;
  win.innerHTML=`<div><h2>${tf('Well done, {x}!',names2())}</h2><div class="s">${['We cooked it','Right ingredients','Lots of yummy bits'].map((t,i)=>`<span><svg viewBox="-45 -45 90 90">${P(starP,got[i]?'#ffc61a':'#e3dbe4')}</svg>${tr(t)}</span>`).join('')}</div><nav><button class="big" id="again">${tr('Cook again')}</button><button class="big y" id="more">${tr('More recipes')}</button></nav></div>`;
  got.forEach((g,i)=>g&&later(()=>Snd.star(i),i*280));$('again').onclick=()=>start(rec);$('more').onclick=()=>show('menu')},2300)}

// ---------- flow ----------
function run(){busy=false;cur=null;fx.innerHTML='';setTray('');prog(null);Snd.sizzleOff();Snd.humOff();$('dots').innerHTML=[...rec.s,0].map((_,i)=>`<b class="${i<si?'d':i==si?'n':''}"></b>`).join('');
 if(si>=rec.s.length)return serve();const s=rec.s[si];chefs();STEP[s.t](s);if(s.t!='add'||s.free)tell(s.say)}
function start(r,at=0,state){gid++;rec=r;si=at;st=state||{};show('play');win.hidden=true;run()}
function show(s){if(s!='play'){gid++;cur=null;busy=false;win.hidden=true;hush();Snd.humOff();Snd.sizzleOff();fx.innerHTML='';prog(null)}scr=s;app.className=s;
 const pl=s=='play';$('menu').hidden=s!='menu';$('band').hidden=s!='band';$('ttl').hidden=$('who').hidden=s!='home';tray.hidden=!pl;$('dots').hidden=$('bHome').hidden=$('bWand').hidden=!pl;if(!pl)$('say').hidden=true;
 if(s=='home'){chefs(true);work.innerHTML=G(400,470,.62,D.cake(demo.cake))+G(150,480,.42,D.pizza(demo.pizza))+G(650,480,.42,D.burger(demo.burger))}
 if(s=='menu'){$('score').innerHTML=(who<2?[who]:[0,1]).map(i=>`<span><svg viewBox="-95 -110 190 190">${animal(sv.a[i])}</svg>${nm1(i)}: ${tf('{x} stars',sv.tot[i])}</span>`).join('');
  const card=(r,i)=>`<button data-r="${i}" data-k="${r.id}" style="background:${r.c}"><svg viewBox="-205 -205 410 385">${D[r.id](demo[r.id])}</svg>${tr(r.n)}<div class="st" aria-label="${sv.stars[r.id]||0} of 3 stars">${[0,1,2].map(j=>`<svg viewBox="-45 -45 90 90">${P(starP,j<(sv.stars[r.id]||0)?'#ffd21f':'#0000003a')}</svg>`).join('')}</div></button>`,part=f=>REC.map((r,i)=>f(r)?card(r,i):'').join('');$('cards').innerHTML=`<h3>${tr('Indian dishes')}</h3>`+part(r=>r.ind)+`<h3>${tr('More fun food')}</h3>`+part(r=>!r.ind)+`<button data-r="band" style="background:#7b2cbf"><svg viewBox="-205 -205 410 385">${G(0,60,.85,P('M-150-60L-140 90Q-140 110-110 110L110 110Q140 110 140 90L150-60Z','#ffc61a')+E(0,-60,150,34,'#fff3a8')+R(-190,-40,50,24,12,'#e8722a')+R(140,-40,50,24,12,'#e8722a'))+L('M-120-150L-20 0M130-150L30 0','#fff',18)+C(-20,2,18,'#ff8fb8')+C(30,2,18,'#ff8fb8')}</svg>${tr('Kitchen band')}<div class="st"><svg viewBox="-50 -50 100 100">${icons.mus.replaceAll(X,'#fff')}</svg></div></button>`}
}
$('cards').onclick=e=>{const b=e.target.closest('button');if(!b)return;Snd.init();Snd.pop();b.dataset.r=='band'?show('band'):start(REC[b.dataset.r])};
$('who').onclick=e=>{const b=e.target.closest('button');if(!b)return;who=+b.dataset.w;Snd.init();Snd.good();show('menu');later(()=>speak(tf('Hello {x}! What shall we cook?',names2())),250)};
$('bHome').onclick=()=>{Snd.pop();show('menu')};$('mBack').onclick=()=>{Snd.pop();show('home')};$('kBack').onclick=()=>{Snd.pop();show('menu')};
$('bWand').onclick=()=>{if(busy||!cur?.auto)return;Snd.star(1);cur.auto()};
$('bMus').onclick=()=>{sv.mus=!sv.mus;Snd.init();Snd.setOn(sv.mus);paintIc();save()};$('bVoice').onclick=()=>{sv.voice=!sv.voice;hush();paintIc();save();speak('Hello!')};
$('bTune').onclick=()=>{Snd.init();if(!sv.mus){sv.mus=true;Snd.setOn(true);paintIc();save()}Snd.next();speak(Snd.tunes[Snd.tune].n)};
addEventListener('pointerdown',()=>Snd.init(),true);addEventListener('pointerup',()=>Snd.init(),true);addEventListener('keydown',()=>Snd.init(),true);
stage.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-c]');if(c&&(scr=='home')){const i=+c.dataset.c;sv.a[i]=AN[(AN.indexOf(sv.a[i])+1)%AN.length];if(sv.a[i]==sv.a[1-i])sv.a[i]=AN[(AN.indexOf(sv.a[i])+1)%AN.length];save();chefs(true);later(()=>Snd.boing(),30);return}
 if(scr!='play'||busy||!cur)return;stage.down=1;try{stage.setPointerCapture(e.pointerId)}catch(_){}cur.down?.(pt(e))});
stage.addEventListener('pointermove',e=>{if(stage.down&&!busy&&cur?.move)cur.move(pt(e))});['pointerup','pointercancel'].forEach(n=>stage.addEventListener(n,()=>stage.down=0));

// ---------- kitchen band ----------
const NC=['#ff3d5a','#ff7a14','#ffc61a','#6cc63e','#15b8a6','#2f8bff','#6b5bff','#ff5cb0'];
$('gl').innerHTML=NC.map((c,i)=>`<button data-n="${[72,74,76,77,79,81,83,84][i]}" aria-label="Glass ${'CDEFGABC'[i]}"><u style="background:${c};height:${88-i*8}%">${'CDEFGABC'[i]}</u></button>`).join('');
const potS=(c,h)=>`<svg viewBox="-100 -75 200 150">${E(0,62,70,8,'#0002')+R(-94,-20,30,16,8,X)+R(64,-20,30,16,8,X)+P(`M-72-30L-64 46Q-62 62-46 62L46 62Q62 62 64 46L72-30Z`,c)+E(0,-30,72,16,h)}</svg>`;
$('pt').innerHTML=[['Boom','#ffc61a',potS('#e0143c','#ff8fa0')],['Tak','#8fdcff',potS('#7b4bd8','#c7b0ff')],['Ting','#ff8fb8',`<svg viewBox="-100 -75 200 150">${C(-20,0,58,'#8a97a6')+C(-20,-3,50,'#c9d4de')+R(30,-10,66,18,9,X)+hi(-42,-20,8,18,40)}</svg>`],['Tss','#9fe6b8',`<svg viewBox="-100 -75 200 150">${P('M-90 20Q-60-40 0-40Q60-40 90 20Z','#c9d4de')+C(0,-48,13,'#e0143c')+E(0,20,90,14,'#8a97a6')+hi(-46,-8,7,20,50)}</svg>`]].map((p,i)=>`<button data-d="${i}" style="background:${p[1]}">${p[2]}<span data-t="${p[0]}"></span></button>`).join('');
const play=b=>{if(!b)return;Snd.init();b.dataset.n?Snd.note(+b.dataset.n):Snd.drum(+b.dataset.d);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')};
$('band').addEventListener('pointerdown',e=>play(e.target.closest('[data-n],[data-d]')));$('band').addEventListener('click',e=>{if(e.detail==0)play(e.target.closest('[data-n],[data-d]'))});
addEventListener('keydown',e=>{if(scr!='band'||e.repeat)return;const i='12345678'.indexOf(e.key),d='asdf'.indexOf(e.key);if(e.key.length==1&&i>=0)play($('gl').children[i]);else if(e.key.length==1&&d>=0)play($('pt').children[d])});
const beatL=()=>$('beat').textContent=tr(sv.mus?'Stop the song':'Play the song');$('beat').onclick=()=>{$('bMus').click();beatL()};beatL();$('bMus').addEventListener('click',beatL);$('bTune').addEventListener('click',beatL);

$('bg').innerHTML=room();$('ctr').innerHTML=counter();
window.claude?.hot?.snapshot(()=>({scr,who,r:rec&&REC.indexOf(rec),si,st}));
const boot=(d={})=>{if(d.who!=null)who=d.who;if(d.scr=='play'&&REC[d.r])start(REC[d.r],d.si,d.st);else show(['menu','band'].includes(d.scr)?d.scr:'home')};
const setLang=l=>{lang=sv.lang=l;save();hush();findV();paintLang();beatL();if(scr!='play')show(scr);if(noTa)KG.toast?.(tr('This device has no Tamil voice, so instructions are only written.'),7000);else speak('Hello!')};
document.querySelectorAll('.lg').forEach(b=>b.onclick=()=>{Snd.init();Snd.pop();setLang(lang=='ta'?'en':'ta')});
findV();paintLang();
window.KG={speak,setLang,get scr(){return scr},get step(){return scr=='play'&&!busy&&cur?(rec.s[si]?.t||'serve'):null},get music(){return sv.mus},
 listen(v){ears=v;if(v)hush();Snd.setOn(v?false:sv.mus);if(Snd.out)Snd.out.gain.value=v?.12:.75}};
boot();if(window.claude?.hot?.ready)window.claude.hot.ready(d=>d?.scr&&boot(d));else if(window.claude?.hot?.data?.scr)boot(window.claude.hot.data);
}
