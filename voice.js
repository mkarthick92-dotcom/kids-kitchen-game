// Tap-to-talk. The browser turns speech into text; this file turns the text into taps on the game's own buttons.
{
const el=i=>document.getElementById(i),SR=window.SpeechRecognition||window.webkitSpeechRecognition,mic=el('mic'),heard=el('heard'),note=el('note');
const vis=e=>e&&!e.disabled&&e.getClientRects().length>0;
const norm=s=>s.toLowerCase().replace(/[\u200b-\u200d]/g,'').replace(/[^a-z\u0b80-\u0bff ]+/g,' ').replace(/\s+/g,' ').trim();
// Other ways children (or the browser) may say a word
const ALSO={'gram flour':['flour','besan','gram'],'wheat flour':['flour','atta','wheat'],ghee:['gee','g','key'],'green chilli':['chilli','chili','chilly','green chili'],'curry leaves':['curry leaf','curry','leaves','leaf'],cashew:['cashews','cashew nut','cashew nuts','nuts'],spices:['spice','masala','powder'],sambar:['sambhar','samba','sambaar'],'coconut chutney':['chutney','coconut','chatni'],podi:['powder','pody'],raisins:['raisin'],peas:['pea','green peas'],coriander:['cilantro'],pistachio:['pista','pistachios'],flour:['flower','floor','maida'],water:['vater'],oil:['oyal'],salt:['sault'],sugar:['shugar'],egg:['eggs','ek'],butter:['batter'],milk:['malk'],yogurt:['curd','yoghurt'],lentils:['lentil','dal','dhal','daal'],rice:['rise'],noodles:['noodle','maggi'],'tomato sauce':['sauce','ketchup'],capsicum:['pepper','green pepper'],corn:['sweet corn','sweetcorn'],masala:['potato masala','potato'],blueberries:['blueberry','blue berry'],blueberry:['blueberries','blue berry'],strawberry:['strawberries','straw berry'],mushroom:['mushrooms'],carrot:['carrots'],onion:['onions'],olive:['olives'],basil:['leaf','leaves'],candle:['candles'],sprinkles:['sprinkle'],chocolate:['choco'],cream:['whipped cream'],'veg patty':['patty','tikki','party'],umbrella:['umbrellas'],star:['stars'],heart:['hearts','love'],ice:['ice cubes'],sky:['blue'],lemon:['yellow'],violet:['purple'],mint:['green'],tomato:['tomatoes','red'],cheesy:['cheese'],pesto:['green'],bubblegum:['bubble gum']};
const CARD=[['pizza','pisa','பீட்சா','பீசா','பிஸ்ஸா','பிட்சா','பீஸா'],['masala dosa','dosa','dosha','dosai','those a','தோசை','தோச'],['rainbow cake','cake','கேக்'],['fruit smoothie','smoothie','juice','milkshake','ஸ்மூத்தி','ஜூஸ்','பழச்சாறு','மில்க்ஷேக்'],['tall burger','burger','பர்கர்','பர்க்கர்'],['ice cream sundae','ice cream','sundae','sunday','ஐஸ்கிரீம்','ஐஸ் கிரீம்','ஐஸ்க்ரீம்','ஐஸ் க்ரீம்'],['veggie noodles','noodles','noodle','maggi','நூடுல்ஸ்','நூடில்ஸ்','மேகி'],['pancake tower','pancake','pancakes','பான்கேக்','பேன்கேக்','பான் கேக்'],['magic pot','magic soup','soup','magic','மந்திர','சூப்','பானை','மேஜிக்']];
CARD.push(['idli','idly','idlis','italy','ideally','இட்லி','இட்டிலி'],['medu vada','vada','wada','vadai','vade','bada','மெது வடை','வடை','மெதுவடை'],['poori masala','poori','puri','pooris','poorie','பூரி'],['veg biryani','biryani','biriyani','briyani','பிரியாணி','பிரியானி'],['laddu','ladoo','ladu','laddoo','lado','லட்டு','லட்டூ'],['mango lassi','lassi','lassie','மாம்பழ லஸ்ஸி','லஸ்ஸி','லஸி']);
const CID=['pizza','dosa','cake','smoothie','burger','sundae','noodles','pancake','soup','idli','vada','poori','biryani','laddu','lassi'];
const WHO=[['niviksha','nivi','niveeksha','nivisha','nivek sha','நிவிக்ஷா','நிவிக்ஸா','நிவிக்சா','நிவிஷா','நிவி'],['yugan','yugen','yogan','ugan','you gun','eugene','யுகன்','யூகன்','யுகான்'],['both together','both','together','everyone','all of us','இருவரும்','இரண்டு பேர்','ரெண்டு பேர்','சேர்ந்து','எல்லோரும்','எல்லாரும்']];
function dist(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]}
// Tamil words take endings (மாவு, மாவும்), so match on how the word starts
const stem=(x,w)=>{if(!/[\u0b80-\u0bff]/.test(w))return false;const s=w.replace(/\u0bcd$/,'');return s.length>2&&x.startsWith(s)};
// Where does a phrase appear in the words? Exact first, then nearly right for longer words
function at(words,phrase,loose){const p=phrase.split(' ');for(let i=0;i+p.length<=words.length;i++)if(p.every((w,j)=>{const x=words[i+j];return x!=null&&(x==w||stem(x,w)||(loose&&w.length>4&&x.length>3&&dist(x,w)<=(w.length>7?2:1)))}))return[i,p.length];return null}
const has=(t,...ph)=>ph.some(p=>at(t,p,false)||at(t,p,true));
// Find every named choice in what was said, longest names first so "tomato sauce" is not also "tomato"
function choices(words,list){const w=[...words],out=[],all=list.flatMap(o=>o.names.map(n=>({n,o}))).sort((a,b)=>b.n.split(' ').length-a.n.split(' ').length||b.n.length-a.n.length);
 for(const loose of [false,true])for(const {n,o} of all){let m;while((m=at(w,n,loose))){out.push([m[0],o]);for(let k=0;k<m[1];k++)w[m[0]+k]=null}}
 return out.sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
const names=b=>{const n=norm(b.dataset.en);return[n,...(ALSO[n]||[]),...taWords(b.dataset.en).map(norm)]};
const tap=(...els)=>els.filter(vis).length?()=>els.filter(vis).forEach((e,i)=>setTimeout(()=>e.click(),i*420)):null;

// One sentence in, one thing to do out (or null when nothing fits)
function understand(text){const t=norm(text).split(' ').filter(Boolean);if(!t.length)return null;const scr=KG.scr,step=KG.step;
 const card=()=>choices(t,CARD.map((names,i)=>({names,i}))).slice(0,1).map(o=>document.querySelector(`[data-k="${CID[o.i]}"]`))[0];
 if(has(t,'next song','change song','change the song','another song','new song','அடுத்த பாட்டு','வேற பாட்டு','வேறு பாட்டு','பாட்டை மாற்று','பாட்டு மாற்று'))return()=>el('bTune').click();
 if(has(t,'music off','stop music','stop the music','no music','பாட்டை நிறுத்து','பாட்டு நிறுத்து','இசையை நிறுத்து','பாட்டு வேண்டாம்'))return KG.music?()=>el('bMus').click():()=>{};
 if(has(t,'music on','play music','start music','பாட்டு போடு','இசை போடு'))return KG.music?()=>{}:()=>el('bMus').click();
 if(vis(el('again'))){if(has(t,'again','once more','same','மீண்டும்','மறுபடி','திரும்ப'))return tap(el('again'));if(has(t,'more','recipes','recipe','new','next','another','வேறு','வேற','அடுத்த','புதிய','புது'))return tap(el('more'))}
 if(has(t,'go back','back','home','go home','recipes','பின்னால்','பின்னாடி','திரும்பிப் போ','திரும்பி போ','வீடு'))return tap(el('bHome'),el('mBack'),el('kBack'));
 if(scr=='home'){const w=choices(t,WHO.map((names,i)=>({names,i})));const s=new Set(w.map(o=>o.i));if(!s.size)return null;return tap(document.querySelector(`[data-w="${s.has(2)||s.size>1?2:[...s][0]}"]`))}
 if(scr=='menu'){if(has(t,'band','drums','drum','piano','instruments','இசை','மேளம்','பேண்ட்','டிரம்'))return tap(document.querySelector('[data-r=band]'));const c=card();return c?tap(c):null}
 if(scr=='band'){if(has(t,'stop the song','stop song','stop','play the song','play song','நிறுத்து','பாட்டு'))return tap(el('beat'));const d=t.map(w=>({boom:0,drum:0,tak:1,tuck:1,talk:1,ting:2,bell:2,ding:2,crash:3,'டம்':0,'மேளம்':0,'டக்':1,'டிங்':2,'மணி':2,'ஜல்':3})[w]).filter(x=>x!=null).slice(0,8);return d.length?()=>d.forEach((n,i)=>setTimeout(()=>el('pt').children[n].click(),i*260)):null}
 if(!step)return null;
 if(has(t,'help','help me','magic wand','wand','உதவி','ஹெல்ப்'))return tap(el('bWand'));
 const n=Math.max(2,t.filter(w=>/^(chop|chops|cut|slice|shop|job|top|வெட்டு.*|நறுக்கு.*|கட்|சாப்)$/.test(w)).length);
 if(step=='chop')return has(t,'chop','cut','slice','shop','top','வெட்டு','வெட்ட','நறுக்கு','நறுக்க','கட்','சாப்')?()=>{for(let i=0;i<Math.min(n,6);i++)setTimeout(()=>el('cb')?.click(),i*200)}:null;
 if(step=='shape')return has(t,'pour','four','shape','make','make one','roll','ball','one more','more','press','ஊற்று','ஊத்து','ஊற்ற','உருட்டு','உருட்ட','தட்டு','தட்ட','பிடி','செய்','இன்னொன்னு')?()=>{const m=Math.max(1,t.filter(w=>/^(pour|shape|make|roll|ball|ஊற்று.*|ஊத்து.*|உருட்டு.*|தட்டு.*)$/.test(w)).length);for(let i=0;i<Math.min(m,6);i++)setTimeout(()=>el('sb')?.click(),i*260)}:null;
 if(step=='fry')return has(t,'flip','flipped','turn','turn it','slip','jump','clip','திருப்பு','திருப்ப','புரட்டு','புரட்ட','ஃபிளிப்','பிளிப்')?tap(el('fb')):null;
 if(step=='bake')return has(t,'take it out','take out','take','out','ready','open','done','stop','எடு','வெளியே','ரெடி')?tap(el('bk')):null;
 if(step=='serve')return has(t,'feed','eat','eat it','yum','yummy','here','bite','food','please','have it','take it','சாப்பிடு','சாப்பிட','ஊட்டு','ஊட்ட','யம்மி','யம்','இந்தா','தின்னு')?tap(el('fd2')):null;
 if(['mix','hold','roll','spread'].includes(step)||(step=='add'&&vis(el('ok')))){
  const go=has(t,'stir','mix','whisk','blend','swirl','round and round','round','roll','rub','spread','paint','toss','press','start','go','store','steer','கலக்கு','கலக்க','கலந்து','கிண்டு','கிண்ட','கிளறு','கிளற','அரை','சுற்று','சுற்றி','சுத்து','உருட்டு','உருட்ட','தேய்','தடவு','தடவ','பரப்பு','பரப்ப','மிக்ஸ்','அழுத்து');
  if(step=='add'){if(go)return tap(el('ok'))}
  else if(step!='spread')return go?tap(el('bWand')):null;
  else{const c=choices(t,[...el('tray').querySelectorAll('.it')].map(b=>({names:names(b),b})));if(c[0])return()=>{c[0].b.click();if(go)setTimeout(()=>el('bWand').click(),500)};return go?tap(el('bWand')):null}}
 if(has(t,'undo','remove','take off','take it off','oops','நீக்கு','வேண்டாம்','எடுத்துடு','எடுத்துவிடு'))return tap(el('un'));
 const list=[...el('tray').querySelectorAll('.it:not(.used)')].map(b=>({names:names(b),b})),c=choices(t,list).slice(0,8);
 const fin=has(t,'done','finish','finished','i am done','complete','முடிந்தது','முடிஞ்சது','முடிந்த','முடிஞ்ச','முடிச்ச','போதும்','ரெடி')&&vis(el('ok'));
 if(c.length)return()=>{c.forEach((o,i)=>setTimeout(()=>o.b.isConnected&&o.b.click(),i*420));if(fin)setTimeout(()=>el('ok')?.click(),c.length*420+500)};
 return fin?tap(el('ok')):null}

const HINT={home:'Say Niviksha, Yugan, or both together.',menu:'Say a dish, like make pizza.',band:'Say boom, tak or ting!',add:'Say the name of the food.',chop:'Say chop chop!',mix:'Say stir!',hold:'Say mix!',roll:'Say roll!',spread:'Say spread!',shape:'Say pour, or make one!',fry:'Say flip!',bake:'Say take it out!',deco:'Say a topping, or say done.',stack:'Say what goes on top, or say done.',serve:'Say yummy, to feed our friend!'};
let tm;const show=(s,ms=3500)=>{heard.textContent=tr(s);heard.hidden=!s;clearTimeout(tm);if(ms)tm=setTimeout(()=>heard.hidden=true,ms)};
function hear(alts){for(const a of alts){const f=understand(a);if(f){show('“'+a.trim()+'”');f();return true}}
 const h=tr(HINT[KG.step||KG.scr]||'Try again!');show((alts[0]?'“'+alts[0].trim()+'” ':'')+tr('Hmm! ')+h,5000);KG.speak(tr('Hmm, try again. ')+h);return false}

let rec=null;
function stop(){if(rec){const r=rec;rec=null;try{r.abort()}catch(e){}}mic.classList.remove('live');mic.setAttribute('aria-pressed','false');KG.listen(false)}
function listen(){const r=rec=new SR();let got=null,err='';r.lang=lang=='ta'?'ta-IN':'en-IN';r.interimResults=true;r.continuous=false;r.maxAlternatives=5;
 r.onresult=e=>{const x=e.results[e.results.length-1];if(x.isFinal)got=[...x].map(a=>a.transcript);else show(x[0].transcript,0)};
 r.onerror=e=>err=e.error;
 r.onend=()=>{if(rec!=r)return;stop();if(got)return hear(got);
  if(err=='not-allowed'||err=='service-not-allowed')show('A grown-up needs to allow the microphone for this page.',7000);
  else if(err=='network')show('Talking needs the internet. You can still tap!',5000);
  else if(err=='audio-capture')show('No microphone found. You can still tap!',5000);
  else if(err=='language-not-supported')show('This browser can’t understand speech here. You can still tap!',5000);
  else hear([])};
 mic.classList.add('live');mic.setAttribute('aria-pressed','true');KG.listen(true);show('I’m listening…',0);
 try{r.start()}catch(e){stop();show('The microphone did not start. Tap it again.')}}
let ok=false;try{ok=localStorage.getItem('kitchenMic')=='1'}catch(e){}
mic.onclick=()=>{if(rec){stop();return show('')}if(!ok){note.hidden=false;el('noteOk').focus();return}listen()};
el('noteOk').onclick=()=>{ok=true;try{localStorage.setItem('kitchenMic','1')}catch(e){}note.hidden=true;listen()};
el('noteNo').onclick=()=>{note.hidden=true;mic.focus()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rec){stop();show('')}});
KG.hear=hear;KG.toast=show;
let framed=true;try{framed=self!==top}catch(e){}
mic.hidden=!SR||framed;
}
