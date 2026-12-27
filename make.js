/* ---------- القسم 3: اصنع عالمك · make your world ----------
   يضيف الزائر دائرة، ويختار مشهدها وألوانها واسمها وقصتها، ويبني شخصيته من أجزاء أصلية مرسومة هنا.
   الصورة التي يضعها تبقى في متصفحه. زر «شارك عالمي» يصنع رابطًا يحمل النصوص والتصميم دون الصور، بلا خادم.
   The visitor adds a circle, picks its scene, colours, name and story, and builds a character from original parts drawn here.
   Their own picture stays in their browser. “Share my world” makes a link with the text and design, never the pictures, with no server. */
{
const PALETTE=['#e8335d','#ff6b35','#f5a800','#12a67c','#1f8fe0','#8a4be0','#1a1630','#ffffff','#7a4a2a','#ff8fd0','#5fd3e0','#9aa0b0'];
const SKIN=['#f6d7c3','#e8b896','#c68a62','#8d5a3b','#5a3a28'];
const PARTS={
 h:{ar:['شعر','قصير','طويل','مدبب','ذيل حصان','مجعد','كعكة'],en:['Hair','Short','Long','Spiky','Ponytail','Curly','Bun']},
 c:{ar:['معطف','سترة بسيطة','معطف طويل','جاكيت بياقة','عباءة','رداء بحزام'],en:['Coat','Simple tunic','Long coat','Collared jacket','Cloak','Belted robe']},
 s:{ar:['وشاح','بلا وشاح','وشاح طويل يطير','وشاح قصير','وشاح بقلنسوة'],en:['Scarf','No scarf','Long flying scarf','Short wrap','Hooded scarf']},
 w:{ar:['سلاح','بلا سلاح','عصا','سيف','قوس','كتاب','درع'],en:['Weapon','None','Staff','Sword','Bow','Book','Shield']},
 p:{ar:['قوة','بلا قوة','نار','ماء','برق','ريح','نور'],en:['Power','None','Fire','Water','Lightning','Wind','Light']}};
const TX={ar:{mk:'اصنع عالمك',sec:'القسم 3',hub:'أضف دائرة، واختر مشهدها وألوانها واسمها وقصتها، وابنِ شخصيتها من أجزاء أصلية.',new:'اصنع عالمًا جديدًا',share:'شارك عالمي',col:'لون العالم',none:'بلا',ch:'شخصية في هذا العالم',sk:'البشرة',hc:'لون الشعر',cc:'لون المعطف',sc:'لون الوشاح',pv:'معاينة. صورتك، إن وضعتها، لا تظهر هنا ولا في الرابط.',
  shOk:'نُسخ رابط عالمك. فيه النصوص والتصميم دون الصور.',shSent:'فُتحت المشاركة.',shCopy:'انسخ هذا الرابط يدويًا:',shTop:'هذا العالم فوق اللوحة الأولى، فلا أستطيع مشاركته.',shBig:'العالم أكبر من أن يحمله رابط. اختصر القصص.',
  guest:'عالم شاركه أحدهم معك. لا يُحفظ شيء من تعديلك هنا.',mine:'افتح لوحتي',bad:'هذا الرابط تالف، ففتحت لوحتك.',full:'لا مكان لدائرة جديدة هنا. ادخل إحدى الدوائر وأضف داخلها.',pick:'اختر لونًا',img:'صورتك لم تُضمَّن في الرابط.'},
 en:{mk:'Make your world',sec:'Section 3',hub:'Add a circle, choose its scene, colours, name and story, and build its character from original parts.',new:'Make a new world',share:'Share my world',col:'World colour',none:'None',ch:'A character in this world',sk:'Skin',hc:'Hair colour',cc:'Coat colour',sc:'Scarf colour',pv:'Preview. Your own picture, if you add one, is not shown here and is never in the link.',
  shOk:'Your world’s link was copied. It holds the text and design, never pictures.',shSent:'Sharing opened.',shCopy:'Copy this link by hand:',shTop:'This world is above the first board, so it can’t be shared.',shBig:'This world is too big for a link. Shorten the stories.',
  guest:'Someone shared this world with you. Nothing you change here is saved.',mine:'Open my board',bad:'This link is damaged, so your own board opened.',full:'No room for a new circle here. Enter one of the circles and add inside it.',pick:'Choose a colour',img:'Your picture was not put in the link.'}};
const tx=()=>TX[(self.BOARD&&BOARD.lang)||document.documentElement.lang]||TX.ar;
const $=i=>document.getElementById(i);
const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;

/* ---------- قراءة رابط مشارك · reading a shared link ---------- */
const ID=/^0(\.[0-9a-z]{1,14}){0,40}$/;
const b64e=s=>{const u=new TextEncoder().encode(s);let b='';for(let i=0;i<u.length;i+=8192)b+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=s=>{const b=atob(s.replace(/-/g,'+').replace(/_/g,'/'));return new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0)))};
const str=(v,n)=>typeof v==='string'?v.slice(0,n):undefined;
function cleanCh(q){if(!q||typeof q!=='object')return;const o={};for(const[k,n]of[['h',5],['c',4],['s',3],['w',5],['p',5],['sk',4],['hc',11],['cc',11],['sc',11]])o[k]=int(q[k],0,n)?q[k]:0;return o}
function cleanW(q){if(!q||typeof q!=='object')return;const o={};const nm=str(q.name,40),nt=str(q.note,300);if(nm)o.name=nm;if(nt)o.note=nt;
 if(typeof q.kind==='string'&&(q.kind==='board'||KEYS.includes(q.kind)))o.kind=q.kind;if(int(q.roll,1,9999))o.roll=q.roll;if(int(q.tint,0,11))o.tint=q.tint;const c=cleanCh(q.ch);if(c)o.ch=c;return Object.keys(o).length?o:undefined}
function cleanP(a){if(!Array.isArray(a))return[];const f=v=>typeof v==='number'&&isFinite(v);return a.slice(0,60).filter(q=>q&&typeof q.i==='string'&&/^[0-9a-z]{1,12}$/.test(q.i)&&f(q.x)&&f(q.y)&&f(q.r)&&Math.hypot(q.x,q.y)<1&&q.r>0&&q.r<.5&&KEYS.includes(q.k)&&int(q.s,0,2e9)).map(q=>({i:q.i,x:q.x,y:q.y,r:q.r,k:q.k,s:q.s}))}
(()=>{const h=location.hash;if(!h.startsWith('#w='))return;try{const d=JSON.parse(b64d(h.slice(3)));if(d.v!==1||!ID.test(d.t))throw 0;const p={},w={};
 for(const k in d.p||{})if(ID.test(k)){const a=cleanP(d.p[k]);if(a.length)p[k]=a}for(const k in d.w||{})if(ID.test(k)){const q=cleanW(d.w[k]);if(q)w[k]=q}
 const seg=d.t.split('.'),path=[];for(let i=2;i<=seg.length;i++)path.push(seg.slice(0,i).join('.'));self.SHARED={t:d.t,p,w,path}}catch(e){self.SHARED_BAD=1;history.replaceState(null,'',location.pathname+location.search)}})();

/* ---------- الشخصية: أجزاء أصلية بسيطة · the character: simple original parts ---------- */
// إحداثيات محلية: الرأس في (0,-0.55)، والقدمان عند y=0.95 · local coords: head at (0,-.55), feet at y=.95
function figure(g,q){const P=PALETTE,sk=SKIN[q.sk]||SKIN[0],hc=P[q.hc],cc=P[q.cc],sc=P[q.sc],ink='#1a1630';
 const F=(f,k,w)=>{if(k){g.fillStyle=k;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=ink;g.lineJoin=g.lineCap='round';g.stroke()}};
 const C=(x,y,r,k,w)=>{g.beginPath();g.arc(x,y,r,0,TAU);F(0,k,w)},E=(x,y,a,b,k,w,t=0)=>{g.beginPath();g.ellipse(x,y,a,b,t,0,TAU);F(0,k,w)};
 const L=(p,k,w)=>{g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();F(0,k,w)},S=(p,w,k)=>{g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.lineWidth=w;g.strokeStyle=k;g.lineCap=g.lineJoin='round';g.stroke()};
 const glow=(x,y,r,k,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1};
 const lw=.035;
 // القوة خلف الجسد · the power, behind the body
 if(q.p===1){glow(0,.1,1.1,'#ff8a3a',.55);for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.36,x=Math.cos(a)*.78,y=.15+Math.sin(a)*.95;L([[x-.1,y+.15],[x,y-.28],[x+.1,y+.15]],i%2?'#ffb347':'#ff6b35')}}
 if(q.p===2){g.lineWidth=.04;g.strokeStyle='#5fd3e0';for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,.15+i*.28,.85-i*.08,.16,0,0,TAU);g.stroke()}for(let i=0;i<10;i++){const a=i/10*TAU;E(Math.cos(a)*.9,.1+Math.sin(a)*.7,.04,.06,'#9fe8ff')}}
 if(q.p===3){glow(0,0,1,'#fff6a0',.45);for(const s of[-1,1])for(let j=0;j<2;j++){const x=s*(.62+j*.22),y=-.6+j*.5;S([[x,y],[x-s*.1,y+.18],[x+s*.04,y+.22],[x-s*.08,y+.45]],.045,'#f5d000')}}
 if(q.p===4){g.lineWidth=.035;g.strokeStyle='rgba(180,240,230,.9)';for(let i=0;i<5;i++){g.beginPath();g.arc(0,.1+i*.15,.7+i*.05,Math.PI*(.9+i*.1),Math.PI*(1.6+i*.1));g.stroke();g.beginPath();g.arc(0,.1+i*.15,.7+i*.05,Math.PI*(1.9+i*.1),Math.PI*(2.4+i*.1));g.stroke()}}
 if(q.p===5){glow(0,-.2,1.2,'#fff8d0',.8);for(let i=0;i<8;i++){const a=i/8*TAU,x=Math.cos(a)*.85,y=-.1+Math.sin(a)*.85,r=.07;L([[x,y-r],[x+r*.3,y-r*.3],[x+r,y],[x+r*.3,y+r*.3],[x,y+r],[x-r*.3,y+r*.3],[x-r,y],[x-r*.3,y-r*.3]],'#fff3a0')}}
 // عباءة أو قلنسوة خلف الجسد · cloak or hood behind
 if(q.c===3)L([[-.28,-.18],[.28,-.18],[.55,.85],[-.55,.85]],cc,lw);
 if(q.s===3)E(0,-.58,.5,.52,sc,lw);
 // الشعر الطويل والذيل خلف الرأس · long hair and ponytail behind the head
 if(q.h===1)L([[-.44,-.6],[.44,-.6],[.48,.05],[-.48,.05]],hc,lw);
 if(q.h===2)for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.42,x=Math.cos(a)*.42,y=-.6+Math.sin(a)*.42;L([[x-Math.sin(a)*.14,y+Math.cos(a)*.14],[x+Math.cos(a)*.22,y+Math.sin(a)*.22],[x+Math.sin(a)*.14,y-Math.cos(a)*.14]],hc,lw)}
 if(q.h===3)L([[.3,-.75],[.62,-.6],[.6,-.1],[.42,.1],[.4,-.45]],hc,lw);
 if(q.h===5)C(0,-1.02,.16,hc,lw);
 // الساقان · legs
 for(const s of[-1,1]){L([[s*.05,.45],[s*.2,.45],[s*.19,.85],[s*.06,.85]],'#2a2440',lw);E(s*.14,.9,.13,.07,'#3a2a20',lw)}
 // الجسد والمعطف · body and coat
 const lo=q.c===1?.8:q.c===4?.9:.5;
 L([[-.26,-.18],[.26,-.18],[.34,lo],[-.34,lo]],cc,lw);
 if(q.c===1||q.c===2){L([[-.05,-.18],[.05,-.18],[.05,lo],[-.05,lo]],'#f4f0e6',lw*.7);for(let i=0;i<3;i++)C(.12,-.02+i*.15,.025,ink)}
 if(q.c===2){L([[-.26,-.18],[-.02,-.18],[-.12,.05]],'#f4f0e6',lw*.7);L([[.26,-.18],[.02,-.18],[.12,.05]],'#f4f0e6',lw*.7)}
 if(q.c===4){L([[-.34,.18],[.34,.18],[.34,.27],[-.34,.27]],'#f5a800',lw*.7)}
 // الذراعان · arms
 for(const s of[-1,1]){L([[s*.24,-.14],[s*.36,-.12],[s*.44,.32],[s*.33,.34]],cc,lw);C(s*.39,.38,.075,sk,lw)}
 // الوشاح · scarf
 if(q.s===1){L([[-.27,-.26],[.27,-.26],[.27,-.12],[-.27,-.12]],sc,lw);g.beginPath();g.moveTo(.18,-.16);g.quadraticCurveTo(.55,-.05,.78,-.28);g.lineTo(.8,-.14);g.quadraticCurveTo(.55,.1,.22,-.02);g.closePath();F(0,sc,lw)}
 if(q.s===2){L([[-.27,-.26],[.27,-.26],[.27,-.13],[-.27,-.13]],sc,lw);L([[.08,-.15],[.2,-.15],[.22,.05],[.1,.03]],sc,lw)}
 if(q.s===3)L([[-.3,-.27],[.3,-.27],[.3,-.13],[-.3,-.13]],sc,lw);
 // الرأس والوجه · head and face
 C(0,-.55,.42,sk,lw);
 for(const s of[-1,1]){E(s*.15,-.5,.065,.095,ink);C(s*.15-.02,-.53,.025,'#ffffff');E(s*.25,-.4,.06,.03,'rgba(255,120,140,.45)')}
 g.beginPath();g.arc(0,-.4,.07,.15*Math.PI,.85*Math.PI);g.lineWidth=lw*.8;g.strokeStyle=ink;g.stroke();
 // الشعر فوق الرأس · hair on top
 if(q.h===4)for(let i=0;i<11;i++){const a=Math.PI*(1.02+i*.096);C(Math.cos(a)*.42,-.6+Math.sin(a)*.4,.13,hc,lw*.7)}
 else{g.beginPath();g.arc(0,-.58,.44,Math.PI*1.02,Math.PI*1.98);g.quadraticCurveTo(.3,-.72,.15,-.68);g.quadraticCurveTo(0,-.62,-.12,-.7);g.quadraticCurveTo(-.3,-.66,-.44,-.56);g.closePath();F(0,hc,lw)}
 if(q.h===1)for(const s of[-1,1])L([[s*.38,-.62],[s*.46,-.62],[s*.46,.02],[s*.36,.02]],hc,lw*.7);
 // السلاح في اليد · the weapon in hand
 if(q.w===1){S([[.42,-.75],[.42,.95]],.06,'#8a5a3a');C(.42,-.82,.1,P[q.sc],lw)}
 if(q.w===2){L([[.4,.32],[.47,.32],[.56,-.5],[.51,-.62],[.46,-.5]],'#d8dce8',lw*.8);L([[.3,.3],[.58,.3],[.58,.36],[.3,.36]],'#8a5a3a',lw*.7)}
 if(q.w===3){g.beginPath();g.arc(-.95,.3,.55,-1.1,1.1);g.lineWidth=.05;g.strokeStyle='#8a5a3a';g.stroke();S([[-.95+.55*Math.cos(-1.1),.3+.55*Math.sin(-1.1)],[-.95+.55*Math.cos(1.1),.3+.55*Math.sin(1.1)]],.012,'#f4f0e6')}
 if(q.w===4){glow(.45,.3,.35,'#fff3a0',.7);L([[.3,.22],[.6,.18],[.62,.42],[.32,.46]],P[q.sc],lw);S([[.46,.2],[.47,.44]],.015,'#f4f0e6')}
 if(q.w===5){C(-.42,.3,.26,P[q.sc],lw);C(-.42,.3,.12,'#f5a800',lw*.7)}}
// شخصية في مشهد العالم، وتلوين العالم · the character in the world scene, and the world's colour
function decor(g,n,w){if(!w)return;
 if(int(w.tint,0,11)){g.save();g.globalCompositeOperation='color';g.globalAlpha=.42;g.fillStyle=PALETTE[w.tint];g.fillRect(-1,-1,2,2);g.restore()}
 if(w.ch){g.save();g.translate(0,.13);g.scale(.24,.24);figure(g,w.ch);g.restore()}}

/* ---------- قسم «اصنع عالمك» في اللوحة · the make-your-world section on the board ---------- */
PAINT.makehub=()=>{const g=c.createRadialGradient(0,-.3,.1,0,0,1.4);g.addColorStop(0,'#fffefb');g.addColorStop(1,'#f1ecff');re(-1.01,-1.01,2.02,2.02,g);
 for(let y=-.95;y<1;y+=.1)for(let x=-.95;x<1;x+=.1)ci(x,y,.004,'#d9d2ee');
 // ألوان مرسومة وقلم · paint dabs and a pencil
 PALETTE.slice(0,6).forEach((k,i)=>{const a=-Math.PI*.85+i*.34;ci(Math.cos(a)*.72,Math.sin(a)*.72,.07,k,.008)});
 pl([[-.62,.55],[-.2,.13],[-.14,.19],[-.56,.61]],'#f5a800',.008);pl([[-.2,.13],[-.11,.1],[-.14,.19]],'#f6d7c3',.006);
 c.setLineDash([.04,.035]);c.beginPath();c.arc(0,.05,.33,0,TAU);st(.012,'#8a4be0');c.setLineDash([]);
 ln([[0,-.07],[0,.17]],.03,'#8a4be0');ln([[-.12,.05],[.12,.05]],.03,'#8a4be0')};
SPOTS.makehub=[];WORLD.makehub=[['',''],['','']];
const SLOTS=[[0,-.42,.16],[-.24,-.05,.15],[.24,-.05,.15],[0,.32,.15],[-.27,.62,.12],[.27,.62,.12],[-.55,-.45,.12],[.55,-.45,.12]];
function freeSlot(n){const ks=BOARD.kids(n);return SLOTS.find(([x,y,r])=>ks.every(k=>Math.hypot(k.x-x,k.y-y)>k.r+r+.012))}

/* ---------- المحرر · the editor ---------- */
let N=null,ch=null,tint=-1;
const swatches=(id,list,get,set,none)=>{const d=$(id);d.replaceChildren(...(none?[-1]:[]).concat(list.map((_,i)=>i)).map(i=>{const b=document.createElement('button');b.type='button';b.className='sw';b.style.background=i<0?'repeating-linear-gradient(45deg,#fff 0 5px,#ddd 5px 10px)':list[i];b.setAttribute('aria-label',i<0?tx().none:tx().pick+' '+(i+1));b.setAttribute('aria-pressed',String(get()===i));b.onclick=()=>{set(i);swatches(id,list,get,set,none);draw()};return b}))};
const sel=(id,k)=>{const s=$(id),o=PARTS[k][tx()===TX.en?'en':'ar'];s.previousElementSibling.textContent=o[0];s.replaceChildren(...o.slice(1).map((t,i)=>Object.assign(document.createElement('option'),{value:i,textContent:t})));s.value=ch[k];s.onchange=()=>{ch[k]=+s.value;draw()}};
function draw(){const cv=$('ePv'),g=cv.getContext('2d'),z=cv.width;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,z,z);g.save();g.beginPath();g.arc(z/2,z/2,z/2-2,0,TAU);g.clip();g.translate(z/2,z/2);g.scale(z/2,z/2);
 const k=$('eK').value,seed=N.s0+(N.roll||0)*977;c=g;R=rng(seed);try{PAINT[k](N)}catch(e){g.fillStyle='#f4eefa';g.fillRect(-1,-1,2,2)}
 decor(g,N,{tint:tint>=0?tint:undefined,ch:$('eCh').checked?ch:undefined});g.restore();g.beginPath();g.arc(z/2,z/2,z/2-2,0,TAU);g.lineWidth=3;g.strokeStyle='#1a1630';g.stroke()}
function open(n,w){N=n;const T=tx();ch=cleanCh(w.ch)||{h:0,c:1,s:1,w:0,p:0,sk:1,hc:6,cc:4,sc:0};tint=int(w.tint,0,11)?w.tint:-1;
 $('eCh').checked=!!w.ch;$('eChL').textContent=T.ch;$('eTL').textContent=T.col;$('ePvL').textContent=T.pv;$('eSh').textContent=T.share;
 for(const[id,k]of[['eH','h'],['eCo','c'],['eSc','s'],['eW','w'],['ePw','p']])sel(id,k);
 $('eSkL').textContent=T.sk;$('eHcL').textContent=T.hc;$('eCcL').textContent=T.cc;$('eScL').textContent=T.sc;
 swatches('eT',PALETTE,()=>tint,i=>tint=i,1);swatches('eSk',SKIN,()=>ch.sk,i=>ch.sk=i);swatches('eHc',PALETTE,()=>ch.hc,i=>ch.hc=i);swatches('eCc',PALETTE,()=>ch.cc,i=>ch.cc=i);swatches('eSw',PALETTE,()=>ch.sc,i=>ch.sc=i);
 $('eParts').hidden=!$('eCh').checked;draw()}
function fill(w){if(tint>=0)w.tint=tint;if($('eCh').checked)w.ch={...ch}}
function placed(k){setTimeout(()=>{if(BOARD.focus()===k)$('det').click()},1750)}// افتح المحرر بعد الطيران · open the editor after the flight

/* ---------- المشاركة · sharing ---------- */
function link(n){const id=n.id;if(!ID.test(id))return{err:tx().shTop};const S=BOARD.S,p={},w={};let img=0;
 for(const k in S.p){if(k===id||k.startsWith(id+'.'))p[k]=S.p[k];else if(id.startsWith(k+'.')){const a=S.p[k].filter(q=>{const j=k+'.p'+q.i;return id===j||id.startsWith(j+'.')});if(a.length)p[k]=a}}
 for(const k in S.w)if(k===id||k.startsWith(id+'.')){const{img:m,...q}=S.w[k];if(m)img=1;w[k]=q}
 const u=location.href.split('#')[0].split('?')[0]+'#w='+b64e(JSON.stringify({v:1,t:id,p,w}));return u.length>60000?{err:tx().shBig}:{u,img}}
async function share(n){const T=tx(),r=link(n||BOARD.E||BOARD.focus()),m=$('ed').hidden?(t=>BOARD.say(t)):(t=>{$('eM').textContent=t});if(r.err)return m(r.err);
 const note=r.img?' '+T.img:'';
 try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:BOARD.info(n||BOARD.focus()).name,url:r.u});return m(T.shSent+note)}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(r.u);m(T.shOk+note)}catch(e){// انسخ يدويًا · copy by hand
  const a=document.createElement('textarea');a.readOnly=true;a.value=r.u;a.rows=4;a.className='lnk';const p=document.createElement('p');p.textContent=T.shCopy+note;
  if(!$('ed').hidden)$('ed').hidden=true;PANE.open(T.share,[p,a]);a.focus();a.select()}}
self.MK={decor,open,fill,placed,share,figure,PALETTE,TX,link,freeSlot,newWorld(n){const s=freeSlot(n);if(!s)return BOARD.say(tx().full);BOARD.addPt(n,s[0],s[1],s[2])}};

addEventListener('DOMContentLoaded',()=>{
 $('eCh').onchange=()=>{$('eParts').hidden=!$('eCh').checked;draw()};$('eK').addEventListener('change',()=>N&&draw());$('eR').addEventListener('click',()=>setTimeout(()=>N&&draw(),0));
 $('eSh').onclick=()=>{const n=BOARD.E;if(!n)return;// احفظ أولًا ثم شارك · save first, then share
  const f=$('ed').firstElementChild;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}));setTimeout(()=>share(n),60)};
 if(self.SHARED||self.SHARED_BAD){const b=document.createElement('div');b.id='guest';const s=document.createElement('span'),a=document.createElement('button');a.type='button';const T=tx();
  s.textContent=self.SHARED?T.guest:T.bad;a.textContent=T.mine;a.onclick=()=>{location.href=location.href.split('#')[0]};b.append(s,a);if(self.SHARED_BAD)a.hidden=true;document.body.append(b);if(self.SHARED_BAD)setTimeout(()=>b.remove(),5000)}});
}
