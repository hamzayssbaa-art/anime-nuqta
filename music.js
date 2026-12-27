/* ---------- موسيقى هادئة للتدبر · calm background music ----------
   Gymnopédie No. 1 لإريك ساتي (1888)، عزف على الغيتار: Michael Laucke. ملكية عامة على Wikimedia Commons.
   لا يُحمَّل شيء قبل أن يلمس الزائر. زر الكتم في الأعلى، ويُحفظ اختياره في متصفحه.
   Nothing loads before the visitor taps. The mute button sits at the top, and the choice is kept in the browser. */
{
const T='https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Satie_Gymnopedie_No_1_performed_by_Michael_Laucke.flac/Satie_Gymnopedie_No_1_performed_by_Michael_Laucke.flac';
const SRC=[[T+'.mp3','audio/mpeg'],[T+'.ogg','audio/ogg']];
const PAGE='https://commons.wikimedia.org/wiki/File:Satie_Gymnopedie_No_1_performed_by_Michael_Laucke.flac';
const TX={ar:{on:'شغّل الموسيقى',off:'أوقف الموسيقى',credit:'الموسيقى: Gymnopédie No. 1 لإريك ساتي (1888)، عزف على الغيتار: مايكل لوكي. ملكية عامة، من Wikimedia Commons.',page:'صفحة الملف'},
 en:{on:'Play music',off:'Stop music',credit:'Music: Gymnopédie No. 1 by Erik Satie (1888), guitar performance by Michael Laucke. Public domain, from Wikimedia Commons.',page:'File page'}};
const L=()=>document.documentElement.lang==='en'?TX.en:TX.ar;
let a=null,want=0,held=0,fr=0;
const off=()=>{try{return localStorage.nmusic==='off'}catch(e){return false}};
const keep=v=>{try{localStorage.nmusic=v}catch(e){}};
const aud=()=>{if(a)return a;a=document.createElement('audio');a.loop=true;a.preload='none';a.volume=0;
 for(const[s,t]of SRC){const q=document.createElement('source');q.src=s;q.type=t;a.append(q)}document.body.append(a);return a}
const fade=(to,ms=1600)=>{const x=aud(),from=x.volume,t0=performance.now();cancelAnimationFrame(fr);const st=n=>{const k=Math.min(1,(n-t0)/ms);x.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)fr=requestAnimationFrame(st);else if(to===0)x.pause()};fr=requestAnimationFrame(st)}
const play=()=>{want=1;const x=aud();const p=x.play();if(p&&p.catch)p.catch(()=>{want=0;ui()});fade(.45);ui()}
const stop=()=>{want=0;if(a)fade(0,500);ui()}
const ui=()=>{const b=document.getElementById('mus');if(!b)return;const t=L();b.textContent='♪';b.setAttribute('aria-pressed',String(!!want));b.setAttribute('aria-label',want?t.off:t.on);b.title=want?t.off:t.on;b.classList.toggle('on',!!want)}
// تبدأ مع لمسة الزائر للنقطة أو لزر التخطي، إلا إن أوقفها من قبل · starts with the visitor's tap on the dot or Skip, unless they turned it off before
// quiet: تبدأ مكتومة في لحظة اللمس (يشترطها الهاتف)، ثم reveal بعد نطق الحروف · starts muted on the tap (phones require it), then reveal after the letters are spoken
self.MUSIC={off,start(quiet){if(off())return;if(!quiet){play();return}want=1;const x=aud();x.muted=true;x.volume=0;const p=x.play();if(p&&p.catch)p.catch(()=>{});ui()},
 reveal(){if(!want||!a)return;a.muted=false;if(a.paused)a.play().catch(()=>{});fade(.45)},toggle(){if(want){stop();keep('off')}else{keep('on');play()}},
 hold(){if(want&&a){held=1;fade(0,400)}},resume(){if(held){held=0;want=1;aud().play().catch(()=>{});fade(.45,1200)}},credit(){const t=L();return[t.credit,t.page,PAGE]},ui};
addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('mus');if(b)b.onclick=()=>MUSIC.toggle();ui();
 const l=document.getElementById('lng');if(l)l.addEventListener('click',()=>setTimeout(ui,0))});
document.addEventListener('visibilitychange',()=>{if(!a||!want)return;if(document.hidden)a.pause();else a.play().catch(()=>{})});
}
