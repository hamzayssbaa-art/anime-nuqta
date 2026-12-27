// شاشة البداية: صفحة سوداء، قلم يرسم نقطة بيضاء، ثم «ماذا ترى؟»، ثم الحروف ن ق ط ة، ولمسة النقطة تفجّر العالم.
// Opening: a black page, a pen draws a white dot, "What do you see?", the letters of نقطة, and a tap bursts the world open.
(()=>{const box=document.getElementById('intro');if(!box)return;
 const q=new URLSearchParams(location.search);let skip0=0;try{skip0=sessionStorage.nskip;sessionStorage.removeItem('nskip')}catch(e){}if(q.has('nointro')||skip0){box.remove();return}
 // بالعربية دائمًا، وتحتها سطر إنجليزي صغير · always Arabic, with a small English line under it
 const ar=true,cv=box.querySelector('canvas'),x=cv.getContext('2d'),skip=box.querySelector('button');
 const TX={q:'ماذا ترى؟',qe:'What do you see?',L:['ن','ق','طه'],w:'نقطه',we:'A point',tap:'المس النقطة',tape:'Touch the dot',skip:'تخطَّ · Skip',font:'"Noto Naskh Arabic","Amiri","Geeza Pro","Segoe UI",serif',fe:'Georgia,"Times New Roman",serif'};
 skip.textContent=TX.skip;box.setAttribute('aria-label',TX.q+' · '+TX.qe);
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,K=calm?.35:1;
 let W,H,D,cx0,cy0,R0;const fit=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px';cx0=W/2;cy0=H*.4;R0=Math.max(10,Math.min(W,H)*.045)};fit();addEventListener('resize',fit);
 // مسار القلم: حلزون يملأ النقطة · the pen's path: a spiral that fills the dot
 const path=[];for(let a=0;a<TAU*4.2;a+=.08){const r=R0*.69*(1-a/(TAU*4.2));path.push([Math.cos(a-1.2)*r,Math.sin(a-1.2)*r])}
 const T0=performance.now(),t1=600*K,t2=t1+1500*K,t3=t2+500*K,t4=t3+900*K,dl=420*K,t5=t4+TX.L.length*dl+300*K,t6=t5+700*K,t7=t6+500*K;
 let burst=0,done=0;const sparks=[];
 const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
 function pen(px,py){// قلم حبر بسيط مرسوم هنا · a simple pen drawn here
  x.save();x.translate(px,py);x.rotate(-.75);const s=R0*.9;x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=1.5;
  x.beginPath();x.moveTo(0,0);x.lineTo(-s*.35,-s*1.1);x.lineTo(-s*.35,-s*4.2);x.lineTo(s*.35,-s*4.2);x.lineTo(s*.35,-s*1.1);x.closePath();x.fill();
  x.beginPath();x.moveTo(0,-s*.25);x.lineTo(0,-s*1);x.stroke();x.fillStyle='#000';x.beginPath();x.arc(0,-s*1.05,s*.09,0,TAU);x.fill();
  x.fillStyle='#d8d8d8';x.fillRect(-s*.38,-s*2.4,s*.76,s*.35);x.restore()}
 const FZ=q.has('introat')?+q.get('introat'):null;// للاختبار فقط: تجميد اللحظة · test only: freeze a moment
 function frame(now){if(done)return;const t=FZ!=null?FZ:now-T0;x.setTransform(D,0,0,D,0,0);
  if(burst){const b=Math.min(1,Math.max(0,(now-burst)/(calm?350:900))),e=ease(b);x.fillStyle='#000';x.fillRect(0,0,W,H);
   const big=Math.hypot(W,H)*e+R0;x.fillStyle='#fff';x.beginPath();x.arc(cx0,cy0,big,0,TAU);x.fill();
   for(const p of sparks){const d=p.v*e*Math.hypot(W,H)*.6;x.globalAlpha=Math.max(0,1-b);x.fillStyle=p.k;x.beginPath();x.arc(cx0+Math.cos(p.a)*d,cy0+Math.sin(p.a)*d,Math.max(.1,p.r*(1-b*.5)),0,TAU);x.fill()}x.globalAlpha=1;
   box.style.opacity=String(Math.max(0,1-Math.max(0,b-.55)/.45));if(b>=1){end();return}requestAnimationFrame(frame);return}
  x.fillStyle='#000';x.fillRect(0,0,W,H);
  // النقطة ترسمها الريشة · the dot as the pen draws it
  const k=Math.floor(path.length*Math.min(1,Math.max(0,(t-t1)/(t2-t1))));x.strokeStyle='#fff';x.lineCap=x.lineJoin='round';x.lineWidth=R0*.62;
  if(k>1){x.beginPath();x.moveTo(cx0+path[0][0],cy0+path[0][1]);for(let i=1;i<k;i++)x.lineTo(cx0+path[i][0],cy0+path[i][1]);x.stroke()}
  if(t>t2){x.fillStyle='#fff';x.beginPath();x.arc(cx0,cy0,R0,0,TAU);x.fill()}
  if(t>t1-200&&t<t3){const p=path[Math.max(0,Math.min(path.length-1,k-1))],a=t<t2?1:1-ease((t-t2)/(t3-t2)),lift=t>t2?ease((t-t2)/(t3-t2))*R0*3:0;x.globalAlpha=a;pen(cx0+p[0]+lift,cy0+p[1]-lift);x.globalAlpha=1}
  // السؤال · the question
  const fs=Math.min(W*.075,40);x.textAlign='center';x.textBaseline='middle';x.direction=ar?'rtl':'ltr';
  if(t>t3){const k=ease((t-t3)/600);x.globalAlpha=k;x.fillStyle='#fff';x.font='600 '+fs+'px '+TX.font;x.fillText(TX.q,cx0,cy0+R0*3.4);
   x.direction='ltr';x.globalAlpha=k*.6;x.font='400 '+fs*.42+'px '+TX.fe;x.fillText(TX.qe,cx0,cy0+R0*3.4+fs*.72);x.direction='rtl';x.globalAlpha=1}
  // الحروف واحدًا واحدًا، ثم تلتحم كلمة · letters one by one, then they join into a word
  const ly=cy0+R0*3.4+fs*2.3,gap=fs*1.25,n=TX.L.length;
  if(t>t4&&t<t6){const m=t>t5?ease((t-t5)/(t6-t5)):0;x.font='700 '+fs*1.2+'px '+TX.font;
   for(let i=0;i<n;i++){const tt=t-t4-i*dl;if(tt<0)continue;const ws=TX.L.map(c=>x.measureText(c).width),sp=fs*.55,tot=ws.reduce((u,v)=>u+v,0)+sp*(n-1);let bef=0;for(let j=0;j<i;j++)bef+=ws[j]+sp;const off=(tot/2-bef-ws[i]/2)*(ar?1:-1)*(1-m);x.globalAlpha=Math.min(1,tt/300)*(1-m);x.fillStyle=i===n-1?'#ffd36b':'#fff';x.fillText(TX.L[i],cx0+off,ly+(1-ease(tt/300))*fs*.4)}x.globalAlpha=1}
  if(t>t5){const m=ease((t-t5)/(t6-t5));x.globalAlpha=m;x.fillStyle='#fff';x.font='700 '+fs*1.5+'px '+TX.font;x.fillText(TX.w+"!",cx0,ly);
   x.direction='ltr';x.globalAlpha=m*.6;x.font='400 '+fs*.42+'px '+TX.fe;x.fillText(TX.we,cx0,ly+fs*.95);x.direction='rtl';x.globalAlpha=1}
  // دعوة للمس · an invitation to touch
  if(t>t7){const p=((t-t7)%1600)/1600;x.strokeStyle='rgba(255,255,255,'+(1-p)*.8+')';x.lineWidth=2;x.beginPath();x.arc(cx0,cy0,R0*(1.3+p*2.2),0,TAU);x.stroke();
   x.globalAlpha=Math.min(1,(t-t7)/500)*.85;x.fillStyle='#fff';x.font='400 '+fs*.5+'px '+TX.font;x.fillText(TX.tap,cx0,cy0-R0*3.6);x.direction='ltr';x.globalAlpha*=.7;x.font='400 '+fs*.36+'px '+TX.fe;x.fillText(TX.tape,cx0,cy0-R0*3.6+fs*.55);x.direction='rtl';x.globalAlpha=1}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
 function go(){if(burst)return;burst=performance.now();skip.hidden=true;self.MUSIC&&MUSIC.start();const C=['#e8335d','#1f8fe0','#f5a800','#12a67c','#8a4be0','#ff6b35','#ffffff'];
  for(let i=0;i<(calm?0:90);i++)sparks.push({a:Math.random()*TAU,v:.2+Math.random()*.9,r:2+Math.random()*R0*.35,k:C[i%C.length]})}
 function end(){done=1;box.remove();removeEventListener('keydown',key,true);document.getElementById('cv')?.focus?.({preventScroll:true})}
 const near=e=>Math.hypot(e.clientX-cx0,e.clientY-cy0)<Math.max(R0*3,44);
 box.addEventListener('pointerup',e=>{if(e.target===skip)return;if(performance.now()-T0>t2&&near(e))go()});
 skip.onclick=()=>{burst=performance.now()-(calm?350:900)*.55;skip.hidden=true;self.MUSIC&&MUSIC.start()};
 const key=e=>{e.stopPropagation();if((e.key==='Enter'||e.key===' ')&&performance.now()-T0>t2){e.preventDefault();go()}if(e.key==='Escape')skip.onclick()};addEventListener('keydown',key,true);
})();
