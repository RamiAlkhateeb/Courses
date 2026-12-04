// Original course content. Real companies, countries and research are described from public facts and from the
// original course's lectures, as examples, not endorsements. Sunrise Bakery is fictional, the course's running
// example. Figures marked as illustrations are made up for teaching.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'protection'
const P = 'dmpro'

const questions = [
  mcq(P, W, 1, 'definition',
    L('In this course, when does an analog offering resist the digital through “protection”?', 'في هذا المساق، متى يقاوم العرض التناظري الرقميَّ عبر «الحماية»؟'),
    [L('When people prefer it because it shields them from a danger of the digital world, real or perceived', 'حين يفضّله الناس لأنه يقيهم خطرًا من أخطار العالم الرقمي، حقيقيًا كان أو متصوَّرًا'), L('When it comes with a guarantee', 'حين يأتي مع ضمان'), L('When it is sold by a security company', 'حين تبيعه شركة أمن')], 0,
    L('Protection is about safety from the digital: hacking, tracking, distraction or dependence. The danger does not even have to be proven to matter to buyers.', 'الحماية تتعلق بالأمان من الرقمي: الاختراق أو التتبّع أو التشتّت أو الاعتماد المفرط. ولا يلزم حتى أن يكون الخطر مثبتًا ليهمّ المشترين.')),
  mcq(P, W, 2, 'ballot',
    L('Why do election security experts often call paper ballots the “gold standard”?', 'لماذا يصف خبراء أمن الانتخابات أوراق الاقتراع كثيرًا بأنها «المعيار الذهبي»؟'),
    [L('A paper record can be checked and recounted by hand if a result is questioned', 'لأن السجل الورقي يمكن تدقيقه وإعادة عدّه يدويًا إن طُعن في النتيجة'), L('Paper is faster to count than a computer', 'لأن الورق أسرع عدًّا من الحاسوب'), L('Paper ballots cost nothing', 'لأن أوراق الاقتراع لا تكلّف شيئًا')], 0,
    L('Paper leaves a physical record that cannot be changed from afar and can be audited, which protects trust in the result.', 'الورق يترك سجلًا ماديًا لا يمكن تغييره عن بُعد ويمكن تدقيقه، وهذا يحمي الثقة بالنتيجة.')),
  mcq(P, W, 3, 'features',
    L('Protection grows when two digital features start to feel like risks. Which two?', 'تزداد قوة الحماية حين تبدأ ميزتان رقميتان في الظهور كمخاطر. أيّهما؟'),
    [L('Visibility and trackability', 'الظهور وقابلية التتبّع'), L('Affordability and conversability', 'انخفاض التكلفة وقابلية الحوار'), L('Tangibility and sociability', 'الملموسية والأُنس الاجتماعي')], 0,
    L('Being easy to see and easy to follow can lead to lost privacy, identity theft or bullying, so people look for analog ways out.', 'سهولة رؤيتنا وسهولة تتبّعنا قد تقودان إلى فقدان الخصوصية أو سرقة الهوية أو التنمّر، فيبحث الناس عن مخارج تناظرية.')),
  mcq(P, W, 4, 'harm',
    L('Which of these is a financial danger of the digital world mentioned in this lesson?', 'أي مما يلي خطر مالي من أخطار العالم الرقمي ذكره هذا الدرس؟'),
    [L('Identity theft and stolen card numbers', 'سرقة الهوية وأرقام البطاقات المسروقة'), L('Poor sleep', 'قلة النوم'), L('Fear of missing out', 'الخوف من تفويت شيء')], 0,
    L('Sleep and fear of missing out are harms to body and mind; identity theft and card fraud hit people’s money.', 'قلة النوم والخوف من التفويت أضرار تصيب الجسد والعقل، أما سرقة الهوية والاحتيال بالبطاقات فتصيب مال الناس.')),
  mcq(P, W, 5, 'forms',
    L('A paper ballot protects our rights as citizens; a paper calendar protects us from feeling dependent on devices. What does this show?', 'ورقة الاقتراع تحمي حقوقنا كمواطنين، والتقويم الورقي يحمينا من الشعور بالاعتماد على الأجهزة. ماذا يُظهر ذلك؟'),
    [L('Protection comes in many forms, and each analog product covers only a few', 'الحماية تأتي بأشكال كثيرة، وكل منتج تناظري يغطي القليل منها فقط'), L('Paper protects against every digital danger', 'الورق يحمي من كل الأخطار الرقمية'), L('Calendars and ballots do the same job', 'التقويم وورقة الاقتراع يؤدّيان العمل نفسه')], 0,
    L('Dangers are physical, psychological, social and financial, so people who want fuller protection combine several analog habits.', 'الأخطار جسدية ونفسية واجتماعية ومالية، فمن يريد حماية أشمل يجمع بين عدة عادات تناظرية.')),
  mcq(P, W, 6, 'disconnect',
    L('What do almost all analog forms of protection have in common?', 'ما الذي تشترك فيه كل أشكال الحماية التناظرية تقريبًا؟'),
    [L('They disconnect us from the internet for a while', 'أنها تفصلنا عن الإنترنت لبعض الوقت'), L('They are more expensive than digital tools', 'أنها أغلى من الأدوات الرقمية'), L('They are made by technology companies', 'أن شركات التقنية تصنعها')], 0,
    L('Offline, we are harder to find and follow, and we notice tangible things more, like a dinner with phones switched off.', 'حين نكون خارج الإنترنت يصعب العثور علينا وتتبّعنا، ونلتفت أكثر إلى الأشياء الملموسة، كعشاء والهواتف مطفأة.')),
  mcq(P, W, 7, 'lowtech',
    L('A fidget spinner is made of just plastic and metal and connects to nothing but your hand. Which tip does it illustrate?', 'لعبة الدوّامة مصنوعة من البلاستيك والمعدن فقط ولا تتصل إلا بيدك. أي نصيحة توضّحها؟'),
    [L('Leverage low tech', 'استفد من التقنية البسيطة'), L('Celebrate craftsmanship', 'احتفِ بالحِرفية'), L('Look for a partner', 'ابحث عن شريك')], 0,
    L('Its low-tech nature is the point: it sets the product apart from the high-tech digital world.', 'طبيعته البسيطة هي جوهر الفكرة: إنها تميّز المنتج عن عالم التقنية الرقمية المتقدمة.')),
  mcq(P, W, 8, 'weakness',
    L('A toy shop proudly advertises “no batteries, no blinking lights”. Which tip is it using?', 'متجر ألعاب يعلن بفخر: «بلا بطاريات، بلا أضواء وامضة». أي نصيحة يستخدم؟'),
    [L('Turn digital strengths into weaknesses', 'حوّل نقاط قوة الرقمي إلى نقاط ضعف'), L('The power of anonymity', 'قوة إخفاء الهوية'), L('Seek out collectors', 'ابحث عن الهواة الجامعين')], 0,
    L('Now that digital has lost its novelty, what was once a selling point, screens and connection, can be presented as something to avoid.', 'بعد أن فقد الرقمي جِدّته صار ما كان نقطة بيع، الشاشات والاتصال، يمكن تقديمه كشيء يُستحسن تجنّبه.')),
  mcq(P, W, 9, 'anonymity',
    L('Why is paying with cash a form of protection?', 'لماذا يُعدّ الدفع نقدًا شكلًا من أشكال الحماية؟'),
    [L('Only the seller knows what you bought, when and for how much, and there is no card to steal online', 'لأن البائع وحده يعرف ماذا اشتريت ومتى وبكم، ولا توجد بطاقة تُسرق عبر الإنترنت'), L('Cash is always cheaper', 'لأن النقد أرخص دائمًا'), L('Cash earns interest', 'لأن النقد يدرّ فائدة')], 0,
    L('Cash leaves no digital trail. That anonymity protects privacy and removes the risk of digital theft.', 'النقد لا يترك أثرًا رقميًا، وإخفاء الهوية هذا يحمي الخصوصية ويزيل خطر السرقة الرقمية.')),
  mcq(P, W, 10, 'craft',
    L('A watch company’s website talks more about how its products are made by hand than about the products themselves. Which tip is this?', 'موقع شركة ساعات يتحدث عن كيفية صنع منتجاتها يدويًا أكثر مما يتحدث عن المنتجات نفسها. أي نصيحة هذه؟'),
    [L('Celebrate craftsmanship', 'احتفِ بالحِرفية'), L('Leverage low tech', 'استفد من التقنية البسيطة'), L('Turn digital strengths into weaknesses', 'حوّل نقاط قوة الرقمي إلى نقاط ضعف')], 0,
    L('Hand-made quality feels rare, lasting and valuable, which gives analog products an edge over fast-changing digital ones.', 'الجودة المصنوعة يدويًا توحي بالندرة والدوام والقيمة، وهذا يمنح المنتجات التناظرية تفوقًا على الرقمية سريعة التغيّر.')),
]

export const protection: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 5,
  cover: cover(L('Unit 5', 'الوحدة 5'), L('Resistance through protection', 'المقاومة عبر الحماية'), L('≈ 30 min', '≈ 30 دقيقة')),
  sections: [
    section({
      id: 'what-protection',
      lessons: ['what-protection'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Why paper still counts the votes', 'لماذا ما زالت الأصوات على الورق'),
      title: L('Protection: why paper still counts the votes', 'الحماية: لماذا ما زالت الأصوات على الورق'),
      standfirst: L('The second route of analog resistance: people prefer the analog version because it keeps them safe from the digital.', 'الطريق الثاني للمقاومة التناظرية: يفضّل الناس النسخة التناظرية لأنها تحميهم من أخطار الرقمي.'),
      blocks: [
        objectives([
          L('What “protection” means as a form of analog resistance', 'ما معنى «الحماية» كشكل من أشكال المقاومة التناظرية'),
          L('Three real examples: paper ballots, paper calendars and analog watches', 'ثلاثة أمثلة حقيقية: أوراق الاقتراع، والتقويمات الورقية، والساعات التناظرية'),
          L('Which features protection relies on, and which digital features it pushes back against', 'على أي ميزات تعتمد الحماية، وأي ميزات رقمية تقاومها'),
        ]),
        html(L(
          `<h3>A pencil, a sheet and a booth</h3><p>Every November, millions of Americans walk into a polling place, often a church, a school or a library, to cast their vote in person. A growing number of polling places use digital voting machines, but most of those machines still produce a paper ballot. The original course notes that around 95% of all votes in the United States are either cast on paper or leave a paper record. And when a result is contested, the recount usually means examining physical pieces of paper. We live in an increasingly digital world, yet American voting remains largely analog.</p><p>It is not alone. Some countries have gone further with digital voting: Brazil has used electronic voting machines across the country since 2000, and Estonia has let citizens vote over the internet since 2005. But most of the votes cast around the world are still marked on paper. In 2009 Germany’s Constitutional Court ruled that the voting machines it had used broke the rule that ordinary citizens must be able to check how votes are counted, and the country went back to paper.</p>`,
          `<h3>قلم رصاص وورقة ومقصورة</h3><p>كل نوفمبر يدخل ملايين الأمريكيين مراكز الاقتراع، وكثيرًا ما تكون كنيسة أو مدرسة أو مكتبة، ليُدلوا بأصواتهم حضوريًا. يستخدم عدد متزايد من المراكز آلات تصويت رقمية، لكن معظم هذه الآلات ما زال يُخرج ورقة اقتراع. ويذكر المساق الأصلي أن نحو 95% من الأصوات في الولايات المتحدة إما تُدلى على الورق وإما تترك سجلًا ورقيًا. وحين يُطعن في نتيجة تعني إعادة العدّ عادةً فحص أوراق مادية. نعيش في عالم يزداد رقمية، ومع ذلك يبقى التصويت الأمريكي تناظريًا إلى حد كبير.</p><p>وليست الولايات المتحدة وحدها في ذلك. فقد ذهبت بعض الدول أبعد في التصويت الرقمي: تستخدم البرازيل آلات التصويت الإلكترونية في أنحاء البلاد منذ عام 2000، وتتيح إستونيا لمواطنيها التصويت عبر الإنترنت منذ عام 2005. لكن معظم الأصوات في العالم ما زالت تُعلَّم على الورق. وفي عام 2009 قضت المحكمة الدستورية الألمانية بأن آلات التصويت التي استُعملت في البلاد خالفت مبدأ أن يتمكن المواطن العادي من التحقق من طريقة عدّ الأصوات، فعادت ألمانيا إلى الورق.</p>`,
        )),
        diagram({
          fig: L('Figure', 'شكل'),
          title: L('Of every 100 votes in US elections', 'من كل 100 صوت في الانتخابات الأمريكية'),
          src: '/diagrams/votes-paper.svg',
          alt: L(
            'A grid of 100 squares, one per vote: 95 dark squares next to a paper ballot, 5 blue squares next to a screen.',
            'شبكة من 100 مربع، مربع لكل صوت: 95 مربعًا داكنًا بجانب ورقة اقتراع، و5 مربعات زرقاء بجانب شاشة.',
          ),
          caption: L('Dark, beside a ballot: cast on paper or leaving a paper record. Blue, beside a screen: digital only. Approximate, as the original course notes.', 'الداكن بجانب الورقة: يُدلى على الورق أو يترك سجلًا ورقيًا. الأزرق بجانب الشاشة: رقمي فقط. أرقام تقريبية كما يذكرها المساق الأصلي.'),
        }),
        html(L(
          `<h3>Why paper?</h3><p>One key reason is protection. In many countries, voting is seen as one of citizens’ most precious rights and most important duties, so the integrity of the process matters enormously. People expect their votes to be recorded accurately and counted fairly. Whether or not it is true, many people believe a digital vote is easier to hack or manipulate than a physical one. Election security experts often call paper ballots the gold standard because a paper record can be audited: if anyone doubts the result, the sheets can be counted again by hand. Ordinary tools, a sheet of paper and a pencil, protect people from the dangers of the digital.</p><p>This gives our definition. <strong>Protection</strong> is the condition in which an analog product or service is preferred to its digital alternative because it shields its users from some danger, real or perceived, of living in the digital world.</p>`,
          `<h3>لماذا الورق؟</h3><p>أحد الأسباب الرئيسية هو الحماية. ففي بلدان كثيرة يُنظر إلى التصويت على أنه من أثمن حقوق المواطنين وأهم واجباتهم، ولذلك تهمّ نزاهة العملية كثيرًا. يتوقع الناس أن تُسجَّل أصواتهم بدقة وأن تُعدّ بعدل. وسواء كان ذلك صحيحًا أم لا، يعتقد كثيرون أن الصوت الرقمي أسهل اختراقًا أو تلاعبًا من الصوت المادي. ويصف خبراء أمن الانتخابات أوراق الاقتراع كثيرًا بأنها المعيار الذهبي لأن السجل الورقي يمكن تدقيقه: إن شكّ أحد في النتيجة أمكن عدّ الأوراق من جديد يدويًا. أدوات عادية، ورقة وقلم رصاص، تحمي الناس من أخطار الرقمي.</p><p>ومن هنا تعريفنا. <strong>الحماية</strong> هي الحالة التي يُفضَّل فيها منتج أو خدمة تناظرية على البديل الرقمي لأنه يقي مستخدميه خطرًا ما، حقيقيًا أو متصوَّرًا، من أخطار العيش في العالم الرقمي.</p>`,
        )),
        exercise('dmpro-q001'),
        exercise('dmpro-q002'),
        html(L(
          `<h3>The features behind protection</h3><p>Protection usually leans on the analog feature of <strong>tangibility</strong>, a sheet you can hold and recount, and sometimes on <strong>anonymity</strong>, a ballot with no name on it. It also grows when two digital features from unit 1 start to feel like limitations rather than benefits. <strong>Visibility</strong> and <strong>trackability</strong> make our lives easy to see and easy to follow, and more and more people worry where that leads: lost privacy, identity theft and even bullying. So they look for analog products and services that avoid these consequences.</p>`,
          `<h3>الميزات خلف الحماية</h3><p>تعتمد الحماية عادةً على الميزة التناظرية <strong>الملموسية</strong>، أي ورقة يمكن إمساكها وإعادة عدّها، وأحيانًا على <strong>إخفاء الهوية</strong>، أي ورقة اقتراع لا تحمل اسمًا. وتزداد قوتها أيضًا حين تبدأ ميزتان رقميتان من الوحدة الأولى في الظهور كقيود لا كمزايا. <strong>الظهور</strong> و<strong>قابلية التتبّع</strong> يجعلان حياتنا سهلة الرؤية وسهلة التتبّع، ويقلق عدد متزايد من الناس مما قد يقود إليه ذلك: فقدان الخصوصية، وسرقة الهوية، بل والتنمّر. لذلك يبحثون عن منتجات وخدمات تناظرية تتجنّب هذه العواقب.</p>`,
        )),
        exercise('dmpro-q003'),
        html(L(
          `<h3>Paper calendars: protecting attention and memory</h3><p>In a digital age, you might expect everyone to keep their appointments on a phone or a computer, and many people do. Yet paper planners and diaries have kept a loyal market, and sales have grown in several recent years. One possible reason is psychological protection. Research in cognitive psychology suggests that writing something down by hand, rather than typing it, makes it easier to remember. And a calendar that is not connected to a device cannot interrupt you: there is no email, social media feed or cat video one tap away, so it is easier to focus on the next meeting.</p><h3>Analog watches: protection under water and in the air</h3><p>Digital watches usually offer more functions than analog ones. Yet many divers and pilots prefer traditional analog chronograph and diving watches for high-risk work. Such watches are at least as precise for their purpose, and they are reliable because they depend less on batteries, signals or other technology. Their large dials are easy to read when visibility is poor, and their large rotating bezels can be set even while wearing thick gloves. For people whose safety depends on timing, the old-fashioned watch offers physical protection and a greater sense of confidence.</p>`,
          `<h3>التقويمات الورقية: حماية الانتباه والذاكرة</h3><p>في العصر الرقمي قد تتوقع أن الجميع يحفظون مواعيدهم على الهاتف أو الحاسوب، وكثيرون يفعلون ذلك فعلًا. ومع ذلك احتفظت المفكرات والتقويمات الورقية بسوق وفيّة، ونمت مبيعاتها في عدة سنوات مؤخرًا. أحد الأسباب المحتملة هو الحماية النفسية. تشير أبحاث علم النفس المعرفي إلى أن كتابة الشيء باليد، بدلًا من طباعته، تجعل تذكّره أسهل. والتقويم غير المتصل بجهاز لا يستطيع مقاطعتك: لا بريد إلكتروني ولا صفحة تواصل ولا مقطع قطط على بُعد لمسة، فيسهل التركيز على الاجتماع التالي.</p><h3>الساعات التناظرية: حماية تحت الماء وفي الجو</h3><p>تقدّم الساعات الرقمية عادةً وظائف أكثر من التناظرية. ومع ذلك يفضّل كثير من الغواصين والطيارين ساعات الكرونوغراف والغوص التناظرية التقليدية في الأعمال عالية الخطورة. فهذه الساعات دقيقة لغرضها على الأقل بقدر الرقمية، وهي موثوقة لأنها أقل اعتمادًا على البطاريات أو الإشارات أو غيرها من التقنيات. ميناؤها الكبير سهل القراءة حين تكون الرؤية ضعيفة، وإطارها الدوّار الكبير يمكن ضبطه حتى مع ارتداء قفازات سميكة. ولمن تعتمد سلامتهم على التوقيت، تمنح الساعة التقليدية حماية جسدية وإحساسًا أكبر بالثقة.</p>`,
        )),
        box('example', L('Sunrise Bakery: where can it protect?', 'مخبز الشروق: أين يستطيع أن يحمي؟'), L(
          `<p>Some regulars dislike apps that want their email and track every purchase. The bakery can keep a simple paper stamp card that needs no account, keep accepting cash, and promise never to sell customers’ details. None of this is old-fashioned for its own sake: each choice shields customers from a digital worry, and it can say so on a small sign by the till.</p>`,
          `<p>بعض الزبائن الدائمين لا يحبون التطبيقات التي تطلب بريدهم الإلكتروني وتتتبّع كل مشترياتهم. يستطيع المخبز أن يُبقي بطاقة أختام ورقية بسيطة لا تحتاج إلى حساب، وأن يواصل قبول النقد، وأن يتعهّد بألا يبيع بيانات عملائه أبدًا. ليس في هذا تمسّك بالقديم لذاته: كل خيار يحمي العملاء من قلق رقمي، ويستطيع المخبز أن يقول ذلك على لافتة صغيرة بجانب الصندوق.</p>`,
        )),
        takeaways([
          L('Protection is when analog is preferred because it shields people from a danger of the digital world, real or perceived.', 'الحماية هي حين يُفضَّل التناظري لأنه يقي الناس خطرًا من أخطار العالم الرقمي، حقيقيًا أو متصوَّرًا.'),
          L('Paper ballots, paper calendars and analog watches all resist the digital through protection.', 'أوراق الاقتراع والتقويمات الورقية والساعات التناظرية تقاوم الرقمي كلها عبر الحماية.'),
          L('Protection relies on tangibility and anonymity, and grows when visibility and trackability feel risky.', 'تعتمد الحماية على الملموسية وإخفاء الهوية، وتقوى حين يبدو الظهور وقابلية التتبّع محفوفين بالمخاطر.'),
        ]),
      ],
    }),

    section({
      id: 'protection-ideas',
      lessons: ['protection-ideas'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Three things to know', 'ثلاثة أمور يجب معرفتها'),
      title: L('Protection: three things to know', 'الحماية: ثلاثة أمور يجب معرفتها'),
      standfirst: L('Digital can be harmful, protection comes in many forms, and almost all of it means disconnecting.', 'الرقمي قد يكون ضارًا، والحماية تأتي بأشكال كثيرة، وكلها تقريبًا تعني الانفصال.'),
      blocks: [
        objectives([
          L('The kinds of harm the digital world can do', 'أنواع الضرر التي قد يُلحقها العالم الرقمي'),
          L('Why one analog product rarely protects against everything', 'لماذا نادرًا ما يحمي منتج تناظري واحد من كل شيء'),
          L('Why disconnecting is at the heart of protection', 'لماذا يقع الانفصال في قلب الحماية'),
        ]),
        html(L(
          `<h3>1. Digital can be harmful</h3><p>The digital world has given us a great deal, but a growing body of research suggests that too much time in it can harm our minds, our bodies, our relationships and even how we see ourselves. Studies in the United Kingdom have linked heavy social media use among young people with anxiety, depression and a fear of missing out. Research in the United States suggests that our reliance on screens, especially late in the evening, can disturb sleep, and long hours sitting with devices have been linked with weight gain.</p><p>The dangers are financial too. Identity theft, stolen card numbers and online bank fraud cost people money and peace of mind every day. A lot of these risks come from the same features that make digital attractive: we are easy to reach, easy to see and easy to track. That is why some of the strongest analog offerings today are not selling nostalgia; they are selling safety.</p>`,
          `<h3>1. الرقمي قد يكون ضارًا</h3><p>منحنا العالم الرقمي الكثير، لكن عددًا متزايدًا من الأبحاث يشير إلى أن قضاء وقت طويل فيه قد يضر بعقولنا وأجسادنا وعلاقاتنا، بل وبنظرتنا إلى أنفسنا. ربطت دراسات في المملكة المتحدة بين الاستخدام المكثف لمواقع التواصل بين الشباب والقلق والاكتئاب والخوف من تفويت شيء. وتشير أبحاث في الولايات المتحدة إلى أن اعتمادنا على الشاشات، خاصة في ساعات المساء المتأخرة، قد يُفسد النوم، وقد رُبطت الساعات الطويلة من الجلوس مع الأجهزة بزيادة الوزن.</p><p>والأخطار مالية أيضًا. سرقة الهوية وأرقام البطاقات المسروقة والاحتيال المصرفي عبر الإنترنت تكلّف الناس مالًا وراحة بال كل يوم. وكثير من هذه المخاطر يأتي من الميزات نفسها التي تجعل الرقمي جذابًا: يسهل الوصول إلينا ورؤيتنا وتتبّعنا. لهذا فإن بعض أقوى العروض التناظرية اليوم لا تبيع الحنين إلى الماضي، بل تبيع الأمان.</p>`,
        )),
        exercise('dmpro-q004'),
        html(L(
          `<h3>2. Protection comes in many forms</h3><p>If the digital world can harm us physically, psychologically, socially and financially, then we need protection in many forms. Unfortunately, most analog products and services protect us from only one or two of these dangers. A paper ballot mainly protects our rights as citizens. A paper calendar mainly offers psychological protection from feeling overly dependent on our devices. Cash protects our privacy and our money, but does nothing for our sleep. So people who are worried about the digital tend to use several forms of analog resistance together to get fuller protection.</p>`,
          `<h3>2. الحماية تأتي بأشكال كثيرة</h3><p>إذا كان العالم الرقمي قد يضرّنا جسديًا ونفسيًا واجتماعيًا وماليًا، فنحن نحتاج إلى حماية بأشكال كثيرة. لكن معظم المنتجات والخدمات التناظرية، للأسف، تحمينا من خطر أو خطرين فقط. ورقة الاقتراع تحمي أساسًا حقوقنا كمواطنين. والتقويم الورقي يقدّم أساسًا حماية نفسية من الشعور بالاعتماد المفرط على أجهزتنا. والنقد يحمي خصوصيتنا ومالنا، لكنه لا يفعل شيئًا لنومنا. لذلك يميل من يقلقون من الرقمي إلى استخدام عدة أشكال من المقاومة التناظرية معًا للحصول على حماية أشمل.</p>`,
        )),
        table(
          [L('Analog choice', 'الخيار التناظري'), L('The digital danger it shields from', 'الخطر الرقمي الذي يقي منه'), L('Form of protection', 'شكل الحماية')],
          [
            [L('Paper ballot', 'ورقة الاقتراع'), L('A vote hacked or changed from afar', 'صوت يُخترق أو يُغيَّر عن بُعد'), L('Civic: our rights as citizens', 'مدنية: حقوقنا كمواطنين')],
            [L('Paper calendar', 'التقويم الورقي'), L('Distraction and dependence on devices', 'التشتّت والاعتماد على الأجهزة'), L('Psychological', 'نفسية')],
            [L('Analog diving watch', 'ساعة الغوص التناظرية'), L('A failed battery or signal at a critical moment', 'بطارية أو إشارة تتعطل في لحظة حرجة'), L('Physical', 'جسدية')],
            [L('Paying in cash', 'الدفع نقدًا'), L('Tracking and card theft', 'التتبّع وسرقة البطاقات'), L('Financial and privacy', 'مالية وخصوصية')],
            [L('Phones off at dinner', 'الهواتف مطفأة على العشاء'), L('Screens crowding out family time', 'الشاشات تزاحم وقت العائلة'), L('Social', 'اجتماعية')],
          ],
        ),
        exercise('dmpro-q005'),
        html(L(
          `<h3>3. Disconnected</h3><p>Different analog products protect us in different ways, but almost all of them share one thing: they <strong>disconnect</strong> us from the internet, in some way, for some time. A ballot box, a diary, a mechanical watch and a banknote are not online. Being disconnected cuts the dangers of visibility and trackability, because we are harder to find and follow when we are offline. Disconnecting also helps us notice the analog benefits of tangibility again: the food on the plate, the weight of a book, the faces around a table.</p><p>That is why a growing number of families switch off their phones during dinner, and why some restaurants, cafés and holiday places now advertise phone-free tables, rooms or weekends. They protect an important, tangible experience from digital distraction, and many customers are happy to pay for that. For a marketer, disconnection is not a lack of something; it can be the very thing on offer.</p>`,
          `<h3>3. الانفصال</h3><p>تحمينا المنتجات التناظرية المختلفة بطرق مختلفة، لكنها كلها تقريبًا تشترك في أمر واحد: إنها <strong>تفصلنا</strong> عن الإنترنت، بطريقة ما ولمدة ما. صندوق الاقتراع والمفكرة والساعة الميكانيكية والورقة النقدية ليست متصلة بالإنترنت. والانفصال يقلّل أخطار الظهور وقابلية التتبّع، لأنه يصعب العثور علينا وتتبّعنا ونحن خارج الإنترنت. ويساعدنا الانفصال أيضًا على أن نلتفت من جديد إلى مزايا الملموسية التناظرية: الطعام في الطبق، وثِقل الكتاب، والوجوه حول المائدة.</p><p>لهذا يطفئ عدد متزايد من العائلات هواتفهم أثناء العشاء، ولهذا تعلن بعض المطاعم والمقاهي وأماكن العطلات اليوم عن طاولات أو غرف أو عطلات نهاية أسبوع بلا هواتف. إنها تحمي تجربة مهمة وملموسة من التشتّت الرقمي، ويسعد كثير من العملاء بالدفع مقابل ذلك. وبالنسبة للمسوّق فإن الانفصال ليس نقصًا في شيء، بل قد يكون هو نفسه ما يُعرض.</p>`,
        )),
        exercise('dmpro-q006'),
        box('example', L('Sunrise Bakery: three ideas in practice', 'مخبز الشروق: ثلاث أفكار عمليًا'), L(
          `<p><strong>Harm:</strong> parents say their children spend breakfast on tablets. <strong>Forms:</strong> a paper stamp card protects privacy; a quiet corner protects attention. <strong>Disconnect:</strong> a “Saturday slow breakfast” at the bakery’s two small tables, with a basket for phones and a free pastry for anyone who leaves theirs in it until the plates are empty.</p>`,
          `<p><strong>الضرر:</strong> يقول آباء وأمهات إن أطفالهم يقضون الفطور مع الأجهزة اللوحية. <strong>الأشكال:</strong> بطاقة الأختام الورقية تحمي الخصوصية، والركن الهادئ يحمي الانتباه. <strong>الانفصال:</strong> «فطور السبت الهادئ» على طاولتي المخبز الصغيرتين، مع سلة للهواتف ومعجّنة مجانية لكل من يترك هاتفه فيها حتى تفرغ الأطباق.</p>`,
        )),
        takeaways([
          L('Too much digital can harm body, mind, relationships and money.', 'الإفراط في الرقمي قد يضر بالجسد والعقل والعلاقات والمال.'),
          L('Each analog product protects against only a few dangers, so people combine them.', 'كل منتج تناظري يحمي من أخطار قليلة فقط، لذلك يجمع الناس بينها.'),
          L('Almost all protection means disconnecting, and that can be the offer itself.', 'كل حماية تقريبًا تعني الانفصال، وقد يكون الانفصال هو العرض نفسه.'),
        ]),
      ],
    }),

    section({
      id: 'protection-tips',
      lessons: ['protection-tips'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Four tips for protection', 'أربع نصائح للحماية'),
      title: L('Protection: four tips for marketers', 'الحماية: أربع نصائح للمسوّقين'),
      standfirst: L('Keep it low-tech, turn digital strengths into weaknesses, offer anonymity and celebrate craftsmanship.', 'اجعلها بسيطة التقنية، وحوّل نقاط قوة الرقمي إلى نقاط ضعف، وقدّم إخفاء الهوية، واحتفِ بالحِرفية.'),
      blocks: [
        objectives([
          L('Why simple, low-tech products can be a strength', 'لماذا قد تكون المنتجات البسيطة قليلة التقنية نقطة قوة'),
          L('How to present digital strengths as risks, honestly', 'كيف تقدّم نقاط قوة الرقمي كمخاطر، بصدق'),
          L('How anonymity and craftsmanship add value to analog offerings', 'كيف يضيف إخفاء الهوية والحِرفية قيمة إلى العروض التناظرية'),
        ]),
        html(L(
          `<h3>1. Leverage low tech</h3><p>The examples in this unit share something: they are <strong>low-tech</strong>. Switches, gears, springs and sheets of paper. That simplicity is not a weakness to hide; it is the very thing that sets them apart from the high-tech digital world. If you create or market an analog offering, keep it simple. Rather than inventing a new technology, think about how an old analog technology could appeal to people looking for protection from the digital.</p><p>The course’s favourite, if slightly annoying, example is the fidget spinner: a small toy made of plastic and metal bearings that connects to nothing but your hand. It became a worldwide craze in 2017. It does almost nothing, and that is the point: it gives restless hands something to do without a screen, a notification or a battery.</p>`,
          `<h3>1. استفد من التقنية البسيطة</h3><p>تشترك أمثلة هذه الوحدة في أمر: إنها <strong>بسيطة التقنية</strong>. مفاتيح وتروس ونوابض وأوراق. وهذه البساطة ليست ضعفًا يجب إخفاؤه، بل هي ما يميّزها عن عالم التقنية الرقمية المتقدمة. إن كنت تصنع عرضًا تناظريًا أو تسوّقه فاجعله بسيطًا. بدلًا من اختراع تقنية جديدة، فكّر في كيف يمكن لتقنية تناظرية قديمة أن تجذب أناسًا يبحثون عن حماية من الرقمي.</p><p>المثال المفضّل في المساق، وإن كان مزعجًا بعض الشيء، هو لعبة الدوّامة: لعبة صغيرة من البلاستيك ومحامل معدنية لا تتصل بشيء سوى يدك. صارت هوسًا عالميًا عام 2017. إنها لا تفعل شيئًا تقريبًا، وهذا هو المقصود: تمنح الأيدي القلقة ما تنشغل به بلا شاشة ولا إشعار ولا بطارية.</p>`,
        )),
        exercise('dmpro-q007'),
        html(L(
          `<h3>2. Turn digital strengths into weaknesses</h3><p>The digital is simply not as novel as it used to be. The IBM personal computer appeared in 1981. Amazon opened its online store in 1995, Wikipedia launched in 2001, and smartphones have been in our pockets for well over fifteen years. Most of us now take the digital world for granted, and it has lost some of its shine. As the novelty wears off, people notice its dangers more: too much visibility, and the risks of being tracked through our digital footprints.</p><p>So digital strengths such as visibility and trackability can now, in some cases, be presented as weaknesses, and used to market analog protection against them. Some toy makers and shops, for example, proudly sell old-fashioned toys, stuffed animals, wooden blocks and modelling clay, with the promise of “no batteries and no blinking lights”. Do it honestly: point to real concerns people already have, and never invent fears to sell a product.</p><h3>3. The power of anonymity</h3><p>Almost everything we do in the digital world, from browsing to buying, leaves a trail of “digital exhaust” that can be uncovered later. Reports regularly suggest that even our phones collect more about us than we realise. As more people understand this, they value <strong>anonymity</strong>. Most people in rich economies have bank cards and bank online, yet cash is still widely used. When you pay in cash, nobody except the person you pay knows what you bought, how much it cost or when you bought it. That protects privacy and removes the risk of digital theft.</p>`,
          `<h3>2. حوّل نقاط قوة الرقمي إلى نقاط ضعف</h3><p>الرقمي ببساطة لم يعد جديدًا كما كان. ظهر الحاسوب الشخصي من IBM عام 1981، وافتتحت أمازون متجرها الإلكتروني عام 1995، وانطلقت ويكيبيديا عام 2001، وتسكن الهواتف الذكية جيوبنا منذ أكثر من خمسة عشر عامًا. صار معظمنا يعدّ العالم الرقمي أمرًا مسلّمًا به، وفقد شيئًا من بريقه. ومع زوال الجِدّة يلاحظ الناس أخطاره أكثر: الظهور المفرط، ومخاطر تتبّعنا عبر آثارنا الرقمية.</p><p>لذلك يمكن اليوم، في بعض الحالات، تقديم نقاط قوة الرقمي، كالظهور وقابلية التتبّع، على أنها نقاط ضعف، واستعمالها لتسويق حماية تناظرية منها. فبعض صانعي الألعاب ومتاجرها مثلًا يبيعون بفخر ألعابًا تقليدية، دمى محشوة ومكعبات خشبية وصلصال تشكيل، مع وعد بأن تكون «بلا بطاريات ولا أضواء وامضة». افعل ذلك بصدق: أشِر إلى مخاوف حقيقية لدى الناس أصلًا، ولا تختلق مخاوف لتبيع منتجًا.</p><h3>3. قوة إخفاء الهوية</h3><p>كل ما نفعله تقريبًا في العالم الرقمي، من التصفح إلى الشراء، يترك أثرًا من «العادم الرقمي» يمكن الكشف عنه لاحقًا. وتشير تقارير كثيرة إلى أن هواتفنا نفسها تجمع عنا أكثر مما ندرك. ومع ازدياد فهم الناس لذلك يزداد تقديرهم <strong>لإخفاء الهوية</strong>. فمعظم الناس في الاقتصادات الغنية لديهم بطاقات مصرفية ويتعاملون مع البنوك عبر الإنترنت، ومع ذلك ما زال النقد مستخدمًا على نطاق واسع. حين تدفع نقدًا لا يعرف أحد سوى من تدفع له ماذا اشتريت ولا بكم ولا متى. وهذا يحمي الخصوصية ويزيل خطر السرقة الرقمية.</p>`,
        )),
        exercise('dmpro-q008'),
        html(L(
          `<p>Marketers can use the power of anonymity in other areas too. Airlines, cafés and hotels, for example, can present their spaces as safe places to meet in person and discuss sensitive matters, away from the risks of sharing them online.</p><h3>4. Celebrate craftsmanship</h3><p>Beyond protection, analog offerings can add value by celebrating <strong>craftsmanship</strong>, the quality of design and work shown in something made by hand. In a fast-changing digital world the idea is very appealing: crafted objects feel rare, well made and valuable, and they give a sense of permanence and stability that matters to our wellbeing. The things we think of as highly crafted, a hand-built car or a pair of shoes, are usually analog.</p><p>The course’s example is Shinola, a company founded in 2011 in Detroit that makes watches, bicycles and leather goods, many of them expensive. Its marketing talks as much about how the products are made, by hand, in an American city with a long industrial history, as about the products themselves. Analog marketers can do the same: show the hands, the tools and the time behind the product, because those are exactly what a digital competitor cannot copy.</p>`,
          `<p>ويستطيع المسوّقون استخدام قوة إخفاء الهوية في مجالات أخرى أيضًا. فشركات الطيران والمقاهي والفنادق مثلًا تستطيع تقديم أماكنها على أنها ملاذ آمن للقاء الناس وجهًا لوجه ومناقشة الأمور الحساسة، بعيدًا عن مخاطر تداولها على الإنترنت.</p><h3>4. احتفِ بالحِرفية</h3><p>إلى جانب الحماية تستطيع العروض التناظرية إضافة قيمة بالاحتفاء <strong>بالحِرفية</strong>، أي جودة التصميم والعمل في شيء صُنع باليد. وفي عالم رقمي سريع التغيّر تبدو الفكرة جذابة جدًا: الأشياء المصنوعة بحِرفية توحي بالندرة والإتقان والقيمة، وتمنح إحساسًا بالدوام والاستقرار يهمّ راحتنا النفسية. والأشياء التي نعدّها مصنوعة بحِرفية عالية، كسيارة مجمّعة يدويًا أو حذاء، تكون في الغالب تناظرية.</p><p>مثال المساق هو شينولا، وهي شركة تأسست عام 2011 في ديترويت وتصنع ساعات ودراجات ومنتجات جلدية، كثير منها غالٍ. يتحدث تسويقها عن كيفية صنع المنتجات، يدويًا وفي مدينة أمريكية ذات تاريخ صناعي طويل، بقدر ما يتحدث عن المنتجات نفسها. ويستطيع مسوّقو العروض التناظرية فعل الشيء نفسه: أظهِر الأيدي والأدوات والوقت خلف المنتج، لأن هذه بالضبط هي ما لا يستطيع المنافس الرقمي نسخه.</p>`,
        )),
        exercise('dmpro-q009'),
        exercise('dmpro-q010'),
        box('example', L('Sunrise Bakery: the four tips', 'مخبز الشروق: النصائح الأربع'), L(
          `<p><strong>Low tech:</strong> a brass bell on the door and a hand-turned bread slicer customers can watch. <strong>Strengths into weaknesses:</strong> “No app, no account: just bread.” <strong>Anonymity:</strong> cash always welcome, and a paper card instead of a phone number. <strong>Craftsmanship:</strong> a short photo story on the wall of the 5 am bake, the hands shaping the dough and the sourdough starter kept alive for twelve years.</p>`,
          `<p><strong>التقنية البسيطة:</strong> جرس نحاسي على الباب وآلة تقطيع خبز تُدار باليد يشاهدها الزبائن. <strong>نقاط القوة كنقاط ضعف:</strong> «لا تطبيق ولا حساب: خبز فقط». <strong>إخفاء الهوية:</strong> النقد مرحّب به دائمًا، وبطاقة ورقية بدلًا من رقم الهاتف. <strong>الحِرفية:</strong> قصة مصوّرة قصيرة على الجدار عن خَبز الخامسة صباحًا، والأيدي التي تشكّل العجين، والخميرة الأم التي يُحافظ عليها حيّة منذ اثني عشر عامًا.</p>`,
        )),
        takeaways([
          L('Low-tech simplicity can be the main selling point of an analog offering.', 'البساطة قليلة التقنية قد تكون نقطة البيع الرئيسية للعرض التناظري.'),
          L('Visibility and trackability can be presented as risks, honestly, to market protection.', 'يمكن تقديم الظهور وقابلية التتبّع كمخاطر، بصدق، لتسويق الحماية.'),
          L('Anonymity and craftsmanship add value that digital competitors cannot copy.', 'إخفاء الهوية والحِرفية يضيفان قيمة لا يستطيع المنافسون الرقميون نسخها.'),
        ]),
      ],
    }),
  ],
  questions,
}
