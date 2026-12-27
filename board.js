// زووم لا ينتهي: كل نقطة عالم، وكل سبعة مستويات تعود اللوحة البيضاء بوجه جديد
{
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,D,lang='ar';try{const q=new URLSearchParams(location.search).get('lang');lang=q||localStorage.nlang||(/^ar/.test(navigator.language)?'ar':'en');if(lang!=='en')lang='ar'}catch(e){}
const T={ar:{title:'نقطة الأنمي',lng:'English',out:'ابتعد',in:'اقترب',auto:'رحلة',stop:'توقف',add:'أضف',det:'فصّل',hint:'المس نقطة لتدخل عالمها. المس الصورة لتخفي الشريط.',place:'المس المكان الذي تريد النقطة فيه',cyc:n=>'الدورة '+n,et:'فصّل هذا العالم',en:'الاسم',es:'القصة',ek:'المشهد',er:'مشهد آخر من النوع نفسه',ei:'ضع صورة من عندك',ex:'أزل الصورة',em:'تُحفظ تفاصيلك في هذا المتصفح فقط. «انسخ تفاصيلي» ينسخ النصوص والنقاط دون الصور.',ok:'احفظ',cp:'انسخ تفاصيلي',del:'امسح تفاصيل هذا العالم',cpd:'نُسخت التفاصيل',cpx:'لم يسمح المتصفح بالنسخ',full:'امتلأت مساحة الحفظ. احذف صورة أو استعمل صورة أصغر.',bad:'تعذر فتح هذه الصورة',cl:'أغلق',cv:'لوحة زووم: اسحب للتحرك، وقرّب إصبعيك للتكبير',tight:'لا مكان لنقطة هنا. اختر مكانًا أبعد عن النقاط.',fixd:'هذا عالم أنمي ثابت. أضف نقطتك في عالم آخر.'},
en:{title:'Anime Point',lng:'العربية',out:'Zoom out',in:'Zoom in',auto:'Journey',stop:'Stop',add:'Add',det:'Detail',hint:'Touch a point to enter its world. Touch the picture to hide the bar.',place:'Touch the place where you want the point',cyc:n=>'Cycle '+n,et:'Detail this world',en:'Name',es:'Story',ek:'Scene',er:'Another scene of this kind',ei:'Use your own picture',ex:'Remove picture',em:'Your details are kept in this browser only. “Copy my details” copies text and points, not pictures.',ok:'Save',cp:'Copy my details',del:'Clear this world’s details',cpd:'Details copied',cpx:'The browser did not allow copying',full:'Storage is full. Remove a picture or use a smaller one.',bad:'This picture could not be opened',cl:'Close',cv:'Zoom board: drag to move, pinch to zoom',tight:'No room for a point here. Choose a place further from the others.',fixd:'This is a fixed anime world. Add your point in another world.'}};
const t=()=>T[lang],li=()=>lang==='ar'?0:1;
/* ---------- التفاصيل المحفوظة ---------- */
let S={w:{},p:{}};try{S=self.SHARED?{w:SHARED.w,p:SHARED.p}:{w:{},p:{},...JSON.parse(localStorage.nboard||'{}')}}catch(e){}
const save=()=>{if(self.SHARED)return true;try{localStorage.nboard=JSON.stringify(S);return true}catch(e){return false}};// عالم مشارك: لا يُحفظ شيء · a shared world saves nothing
/* ---------- شجرة العوالم ---------- */
const mod=(a,n)=>(a%n+n)%n,SA=['أور','نار','سِد','لي','زُه','رو','تام','هِل','ميد','قاف','شَم','يار'],SB=['ان','ين','ار','ول','يس','ادا','ون','يل'],EA=['Or','Nar','Sid','Li','Zuh','Ro','Tam','Hil','Mid','Qaf','Sham','Yar'],EB=['an','in','ar','ul','is','ada','on','il'];
const NODES=new Map;
function node(id,lv,parent,kind,seed){const w=S.w[id]||{};const n={id,lv,parent,k0:kind,s0:seed,kind:w.kind||kind,seed:seed+(w.roll||0)*977,kids:null};if(mod(lv,7)===0&&!w.kind)n.kind='board';NODES.set(id,n);return n}
function near(n){// أنواع أبناء n دون تكرار نوعه
 const r=rng(hsh(n.id)^0x55),a=KEYS.filter(k=>k!==n.kind);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function spots(n){return n.img!==undefined||(S.w[n.id]||{}).img?[[-.2,-.5,.09],[.27,-.25,.07],[-.27,.2,.07],[.2,.5,.09]]:SPOTS[n.kind]}
function kids(n){if(n.kids)return n.kids;const k=near(n),r=rng(hsh(n.id)^0x99),out=[],fx=self.FIXKIDS&&FIXKIDS(n);spots(n).forEach(([x,y,q],i)=>{if(n.fix&&i===0){n.fix.x=x;n.fix.y=y;n.fix.r=q;out.push(n.fix);return}if(fx&&fx[i]){const f=fx[i],o=NODES.get(n.id+'.'+f.id)||node(n.id+'.'+f.id,n.lv+1,n,f.kind,hsh(n.id+f.id));Object.assign(o,f.extra||{},{x,y,r:q,kind:f.kind,fixed:1},f.pos?{x:f.pos[0],y:f.pos[1],r:f.pos[2]}:{});out.push(o);return}const j=n.kind==='board'?.02:.012,o=node(n.id+'.'+i,n.lv+1,n,k[i%k.length],Math.floor(r()*1e9));o.x=x+(r()-.5)*j;o.y=y+(r()-.5)*j;o.r=q*(.94+r()*.12);out.push(o)});
 (S.p[n.id]||[]).forEach((p,i)=>{const o=node(n.id+'.p'+p.i,n.lv+1,n,p.k,p.s);o.x=p.x;o.y=p.y;o.r=p.r;o.mine=1;out.push(o)});return n.kids=out}
function up(n){if(n.parent)return n.parent;const i=+(n.id.match(/^\^(\d+)$/)||[0,0])[1]+1,r=rng(4242+i),ks=KEYS.filter(k=>k!==n.kind),p=node('^'+i,n.lv-1,null,ks[Math.floor(r()*ks.length)],Math.floor(r()*1e9));p.fix=n;n.parent=p;kids(p);return p}
const root=node('0',0,null,'board',7);kids(root);
function info(n){const X=self.INFO&&INFO(n,lang);if(X)return X;const w=S.w[n.id]||{},b=WORLD[n.kind][li()],r=rng(n.seed^77),i=Math.floor(r()*12),j=Math.floor(r()*8),nm=li()?EA[i]+EB[j]:SA[i]+SB[j];return{kind:b[0],name:w.name||(n.kind==='board'?(n.id==='0'?t().title:b[1]+' '+nm):b[1]+' '+nm),text:w.note||b[2]}}
/* ---------- الصور المخزنة مؤقتًا ---------- */
const BM=new Map;let imgs={};
function img(n){const s=(S.w[n.id]||{}).img;if(!s)return null;let q=imgs[n.id];if(!q||q.src0!==s){q=new Image;q.src0=s;q.onload=()=>{drop(n);ask()};q.src=s;imgs[n.id]=q}return q.complete&&q.naturalWidth?q:null}
function scene(ctx,n){c=ctx;R=rng(n.seed);const m=img(n);c.save();if(m){const a=m.naturalWidth/m.naturalHeight,w=a>1?2*a:2,h=a>1?2:2/a;c.fillStyle='#1a1630';c.fillRect(-1,-1,2,2);c.drawImage(m,-w/2,-h/2,w,h)}else PAINT[n.kind](n);self.MK&&MK.decor(ctx,n,S.w[n.id]);c.restore()}
function drop(n){for(const k of BM.keys())if(k.startsWith(n.id+'|'))BM.delete(k)}
let budget=0;
function bmp(n,px){const sz=px<=70?128:px<=240?480:1440,key=n.id+'|'+sz;let b=BM.get(key);if(b){BM.delete(key);BM.set(key,b);return b}
 if(budget<=0){late=1;return BM.get(n.id+'|480')||BM.get(n.id+'|128')||BM.get(n.id+'|1440')}budget-=sz>500?3:1;b=document.createElement('canvas');b.width=b.height=sz;const g=b.getContext('2d');g.scale(sz/2,sz/2);g.translate(1,1);scene(g,n);BM.set(key,b);let big=0,sm=0;for(const k of BM.keys())k.endsWith('1440')?big++:sm++;for(const k of[...BM.keys()]){if(k.endsWith('1440')?big>6:sm>150){BM.delete(k);k.endsWith('1440')?big--:sm--}}return b}
/* ---------- الكاميرا: x,y مركز العالم الحالي على الشاشة، r نصف قطره ---------- */
let cur=root,V={x:0,y:0,r:1},dirty=1,late=0,moved=0,crisp=0;
const ask=()=>{dirty=1},fit=()=>Math.hypot(W,H)/2*1.015;
const covers=(x,y,r)=>{for(const a of[0,W])for(const b of[0,H])if(Math.hypot(a-x,b-y)>r)return false;return true};
function settle(){for(let g=0;g<40&&!covers(V.x,V.y,V.r);g++){const n=cur,p=up(n);kids(p);const r=V.r/n.r;V={x:V.x-n.x*r,y:V.y-n.y*r,r};cur=p}
 for(let g=0;g<40;g++){let hit=null;for(const k of kids(cur)){const x=V.x+k.x*V.r,y=V.y+k.y*V.r,r=k.r*V.r;if(covers(x,y,r)){hit=k;V={x,y,r};break}}if(!hit)break;cur=hit}}
function focus(){let n=cur,x=V.x,y=V.y,r=V.r;for(let g=0;g<3;g++){const k=kids(n).find(k=>{const X=x+k.x*r,Y=y+k.y*r,q=k.r*r;return q>Math.min(W,H)*.4&&Math.hypot(X-W/2,Y-H*.45)<q});if(!k)break;x+=k.x*r;y+=k.y*r;r*=k.r;n=k}return n}
function drawN(n,x,y,r,dp){if(x+r<0||y+r<0||x-r>W||y-r>H)return;const full=covers(x,y,r);if(r<4){cx.beginPath();cx.arc(x,y,Math.max(r,1),0,TAU);cx.fillStyle='#e8335d';cx.fill();return}
 cx.save();if(!full){cx.beginPath();cx.arc(x,y,r,0,TAU);cx.clip()}
 if(crisp&&r*D>760){cx.save();cx.translate(x,y);cx.scale(r,r);scene(cx,n);cx.restore()}else{const b=bmp(n,r*D);if(b){cx.imageSmoothingQuality=crisp?'high':'low';cx.drawImage(b,x-r,y-r,r*2,r*2)}else{cx.fillStyle='#f4eefa';cx.fillRect(x-r,y-r,r*2,r*2)}}
 if(dp<4)for(const k of kids(n))if(k.r*r>1.6)drawN(k,x+k.x*r,y+k.y*r,k.r*r,dp+1);cx.restore();
 if(!full&&dp){const w=Math.min(6,Math.max(1.2,r*.05));cx.beginPath();cx.arc(x,y,r,0,TAU);cx.lineWidth=w*1.7;cx.strokeStyle='#1a1630';cx.stroke();cx.lineWidth=w;cx.strokeStyle='#ffffff';cx.stroke()}}
let shown='';
function paint(){budget=crisp?99:4;late=0;cx.setTransform(D,0,0,D,0,0);cx.fillStyle='#fffefb';cx.fillRect(0,0,W,H);drawN(cur,V.x,V.y,V.r,0);const f=focus(),k=f.id+lang+JSON.stringify(S.w[f.id]||0).length+(S.w[f.id]?.roll||0);if(k!==shown){shown=k;const i=info(f);$('kind').textContent=i.kind;$('nm').textContent=i.name;$('tx').textContent=i.text;self.ONFOCUS&&ONFOCUS(f,lang);const l=mod(f.lv,7),q=Math.floor(f.lv/7);$('ring').replaceChildren(...Array.from({length:7},(_,j)=>{const e=document.createElement('i');if(j===l)e.className='on';return e}),Object.assign(document.createElement('span'),{textContent:t().cyc(q+1)}))}}
/* ---------- الحركة ---------- */
let an=null,auto=0,place=0;
function to(n,d=1.5,R1){if(!place)$('hint').hidden=true;// يطير إلى عالم n؛ يحسب مكانه على الشاشة الآن
 let p=[],m=n,ok=0;while(m){if(m===cur){ok=1;break}p.unshift(m);m=m.parent}let x=V.x,y=V.y,r=V.r;if(ok)for(const k of p){x+=k.x*r;y+=k.y*r;r*=k.r}else{m=cur;let g=0;while(m!==n&&g++<60){const u=up(m);r=r/m.r;x-=m.x*r;y-=m.y*r;m=u}if(m!==n){cur=n;V={x:W/2,y:H/2,r:fit()};settle();ask();return}}// حارس: n ليس فوقنا ولا تحتنا · guard: n is neither above nor below
 const X=W/2,Y=H/2,G=R1||fit();if(calm){cur=n;V={x:X,y:Y,r:G};settle();moved=1;ask();return}an={n,x,y,r,X,Y,G,t:0,d}}
function stepAn(dt){const a=an;a.t=Math.min(1,a.t+dt/a.d);const e=auto?a.t:a.t*a.t*(3-2*a.t),r=a.r*Math.pow(a.G/a.r,e),q=a.G===a.r?1-e:(1/r-1/a.G)/(1/a.r-1/a.G),z=r/a.r*q;// المركز يقترب مع التكبير
 V={x:a.X+(a.x-a.X)*z,y:a.Y+(a.y-a.Y)*z,r};cur=a.n;settle();if(a.t>=1){an=null;if(auto)next()}}
function next(){const f=focus(),k=kids(f);to(k[Math.floor(Math.random()*Math.min(5,k.length))],4.2)}
function zoom(f,x=W/2,y=H/2){stop();V={x:x+(V.x-x)*f,y:y+(V.y-y)*f,r:V.r*f};settle();touch()}
const touch=()=>{moved=1;crisp=0;ask();$('hint').hidden=!place},stop=()=>{an=null;if(auto){auto=0;$('auto').textContent=t().auto}};
let last=0,idle=0;
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.05,(n-last)/1000||0);last=n;if(document.hidden)return;if(an){stepAn(dt);moved=1;crisp=0;dirty=1}if(moved){moved=0;idle=n}if(!crisp&&!an&&n-idle>170&&!ptr.size){crisp=1;dirty=1}if(dirty||late){dirty=0;paint()}}
/* ---------- اللمس ---------- */
const ptr=new Map;let pin=null,dn=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);if(!place)stop();ptr.set(e.pointerId,[e.clientX,e.clientY]);dn=ptr.size===1?{x:e.clientX,y:e.clientY,m:0,t:performance.now()}:null;pin=null};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pin){V.x+=m[0]-pin.m[0];V.y+=m[1]-pin.m[1];zoom(d/pin.d,...m)}pin={d,m}}else{if(dn)dn.m+=Math.abs(dx)+Math.abs(dy);if(!dn||dn.m>8){V.x+=dx;V.y+=dy;settle();touch()}}};
cv.onpointerup=cv.onpointercancel=e=>{ptr.delete(e.pointerId);pin=null;if(e.type==='pointerup'&&dn&&dn.m<9&&performance.now()-dn.t<500)tap(e.clientX,e.clientY);dn=null;idle=performance.now()};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0028),e.clientX,e.clientY)},{passive:false});
function hit(px,py){let n=cur,x=V.x,y=V.y,r=V.r,res=null;const F=focus();while(n!==F){const k=kids(n).find(k=>{let m=F;while(m){if(m===k)return 1;m=m.parent}});if(!k)break;x+=k.x*r;y+=k.y*r;r*=k.r;n=k}for(const k of kids(n)){const d=Math.hypot(x+k.x*r-px,y+k.y*r-py),q=Math.max(24,k.r*r);if(d<q&&(!res||d<res.d))res={k,d}}return{n,x,y,r,k:res&&res.k}}
function addPt(n,x,y,q){const a=S.p[n.id]=S.p[n.id]||[],s=Math.floor(Math.random()*1e9);a.push({i:s.toString(36),x:+x.toFixed(4),y:+y.toFixed(4),r:+q.toFixed(4),k:KEYS[s%KEYS.length],s});if(!save())say(t().full);n.kids=null;const l=kids(n),k=l[l.length-1];place=0;$('hint').hidden=true;$('add').textContent=t().add;to(k,1.6);self.MK&&MK.placed(k);return k}
function tap(px,py){const h=hit(px,py);if(place&&h.n.fixed&&!h.n.open){say(t().fixd);return}if(place){const x=(px-h.x)/h.r,y=(py-h.y)/h.r;let q=.09;for(const k of kids(h.n))q=Math.min(q,Math.hypot(k.x-x,k.y-y)-k.r-.012);q=Math.min(q,.98-Math.hypot(x,y));if(q<.025){say(t().tight);return}
  addPt(h.n,x,y,q);return}
 if(h.k)to(h.k,1.7);else{const a=focus();if(a!==cur||V.r<fit()*.98)to(a,1);else{$('bar').hidden=!$('bar').hidden;$('hint').hidden=true}}}
const say=m=>{$('hint').hidden=false;$('hint').firstElementChild.textContent=m;clearTimeout(say.t);if(!place)say.t=setTimeout(()=>$('hint').hidden=true,2600)};
/* ---------- الأزرار ---------- */
$('in').onclick=()=>{stop();const f=focus(),k=kids(f);if(f!==cur||V.r<fit()*.98)to(f,1.1);else{let b=k[0],bd=1e9;for(const q of k){const d=Math.hypot(V.x+q.x*V.r-W/2,V.y+q.y*V.r-H/2);if(d<bd){bd=d;b=q}}to(b,1.7)}};
$('out').onclick=()=>{stop();const f=focus();to(up(f),1.6)};
$('auto').onclick=()=>{if(auto)return stop(),ask();auto=1;$('auto').textContent=t().stop;$('hint').hidden=true;next()};
$('add').onclick=()=>{stop();place=!place;$('add').textContent=place?t().cl:t().add;if(place)say(t().place);else $('hint').hidden=true};
let E=null,pic;
$('det').onclick=()=>{stop();E=focus();if(E.fixed)return;const w=S.w[E.id]||{};pic=w.img;$('eN').value=w.name||'';$('eN').placeholder=info(E).name;$('eS').value=w.note||'';$('eS').placeholder=WORLD[E.kind][li()][2];$('eK').replaceChildren(...['board',...KEYS].map(k=>Object.assign(document.createElement('option'),{value:k,textContent:WORLD[k][li()][0]})));$('eK').value=E.kind;$('eX').hidden=!pic;$('eM').textContent=t().em;E.roll=w.roll||0;$('ed').hidden=false;self.MK&&MK.open(E,w);$('eN').focus({preventScroll:true})};
const shut=()=>{$('ed').hidden=true;E=null};$('ed').onclick=e=>{if(e.target===$('ed'))shut()};addEventListener('keydown',e=>{if(e.key==='Escape')shut();if(!$('ed').hidden||e.target.matches('button'))return;if(e.key==='+'||e.key==='=')zoom(1.3);if(e.key==='-')zoom(1/1.3);const m={ArrowUp:[0,60],ArrowDown:[0,-60],ArrowLeft:[60,0],ArrowRight:[-60,0]}[e.key];if(m){V.x+=m[0];V.y+=m[1];settle();touch()}});
function apply(n){const w=S.w[n.id]||{};n.kind=w.kind||(mod(n.lv,7)===0?'board':n.k0);n.seed=n.s0+(w.roll||0)*977;n.kids=null;drop(n);shown='';ask();crisp=0;idle=performance.now()}
$('ed').firstElementChild.onsubmit=e=>{e.preventDefault();const old=S.w[E.id],w={};if($('eN').value.trim())w.name=$('eN').value.trim();if($('eS').value.trim())w.note=$('eS').value.trim();const base=mod(E.lv,7)===0?'board':E.k0;if($('eK').value!==base)w.kind=$('eK').value;if(E.roll)w.roll=E.roll;if(pic)w.img=pic;self.MK&&MK.fill(w);if(Object.keys(w).length)S.w[E.id]=w;else delete S.w[E.id];if(!save()){if(old)S.w[E.id]=old;else delete S.w[E.id];$('eM').textContent=t().full;return}apply(E);shut()};
$('eR').onclick=()=>{E.roll++;$('eM').textContent=t().er+' ✓'};$('eX').onclick=()=>{pic=null;$('eX').hidden=true};
$('eD').onclick=()=>{delete S.w[E.id];if(E.mine&&E.parent){const p=E.parent,i=E.id.slice(E.id.lastIndexOf('.p')+2);S.p[p.id]=(S.p[p.id]||[]).filter(q=>q.i!==i);save();const n=E;shut();to(p,.01);setTimeout(()=>{p.kids=null;ask()},80);NODES.delete(n.id);return}save();apply(E);shut()};
$('eF').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,1100/Math.max(m.width,m.height)),b=document.createElement('canvas');b.width=m.width*k;b.height=m.height*k;b.getContext('2d').drawImage(m,0,0,b.width,b.height);pic=b.toDataURL('image/jpeg',.82);$('eX').hidden=false;$('eM').textContent=t().ei+' ✓';URL.revokeObjectURL(u)};m.onerror=()=>$('eM').textContent=t().bad;m.src=u;e.target.value=''};
$('eC').onclick=async()=>{const o={w:{},p:S.p};for(const k in S.w){const{img,...q}=S.w[k];o.w[k]=img?{...q,img:'(صورة / picture)'}:q}try{await navigator.clipboard.writeText(JSON.stringify(o,null,1));$('eM').textContent=t().cpd}catch(e){$('eM').textContent=t().cpx}};
function words(){const d=document.documentElement;d.lang=lang;d.dir=li()?'ltr':'rtl';document.title=t().title;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t()[e.dataset.t]);for(const i of['lng','add','det'])$(i).textContent=t()[i];$('auto').textContent=auto?t().stop:t().auto;$('lng').lang=li()?'ar':'en';for(const i of['in','out'])$(i).setAttribute('aria-label',t()[i]);cv.setAttribute('aria-label',t().cv);$('hint').firstElementChild.textContent=t().hint;shown='';ask()}
$('lng').onclick=()=>{lang=li()?'ar':'en';try{localStorage.nlang=lang}catch(e){}words()};
function size(){const f=W&&V.r/fit();D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;if(f){V={x:W/2,y:H/2,r:Math.max(1,f)*fit()};settle()}else V={x:W/2,y:H/2,r:fit()};crisp=0;idle=performance.now();ask()}
const snap=self.claude?.hot;snap?.snapshot(()=>{const a=[];let n=focus();while(n.parent&&!/^\^/.test(n.id)&&n.id!=='0'){a.unshift(n.id);n=n.parent}return{a}});
addEventListener('resize',size);size();words();let back=null;try{back=JSON.parse(sessionStorage.npath||'null');sessionStorage.removeItem('npath')}catch(e){}
if(self.SHARED||back){let n=root;for(const id of back||SHARED.path){const k=kids(n).find(k=>k.id===id);if(!k)break;n=k}if(n!==root){cur=n;V={x:W/2,y:H/2,r:fit()};settle();ask()}}snap?.ready?.(d=>{let n=root;for(const id of d.a||[]){const k=kids(n).find(k=>k.id===id);if(!k)break;n=k}if(n!==root){cur=n;V={x:W/2,y:H/2,r:fit()};settle();ask()}});
requestAnimationFrame(frame);self.REDRAW=n=>{drop(n);crisp=0;idle=performance.now();ask()};self.BOARD={get S(){return S},save,kids,root,to,focus,addPt,info,say,get E(){return E},get lang(){return lang}};window.__b={root,kids,to,info,get cur(){return cur},set cur(n){cur=n;V={x:W/2,y:H/2,r:fit()};settle();crisp=1;ask()},get V(){return V},node,focus,up,settle};
}
