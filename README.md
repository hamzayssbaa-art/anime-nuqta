# نقطة الأنمي · Anime Point

لوحة زووم لا تنتهي: كل دائرة تكبر حتى تصير عالمًا، وداخلها دوائر أخرى، وبعد كل سبعة مستويات تعود اللوحة بوجه جديد. دائرة «عوالم الأنمي» تدخلك إلى تسعة أعمال حقيقية: المقطع الدعائي الرسمي، والقصة، والشخصيات، والفكرة، وأين تشاهده. ودائرة «الجذور» تعرض لفائف Chōjū-giga وHokusai Manga وLittle Nemo بصورها الأصلية في الملكية العامة.

An endless zoom board: every circle grows into a world with more circles inside, and every seven levels the white board returns with a new face. The “Anime worlds” circle leads into nine real works: the official trailer, the story, the characters, the idea, and where to watch. The “Roots” circle shows the Chōjū-giga scrolls, Hokusai Manga and Little Nemo in their original public-domain images.

موقع معجبين غير رسمي، وكل الأعمال ملك لأصحابها. · Unofficial fan site. All works belong to their owners.

## التشغيل · Run

افتح `index.html` في متصفح حديث. لا بناء ولا خادم. · Open `index.html` in a modern browser. Nothing to build, no server.
`?lang=ar` / `?lang=en` · `?nointro` يتخطى شاشة البداية · skips the opening screen

## الملفات · Files

| File | |
|---|---|
| `index.html` | الصفحة والتصميم · page and styles |
| `board.js` | الزووم والتنسيق، منسوخ من لوحة النقطة · zoom and layout, copied from the Point Board (Nuqta, branch `zoom-board`) |
| `scenes.js` | المشاهد المرسومة الأصلية · the original drawn scenes |
| `anime.js` | بيانات العوالم التسعة وقسم الجذور ومشاهد الجو والنوافذ · data for the nine worlds and the roots section, mood scenes, panels |
| `make.js` | القسم 3: اصنع عالمك، والشخصية، ورابط المشاركة · section 3: make your world, the character, the share link |
| `intro.js` | شاشة البداية بالعربية دائمًا: صفحة سوداء ونقطة وسؤال، ثم ن ق طه ثم «نقطه». عند لمس النقطة تُنطق الحروف بصوت الجهاز العربي إن وُجد · the opening screen, always in Arabic; on the tap the letters are spoken by the device's own Arabic voice, if it has one |
| `music.js` | موسيقى هادئة (ساتي، ملكية عامة) تبدأ بعد لمسة الزائر، وزر الكتم · calm music (Satie, public domain) that starts after the visitor's tap, and the mute button |
| `SOURCES.md` | مصادر كل حقيقة ومقطع · sources for every fact and video |

## اصنع عالمك · Make your world

دائرة «اصنع عالمك» في اللوحة الأولى: يضيف الزائر دائرة، ويختار مشهدها ولونها واسمها وقصتها، ويبني شخصية من أجزاء أصلية (شعر، معطف، وشاح، سلاح، قوة). صورته الخاصة تبقى في متصفحه (localStorage) ولا تُرفع. زر «شارك عالمي» يصنع رابطًا ينتهي بـ`#w=` يحمل النصوص والتصميم دون الصور، ولا يحتاج خادمًا. من يفتح الرابط يرى العالم ولا يُحفظ شيء في متصفحه.

The “Make your world” circle on the first board: visitors add a circle, choose its scene, colour, name and story, and build a character from original parts (hair, coat, scarf, weapon, power). Their own picture stays in their browser (localStorage) and is never uploaded. “Share my world” makes a link ending in `#w=` with the text and design, never pictures, and needs no server. Whoever opens the link sees the world, and nothing is saved in their browser.

## القواعد · Rules

- لا صور ولا لقطات ولا ملصقات ولا شعارات ولا موسيقى من أي أنمي، ولا رسم شبيه لشخصياته. · No images, stills, posters, logos or music from any anime, and no look-alike drawings.
- المقاطع من قنوات الاستوديو أو الناشر أو المنصة المرخصة فقط، ولا تُحمَّل إلا بعد اللمس. · Trailers come only from the studio, publisher or licensed platform channel, and load only after a tap.
