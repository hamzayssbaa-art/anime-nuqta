// صفحة فحص صوت النطق: افتح الموقع مع ?voices · speech check page: open the site with ?voices
(()=>{if(!new URLSearchParams(location.search).has('voices'))return;const SS=self.speechSynthesis;
 const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99;background:#111;color:#fff;font:15px/1.5 system-ui,sans-serif;padding:16px;overflow:auto;direction:rtl';document.body.append(d);
 const log=t=>{const p=document.createElement('div');p.textContent=t;d.append(p)};
 log('فحص صوت النطق · Speech check');if(!SS){log('هذا المتصفح لا يدعم النطق · no speechSynthesis');return}
 const b=document.createElement('button');b.textContent='جرّب: نون، قاف، طاها، نقطة';b.style.cssText='font-size:18px;padding:10px 14px;margin:8px 0;color:#111;background:#fff;border:0;border-radius:10px';d.append(b);
 const show=()=>{const v=SS.getVoices();log('عدد الأصوات · voices: '+v.length);v.filter(x=>/^ar/i.test(x.lang)).forEach(x=>log('عربي · ar: '+x.name+' | '+x.lang+' | local='+x.localService));if(v.length&&!v.some(x=>/^ar/i.test(x.lang)))log('لا يوجد صوت عربي · no Arabic voice')};
 show();SS.addEventListener&&SS.addEventListener('voiceschanged',()=>{log('— voiceschanged');show()});
 b.onclick=()=>{const v=SS.getVoices().filter(x=>/^ar/i.test(x.lang));log('صوت مختار · chosen: '+(v[0]?v[0].name+' '+v[0].lang:'لا شيء، أجرّب lang=ar-SA'));
  for(const s of['نون','قاف','طاها','نُقْطَة']){const u=new SpeechSynthesisUtterance(s);if(v[0])u.voice=v[0];u.lang=v[0]?String(v[0].lang).replace('_','-'):'ar-SA';u.rate=.8;
   u.onstart=()=>log('بدأ · start: '+s);u.onend=()=>log('انتهى · end: '+s);u.onerror=e=>log('خطأ · error: '+s+' '+(e.error||''));SS.speak(u)}};
})();
