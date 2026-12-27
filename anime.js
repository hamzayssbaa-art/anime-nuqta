// نقطة الأنمي: بيانات العوالم، ومشاهد الجو الأصلية، والنوافذ
// Anime Point: world data, original mood scenes, and panels.
// القاعدة: لا صور ولا شعارات ولا شخصيات من أي عمل. الخلفيات جو عام فقط، والنصوص بكلماتنا.
// Rule: no images, logos or characters from any work. Backgrounds are mood only; text is our own words.
{
/* ---------- البيانات · data ----------
   كل حقيقة هنا تحققنا منها في 2026-12-27، والمصادر في SOURCES.md.
   Every fact here was checked on 2026-12-27; sources are listed in SOURCES.md. */
const A=[
{id:'dn',scene:'nightdesk',
 name:['مذكرة الموت','Death Note'],
 genre:['غموض وإثارة نفسية','Psychological thriller'],
 line:['دفتر يقتل من يُكتب اسمه فيه، وعقلان يتطاردان في الظل.','A notebook that kills whoever is named in it, and two minds hunting each other in the dark.'],
 credit:['مذكرة الموت: قصة تسوغومي أوبا ورسم تاكيشي أوباتا، نشر Shueisha، والأنمي من استوديو Madhouse','Death Note: story by Tsugumi Ohba, art by Takeshi Obata (Shueisha); anime by Madhouse'],
 video:{id:'NlJZ-YgAt-c',ch:'Crunchyroll',title:'Death Note | OFFICIAL TRAILER'},
 story:[['يعثر ليت ياغامي، طالب متفوق في طوكيو، على دفتر أسود سقط من عالم آخر، ومن يُكتب اسمه فيه يموت.',
   'يقرر أن يصنع به عالمًا بلا مجرمين، فيبدأ الناس يتحدثون عن عدالة خفية يسمونها «كيرا».',
   'وحين يظهر محقق غامض لا يعرف أحد وجهه، تصير القصة مباراة بين عقلين، كل واحد منهما يحاول أن يرى أوراق الآخر قبل أن يُكشف.'],
  ['Light Yagami, a top student in Tokyo, finds a black notebook dropped from another world: anyone whose name is written in it dies.',
   'He decides to use it to build a world without criminals, and people begin to whisper about a hidden justice they call “Kira”.',
   'When a mysterious detective whom nobody has seen steps in, the story becomes a match between two minds, each trying to read the other’s cards before being found out.']],
 chars:[
  ['ليت ياغامي','Light Yagami','طالب متفوق يجد الدفتر ويقرر أن يطهّر العالم به.','A brilliant student who finds the notebook and decides to cleanse the world with it.','هل تبرر النتيجةُ الطريقَ إليها؟','Does the result justify the road to it?'],
  ['إل','L','أشهر محقق في العالم، يعمل من خلف شاشة ويطارد «كيرا».','The world’s greatest detective, who works from behind a screen and hunts “Kira”.','كيف تمسك بقاتل لا يلمس ضحاياه؟','How do you catch a killer who never touches his victims?'],
  ['ريوك','Ryuk','إله موت ملّ عالمه، فأسقط الدفتر بين البشر ليتسلى.','A death god bored with his own realm, who drops the notebook among humans for fun.','ماذا يحدث حين تتفرج على البشر كأنهم لعبة؟','What happens when you watch humans as if they were a game?'],
  ['ميسا أمان','Misa Amane','شابة تُعجب بكيرا وتبحث عنه بكل قلبها.','A young woman who admires Kira and searches for him with all her heart.','ماذا تعطي لمن تحب إن طلب منك كل شيء؟','What do you give the one you love if they ask for everything?'],
  ['سويتشيرو ياغامي','Soichiro Yagami','والد ليت، وضابط شرطة يقود التحقيق في قضية كيرا.','Light’s father, a police chief leading the Kira investigation.','كيف يبقى القانون قانونًا أمام قوة لا تُرى؟','How does the law stay the law before a power no one can see?']],
 idea:[['من يملك حق الحكم على الناس؟','لا تسأل القصة هل الجريمة شر، بل تسأل ماذا يحدث للإنسان حين يملك سلطة الموت دون رقيب. كل خطوة تضع العدالة والانتقام وجهًا لوجه، ثم تترك الحكم لك.'],
  ['Who has the right to judge people?','The story does not ask whether crime is evil. It asks what happens to a person who holds the power of death with no one watching. Every step puts justice and revenge face to face, then leaves the verdict to you.']],
 facts:[['أنمي تلفزيوني من 37 حلقة، عُرض من أكتوبر 2006 إلى يونيو 2007 على Nippon TV.','A 37-episode TV anime that aired from October 2006 to June 2007 on Nippon TV.'],
  ['المانغا الأصلية في مجلة Weekly Shōnen Jump من ديسمبر 2003 إلى مايو 2006.','The original manga ran in Weekly Shōnen Jump from December 2003 to May 2006.']],
 rating:['TV-14 في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-14 in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Apple TV','https://tv.apple.com/us/show/death-note/umc.cmc.5gedggwjieh0svzbxfsfvhiu1']]},
{id:'sl',scene:'gate',
 name:['سولو ليفلينغ','Solo Leveling'],
 genre:['فانتازيا وأكشن','Action fantasy'],
 line:['أضعف صياد في العالم يرى نافذة لا يراها غيره.','The world’s weakest hunter sees a window no one else can see.'],
 credit:['سولو ليفلينغ: رواية تشوغونغ، ورسم الويبتون لـ DUBU من Redice Studio، والأنمي من A-1 Pictures','Solo Leveling: novel by Chugong, webtoon art by DUBU (Redice Studio); anime by A-1 Pictures'],
 video:{id:'YvGSK8mIlt8',ch:'Crunchyroll',title:'Solo Leveling | OFFICIAL TRAILER'},
 story:[['في عالم تنفتح فيه بوابات تقود إلى زنازين مليئة بالوحوش، يعمل سونغ جين-وو صيّادًا في أدنى رتبة، يخاطر بحياته مقابل أجر قليل.',
   'بعد مهمة كاد يموت فيها، تظهر أمامه نافذة غامضة لا يراها أحد سواه، تكلّفه بمهام يومية وتعده بأن يقوى.',
   'وكلما صعد مستوى، كبر السؤال معه: من وضع هذا النظام، ولماذا اختاره هو؟'],
  ['In a world where gates open onto dungeons full of monsters, Sung Jin-woo works as a hunter of the lowest rank, risking his life for little pay.',
   'After a mission that nearly kills him, a strange window appears that only he can see. It gives him daily quests and promises that he will grow stronger.',
   'With every level he climbs, the question grows with him: who built this system, and why did it choose him?']],
 chars:[
  ['سونغ جين-وو','Sung Jin-woo','أضعف الصيادين رتبةً، ينال قدرة غريبة على الارتقاء وحده.','The lowest-ranked hunter, who gains a strange power to level up on his own.','هل تغيّر القوة من تكون، أم تكشف من كنت؟','Does power change who you are, or reveal who you were?'],
  ['يو جين-هو','Yoo Jin-ho','صياد مبتدئ من عائلة ثرية، يصير حليفًا لجين-وو.','A first-time hunter from a wealthy family who becomes Jin-woo’s ally.','ماذا يعني أن تبقى وفيًا لمن لم يعد يحتاجك؟','What does it mean to stay loyal to someone who no longer needs you?'],
  ['لي جو-هي','Lee Joo-hee','معالِجة وصديقة لجين-وو، تحمل أثر الزنزانة التي كادت تقتلهما.','A healer and Jin-woo’s friend, who carries the mark of the dungeon that nearly killed them.','هل تعود إلى المكان الذي أخافك أكثر من أي شيء؟','Do you return to the place that frightened you most?'],
  ['سونغ تشي-يول','Song Chi-yul','صياد مخضرم يقود الفريق داخل الزنزانة المزدوجة.','A veteran hunter who leads the party inside the double dungeon.','ما مسؤولية من يقود الآخرين إلى الخطر؟','What does someone owe the people they lead into danger?']],
 idea:[['هل القوة ثمرة جهدك، أم هدية من خارجك؟','جين-وو يتدرب كل يوم، لكن ما يرفعه نظامٌ لم يختره. القصة تسأل: إن كانت قوتك ممنوحة، فمن يملك قرارك؟ وهل يبقى جهدك لك؟'],
  ['Is power the fruit of your effort, or a gift from outside you?','Jin-woo trains every day, yet what lifts him is a system he never chose. The story asks: if your strength was given to you, who owns your choices, and is your effort still yours?']],
 facts:[['الموسم الأول 12 حلقة، من يناير إلى مارس 2024. والموسم الثاني «Arise from the Shadow» من يناير إلى مارس 2025.','Season 1 has 12 episodes, January to March 2024. Season 2, “Arise from the Shadow”, ran January to March 2025.'],
  ['الأصل رواية ويب كورية لتشوغونغ على KakaoPage (2016 إلى 2018)، ثم ويبتون (2018 إلى 2021).','It began as a Korean web novel by Chugong on KakaoPage (2016 to 2018), then a webtoon (2018 to 2021).']],
 rating:['TV-MA في الولايات المتحدة حسب Common Sense Media، و16 في صفحة Apple TV لبلد آخر. التصنيف يختلف من بلد لآخر.','TV-MA in the United States, per Common Sense Media, and 16 on an Apple TV listing for another country. Ratings differ by country.'],
 watch:[['Crunchyroll','https://www.crunchyroll.com/series/GDKHZEJ0K/solo-leveling']]},
{id:'nr',scene:'forestvillage',
 name:['ناروتو','Naruto'],
 genre:['مغامرة ونينجا','Ninja adventure'],
 line:['يتيم يتجنبه الجميع يقرر أن يصير أقوى نينجا في قريته.','An orphan everyone avoids decides to become his village’s greatest ninja.'],
 credit:['ناروتو: تأليف ورسم ماساشي كيشيموتو، نشر Shueisha، والأنمي من Studio Pierrot','Naruto: written and drawn by Masashi Kishimoto (Shueisha); anime by Studio Pierrot'],
 video:{id:'yeUpnIKt6k4',ch:'VIZ Media',title:'Official English Trailer | Naruto, Set 1 | VIZ'},
 story:[['في قرية نينجا مخبأة بين الأشجار، يكبر صبي يتيم اسمه ناروتو، يتجنبه الناس ولا يعرف لماذا.',
   'يقرر أن يصير «هوكاغي»، قائد القرية وأقوى نينجا فيها، ليجبر الجميع على أن يروه.',
   'ومع فريقه الجديد ومعلمه، يتعلم أن الطريق إلى الاعتراف يمر بالصداقة والصبر، لا بالقوة وحدها.'],
  ['In a ninja village hidden among the trees, an orphan boy named Naruto grows up avoided by everyone, without knowing why.',
   'He decides to become Hokage, the village’s leader and strongest ninja, so that everyone will have to see him.',
   'With his new team and his teacher, he learns that the road to being recognized runs through friendship and patience, not strength alone.']],
 chars:[
  ['ناروتو أوزوماكي','Naruto Uzumaki','نينجا يتيم صاخب يحلم بأن يصير هوكاغي.','A loud orphan ninja who dreams of becoming Hokage.','ماذا تفعل حين يرفضك الجميع؟','What do you do when everyone turns you away?'],
  ['ساسكي أوتشيها','Sasuke Uchiha','زميله ومنافسه في الفريق السابع، يحمل جرحًا قديمًا ويبحث عن القوة.','His teammate and rival on Team 7, who carries an old wound and seeks power.','هل تكفي القوة لشفاء جرح قديم؟','Is strength enough to heal an old wound?'],
  ['ساكورا هارونو','Sakura Haruno','عضوة في الفريق السابع، ذكية وتريد أن تثبت نفسها.','A member of Team 7, sharp and determined to prove herself.','ما الذي يجعلك قويًا حين لا تولد موهوبًا؟','What makes you strong when you are not born gifted?'],
  ['كاكاشي هاتاكي','Kakashi Hatake','معلم الفريق السابع، ونينجا من النخبة.','Team 7’s teacher, an elite ninja.','كيف تعلّم غيرك ألا يكرر أخطاءك؟','How do you teach others not to repeat your mistakes?'],
  ['إيروكا أومينو','Iruka Umino','معلم ناروتو في أكاديمية النينجا.','Naruto’s teacher at the ninja academy.','ماذا يعني أن ترى طفلًا لا يراه أحد؟','What does it mean to see a child nobody sees?']],
 idea:[['هل يحدد ماضيك من تكون؟','يولد ناروتو في مكان قرر فيه الآخرون من يكون قبل أن يتكلم. القصة تسأل: هل نستطيع أن نختار طريقًا غير الذي رسمه لنا الناس، وما الذي يحتاجه ذلك من الصبر والأصدقاء؟'],
  ['Does your past decide who you are?','Naruto is born in a place where others decided who he was before he could speak. The story asks whether we can choose a road other than the one people drew for us, and what that takes in patience and friends.']],
 facts:[['أنمي من 220 حلقة، عُرض من أكتوبر 2002 إلى فبراير 2007 على TV Tokyo، وتبعه «Naruto Shippuden».','A 220-episode anime that aired from October 2002 to February 2007 on TV Tokyo, followed by “Naruto Shippuden”.'],
  ['المانغا في مجلة Weekly Shōnen Jump من سبتمبر 1999 إلى نوفمبر 2014.','The manga ran in Weekly Shōnen Jump from September 1999 to November 2014.']],
 rating:['TV-PG في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-PG in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Crunchyroll','https://www.crunchyroll.com/series/GY9PJ5KWR/naruto'],['Apple TV','https://tv.apple.com/us/show/umc.cmc.3i5nwaw2x5ejk401dxbs92rbm'],[['الموقع الرسمي','Official site'],'https://naruto-official.com/en']]},
{id:'aot',scene:'fogcity',
 name:['هجوم العمالقة','Attack on Titan'],
 genre:['فانتازيا مظلمة','Dark fantasy'],
 line:['بشرٌ يعيشون خلف أسوار عالية، وفي يوم عادي يُكسر السور.','People live behind tall walls, and on an ordinary day the wall breaks.'],
 credit:['هجوم العمالقة: تأليف ورسم هاجيمي إيساياما، نشر Kodansha، والأنمي من Wit Studio وMAPPA','Attack on Titan: written and drawn by Hajime Isayama (Kodansha); anime by Wit Studio and MAPPA'],
 video:{id:'KKzmOh4SuBc',ch:'Attack on Titan Official',title:'Attack on Titan Official Trailer'},
 story:[['منذ قرن تعيش البشرية خلف أسوار عالية، هربًا من عمالقة يلتهمون الناس.',
   'في يوم عادي يُكسر السور، ويخسر الفتى إرين بيته، فيقسم أن يقاتلهم ويلتحق بالجيش مع صديقيه.',
   'وكلما اقتربوا من الحقيقة، تبيّن أن ما وراء الأسوار أعقد بكثير مما قيل لهم.'],
  ['For a century, humanity has lived behind tall walls, hiding from giants who devour people.',
   'On an ordinary day the wall is breached, and young Eren loses his home. He swears to fight them and joins the army with his two friends.',
   'The closer they come to the truth, the clearer it becomes that what lies beyond the walls is far more complicated than they were told.']],
 chars:[
  ['إرين ييغر','Eren Yeager','فتى من شيغانشينا يقسم أن يمحو العمالقة بعد أن دمروا مدينته.','A boy from Shiganshina who vows to wipe out the Titans after they destroy his town.','ما الحرية، ومن يدفع ثمنها؟','What is freedom, and who pays for it?'],
  ['ميكاسا أكرمان','Mikasa Ackerman','صديقة طفولته، تلتحق بالجيش معه.','His childhood friend, who enlists in the army with him.','ماذا تفعل لتحمي آخر من بقي لك؟','What would you do to protect the last person you have left?'],
  ['أرمين أرليرت','Armin Arlert','صديقه الآخر منذ الطفولة، يلتحق بالجيش معهما.','His other childhood friend, who joins the army with them.','هل العقل سلاح حين يكون الجسد أضعف؟','Is the mind a weapon when the body is weaker?'],
  ['ليفاي أكرمان','Levi Ackerman','جندي يتولى قيادة إرين وأصدقائه في فرقة العمليات الخاصة.','A soldier who takes charge of Eren and his friends in the Special Operations Squad.','كيف تختار حين يكون كل خيار خسارة؟','How do you choose when every choice is a loss?']],
 idea:[['هل تستحق الحرية أي ثمن؟','الأسوار تحمي الناس وتسجنهم في الوقت نفسه. القصة تسأل: هل الأمان الذي يُشترى بالجهل أمان حقًا؟ وإلى أي حد يجوز أن تذهب لتكون حرًا؟'],
  ['Is freedom worth any price?','The walls protect the people and imprison them at the same time. The story asks whether safety bought with ignorance is real safety, and how far you may go to be free.']],
 facts:[['المانغا في مجلة Bessatsu Shōnen Magazine من سبتمبر 2009 إلى أبريل 2021.','The manga ran in Bessatsu Shōnen Magazine from September 2009 to April 2021.'],
  ['بدأ الأنمي في أبريل 2013، وبلغ 87 حلقة في أربعة مواسم انتهت في 2022، ثم حلقتان خاصتان في 2023.','The anime began in April 2013 and reached 87 episodes over four seasons ending in 2022, followed by two specials in 2023.']],
 rating:['TV-MA في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-MA in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Apple TV','https://tv.apple.com/us/show/attack-on-titan/umc.cmc.1o8bhtjzw43b5sxvfr1g2qc5']]},
{id:'op',scene:'opensea',
 name:['ون بيس','One Piece'],
 genre:['مغامرة بحرية','Sea adventure'],
 line:['شاب يريد أن يصير ملك القراصنة، وطاقم من الحالمين.','A young man who wants to be King of the Pirates, and a crew of dreamers.'],
 credit:['ون بيس: تأليف ورسم إيتشيرو أودا، نشر Shueisha، والأنمي من Toei Animation','One Piece: written and drawn by Eiichiro Oda (Shueisha); anime by Toei Animation'],
 video:{id:'1KMcoJBMWE4',ch:'Crunchyroll',title:'One Piece | We\u2019re Just Getting Started Trailer'},
 story:[['يأكل لوفي ثمرة غريبة فيصير جسده يتمدد كالمطاط، ويحلم بأن يصير ملك القراصنة ويجد الكنز الأسطوري «ون بيس».',
   'يبحر من جزيرة إلى جزيرة، ويجمع طاقمًا لكل واحد فيه حلم خاص.',
   'وفي كل جزيرة يجد ظلمًا يقف في وجهه، فيتعلم الطاقم أن الحرية لا تكتمل إلا إذا تشاركوها.'],
  ['Luffy eats a strange fruit that makes his body stretch like rubber, and he dreams of becoming King of the Pirates and finding the legendary treasure, the “One Piece”.',
   'He sails from island to island, gathering a crew in which every member has a dream of their own.',
   'On every island he meets an injustice and stands against it, and the crew learns that freedom is only whole when it is shared.']],
 chars:[
  ['مونكي دي. لوفي','Monkey D. Luffy','قائد الطاقم، جسده يتمدد كالمطاط، ويريد أن يصير ملك القراصنة.','The captain, whose body stretches like rubber, who wants to become King of the Pirates.','ماذا يعني أن تكون حرًا حقًا؟','What does it mean to be truly free?'],
  ['رورونوا زورو','Roronoa Zoro','مبارز وصائد جوائز سابق.','A swordsman and former bounty hunter.','إلى أين يأخذك الوفاء لوعد قديم؟','Where does loyalty to an old promise take you?'],
  ['نامي','Nami','ملاحة الطاقم، ولصّة تحب المال.','The crew’s navigator, a thief who loves money.','هل تستطيع أن تثق بالناس من جديد؟','Can you learn to trust people again?'],
  ['أوسوب','Usopp','قناص الطاقم، ويحب اختلاق الحكايات.','The crew’s sniper, who loves to make up stories.','هل يصير الخائف شجاعًا إذا صدّق حلمه؟','Can a frightened person become brave by believing in a dream?'],
  ['سانجي','Sanji','طباخ الطاقم، شهم مع الجميع.','The crew’s cook, gallant with everyone.','هل الطعام حق لكل جائع؟','Is food a right for everyone who is hungry?']],
 idea:[['من يملك أن يحلم؟','في عالم يحكمه الأقوياء، يصرّ لوفي على أن لكل إنسان حلمًا يستحق أن يُحمى. القصة تسأل: ما الحرية إن لم تكن حرية أن تحلم، ومن يحق له أن يمنعك؟'],
  ['Who gets to dream?','In a world ruled by the powerful, Luffy insists that every person has a dream worth protecting. The story asks what freedom is if not the freedom to dream, and who has the right to stop you.']],
 facts:[['المانغا في مجلة Weekly Shōnen Jump منذ يوليو 1997.','The manga has run in Weekly Shōnen Jump since July 1997.'],
  ['الأنمي من Toei Animation على Fuji TV منذ أكتوبر 1999.','The anime, by Toei Animation, has aired on Fuji TV since October 1999.']],
 rating:['TV-14 في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-14 in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Apple TV','https://tv.apple.com/us/show/one-piece/umc.cmc.2jf3h5bibsseewr9bh0rg5kcl']]},
{id:'dc',scene:'mysterystreet',
 name:['المحقق كونان','Detective Conan'],
 genre:['تحقيق وغموض','Detective mystery'],
 line:['محقق شاب يستيقظ في جسد طفل، ويحل القضايا متخفيًا.','A young detective wakes up in a child’s body and solves cases in disguise.'],
 credit:['المحقق كونان: تأليف ورسم غوشو أوياما، نشر Shogakukan، والأنمي من TMS Entertainment','Detective Conan (Case Closed): written and drawn by Gosho Aoyama (Shogakukan); anime by TMS Entertainment'],
 site:['الموقع الرسمي عند VIZ','VIZ official site','https://www.viz.com/case-closed'],
 story:[['شينيتشي كودو محقق شاب في الثانوية، يرى ما لا يراه غيره.',
   'في أحد الأيام يُجبر على تناول سم غامض، فيستيقظ وقد صار جسده جسد طفل.',
   'يخفي هويته باسم كونان إدوغاوا، ويحل القضايا من خلف الكواليس، بينما يبحث عمّن فعل به ذلك.'],
  ['Shinichi Kudo is a high school detective who sees what others miss.',
   'One day he is forced to take a mysterious poison, and he wakes up in the body of a child.',
   'He hides his identity under the name Conan Edogawa and solves cases from behind the scenes, while searching for the people who did this to him.']],
 chars:[
  ['شينيتشي كودو / كونان إدوغاوا','Shinichi Kudo / Conan Edogawa','محقق ثانوي صار في جسد طفل، ويحل القضايا متخفيًا.','A high school detective shrunk into a child’s body, who solves cases in disguise.','هل تبقى نفسك حين لا يعرفك أقرب الناس إليك؟','Are you still yourself when the people closest to you do not recognise you?'],
  ['ران موري','Ran Mori','صديقة طفولته، تعيش مع والدها ومع كونان.','His childhood friend, who lives with her father and with Conan.','كم تنتظر من غاب دون أن يشرح؟','How long do you wait for someone who left without explaining?'],
  ['كوغورو موري','Kogoro Mori','والد ران، محقق خاص ينال الفضل حين يحل كونان القضايا.','Ran’s father, a private detective who takes the credit when Conan solves the cases.','ماذا يحدث لمن ينال مجدًا ليس له؟','What happens to someone who receives glory that is not theirs?'],
  ['البروفيسور أغاسا','Professor Agasa','جار شينيتشي، مخترع يصنع أدوات كونان ويعرف سره.','Shinichi’s neighbour, an inventor who builds Conan’s gadgets and knows his secret.','كيف تحمل سر صديق وحدك؟','How do you carry a friend’s secret alone?']],
 idea:[['ما ثمن أن تعيش متخفيًا لتحمي من تحب؟','كونان يقترب من الحقيقة في كل قضية، لكنه يبتعد عن حياته هو. القصة تسأل: هل تستحق الحقيقة أن تخفي نفسك من أجلها؟'],
  ['What does it cost to live in disguise to protect the people you love?','Conan comes closer to the truth in every case, yet further from his own life. The story asks whether the truth is worth hiding yourself for.']],
 facts:[['المانغا في مجلة Weekly Shōnen Sunday منذ يناير 1994، ويعرفها قرّاء الإنجليزية باسم Case Closed.','The manga has run in Weekly Shōnen Sunday since January 1994, and is known in English as Case Closed.'],
  ['الأنمي من TMS Entertainment مع Yomiuri TV، منذ 8 يناير 1996.','The anime, by TMS Entertainment with Yomiuri TV, has aired since 8 January 1996.']],
 rating:['15 في صفحة Apple TV لأيرلندا. لم أجد تصنيفًا أمريكيًا موثقًا. التصنيف يختلف من بلد لآخر.','15 on the Apple TV listing for Ireland. I found no verified US rating. Ratings differ by country.'],
 watch:[['VIZ','https://www.viz.com/case-closed'],['Apple TV','https://tv.apple.com/ie/show/case-closed-detective-conan/umc.cmc.o4e5fbtkmgjivlpghedf8a6x']]},
{id:'ct',scene:'stadium',
 name:['كابتن تسوباسا (الكابتن ماجد)','Captain Tsubasa'],
 genre:['رياضة','Sports'],
 line:['طفل يحلم بكأس العالم، والكرة صديقته الأولى.','A boy dreams of the World Cup, and the ball is his first friend.'],
 credit:['كابتن تسوباسا: تأليف ورسم يوئيتشي تاكاهاشي، نشر Shueisha، وأنمي 1983 من Tsuchida Production، وأنمي 2018 من David Production','Captain Tsubasa: written and drawn by Yoichi Takahashi (Shueisha); anime by Tsuchida Production (1983) and David Production (2018)'],
 site:['الموقع الرسمي','Official site','https://captain-tsubasa.world/en'],
 story:[['تسوباسا أوزورا طفل في الحادية عشرة يحب الكرة أكثر من أي شيء، ويحلم بأن يفوز باليابان بكأس العالم.',
   'ينتقل إلى مدينة جديدة، فيلتقي بحارس مرمى موهوب يتحداه، وبمدرب برازيلي يرى فيه شيئًا نادرًا.',
   'ومن مباراة إلى مباراة، يتعلم أن الفريق ليس لاعبًا واحدًا، وأن المنافس قد يصير صديقًا.'],
  ['Tsubasa Ozora is an eleven-year-old who loves football more than anything and dreams of winning the World Cup for Japan.',
   'He moves to a new town, where he meets a gifted goalkeeper who challenges him, and a Brazilian coach who sees something rare in him.',
   'Match after match, he learns that a team is not one player, and that a rival can become a friend.']],
 chars:[
  ['تسوباسا أوزورا (ماجد كامل في الدبلجة العربية)','Tsubasa Ozora','طفل في الحادية عشرة يحلم بالفوز بكأس العالم لليابان.','An eleven-year-old who dreams of winning the World Cup for Japan.','ماذا تعطي لحلم يكبر معك؟','What do you give to a dream that grows with you?'],
  ['غينزو واكاباياشي','Genzo Wakabayashi','حارس مرمى موهوب جدًا، يتحداه تسوباسا في بداية القصة.','A gifted goalkeeper whom Tsubasa challenges early in the story.','هل تحب منافسك لأنه يجعلك أفضل؟','Do you love your rival because they make you better?'],
  ['كوجيرو هيوغا','Kojiro Hyuga','لاعب ماهر من أكاديمية توهو.','A skilled player from Toho Academy.','هل يأتي الفوز من الغضب أم من الفرح؟','Does winning come from anger or from joy?'],
  ['تارو ميساكي','Taro Misaki','أعز أصدقاء تسوباسا وزميله في فريق نانكاتسو.','Tsubasa’s best friend and teammate at Nankatsu.','ماذا يعني أن تجد شريكك في الملعب؟','What does it mean to find your partner on the pitch?'],
  ['روبرتو هونغو','Roberto Hongo','نجم برازيلي وصديق والد تسوباسا، يصير مرشده ومدربه.','A Brazilian star and friend of Tsubasa’s father, who becomes his mentor and coach.','كيف تعلّم غيرك حلمًا لم تكمله أنت؟','How do you teach someone a dream you could not finish yourself?']],
 idea:[['هل الموهبة تكفي؟','تسوباسا موهوب، لكن القصة لا تمدح الموهبة وحدها. تسأل عن الصبر، وعن الفريق، وعن المنافس الذي يدفعك إلى الأمام: من يصنع البطل حقًا؟'],
  ['Is talent enough?','Tsubasa is gifted, but the story does not praise talent alone. It asks about patience, about the team, and about the rival who pushes you forward: who really makes a champion?']],
 facts:[['المانغا في مجلة Weekly Shōnen Jump من مارس 1981 إلى مايو 1988.','The manga ran in Weekly Shōnen Jump from March 1981 to May 1988.'],
  ['أول أنمي من Tsuchida Production عُرض على TV Tokyo من أكتوبر 1983 إلى مارس 1986 في 128 حلقة، وأنمي 2018 من David Production عُرض من أبريل 2018 إلى أبريل 2019.','The first anime, by Tsuchida Production, aired on TV Tokyo from October 1983 to March 1986 in 128 episodes; the 2018 series by David Production aired from April 2018 to April 2019.']],
 rating:['TV-14 لنسخة 2018 في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-14 for the 2018 series in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Apple TV','https://tv.apple.com/us/show/captain-tsubasa/umc.cmc.325ab7yststhplpq6hf0bj7wj'],['VIZ','https://www.viz.com/captain-tsubasa'],[['الموقع الرسمي','Official site'],'https://captain-tsubasa.world/en']]},
{id:'hxh',scene:'wildpath',
 name:['هنتر × هنتر','Hunter x Hunter'],
 genre:['مغامرة','Adventure'],
 line:['فتى يخرج إلى العالم ليجد أباه الغائب.','A boy sets out into the world to find his absent father.'],
 credit:['هنتر × هنتر: تأليف ورسم يوشيهيرو توغاشي، نشر Shueisha، وأنمي 2011 من Madhouse','Hunter x Hunter: written and drawn by Yoshihiro Togashi (Shueisha); 2011 anime by Madhouse'],
 video:{id:'d6kBeJjTGnY',ch:'VIZ Media',title:'Hunter X Hunter Set 1- Official Extended Trailer'},
 story:[['يعيش غون على جزيرة صغيرة، ويعرف أن والده الغائب «صياد» شهير، أي مغامر محترف يجوب العالم.',
   'يقرر أن يجتاز امتحان الصيادين القاسي ليجده، فيلتقي في الطريق بأصدقاء لكل منهم سببه.',
   'وكلما تقدّم، اكتشف أن العالم أوسع وأخطر مما ظن، وأن القوة لا تعني الخير دائمًا.'],
  ['Gon lives on a small island and learns that his absent father is a famous Hunter, a professional adventurer who roams the world.',
   'He decides to pass the brutal Hunter Exam to find him, and on the way he meets friends who each have their own reason.',
   'The further he goes, the more he finds the world is wider and more dangerous than he thought, and that strength does not always mean goodness.']],
 chars:[
  ['غون فريكس','Gon Freecss','فتى من جزيرة الحوت يريد أن يصير صيادًا ليجد والده.','A boy from Whale Island who becomes a Hunter to find his father.','ماذا تبحث عنه حين تبحث عن أب اختار الرحيل؟','What are you looking for when you look for a father who chose to leave?'],
  ['كيلوا زولديك','Killua Zoldyck','قاتل سابق من عائلة زولديك، يصير صديق غون.','A former assassin of the Zoldyck family who becomes Gon’s friend.','هل تستطيع أن تختار من تكون، غير ما رُبيت عليه؟','Can you choose who you are, apart from how you were raised?'],
  ['كورابيكا','Kurapika','آخر من بقي من عشيرة كورتا، يسعى إلى الانتقام.','The last survivor of the Kurta clan, seeking revenge.','هل يشفي الانتقام الجرح؟','Does revenge heal the wound?'],
  ['ليوريو','Leorio Paradinight','طامح لأن يصير طبيبًا، ويريد مكاسب الصيادين.','An aspiring doctor who wants the rewards that come with being a Hunter.','هل المال غاية أم وسيلة؟','Is money an end or a means?']],
 idea:[['ما الفرق بين القوة والخير؟','في هذا العالم يمكن للقوي أن يفعل ما يشاء. القصة تضع أمام أبطالها الصغار سؤالًا صعبًا: إن صرت قويًا، فما الذي يمنعك من أن تصير قاسيًا؟'],
  ['What is the difference between strength and goodness?','In this world the strong can do as they please. The story sets a hard question before its young heroes: if you become strong, what keeps you from becoming cruel?']],
 facts:[['المانغا في مجلة Weekly Shōnen Jump منذ مارس 1998.','The manga has run in Weekly Shōnen Jump since March 1998.'],
  ['أنمي 2011 من Madhouse، عُرض على Nippon TV من أكتوبر 2011 إلى سبتمبر 2014 في 148 حلقة.','The 2011 anime by Madhouse aired on Nippon TV from October 2011 to September 2014, in 148 episodes.']],
 rating:['TV-14 في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-14 in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Apple TV','https://tv.apple.com/us/show/hunter-x-hunter/umc.cmc.6iubybdmze8hzxhis7q2gzmk3']]},
{id:'ds',scene:'nightforest',
 name:['قاتل الشياطين','Demon Slayer'],
 genre:['فانتازيا تاريخية','Historical fantasy'],
 line:['أخٌ يحمل أخته في رحلة ليعيدها إنسانة.','A brother carries his sister on a journey to make her human again.'],
 credit:['قاتل الشياطين: تأليف ورسم كويوهارو غوتوغي، نشر Shueisha، والأنمي من ufotable','Demon Slayer: written and drawn by Koyoharu Gotouge (Shueisha); anime by ufotable'],
 video:{id:'VQGCKyvzIM4',ch:'Aniplex USA',title:'Demon Slayer: Kimetsu no Yaiba Trailer 1'},
 story:[['في اليابان في عصر تايشو، يعود الفتى الطيب تانجيرو إلى بيته فيجد عائلته قد قُتلت، وأخته نيزوكو تحولت إلى شيطان.',
   'يقرر أن يصير قاتل شياطين ليجد طريقًا يعيدها إنسانة.',
   'ويبدأ تدريبًا قاسيًا وهو يحمل أخته معه، ويتعلم أن الرحمة قد تكون قوة لا ضعفًا.'],
  ['In Taishō-era Japan, kind-hearted Tanjiro returns home to find his family killed and his sister Nezuko turned into a demon.',
   'He decides to become a demon slayer so that he can find a way to make her human again.',
   'He begins a harsh training while carrying his sister with him, and learns that mercy can be a strength, not a weakness.']],
 chars:[
  ['تانجيرو كامادو','Tanjiro Kamado','فتى طيب القلب صار قاتل شياطين بعد مقتل عائلته، ليساعد أخته.','A kind-hearted boy who becomes a demon slayer after his family is killed, to help his sister.','هل تبقى رحيمًا مع من آذاك؟','Can you stay merciful toward those who hurt you?'],
  ['نيزوكو كامادو','Nezuko Kamado','أخته الصغرى، تحولت إلى شيطان لكنها تحتفظ بشيء من مشاعرها البشرية.','His younger sister, turned into a demon but keeping some of her human feelings.','ما الذي يبقى منا حين نتغير؟','What remains of us when we change?'],
  ['زينيتسو أغاتسوما','Zenitsu Agatsuma','قاتل شياطين يرافق تانجيرو في مهماته.','A fellow demon slayer who joins Tanjiro’s missions.','هل الشجاعة أن لا تخاف، أم أن تمضي رغم الخوف؟','Is courage having no fear, or going on despite it?'],
  ['إينوسكي هاشيبيرا','Inosuke Hashibira','قاتل شياطين آخر ينضم إلى مجموعة تانجيرو.','Another demon slayer who joins Tanjiro’s group.','هل القوة وحدها تكفي لتعيش بين الناس؟','Is strength alone enough to live among people?'],
  ['غيو تومييوكا','Giyu Tomioka','هاشيرا الماء، يجد تانجيرو ونيزوكو ويرسل تانجيرو إلى التدريب.','The Water Hashira, who finds Tanjiro and Nezuko and sends Tanjiro to train.','متى تخالف القاعدة لتنقذ أحدًا؟','When do you break the rule to save someone?']],
 idea:[['هل الرحمة ضعف؟','تانجيرو يقاتل الشياطين، لكنه يحزن عليهم حين يرى ما كانوا عليه قبل أن يتغيروا. القصة تسأل: هل يمكن أن تحارب الشر دون أن تكره من وقع فيه؟'],
  ['Is mercy a weakness?','Tanjiro fights demons, yet grieves for them when he sees who they were before they changed. The story asks whether you can fight evil without hating those who fell into it.']],
 facts:[['المانغا في مجلة Weekly Shōnen Jump من فبراير 2016 إلى مايو 2020.','The manga ran in Weekly Shōnen Jump from February 2016 to May 2020.'],
  ['الأنمي من ufotable، بدأ في 6 أبريل 2019، وموسمه الأول 26 حلقة انتهت في سبتمبر 2019.','The anime, by ufotable, began on 6 April 2019; its first season ran 26 episodes, ending in September 2019.']],
 rating:['TV-14 في الولايات المتحدة حسب صفحة Apple TV. التصنيف يختلف من بلد لآخر.','TV-14 in the United States, per the Apple TV listing. Ratings differ by country.'],
 watch:[['Crunchyroll','https://www.crunchyroll.com/series/GY5P48XEY/demon-slayer-kimetsu-no-yaiba'],['Apple TV','https://tv.apple.com/us/show/demon-slayer-kimetsu-no-yaiba/umc.cmc.1lfa5s90fe9hsizlhvvkcpxiq']]}
];
self.ANIME=A;
/* ---------- القسم 2: جذور المانغا والكوميكس · roots of manga and comics ----------
   صور حقيقية في الملكية العامة من Wikimedia Commons، والمصدر تحت كل صورة. */
const CM='https://commons.wikimedia.org/wiki/File:',TH='https://thumb.wikimedia.org/wikipedia/commons/thumb/',UP='https://upload.wikimedia.org/wikipedia/commons/';
const PD=['ملكية عامة','Public domain'];
const ROOTS=[
{id:'choju',name:['لفائف الحيوانات المرحة','Frolicking Animals scrolls'],sub:['Chōjū-jinbutsu-giga','Chōjū-jinbutsu-giga'],
 by:['فنانون مجهولون، اليابان، القرنان الثاني عشر والثالث عشر','Unknown artists, Japan, 12th–13th century'],
 line:['أرانب وضفادع وقرود، وبشر أيضًا، ترسمها الفرشاة كأنها تتحرك.','Rabbits, frogs and monkeys, and people too, drawn by brush as if they were moving.'],
 text:[['أربع لفائف رُسمت بالحبر قبل نحو ثمانمئة عام، يملكها معبد كوزان-جي في كيوتو.','فيها حيوانات تتصرف كالبشر: تسبح وتتصارع وتلعب، وفي بعضها مشاهد لبشر، والمشهد يجري كلما فُردت اللفيفة.','لذلك يراها كثيرون من أقدم أجداد المانغا: صور متتابعة تحكي بلا كلمات تقريبًا.'],
  ['Four ink scrolls painted about eight hundred years ago, owned by Kōzan-ji temple in Kyoto.','In them, animals behave like people: they swim, wrestle and play. Some scenes show people too, and the scene runs on as the scroll is unrolled.','That is why many see them as one of the oldest ancestors of manga: pictures in sequence that tell a story with almost no words.']],
 credit:['لفائف Chōjū-jinbutsu-giga: فنانون مجهولون، القرنان الثاني عشر والثالث عشر، ملكية عامة','Chōjū-jinbutsu-giga: unknown artists, 12th–13th century, public domain'],
 imgs:[{u:TH+'2/25/Chouju_sumou.jpg/960px-Chouju_sumou.jpg',p:CM+'Chouju_sumou.jpg',cap:['ضفادع تصارع أرنبًا','Frogs wrestling a rabbit'],from:'Wikimedia Commons'},
  {u:UP+'4/47/Chouju_tugwar.jpg',p:CM+'Chouju_tugwar.jpg',cap:['من مشاهد البشر في اللفائف: رجال في لعبة شدّ','From the scrolls’ human scenes: men in a pulling game'],from:'Wikimedia Commons · suntory.com'},
  {u:UP+'9/9b/Chouju_swimming.jpg',p:CM+'Chouju_swimming.jpg',cap:['أرانب وقرود تسبح في النهر','Rabbits and monkeys swimming in a river'],from:'Wikimedia Commons · suntory.com'}]},
{id:'hokusai',name:['هوكوساي مانغا','Hokusai Manga'],sub:['Hokusai Manga','Hokusai Manga'],
 by:['كاتسوشيكا هوكوساي (1760–1849)','Katsushika Hokusai (1760–1849)'],
 line:['كراسات رسم مطبوعة، فيها كل شيء: ناس وحيوانات وأمواج.','Printed sketchbooks with everything in them: people, animals and waves.'],
 text:[['كراسات رسوم سريعة للفنان الياباني كاتسوشيكا هوكوساي، صدر أولها في 1814 وتتابعت مجلداتها حتى 1878.','فيها آلاف الرسوم: وجوه وحركات وحيوانات ونباتات وأشباح، رُسمت ليتعلم منها الرسامون.','وكلمة «مانغا» في عنوانها تعني هنا رسومًا عفوية، قبل أن تصير اسمًا لفن كامل.'],
  ['Quick-sketch books by the Japanese artist Katsushika Hokusai. The first appeared in 1814, and volumes kept coming until 1878.','They hold thousands of drawings: faces, movements, animals, plants and ghosts, made for artists to learn from.','The word “manga” in the title meant casual drawings here, long before it became the name of a whole art form.']],
 credit:['هوكوساي مانغا: كاتسوشيكا هوكوساي، 1814–1878، ملكية عامة','Hokusai Manga: Katsushika Hokusai, 1814–1878, public domain'],
 imgs:[{u:UP+'d/dd/Hokusai_manga_vol.8.jpg',p:CM+'Hokusai_manga_vol.8.jpg',cap:['صفحة من المجلد الثامن (1817)','A page from volume 8 (1817)'],from:'Wikimedia Commons'},
  {u:TH+'9/9d/Random_Sketches_by_Hokusai%2C_Volume_7_%285765903460%29.jpg/960px-Random_Sketches_by_Hokusai%2C_Volume_7_%285765903460%29.jpg',p:CM+'Random_Sketches_by_Hokusai,_Volume_7_(5765903460).jpg',cap:['غلاف المجلد السابع','The cover of volume 7'],from:'Wikimedia Commons · San Diego Museum of Art'},
  {u:TH+'4/4e/Hokusai_sketches_-_hokusai_manga_vol6.jpg/960px-Hokusai_sketches_-_hokusai_manga_vol6.jpg',p:CM+'Hokusai_sketches_-_hokusai_manga_vol6.jpg',cap:['من المجلد السادس: مصارعون ورجل يتسلق حبلًا','From volume 6: wrestlers and a man climbing a rope'],from:'Wikimedia Commons'}]},
{id:'nemo',name:['ليتل نيمو في أرض النوم','Little Nemo in Slumberland'],sub:['Little Nemo in Slumberland','Little Nemo in Slumberland'],
 by:['وينزر مكاي (Winsor McCay)','Winsor McCay'],
 line:['طفل يحلم كل أسبوع، ويستيقظ في آخر مربع.','A child dreams every week, and wakes in the last panel.'],
 text:[['صفحة ملونة كانت تُنشر كل أحد في صحيفة New York Herald، بدأت في 15 أكتوبر 1905.','في كل صفحة يحلم الطفل نيمو حلمًا عجيبًا، تكبر فيه الأشياء وتتمدد المربعات، ثم يسقط من سريره في المربع الأخير.','جرّب وينزر مكاي فيها حجم المربع وشكله كأداة للحكاية، وهو ما صار لاحقًا من أسس الكوميكس والمانغا.'],
  ['A colour page published every Sunday in the New York Herald, starting on 15 October 1905.','On each page the boy Nemo has a strange dream in which things grow and panels stretch, and then he falls out of bed in the last panel.','Winsor McCay used the size and shape of each panel as a storytelling tool, which later became a foundation of comics and manga.']],
 credit:['Little Nemo in Slumberland: وينزر مكاي، 1905، ملكية عامة','Little Nemo in Slumberland: Winsor McCay, 1905, public domain'],
 imgs:[{u:TH+'3/38/Little_Nemo_1905-10-15.jpg/960px-Little_Nemo_1905-10-15.jpg',p:CM+'Little_Nemo_1905-10-15.jpg',cap:['الصفحة الأولى، 15 أكتوبر 1905: رحلة نيمو إلى أرض النوم','The first page, 15 October 1905: Nemo rides to Slumberland'],from:'Wikimedia Commons · archive.org'},
  {u:TH+'f/f7/Little_Nemo_1905-11-26.jpg/960px-Little_Nemo_1905-11-26.jpg',p:CM+'Little_Nemo_1905-11-26.jpg',cap:['صفحة 26 نوفمبر 1905: ديك رومي عملاق في الحلم','26 November 1905: a giant turkey in the dream'],from:'Wikimedia Commons · Comic Strip Library'},
  {u:TH+'8/82/Little_Nemo_1905-12-10.jpg/960px-Little_Nemo_1905-12-10.jpg',p:CM+'Little_Nemo_1905-12-10.jpg',cap:['صفحة 10 ديسمبر 1905: نيمو بالدرع على درج القصر','10 December 1905: Nemo in armour on the palace stairs'],from:'Wikimedia Commons · archive.org'}]}];
self.ROOTS=ROOTS;
const RT={ar:['جذور المانغا والكوميكس','الجذور','أعمال قديمة في الملكية العامة، بصورها الأصلية.','اقرأ وشاهد','كبّر الصورة','المصدر:','الرخصة:','افتح صفحة الملف'],
 en:['Roots of manga and comics','Roots','Old public-domain works, in their original images.','Read and look','Enlarge','Source:','Licence:','Open the file page']};
// تحميل الصورة عند أول رسم فقط · load each image only when first painted
const IMG=new Map;
function img(u,n){let m=IMG.get(u);if(!m){m={im:new Image,ok:0,wait:new Set};m.im.decoding='async';m.im.referrerPolicy='no-referrer';m.im.onload=()=>{m.ok=1;m.wait.forEach(x=>self.REDRAW&&REDRAW(x));m.wait.clear()};m.im.onerror=()=>{m.ok=-1};m.im.src=u;IMG.set(u,m)}if(!m.ok&&n)m.wait.add(n);return m.ok===1?m.im:null}


/* ---------- الدوائر الخمس · the five circles ---------- */
const FAC=[
 {f:'watch',ar:['شاهد','المقطع الدعائي الرسمي','شغّل'],en:['Watch','The official trailer','Play']},
 {f:'story',ar:['القصة','ثلاث جمل، دون حرق النهاية','اقرأ'],en:['Story','Three sentences, no spoilers','Read']},
 {f:'chars',ar:['الشخصيات','من هم، والسؤال الذي يعيشه كل واحد','تعرّف'],en:['Characters','Who they are, and the question each one lives','Meet them']},
 {f:'idea',ar:['الفكرة','السؤال الفلسفي في القصة','تأمّل'],en:['The idea','The philosophical question in the story','Reflect']},
 {f:'where',ar:['أين أشاهده','المنصات الرسمية والتصنيف العمري','افتح'],en:['Where to watch','Official platforms and age rating','Open']}];
const HUB={ar:['عوالم الأنمي','بوابة الأنمي','كل دائرة هنا عالم أنمي حقيقي. ادخل واحدة لتشاهد وتقرأ.'],en:['Anime worlds','Anime gate','Every circle here is a real anime world. Enter one to watch and read.']};
const L=lng=>lng==='en'?1:0;
self.FIXKIDS=n=>{
 if(n.id==='0'){const r=[{id:'a',kind:'animehub',extra:{hub:1}}];r[3]={id:'r',kind:'rootshub',extra:{roots:1},pos:PORT?[-.25,.32,.12]:[-.5,.2,.13]};r[4]={id:'m',kind:'makehub',extra:{open:1},pos:PORT?[.25,.33,.12]:[.5,.2,.13]};return r}
 if(n.roots)return ROOTS.map(w=>({id:w.id,kind:'rootwork',extra:{rw:w}}));
 if(n.rw&&!n.ri)return n.rw.imgs.map((m,j)=>({id:'i'+j,kind:'rootimg',extra:{rw:n.rw,ri:m}}));
 if(n.hub)return A.map(w=>({id:w.id,kind:w.scene,extra:{ai:w}}));
 if(n.ai&&!n.fc)return FAC.map(q=>({id:q.f,kind:'facet',extra:{ai:n.ai,fc:q,bg:n.ai.scene}}));
 return null};
self.INFO=(n,lng)=>{const i=L(lng);
 if(n.hub)return{kind:HUB[i?'en':'ar'][0],name:HUB[i?'en':'ar'][1],text:HUB[i?'en':'ar'][2]};
 if(n.fc){const q=n.fc[i?'en':'ar'];return{kind:n.ai.name[i],name:q[0],text:n.fc.f==='watch'&&!n.ai.video?W[i?'en':'ar'].sitei:q[1]}}
 const T=RT[i?'en':'ar'];
 if(n.roots)return{kind:T[0],name:T[1],text:T[2]};
 if(n.open){const M=MK.TX[i?'en':'ar'];return{kind:M.sec,name:M.mk,text:M.hub}}
 if(n.ri)return{kind:n.rw.name[i],name:n.ri.cap[i],text:T[5]+' '+n.ri.from+' · '+PD[i]};
 if(n.rw)return{kind:n.rw.by[i],name:n.rw.name[i],text:n.rw.line[i]};
 if(n.ai)return{kind:n.ai.genre[i],name:n.ai.name[i],text:n.ai.line[i]};
 return null};
// الأزرار والتذييل حسب العالم · buttons and footer per world
const $=i=>document.getElementById(i);
const W={ar:{foot:'موقع معجبين غير رسمي، وكل الأعمال ملك لأصحابها. الموسيقى: ساتي، ملكية عامة.',cr:'الحقوق والمؤلفون',close:'أغلق',crh:'الحقوق والمؤلفون',crp:'هذا موقع معجبين غير رسمي، لا يتبع أي استوديو أو ناشر، وكل الأعمال ملك لأصحابها. الخلفيات مشاهد أصلية رُسمت بالكود، ولا تحوي شخصيات أو شعارات من أي عمل. المقاطع تُعرض من قنواتها الرسمية على YouTube. صور قسم الجذور أعمال في الملكية العامة من Wikimedia Commons، ومصدر كل صورة مكتوب تحتها.',
  play:(c)=>'المس لتشغيل المقطع الرسمي من قناة '+c+' على YouTube',yt:'افتحه على YouTube',vidn:'لا يُحمَّل شيء من YouTube قبل أن تلمس.',age:'التصنيف العمري',plat:'المنصات الرسمية',avail:'التوفر يختلف من بلد لآخر.',facts:'معلومات',q:'السؤال:',novid:'لم أجد مقطعًا دعائيًا رسميًا لهذا المسلسل على قناة رسمية، فوضعت الموقع الرسمي بدلًا منه.',sitei:'لا يوجد مقطع رسمي هنا، بل الموقع الرسمي.',open:'افتح',img:'الصورة الأصلية',rootsh:'جذور المانغا والكوميكس'},
 en:{foot:'Unofficial fan site. All works belong to their owners. Music: Satie, public domain.',cr:'Credits',close:'Close',crh:'Credits and authors',crp:'This is an unofficial fan site. It is not affiliated with any studio or publisher, and every work belongs to its owners. Backgrounds are original scenes drawn in code, with no characters or logos from any work. Trailers play from their official YouTube channels. Images in the roots section are public-domain works from Wikimedia Commons, with the source written under each one.',
  play:(c)=>'Tap to play the official trailer from the '+c+' channel on YouTube',yt:'Open on YouTube',vidn:'Nothing loads from YouTube until you tap.',age:'Age rating',plat:'Official platforms',avail:'Availability differs by country.',facts:'Facts',q:'The question:',novid:'I could not find an official trailer for this series on an official channel, so here is the official site instead.',sitei:'No official trailer here, only the official site.',open:'Open',img:'The original image',rootsh:'Roots of manga and comics'}};
let curF=null,lang0='ar';
self.ONFOCUS=(f,lng)=>{curF=f;lang0=lng;const w=W[lng]||W.ar,i=L(lng),fx=!!(f.fixed||f.hub||f.ai);
 $('add').hidden=fx&&!f.open;$('det').hidden=fx;$('auto').hidden=!!(f.mine||f.open);
 const o=$('opn'),T=RT[i?'en':'ar'];if(f.fc){o.hidden=false;o.textContent=f.fc.f==='watch'&&!f.ai.video?w.open:f.fc[lng==='en'?'en':'ar'][2]}else if(f.rw){o.hidden=false;o.textContent=f.ri?T[4]:T[3]}else if(f.open){o.hidden=false;o.textContent=MK.TX[i?'en':'ar'].new}else if(f.mine){o.hidden=false;o.textContent=MK.TX[i?'en':'ar'].share}else o.hidden=true;
 const cr=f.ai?f.ai.credit[i]:f.rw?f.rw.credit[i]:'';$('fz').textContent=w.foot;$('fw').textContent=cr;$('fw').hidden=!cr;$('fc').textContent=w.cr;lift()};
const lift=()=>{const h=$('foot').offsetHeight;$('bar').style.paddingBottom=(h+10)+'px'};addEventListener('resize',lift);
/* ---------- النافذة · panel ---------- */
const mk=(t,txt,cls)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const bdi=t=>{const b=mk('bdi',t);b.dir='ltr';return b};
const link=(txt,href)=>{const a=mk('a',txt);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a};
let back=null;
function open(title,nodes){const p=$('pane');$('pH').textContent=title;$('pB').replaceChildren(...nodes);$('pX').textContent=W[lang0].close;back=document.activeElement;p.hidden=false;$('pX').focus({preventScroll:true})}
function shut(){const p=$('pane');if(p.hidden)return;p.hidden=true;$('pB').replaceChildren();self.MUSIC&&MUSIC.resume();if(back&&back.focus)back.focus({preventScroll:true})}// إزالة المحتوى توقف الفيديو
self.PANE={open,shut};
function body(f){const w=W[lang0],i=L(lang0),a=f.ai,out=[];
 if(f.fc.f==='watch'&&!a.video){out.push(mk('p',w.novid));const y=mk('p');y.append(link(a.site[i],a.site[2]));out.push(y)}
 else if(f.fc.f==='watch'){const v=a.video,box=mk('div',null,'vid'),b=mk('button',null,'play');b.type='button';b.append(mk('i'),mk('span',w.play(v.ch)));b.setAttribute('aria-label',w.play(v.ch));
  b.onclick=()=>{self.MUSIC&&MUSIC.hold();const fr=document.createElement('iframe');fr.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0&playsinline=1&hl='+(i?'en':'ar');fr.title=v.title;fr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';fr.allowFullscreen=true;fr.referrerPolicy='strict-origin-when-cross-origin';box.replaceChildren(fr)};
  box.append(b);const t=mk('p',null,'src');t.append(bdi(v.title+' · '+v.ch));const y=mk('p',null,'src');y.append(link(w.yt,'https://www.youtube.com/watch?v='+v.id));out.push(box,mk('p',w.vidn,'src'),t,y)}
 if(f.fc.f==='story')a.story[i].forEach(s=>out.push(mk('p',s)));
 if(f.fc.f==='chars')a.chars.forEach(c=>{const h=mk('h3',c[i]);if(!i)h.append(' · ',bdi(c[1]));out.push(h);out.push(mk('p',c[2+i]));const q=mk('p',null,'q');q.textContent=w.q+' '+c[4+i];out.push(q)});
 if(f.fc.f==='idea'){out.push(mk('h3',a.idea[i][0]));out.push(mk('p',a.idea[i][1]))}
 if(f.fc.f==='where'){out.push(mk('h3',w.plat));const ul=mk('ul');a.watch.forEach(([n,h])=>{const li=mk('li');li.append(link(Array.isArray(n)?n[i]:n,h));ul.append(li)});out.push(ul,mk('p',w.avail,'src'));
  out.push(mk('h3',w.age),mk('p',a.rating[i]));out.push(mk('h3',w.facts));a.facts.forEach(x=>out.push(mk('p',x[i])));out.push(mk('p',a.credit[i],'src'))}
 return out}
function fig(m,i){const T=RT[i?'en':'ar'],F=mk('figure'),im=mk('img');im.src=m.u;im.alt=m.cap[i];im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';const cap=mk('figcaption');cap.append(mk('b',m.cap[i]),mk('br'),T[5]+' ',bdi(m.from),' · '+T[6]+' '+PD[i]+' · ',link(T[7],m.p));F.append(im,cap);return F}
function rbody(f){const i=L(lang0),out=[];if(f.ri){out.push(fig(f.ri,i));return out}
 const h=mk('p',null,'src');h.append(bdi(f.rw.sub[i]),' · '+f.rw.by[i]);out.push(h);f.rw.text[i].forEach(s=>out.push(mk('p',s)));f.rw.imgs.forEach(m=>out.push(fig(m,i)));out.push(mk('p',f.rw.credit[i],'src'));return out}
addEventListener('DOMContentLoaded',()=>{
 $('opn').onclick=()=>{if(curF&&curF.open)return MK.newWorld(curF);if(curF&&curF.mine)return MK.share(curF);if(curF&&curF.rw){const i=L(lang0);open(curF.ri?curF.rw.name[i]+' · '+curF.ri.cap[i]:curF.rw.name[i],rbody(curF));return}if(curF&&curF.fc)open(curF.ai.name[L(lang0)]+' · '+curF.fc[lang0==='en'?'en':'ar'][0],body(curF))};
 $('fc').onclick=()=>{const w=W[lang0],i=L(lang0),ul=mk('ul');A.forEach(a=>ul.append(mk('li',a.credit[i])));const u2=mk('ul');ROOTS.forEach(r=>u2.append(mk('li',r.credit[i])));const mc=self.MUSIC?MUSIC.credit():null,mp=mk('p');if(mc)mp.append(mc[0]+' ',link(mc[1],mc[2]));open(w.crh,[mk('p',w.crp),ul,mk('h3',w.rootsh),u2].concat(mc?[mk('h3',i?'Music':'الموسيقى'),mp]:[]))};
 $('pX').onclick=shut;$('pane').onclick=e=>{if(e.target===$('pane'))shut()};
 addEventListener('keydown',e=>{if($('pane').hidden)return;if(e.key==='Escape')shut();if(e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' ')e.stopPropagation()},true);
 $('lng').addEventListener('click',shut)});

/* ---------- مشاهد الجو الأصلية · original mood scenes ----------
   تُرسم في مربع من -1 إلى 1 بأدوات scenes.js. لا شخصيات، ولا رموز من الأعمال. */
const P=PAINT;
P.animehub=()=>{sky('#0f0b2a','#2a1f5c','#6a3f8f','#f08a6a');stars(160,.3);moon(.62,-.68,.08);
 // خيوط فوانيس مهرجان · festival lantern strings
 for(const[y0,s]of[[-.62,1],[-.2,-1]]){const p=[];for(let i=0;i<=20;i++){const x=-1.05+i*.105;p.push([x,y0+Math.sin(i/20*Math.PI)*.12*s+.06])}ln(p,.004,'#f5d9a8');p.forEach((q,i)=>{if(i%2)lamp(q[0],q[1]+.03,.016,pick(['#ffb347','#ff6b6b','#ffd36b','#ff8fd0']))})}
 ridge(.55,.3,'#2a2050',8);ridge(.7,.18,'#1d1640',10);
 for(const q of SPOTS.animehub){const g=c.createRadialGradient(q[0],q[1],q[2]*.9,q[0],q[1],q[2]*1.6);g.addColorStop(0,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,214,150,0)');ci(q[0],q[1],q[2]*1.6,g)}};
P.nightdesk=()=>{// ليل ومكتب ومطر · night, desk and rain
 sky('#05060f','#111a33','#1c2a4a');
 // المدينة خلف النافذة · the city behind the window
 for(let i=0;i<26;i++){const x=-1.05+i*.085,h=rr(.15,.7);re(x,.3-h,.08,h+.05,mx('#141b33','#27325a',R()));for(let k=0;k<9;k++)if(R()<.35)re(x+.012+(k%3)*.022,.3-h+.04+Math.floor(k/3)*.05,.012,.02,pick(['#ffe39a','#9fd6ff','#ffd0a0']))}
 glow(-.4,-.1,.6,'#3a5fa8',.25);
 // إطار النافذة · window frame
 re(-1.01,.3,2.02,.75,'#0b0d18');ln([[-1,-.95],[1,-.95]],.03,'#2a2f44');ln([[0,-.95],[0,.3]],.022,'#2a2f44');ln([[-1,-.32],[1,-.32]],.018,'#2a2f44');
 // قطرات المطر على الزجاج · rain on the glass
 for(let i=0;i<160;i++){const x=rr(-1,1),y=rr(-.95,.28),l=rr(.03,.12);ln([[x,y],[x-.008,y+l]],.0025,'rgba(180,210,255,.35)')}
 for(let i=0;i<40;i++){const x=rr(-1,1),y=rr(-.9,.25),r=rr(.004,.01);ci(x,y,r,'rgba(200,225,255,.35)')}
 // المكتب والمصباح · desk and lamp
 pl([[-1.1,.42],[1.1,.42],[1.1,1.1],[-1.1,1.1]],'#2b1d1a');pl([[-1.1,.42],[1.1,.42],[1.1,.47],[-1.1,.47]],'#4a332c');
 const lx=.5;glow(lx,.36,.75,'#ffcf7a',.55);pl([[lx-.16,.28],[lx+.16,.28],[lx+.09,.12],[lx-.09,.12]],'#2f3a2a',.004);ln([[lx,.28],[lx,.4]],.012,'#1a1630');el(lx,.41,.09,.018,'#1a1630');
 el(lx,.43,.38,.06,'rgba(255,207,122,.18)');
 // أوراق مكدسة وكوب · stacked papers and a cup
 for(let i=0;i<5;i++)re(-.62+rr(-.01,.01),.4-i*.014,.34,.012,i%2?'#e9e4d8':'#f6f2e8',.002);re(-.12,.32,.09,.09,'#d9d2c4',.003);el(-.075,.32,.045,.012,'#4a2e22');
 for(let i=0;i<3;i++){const x=-.09+i*.02;sm([[x,.3],[x+.01,.24],[x-.005,.18],[x+.008,.12]],0,.002,1,'rgba(255,255,255,.25)')}};
P.gate=()=>{// بوابة مضيئة في شارع مدينة عند الغسق · a glowing gate in a city street at dusk
 sky('#130a2c','#36206a','#7a3f9a','#e07a8a');stars(60,-.3);
 for(let i=0;i<22;i++){const x=-1.05+i*.1,h=rr(.3,.95);re(x,.35-h,.095,h,mx('#1d1640','#2e2160',R()));for(let k=0;k<10;k++)if(R()<.3)re(x+.015+(k%3)*.025,.35-h+.05+Math.floor(k/3)*.06,.013,.025,'#ffd98a')}
 pl([[-1.1,.35],[1.1,.35],[1.1,1.1],[-1.1,1.1]],'#1a1530');for(let i=0;i<7;i++)re(-.04+i*0-.0,.42+i*.09,.08,.035,'#3a3260');
 // الدوامة · the swirl
 const gx=0,gy=-.02;glow(gx,gy,.95,'#5a8cff',.65);glow(gx,gy,.5,'#b48cff',.7);
 for(let i=0;i<9;i++){c.beginPath();c.ellipse(gx,gy,.42-i*.04,.52-i*.05,0,0,TAU);st(.012,mx('#7fd4ff','#c9a0ff',i/9))}
 for(let a=0;a<TAU*3;a+=.06){const r=.05+a*.02;ci(gx+Math.cos(a)*r*.82,gy+Math.sin(a)*r,.006,'rgba(220,240,255,.8)')}
 el(gx,gy,.12,.15,'#f2f6ff');glow(gx,gy,.2,'#ffffff',.9);
 // ضوء على الأرض وشظايا · light on the ground and sparks
 el(gx,.48,.7,.09,'rgba(120,170,255,.28)');for(let i=0;i<70;i++){const a=R()*TAU,r=rr(.45,.95);ci(gx+Math.cos(a)*r,gy+Math.sin(a)*r*.9,rr(.003,.009),pick(['#bfe0ff','#e2ccff','#ffffff']))}
 // أعمدة إنارة · street lamps
 for(const x of[-.78,.78]){ln([[x,.35],[x,-.1]],.012,'#0f0b22');lamp(x+(x<0?.04:-.04),-.08,.018,'#ffd36b')}};
P.forestvillage=()=>{// قرية في الغابة · a village in the forest
 sky('#7cc4f0','#bfe6ff','#fff3d6');sun(-.55,-.62,.07,'#fff6c8','#ffe38a');cloud(.35,-.6,.25);cloud(-.2,-.35,.18);
 ridge(.0,.45,'#7aa8c8',7);ridge(.1,.3,'#6a9c7a',9);
 // أشجار ضخمة في الخلف · huge trees behind
 for(let i=0;i<8;i++){const x=-1+i*.28+rr(-.05,.05);re(x-.035,-.2,.07,.6,'#6a4a3a');leaf(x,-.3,.22,pick(['#3f8f4a','#4fa257','#2f7a3f']))}
 hill(.3,.04,'#5fae5a',1);
 // البيوت · houses
 for(let i=0;i<14;i++){const x=-1+i*.15+rr(-.02,.02),y=.42+Math.sin(i*.9)*.03+rr(0,.04);house(x,y,rr(.08,.11),rr(.07,.11),pick(['#f3e2c4','#ead2a8','#f6ead2']),pick(['#d0573a','#c4463a','#e07a3a','#a85a3a']))}
 for(let i=0;i<9;i++)lamp(-.9+i*.22,.5+rr(-.02,.02),.014,'#ffb347');
 hill(.62,.03,'#4c9a4c',2);for(let i=0;i<10;i++)tree(rr(-1,1),.78+rr(0,.15),rr(.18,.3),pick(['#3f8f4a','#58a85a','#2f7a3f']));
 pl([[-.12,1.1],[-.03,.62],[.05,.62],[.16,1.1]],'#e8d3a8',.004);petals(40,'#ffffff')};
// دائرة من الدوائر الخمس: جو العالم أهدأ، ورمز في الوسط
// خفيفة عن قصد: ألوان العالم فقط، لا مشهده كاملًا · light on purpose: the world's colours, not its full scene
const PAL={nightdesk:['#070a18','#26345e','#ffcf7a'],gate:['#140a30','#5a3f9f','#9fd0ff'],forestvillage:['#1f5a30','#7cc46a','#fff3d6']};
P.facet=n=>{const k=PAL[n.bg]||PAL.gate,g=c.createRadialGradient(0,-.2,.1,0,0,1.45);g.addColorStop(0,k[1]);g.addColorStop(1,k[0]);re(-1.01,-1.01,2.02,2.02,g);
 for(let i=0;i<5;i++){c.beginPath();c.arc(0,0,.5+i*.11,0,TAU);st(.006,'rgba(255,255,255,'+(.16-i*.025)+')')}for(let i=0;i<40;i++)ci(rr(-1,1),rr(-1,1),rr(.003,.01),'rgba(255,255,255,.5)');glow(0,0,.75,k[2],.35);
 ci(0,0,.42,'rgba(255,254,251,.95)',.012);const f=n.fc.f,K='#e8335d';c.save();c.translate(0,0);
 if(f==='watch'){pl([[-.1,-.17],[.2,0],[-.1,.17]],K)}
 if(f==='story'){pl([[-.26,-.14],[0,-.08],[0,.2],[-.26,.14]],'#fff',.01);pl([[.26,-.14],[0,-.08],[0,.2],[.26,.14]],'#fff',.01);for(let i=0;i<4;i++){ln([[-.21,-.06+i*.05],[-.04,-.02+i*.05]],.008,K);ln([[.21,-.06+i*.05],[.04,-.02+i*.05]],.008,'#1a1630')}}
 if(f==='chars'){for(let i=0;i<3;i++){const x=-.2+i*.2;re(x-.075,-.12+(i%2)*.04,.15,.22,i===1?K:'#fff',.008);ci(x,-.05+(i%2)*.04,.035,i===1?'#fff':K);ln([[x-.045,.04+(i%2)*.04],[x+.045,.04+(i%2)*.04]],.01,i===1?'#fff':'#1a1630')}}
 if(f==='idea'){glow(0,-.04,.3,'#ffd36b',.7);ci(0,-.06,.14,'#ffd36b',.01);re(-.06,.08,.12,.07,'#1a1630');c.fillStyle='#1a1630';c.font='600 .2px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',0,-.055)}
 if(f==='where'){ci(0,0,.24,'#fff',.01);pl([[0,-.2],[.05,0],[0,.2],[-.05,0]],K);pl([[0,.2],[.05,0],[-.05,0]],'#1a1630');for(let i=0;i<8;i++){const a=i/8*TAU;ln([[Math.cos(a)*.19,Math.sin(a)*.19],[Math.cos(a)*.23,Math.sin(a)*.23]],.008,'#1a1630')}}
 c.restore()};
/* ---------- خلفيات العوالم الستة · six more mood scenes (original, no characters or symbols) ---------- */
P.fogcity=()=>{// سطوح بلدة في ضباب الفجر · town roofs in dawn mist
 sky('#3d4a5c','#8c9aa8','#e9c9a0','#f5e2c4');sun(.45,-.3,.07,'#fff3d6','#ffd9a0');
 ridge(-.05,.5,'#8a97a6',7,'#eef0f2');ridge(.1,.32,'#6f7d8e',9);
 for(let i=0;i<5;i++)el(rr(-1,1),rr(-.1,.25),rr(.3,.7),rr(.03,.06),'rgba(240,236,228,.45)');
 for(let row=0;row<3;row++){const y0=.32+row*.2;for(let i=0;i<13;i++){const x=-1.08+i*.17+rr(-.02,.02)+(row%2)*.08;house(x,y0+rr(0,.03),rr(.1,.13),rr(.08,.14),pick(['#d9cdb8','#c9b89c','#e4d8c2']),pick(['#7a4a3a','#8a5a40','#5e4a42']))}
  re(-1.01,y0-.06,2.02,.1,'rgba(232,228,222,'+(.4-row*.1)+')')}
 for(let i=0;i<7;i++)bird(rr(-.8,.2),rr(-.75,-.4),rr(.015,.028),'#3a3f4a')};
P.opensea=()=>{// بحر مشمس ومركب شراعي · a sunny sea and a sailboat
 sky('#2f8fe0','#7cc4f0','#d8f0ff');sun(.6,-.62,.07,'#fffbe0','#fff0a0');cloud(-.45,-.35,.3);cloud(.42,-.12,.2);
 sea(.15,'#1f7fc8');
 sm([[-.98,.16],[-.82,.05],[-.66,.01],[-.5,.07],[-.4,.16]],'#3f8f4a');tree(-.7,.05,.14,'#4fa257');tree(-.58,.07,.11,'#3f8f4a');
 sm([[.55,.16],[.68,.09],[.8,.1],[.92,.16]],'#5fae5a');
 const bx=.05,by=.45;re(bx-.006,by-.46,.012,.46,'#5a3a2a');
 pl([[bx+.014,by-.44],[bx+.014,by-.06],[bx+.24,by-.06]],'#fbf7ee',.004);pl([[bx-.008,by-.38],[bx-.008,by-.06],[bx-.2,by-.06]],'#f1e9d6',.004);ln([[bx,by-.46],[bx+.03,by-.5],[bx,by-.48]],.004,'#e8335d');
 pl([[bx-.25,by],[bx+.27,by],[bx+.19,by+.09],[bx-.18,by+.09]],'#8a5a3a',.005);re(bx-.2,by+.02,.4,.012,'#6a4430');
 el(bx,by+.11,.34,.02,'rgba(255,255,255,.5)');
 for(let i=0;i<6;i++)bird(rr(-.7,.7),rr(-.78,-.25),rr(.02,.034),'#ffffff')};
P.mysterystreet=()=>{// شارع في المساء مع مصابيح وضباب · an evening street with lamps and fog
 sky('#141a33','#2c2f5a','#6a4a6a','#c97a5a');stars(40,-.4);
 for(let i=0;i<14;i++){const x=-1.05+i*.16,h=rr(.4,.9);tower(x,.25,.15,h,mx('#2a2c48','#3c3a5a',R()),['#ffd98a','#ffe9b0','#9fc8ff'],.35)}
 pl([[-1.1,.25],[1.1,.25],[1.1,1.1],[-1.1,1.1]],'#1c1d30');
 pl([[-.12,.25],[.12,.25],[.9,1.1],[-.9,1.1]],'#26283c');for(let i=0;i<6;i++){const t=i/6,y=.3+t*t*.75;re(-.01-t*.02,y,.02+t*.04,.025+t*.05,'rgba(255,230,160,.35)')}
 for(const s of[-1,1])for(let i=0;i<4;i++){const t=.15+i*.25,x=s*(.15+t*.75),y=.25+t*.7,h=.25+t*.25;ln([[x,y],[x,y-h]],.006+t*.006,'#0c0d18');lamp(x-s*.03,y-h,.012+t*.012,'#ffd36b');el(x,y+.02,.08+t*.1,.01+t*.01,'rgba(255,211,107,.25)')}
 for(let i=0;i<5;i++)el(rr(-1,1),rr(.2,.6),rr(.4,.8),rr(.04,.08),'rgba(200,190,220,.18)')};
P.stadium=()=>{// ملعب عند الغروب · a pitch at sunset
 sky('#1f2a5a','#6a4a8a','#f08a5a','#ffd08a');sun(0,-.25,.08,'#fff0c0','#ffb060');
 pl([[-1.1,-.05],[1.1,-.05],[1.1,.22],[-1.1,.22]],'#3a2f4a');for(let r=0;r<5;r++)for(let i=0;i<60;i++)ci(-1.05+i*.036+rr(-.005,.005),-.01+r*.05,.008,pick(['#e8335d','#1f8fe0','#f5d76e','#ffffff','#8a4be0','#12a67c']));
 for(const x of[-.85,.85]){ln([[x,.22],[x,-.55]],.014,'#1a1630');re(x-.08,-.66,.16,.1,'#2a2440');for(let i=0;i<6;i++)ci(x-.05+(i%3)*.05,-.63+Math.floor(i/3)*.045,.013,'#fff6d0');glow(x,-.61,.35,'#fff6d0',.5)}
 const g=c.createLinearGradient(0,.22,0,1);g.addColorStop(0,'#3f9a4a');g.addColorStop(1,'#2a7a38');pl([[-1.1,.22],[1.1,.22],[1.1,1.1],[-1.1,1.1]],g);
 for(let i=0;i<6;i++)re(-1.1,.22+(.88/6)*i,2.2,.88/12,'rgba(255,255,255,.05)');
 ln([[-1.1,.62],[1.1,.62]],.006,'rgba(255,255,255,.8)');c.beginPath();c.ellipse(0,.62,.35,.1,0,0,TAU);st(.006,'rgba(255,255,255,.8)');
 ln([[-.22,.22],[-.22,.05],[.22,.05],[.22,.22]],.01,'#ffffff');for(let i=0;i<9;i++)ln([[-.22+i*.055,.05],[-.2+i*.05,.2]],.002,'rgba(255,255,255,.45)');for(let i=0;i<4;i++)ln([[-.22,.08+i*.04],[.22,.08+i*.04]],.002,'rgba(255,255,255,.45)');
 ci(.3,.86,.045,'#ffffff',.004)};
P.wildpath=()=>{// طريق في البراري نحو الغابة والجبل · a wild path toward forest and mountain
 sky('#3f8fd0','#9fd4f5','#e8f6ff');cloud(-.5,-.5,.25);cloud(.5,-.33,.2);
 ridge(-.05,.45,'#7a9cc0',6,'#ffffff');ridge(.08,.25,'#5f8a7a',9);
 for(let i=0;i<22;i++)pine(-1.05+i*.1,.2+rr(-.02,.02),rr(.18,.28),pick(['#2f6a4a','#3a7a52']));
 hill(.25,.03,'#7ac05a',1);hill(.5,.04,'#5fae4a',3);
 sm([[.05,.25],[.12,.35],[-.05,.5],[.15,.7],[-.1,.9],[.05,1.1]],0,.09,1,'#d9b98a');
 for(let i=0;i<120;i++){const x=rr(-1,1),y=rr(.35,1);ln([[x,y],[x+rr(-.01,.01),y-rr(.02,.05)]],.003,pick(['#4c9a3a','#6abf4a','#3f8a32']))}
 for(let i=0;i<25;i++)ci(rr(-1,1),rr(.4,1),.008,pick(['#ffffff','#ffd36b','#ff8fa0']));
 ln([[-.4,.72],[-.4,.5]],.012,'#6a4a3a');pl([[-.5,.5],[-.28,.5],[-.25,.53],[-.28,.56],[-.5,.56]],'#a8784a',.004);
 for(let i=0;i<4;i++)bird(rr(-.2,.6),rr(-.75,-.45),.02)};
P.nightforest=()=>{// غابة في ليل مقمر مع فوانيس · a moonlit forest path with lanterns
 sky('#05081a','#14204a','#2a3a6a');stars(120,-.2);moon(-.4,-.6,.09);
 for(let i=0;i<5;i++)el(rr(-1,1),rr(-.2,.3),rr(.4,.9),rr(.04,.08),'rgba(160,180,230,.12)');
 for(let L=0;L<3;L++){const k=['#1c2a4a','#141f38','#0b1226'][L];for(let i=0;i<9;i++){const x=-1.05+i*.25+rr(-.06,.06)+L*.08,w=.03+L*.025;re(x,-1.1,w,2.2,k);for(let j=0;j<2;j++)pine(x+w/2,-.25+j*.3-L*.1,.45+L*.15,dk(k,.1))}}
 pl([[-.15,.3],[.15,.3],[.7,1.1],[-.7,1.1]],'#1e2438');
 for(const s of[-1,1])for(let i=0;i<3;i++){const t=.2+i*.3,x=s*(.2+t*.5),y=.3+t*.7;re(x-.02-t*.02,y-.1-t*.1,.04+t*.04,.1+t*.1,'#3a3f52');lamp(x,y-.15-t*.12,.012+t*.012,'#ffb35a')}
 for(let i=0;i<40;i++)ci(rr(-1,1),rr(-.5,1),rr(.002,.006),'rgba(200,255,210,.7)');
 for(let i=0;i<4;i++)el(rr(-1,1),rr(.4,.9),rr(.4,.8),rr(.04,.07),'rgba(180,190,230,.12)')};
Object.assign(PAL,{fogcity:['#2f3a48','#8c9aa8','#f5e2c4'],opensea:['#0f4f8a','#3f9fe0','#fff0a0'],mysterystreet:['#0f1226','#3c3a6a','#ffd36b'],stadium:['#1f4a2a','#3f9a4a','#ffd08a'],wildpath:['#2f5a3a','#7ac05a','#e8f6ff'],nightforest:['#05081a','#24305a','#ffb35a']});
/* ---------- مشاهد الجذور · roots scenes ---------- */
const cover=(im,a=1)=>{const r=im.naturalWidth/im.naturalHeight,w=r>1?2*r:2,h=r>1?2:2/r;c.globalAlpha=a;c.drawImage(im,-w/2,-h/2,w,h);c.globalAlpha=1};
const paper=()=>{const g=c.createRadialGradient(0,-.2,.1,0,0,1.4);g.addColorStop(0,'#f8f1e0');g.addColorStop(1,'#e2d3b0');re(-1.01,-1.01,2.02,2.02,g)};
P.rootshub=()=>{paper();for(let i=0;i<300;i++)ci(rr(-1,1),rr(-1,1),rr(.001,.004),'rgba(140,110,70,.15)');
 for(const[y,a,k]of[[.62,.25,'rgba(60,50,45,.16)'],[.78,.2,'rgba(40,32,30,.26)']]){const p=[[-1.1,1.1]];for(let i=0;i<=10;i++)p.push([-1.05+i*.21,y-Math.abs(Math.sin(i*1.7+y*9))*a]);p.push([1.1,1.1]);sm(p,k)}
 for(let i=0;i<5;i++){const y=rr(-.9,-.62),x=rr(-.9,.3);sm([[x,y],[x+.15,y-.02],[x+.32,y+.01]],0,rr(.006,.014),1,'rgba(30,24,22,.5)')}
 ci(.7,-.68,.06,'#c0392b');for(const q of SPOTS.rootshub)ci(q[0],q[1],q[2]*1.1,'rgba(30,24,22,.12)')};
const big=()=>Math.abs(c.getTransform().a)>70;// نصف القطر بالبكسل · radius in pixels
P.rootwork=n=>{paper();const m=big()?img(n.rw.imgs[0].u,n):null;if(m){cover(m,.55);re(-1.01,-1.01,2.02,2.02,'rgba(248,241,224,.35)')}else for(let i=0;i<6;i++){c.beginPath();c.arc(0,0,.3+i*.12,0,TAU);st(.004,'rgba(60,50,45,.2)')}
 for(const q of SPOTS.rootwork)ci(q[0],q[1],q[2]*1.1,'rgba(30,24,22,.25)')};
P.rootimg=n=>{paper();const m=big()?img(n.ri.u,n):null;if(m)cover(m);else{for(let i=0;i<4;i++){c.beginPath();c.arc(0,0,.2+i*.15,0,TAU);st(.005,'rgba(60,50,45,.25)')}c.fillStyle='rgba(60,50,45,.5)';c.font='600 .16px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('…',0,0)}};
// المواضع · positions (x, y, r inside -1..1)
// الهاتف بالطول يرى شريطًا ضيقًا من الدائرة، فنضع الدوائر داخله · a tall phone sees a narrow band of the circle
const PORT=innerHeight>=innerWidth;
// تسعة عوالم: شبكة 3×3 على الهاتف، وصفّان على الشاشة العريضة · nine worlds
SPOTS.animehub=PORT?[-.45,-.1,.25].flatMap(y=>[-.27,0,.27].map(x=>[x,y,.11])):[...[-.66,-.33,0,.33,.66].map(x=>[x,-.22,.13]),...[-.5,-.17,.17,.5].map(x=>[x,.14,.13])];
SPOTS.rootshub=SPOTS.rootwork=PORT?[[0,-.36,.19],[-.21,.13,.17],[.21,.13,.17]]:[[0,-.2,.2],[-.52,0,.18],[.52,0,.18]];
SPOTS.nightdesk=SPOTS.gate=SPOTS.forestvillage=SPOTS.fogcity=SPOTS.opensea=SPOTS.mysterystreet=SPOTS.stadium=SPOTS.wildpath=SPOTS.nightforest=PORT?[[0,-.4,.15],[-.24,-.08,.12],[.24,-.08,.12],[-.24,.26,.12],[.24,.26,.12]]:[[0,-.2,.16],[-.55,-.15,.13],[.55,-.15,.13],[-.55,.22,.12],[.55,.22,.12]];
SPOTS.facet=SPOTS.rootimg=[[-.6,-.5,.12],[.6,-.5,.1],[-.6,.5,.1],[.6,.5,.12]];
// إذا دار الهاتف بين الطول والعرض نعيد التحميل في المكان نفسه، لأن المواضع تُختار عند التحميل
// when the phone turns between portrait and landscape, reload at the same place, because positions are chosen at load
let rot=0;addEventListener('resize',()=>{clearTimeout(rot);rot=setTimeout(()=>{if((innerHeight>=innerWidth)===PORT)return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||!$('ed').hidden||!$('pane').hidden)return;
 try{const ids=[];let n=BOARD.focus();while(n&&n.id!=='0'&&!/^\^/.test(n.id)){ids.unshift(n.id);n=n.parent}sessionStorage.npath=JSON.stringify(ids);sessionStorage.nskip='1'}catch(e){}location.reload()},450)});
for(const k of['animehub','nightdesk','gate','forestvillage','facet','fogcity','opensea','mysterystreet','stadium','wildpath','nightforest','rootshub','rootwork','rootimg'])WORLD[k]=WORLD[k]||[['',''],['','']];
}
