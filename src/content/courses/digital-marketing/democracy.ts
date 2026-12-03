// Original course content. Real companies are described from public facts as examples, not endorsements. Sunrise
// Bakery is fictional, the course's running example. Figures marked as illustrations are made up for teaching.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'democracy'
const P = 'dmdem'

const questions = [
  mcq(P, W, 1, 'definition',
    L('In this course, “democracy” as a route to digital dominance means a digital offering is preferred because…', 'في هذا المساق، «الديمقراطية» كطريق إلى الهيمنة الرقمية تعني أن العرض الرقمي مفضّل لأنه…'),
    [L('it gives more people access and a voice', 'يمنح عددًا أكبر من الناس وصولًا وصوتًا'), L('it is run by an elected government', 'تديره حكومة منتخبة'), L('it is cheaper than the analog version', 'أرخص من النسخة التناظرية')], 0,
    L('Democracy here is about access and inclusion: more people can take part, be heard and choose, thanks to digital tools.', 'الديمقراطية هنا تتعلق بالوصول والشمول: يستطيع عدد أكبر من الناس أن يشاركوا ويُسمَعوا ويختاروا بفضل الأدوات الرقمية.')),
  mcq(P, W, 2, 'reviews',
    L('Before online review sites, why could two famous TV critics shape what a whole country thought of a film?', 'قبل مواقع المراجعات، لماذا استطاع ناقدان تلفزيونيان مشهوران تشكيل رأي بلد كامل في فيلم؟'),
    [L('Only a few people had a platform to make their opinion visible', 'لأن قلة فقط امتلكوا منصة تجعل رأيهم مرئيًا'), L('Everyone agreed with them', 'لأن الجميع اتفقوا معهما'), L('Viewers were not allowed to have opinions', 'لأن المشاهدين لم يكن مسموحًا لهم بإبداء الرأي')], 0,
    L('Many people had opinions, but only critics with a newspaper column or TV show could make theirs visible to others.', 'كان لكثيرين آراء، لكن النقاد الذين يملكون عمودًا صحفيًا أو برنامجًا تلفزيونيًا وحدهم استطاعوا جعل آرائهم مرئية للآخرين.')),
  mcq(P, W, 3, 'features',
    L('Which two digital features does democracy lean on most?', 'على أي ميزتين رقميتين تعتمد الديمقراطية أكثر من غيرهما؟'),
    [L('Visibility and conversability', 'الظهور وقابلية الحوار'), L('Affordability and trackability', 'انخفاض التكلفة وقابلية التتبّع'), L('Tangibility and anonymity', 'الملموسية وإخفاء الهوية')], 0,
    L('Anyone can join the conversation (conversability), and what they say can be seen by anyone, anywhere (visibility).', 'يستطيع أي شخص الانضمام إلى الحوار (قابلية الحوار)، ويمكن لأي شخص في أي مكان رؤية ما يقوله (الظهور).')),
  mcq(P, W, 4, 'trust',
    L('Research suggests people tend to trust reviews by ordinary customers more than a company’s own claims. Why?', 'تشير الأبحاث إلى أن الناس يميلون إلى الثقة بمراجعات العملاء العاديين أكثر من ادعاءات الشركة نفسها. لماذا؟'),
    [L('Customers seem like us and have nothing to sell', 'لأن العملاء يشبهوننا وليس لديهم ما يبيعونه'), L('Customer reviews are checked by the government', 'لأن الحكومة تدقق مراجعات العملاء'), L('Companies are not allowed to advertise', 'لأن الشركات ممنوعة من الإعلان')], 0,
    L('A review from someone like you, with no stake in the sale, feels less biased than a message paid for by the seller.', 'مراجعة من شخص يشبهك ولا مصلحة له في البيع تبدو أقل تحيّزًا من رسالة دفع البائع ثمنها.')),
  mcq(P, W, 5, 'scope',
    L('What is the difference between economies of scale and economies of scope?', 'ما الفرق بين وفورات الحجم ووفورات النطاق؟'),
    [L('Scale: costs fall by making more of one thing. Scope: costs fall by offering many different things', 'الحجم: تنخفض التكاليف بإنتاج المزيد من شيء واحد. النطاق: تنخفض التكاليف بتقديم أشياء كثيرة مختلفة'), L('They mean the same thing', 'تعنيان الشيء نفسه'), L('Scale is for digital firms, scope for analog firms', 'الحجم للشركات الرقمية، والنطاق للشركات التناظرية')], 0,
    L('Scale is about quantity of one product; scope is about variety. Digital democracy tends to win through variety: many films, many opinions, many products.', 'الحجم يتعلق بكمية منتج واحد، والنطاق يتعلق بالتنوّع. وتميل الديمقراطية الرقمية إلى الفوز عبر التنوّع: أفلام كثيرة، وآراء كثيرة، ومنتجات كثيرة.')),
  mcq(P, W, 6, 'prosumer',
    L('Some people who read online film reviews also write them. What idea does that illustrate?', 'بعض من يقرؤون مراجعات الأفلام على الإنترنت يكتبونها أيضًا. أي فكرة يوضّحها ذلك؟'),
    [L('Customers are more than customers: they also create and promote', 'العملاء أكثر من مجرد عملاء: إنهم يصنعون المحتوى ويروّجون أيضًا'), L('Reviews are written by the film studios', 'المراجعات تكتبها شركات الإنتاج'), L('Readers are paid to write reviews', 'القرّاء يتقاضون أجرًا لكتابة المراجعات')], 0,
    L('In democratic offerings, the same people consume, create and share, which is why such firms can spend so little on advertising.', 'في العروض الديمقراطية يستهلك الأشخاص أنفسهم ويصنعون المحتوى ويشاركونه، ولهذا تنفق هذه الشركات القليل جدًا على الإعلان.')),
  mcq(P, W, 7, 'fresh',
    L('A review site adds new reviews every day; a small maker runs a monthly podcast. Which tip are they following?', 'موقع مراجعات يضيف مراجعات جديدة كل يوم، وصانع صغير يقدّم بودكاست شهريًا. أي نصيحة يتبعان؟'),
    [L('Keep it fresh', 'حافظ على التجدد'), L('Splendid isolation', 'العزلة الرائعة'), L('Make a deal', 'قدّم صفقة')], 0,
    L('Digital content goes stale fast. Regular new material gives people a reason to come back.', 'المحتوى الرقمي يتقادم بسرعة، والمادة الجديدة المنتظمة تعطي الناس سببًا للعودة.')),
  mcq(P, W, 8, 'backstage',
    L('A two-person company posts home-made videos showing how its products are made in a garage. Which tip is this?', 'شركة من شخصين تنشر مقاطع منزلية تُظهر كيف تُصنع منتجاتها في مرآب. أي نصيحة هذه؟'),
    [L('A peek backstage, for authenticity', 'نظرة خلف الكواليس، من أجل الأصالة'), L('Provide options', 'قدّم خيارات'), L('Be patient', 'تحلَّ بالصبر')], 0,
    L('Showing the real, unpolished side behind the finished product makes the people feel genuine and relatable.', 'إظهار الجانب الحقيقي غير المصقول خلف المنتج النهائي يجعل الناس يبدون صادقين وقريبين.')),
  mcq(P, W, 9, 'isolation',
    L('Why does this course suggest that democratic offerings suit products used alone?', 'لماذا يقترح هذا المساق أن العروض الديمقراطية تناسب المنتجات التي تُستخدم على انفراد؟'),
    [L('People usually use them alone on their own screen, while sharing in person is an analog strength', 'لأن الناس يستخدمونها عادةً وحدهم على شاشاتهم، بينما المشاركة حضوريًا نقطة قوة تناظرية'), L('Because people dislike company', 'لأن الناس يكرهون الرفقة'), L('Because group products cannot be sold online', 'لأن المنتجات الجماعية لا يمكن بيعها على الإنترنت')], 0,
    L('Reading reviews or watching short videos is mostly done alone. Sociability is hard to digitise, so focus democratic efforts where people consume alone anyway.', 'قراءة المراجعات أو مشاهدة المقاطع القصيرة تجري غالبًا على انفراد. والأُنس الاجتماعي يصعب تحويله رقميًا، فركّز جهود الديمقراطية حيث يستهلك الناس وحدهم أصلًا.')),
  mcq(P, W, 10, 'personality',
    L('What is the paradox of the “cult of personality” in democratic offerings?', 'ما المفارقة في «هالة الشخصية» في العروض الديمقراطية؟'),
    [L('Platforms open to everyone also turn some ordinary people into celebrities', 'المنصات المفتوحة للجميع تحوّل بعض الناس العاديين إلى مشاهير أيضًا'), L('Celebrities are banned from them', 'المشاهير ممنوعون منها'), L('Only celebrities can join them', 'المشاهير وحدهم يستطيعون الانضمام إليها')], 0,
    L('Democracy gives everyone a voice, yet the chance of becoming known is itself a big reason people join and create.', 'الديمقراطية تمنح الجميع صوتًا، ومع ذلك فإن فرصة أن تصبح معروفًا هي نفسها سبب كبير لانضمام الناس وصنعهم للمحتوى.')),
]

export const democracy: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 3,
  cover: cover(L('Unit 3', 'الوحدة 3'), L('Dominance through democracy', 'الهيمنة عبر الديمقراطية'), L('≈ 30 min', '≈ 30 دقيقة')),
  sections: [
    section({
      id: 'what-democracy',
      lessons: ['what-democracy'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('From two critics to everyone', 'من ناقدَين إلى الجميع'),
      title: L('Democracy: from two critics to everyone', 'الديمقراطية: من ناقدَين إلى الجميع'),
      standfirst: L('The second route to digital dominance: giving many more people access, a voice and a stage.', 'الطريق الثاني إلى الهيمنة الرقمية: منح عدد أكبر بكثير من الناس وصولًا وصوتًا ومنصة.'),
      blocks: [
        objectives([
          L('What “democracy” means as a route to digital dominance', 'ما معنى «الديمقراطية» كطريق إلى الهيمنة الرقمية'),
          L('Three real examples: film reviews, short videos and a two-person company', 'ثلاثة أمثلة حقيقية: مراجعات الأفلام، والمقاطع القصيرة، وشركة من شخصين'),
          L('Which digital features democracy relies on', 'على أي ميزات رقمية تعتمد الديمقراطية'),
        ]),
        html(L(
          `<h3>When two people decided for everyone</h3><p>For decades, what many Americans thought of a new film was shaped by two Chicago critics, Gene Siskel and Roger Ebert, whose weekly TV show reviewed the week’s releases with a famous “thumbs up” or “thumbs down”. Their reviews were sharp and entertaining. But they were two people, from a narrow slice of the audience in age, background and taste, and their view might not match that of millions of viewers.</p><p>Plenty of other people had opinions about films and loved to share them. What they lacked was a <em>platform</em>: a newspaper column, a magazine or a TV slot that made their opinion visible to others. Film reviewing was not a democracy.</p>`,
          `<h3>حين قرّر شخصان عن الجميع</h3><p>لعقود كان رأي كثير من الأمريكيين في الأفلام الجديدة يتشكّل على يد ناقدَين من شيكاغو، جين سيسكل وروجر إيبرت، اللذين كان برنامجهما التلفزيوني الأسبوعي يراجع أفلام الأسبوع بإشارة شهيرة: إبهام للأعلى أو للأسفل. كانت مراجعاتهما ذكية وممتعة، لكنهما كانا شخصين اثنين، يمثلان شريحة ضيقة من الجمهور في العمر والخلفية والذوق، وقد لا يتفق رأيهما مع رأي ملايين المشاهدين.</p><p>كان لكثيرين غيرهما آراء في الأفلام ويحبون مشاركتها، لكن ما كان ينقصهم هو <em>المنصة</em>: عمود في صحيفة أو مجلة أو فقرة على التلفزيون تجعل آراءهم مرئية للآخرين. لم تكن مراجعة الأفلام ديمقراطية.</p>`,
        )),
        html(L(
          `<h3>Rotten Tomatoes: everyone gets a say</h3><p>In 1998 the website Rotten Tomatoes launched. It gathers reviews from hundreds of professional critics <em>and</em> from ordinary viewers, and turns them into overall scores. Instead of one or two opinions, a film-goer now sees a wide range of views before buying a ticket, and can add their own review afterwards. The site became one of the most-watched sources of film opinion in the United States, influential enough that studios pay close attention to it when they make and market films.</p><p>This is our definition in action. <strong>Democracy</strong> is the condition in which a digital product or service is preferred to its analog alternative because it gives <strong>greater access and inclusion</strong> through digital tools. A newspaper review gives one person’s opinion and keeps readers in the role of consumers; the review site gives many opinions and lets readers become reviewers too.</p>`,
          `<h3>Rotten Tomatoes: لكل شخص رأي</h3><p>في عام 1998 انطلق موقع Rotten Tomatoes. يجمع الموقع مراجعات مئات النقاد المحترفين <em>والمشاهدين</em> العاديين، ويحوّلها إلى تقييمات إجمالية. بدلًا من رأي أو رأيين يرى روّاد السينما الآن طيفًا واسعًا من الآراء قبل شراء التذكرة، ويستطيعون إضافة مراجعاتهم بعد المشاهدة. صار الموقع من أكثر مصادر الرأي في الأفلام متابعةً في الولايات المتحدة، وبلغ تأثيره حدًّا يجعل شركات الإنتاج تتابعه عن كثب حين تصنع أفلامها وتسوّقها.</p><p>هذا هو تعريفنا عمليًا. <strong>الديمقراطية</strong> هي الحالة التي يُفضَّل فيها منتج أو خدمة رقمية على البديل التناظري لأنه يمنح <strong>وصولًا وشمولًا أكبر</strong> عبر الأدوات الرقمية. المراجعة الصحفية تقدّم رأي شخص واحد وتُبقي القرّاء في دور المستهلكين، أما موقع المراجعات فيقدّم آراء كثيرة ويتيح للقرّاء أن يصبحوا هم أيضًا مراجعين.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Voices behind one film’s verdict', 'الأصوات خلف الحكم على فيلم واحد'),
          src: '/diagrams/many-voices.svg',
          alt: L('Left: 2 dots, two critics. Right: a grid of 120 dots, critics and viewers.', 'اليسار: نقطتان، ناقدان. اليمين: شبكة من 120 نقطة، نقاد ومشاهدون.'),
          caption: L('Left: a TV critics’ show. Right: a review site, one dot per review. Illustrative figures; real sites often show many more.', 'اليسار: برنامج نقاد تلفزيوني. اليمين: موقع مراجعات، نقطة لكل مراجعة. أرقام توضيحية، والمواقع الحقيقية تعرض غالبًا أكثر بكثير.'),
        }),
        exercise('dmdem-q001'),
        exercise('dmdem-q002'),
        html(L(
          `<h3>TikTok: anyone can make a hit</h3><p>Before smartphones, making a video and getting people to watch it was expensive and slow: a camera, editing software, and a TV channel or a lucky break to reach an audience. TikTok, launched in China as Douyin in 2016 and worldwide a year later, put a simple capture-and-edit tool in the same app as a huge stage for sharing. Ordinary people from all walks of life have become famous through it. In 2020 a man in Idaho filmed himself skateboarding to work, sipping cranberry juice, to a 1970s rock song; the clip spread around the world within days and later led to acting work. Making short video became a democracy.</p><h3>Studio Neat: two people and a garage</h3><p>Studio Neat was founded in 2010 by two designers, Tom Gerhardt and Dan Provost, and for years they have been its only employees. They began with a crowdfunding campaign for a small phone tripod mount called the Glif, then designed and sold pens, stands, kits and other products from Austin, Texas. Crowdfunding, online stores, small-batch manufacturing and phone video let two people design, make and market products in a way that once needed a factory and a sales force. Making and selling products was democratised.</p>`,
          `<h3>TikTok: أي شخص يستطيع صنع نجاح</h3><p>قبل الهواتف الذكية كان صنع فيديو وإقناع الناس بمشاهدته مكلفًا وبطيئًا: كاميرا، وبرامج مونتاج، وقناة تلفزيونية أو ضربة حظ للوصول إلى جمهور. انطلق تطبيق TikTok في الصين عام 2016 باسم Douyin ثم في العالم بعد عام، فجمع أداة بسيطة للتصوير والمونتاج مع منصة ضخمة للمشاركة في التطبيق نفسه. صار أناس عاديون من كل مناحي الحياة مشهورين عبره. ففي عام 2020 صوّر رجل في ولاية أيداهو نفسه وهو يتزلج على لوحه في طريقه إلى العمل، يرتشف عصير التوت البري على أنغام أغنية روك من السبعينيات، فانتشر المقطع حول العالم خلال أيام، وقاده لاحقًا إلى أعمال تمثيلية. صار صنع المقاطع القصيرة ديمقراطية.</p><h3>Studio Neat: شخصان ومرآب</h3><p>أسس مصمّمان، توم غيرهارت ودان بروفوست، شركة Studio Neat عام 2010، وظلا لسنوات موظفيها الوحيدين. بدآ بحملة تمويل جماعي لحامل صغير لتثبيت الهاتف على حامل ثلاثي اسمه Glif، ثم صمّما وباعا أقلامًا وحوامل وأطقمًا ومنتجات أخرى من أوستن في تكساس. التمويل الجماعي والمتاجر الإلكترونية والتصنيع بدفعات صغيرة وفيديو الهاتف أتاحت لشخصين أن يصمّما المنتجات ويصنعاها ويسوّقاها بطريقة كانت تتطلب في السابق مصنعًا وفريق مبيعات. صار صنع المنتجات وبيعها ديمقراطيًا.</p>`,
        )),
        exercise('dmdem-q003'),
        html(L(
          `<h3>The features behind democracy</h3><p>All three examples lean on two of the four digital features from unit 1. <strong>Conversability</strong> lets ordinary people take part: write a review, post a video, answer a comment. <strong>Visibility</strong> makes what they say seen by anyone, anywhere. Efficiency cuts what people spend; democracy widens who gets to take part.</p>`,
          `<h3>الميزات خلف الديمقراطية</h3><p>الأمثلة الثلاثة كلها تعتمد على ميزتين من الميزات الرقمية الأربع في الوحدة الأولى. <strong>قابلية الحوار</strong> تتيح للناس العاديين أن يشاركوا: أن يكتبوا مراجعة، أو ينشروا مقطعًا، أو يردّوا على تعليق. و<strong>الظهور</strong> يجعل ما يقولونه مرئيًا لأي شخص في أي مكان. الكفاءة تخفّض ما ينفقه الناس، والديمقراطية توسّع دائرة من يشاركون.</p>`,
        )),
        box('example', L('Sunrise Bakery: who gets a voice?', 'مخبز الشروق: من يملك صوتًا؟'), L(
          `<p>Today, only the owner decides what the bakery says about itself, and only friends of customers hear about it. A democratic step would let customers speak: reviews on a map listing, a monthly vote on the next special, or a photo wall of customers’ celebration cakes, shared with their permission.</p>`,
          `<p>اليوم يقرّر المالك وحده ما يقوله المخبز عن نفسه، ولا يسمع به إلا أصدقاء الزبائن. خطوة ديمقراطية تتيح للعملاء أن يتكلموا: مراجعات على صفحة المخبز في الخريطة، وتصويت شهري على الصنف القادم، أو جدار صور لكعكات احتفالات العملاء يُنشر بإذنهم.</p>`,
        )),
        box('keypoint', L('Try it (not scored): add your voice', 'جرّبها (دون تقييم): أضِف صوتك'), L(
          `<p>Most people read online reviews, but only a few ever write one. Pick something you used recently, a restaurant, a product or a trip, and post an honest review on any review site you like. Aim for at least 25 words, be specific about what you liked and why, and check the spelling before you submit. Then ask yourself: before review sites existed, who would ever have heard your opinion?</p>`,
          `<p>معظم الناس يقرؤون المراجعات على الإنترنت، لكن قلة فقط يكتبون واحدة. اختر شيئًا استخدمته مؤخرًا، مطعمًا أو منتجًا أو رحلة، وانشر مراجعة صادقة على أي موقع مراجعات تختاره. اجعلها خمسًا وعشرين كلمة على الأقل، وكن محددًا في ما أعجبك ولماذا، وراجع الإملاء قبل الإرسال. ثم اسأل نفسك: قبل وجود مواقع المراجعات، من كان سيسمع رأيك أصلًا؟</p>`,
        )),
        takeaways([
          L('Democracy is when digital is preferred because it gives more people access, a voice and a stage.', 'الديمقراطية هي حين يُفضَّل الرقمي لأنه يمنح عددًا أكبر من الناس وصولًا وصوتًا ومنصة.'),
          L('Film reviews, short videos and product making were all opened up to ordinary people.', 'مراجعات الأفلام والمقاطع القصيرة وصنع المنتجات صارت كلها مفتوحة للناس العاديين.'),
          L('Democracy relies mainly on conversability and visibility.', 'تعتمد الديمقراطية أساسًا على قابلية الحوار والظهور.'),
        ]),
      ],
    }),

    section({
      id: 'democracy-ideas',
      lessons: ['democracy-ideas'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Three things to know', 'ثلاثة أمور يجب معرفتها'),
      title: L('Democracy: three things to know', 'الديمقراطية: ثلاثة أمور يجب معرفتها'),
      standfirst: L('Higher trust, economies of scope, and customers who are more than customers.', 'ثقة أعلى، ووفورات النطاق، وعملاء أكثر من مجرد عملاء.'),
      blocks: [
        objectives([
          L('Why democratic offerings can earn more trust', 'لماذا قد تكسب العروض الديمقراطية ثقة أكبر'),
          L('The difference between economies of scale and economies of scope', 'الفرق بين وفورات الحجم ووفورات النطاق'),
          L('How customers become creators and promoters', 'كيف يصبح العملاء صانعين للمحتوى ومروّجين'),
        ]),
        html(L(
          `<h3>1. Higher trust</h3><p>A large body of research suggests that reviews written by ordinary customers are trusted more than messages a company pays for. The reason is simple: a customer seems like us and has nothing to sell. Democratic offerings carry that trust with them because their content comes from real people.</p><p>Small makers can benefit too. Studio Neat proudly describes itself as two people working out of a modest space, with no plan to take venture funding, be bought or even hire an employee. That smallness is part of its appeal: buyers feel they are dealing with people, not a faceless corporation. Many film-goers trust audience scores for a similar reason: the people writing them have no link to the film industry.</p><p>Trust has to be protected, though. Fake reviews, paid posts presented as honest opinions and hidden sponsorships destroy exactly what makes democracy valuable, and in many countries they also break consumer law.</p>`,
          `<h3>1. ثقة أعلى</h3><p>تشير أبحاث كثيرة إلى أن المراجعات التي يكتبها عملاء عاديون تحظى بثقة أكبر من الرسائل التي تدفع الشركة ثمنها. السبب بسيط: العميل يشبهنا وليس لديه ما يبيعه. والعروض الديمقراطية تحمل هذه الثقة معها لأن محتواها يأتي من أناس حقيقيين.</p><p>ويمكن للصنّاع الصغار أن يستفيدوا أيضًا. تصف Studio Neat نفسها بفخر بأنها شخصان يعملان من مكان متواضع، بلا نية للحصول على تمويل استثماري أو البيع لشركة أخرى أو حتى توظيف أحد. هذا الصغر جزء من جاذبيتها: يشعر المشترون أنهم يتعاملون مع أشخاص لا مع شركة بلا وجه. ويثق كثير من روّاد السينما بتقييمات الجمهور لسبب مشابه: من يكتبونها لا صلة لهم بصناعة الأفلام.</p><p>لكن الثقة يجب حمايتها. المراجعات المزيفة، والمنشورات المدفوعة المقدّمة على أنها آراء صادقة، والرعاية المخفية، تدمّر تمامًا ما يجعل الديمقراطية قيّمة، وهي في بلدان كثيرة مخالفة لقوانين حماية المستهلك أيضًا.</p>`,
        )),
        exercise('dmdem-q004'),
        html(L(
          `<h3>2. Economies of scope</h3><p>If you have studied a little economics, you have met <strong>economies of scale</strong>: as you make more of one thing, the cost of each unit falls. It is one of the foundations of modern industry, from car plants to supermarkets. A related, less famous idea is <strong>economies of scope</strong>: costs fall not by making more of <em>one</em> thing but by offering <em>many different</em> things that share the same base.</p><p>Digital democracy is closer to scope than to scale. A review site gives film-goers reviews of thousands of films and a wide variety of opinions about each, all on the same platform. Studio Neat, just two people, offers many different products from the same design skills, website and audience. Because the extra cost of one more digital offering is so low, variety becomes affordable in a way it never was on a shop shelf.</p>`,
          `<h3>2. وفورات النطاق</h3><p>إن درست شيئًا من الاقتصاد فقد صادفت <strong>وفورات الحجم</strong>: كلما أنتجت المزيد من شيء واحد انخفضت تكلفة الوحدة. إنها من أسس الصناعة الحديثة، من مصانع السيارات إلى المتاجر الكبرى. وهناك فكرة قريبة منها وأقل شهرة هي <strong>وفورات النطاق</strong>: تنخفض التكاليف لا بإنتاج المزيد من شيء <em>واحد</em>، بل بتقديم أشياء <em>كثيرة مختلفة</em> تشترك في الأساس نفسه.</p><p>الديمقراطية الرقمية أقرب إلى النطاق منها إلى الحجم. موقع المراجعات يقدّم لروّاد السينما مراجعات لآلاف الأفلام وتنوّعًا واسعًا من الآراء حول كل منها، على المنصة نفسها. وStudio Neat، وهي شخصان فقط، تقدّم منتجات كثيرة مختلفة بالمهارات التصميمية نفسها والموقع نفسه والجمهور نفسه. ولأن التكلفة الإضافية لعرض رقمي جديد منخفضة جدًا، يصبح التنوّع في المتناول بطريقة لم تكن ممكنة على رف المتجر.</p>`,
        )),
        table(
          [L('Aspect', 'الجانب'), L('Economies of scale', 'وفورات الحجم'), L('Economies of scope', 'وفورات النطاق')],
          [
            [L('Costs fall by…', 'تنخفض التكاليف بـ…'), L('making more of one thing', 'إنتاج المزيد من شيء واحد'), L('offering many different things on one base', 'تقديم أشياء كثيرة مختلفة على أساس واحد')],
            [L('Typical of', 'نموذجية في'), L('Factories, mass production', 'المصانع والإنتاج الواسع'), L('Platforms, small digital makers', 'المنصات والصنّاع الرقميين الصغار')],
            [L('Example', 'مثال'), L('A million identical loaves', 'مليون رغيف متطابق'), L('Reviews of thousands of films', 'مراجعات لآلاف الأفلام')],
          ],
        ),
        exercise('dmdem-q005'),
        html(L(
          `<h3>3. Customers are more than customers</h3><p>In the analog world, a customer mostly has one role: buying and using. In democratic offerings, customers take on several roles at once. Many people who read reviews also write them. Fans of TikTok and of Studio Neat promote them by sharing their enthusiasm with friends and followers. Some even help improve the products by suggesting ideas in public.</p><p>That is a big reason such companies have spent very little on traditional promotion such as advertising or sales promotions: their customers do much of the creating and spreading for them. It also changes the relationship. If customers help build your offering, they expect to be listened to, credited and treated fairly.</p>`,
          `<h3>3. العملاء أكثر من مجرد عملاء</h3><p>في العالم التناظري للعميل دور واحد في الغالب: أن يشتري ويستخدم. أما في العروض الديمقراطية فيتولى العملاء عدة أدوار في الوقت نفسه. كثير ممن يقرؤون المراجعات يكتبونها أيضًا. ومحبّو TikTok وStudio Neat يروّجون لهما بمشاركة حماسهم مع أصدقائهم ومتابعيهم، وبعضهم يساعد حتى في تحسين المنتجات باقتراح أفكار علنًا.</p><p>هذا سبب كبير لإنفاق مثل هذه الشركات القليل جدًا على الترويج التقليدي كالإعلان أو العروض الترويجية: عملاؤها يتولون جزءًا كبيرًا من الصنع والنشر عنها. وهو يغيّر العلاقة أيضًا: إن ساعدك العملاء في بناء عرضك فهم يتوقعون أن تستمع إليهم، وأن تنسب إليهم الفضل، وأن تعاملهم بإنصاف.</p>`,
        )),
        exercise('dmdem-q006'),
        box('example', L('Sunrise Bakery: three ideas in practice', 'مخبز الشروق: الأفكار الثلاث عمليًا'), L(
          `<p><strong>Trust:</strong> real reviews on the bakery’s map listing, never written or paid for by the bakery. <strong>Scope:</strong> one page that shows the whole range, including the weekly specials, at no extra printing cost. <strong>More than customers:</strong> regulars who vote on the next special and share photos of their cakes become the bakery’s best promoters.</p>`,
          `<p><strong>الثقة:</strong> مراجعات حقيقية على صفحة المخبز في الخريطة، لا يكتبها المخبز ولا يدفع ثمنها أبدًا. <strong>النطاق:</strong> صفحة واحدة تعرض التشكيلة كاملة بما فيها أصناف الأسبوع، دون تكلفة طباعة إضافية. <strong>أكثر من عملاء:</strong> الزبائن الدائمون الذين يصوّتون على الصنف القادم ويشاركون صور كعكاتهم يصبحون أفضل مروّجي المخبز.</p>`,
        )),
        takeaways([
          L('Content from ordinary people tends to earn more trust than a firm’s own messages, so never fake it.', 'المحتوى الذي يأتي من الناس العاديين يكسب عادةً ثقة أكبر من رسائل الشركة نفسها، فلا تزيّفه أبدًا.'),
          L('Democracy wins through economies of scope: many different things on one platform.', 'تفوز الديمقراطية عبر وفورات النطاق: أشياء كثيرة مختلفة على منصة واحدة.'),
          L('Customers become creators and promoters, and expect to be treated as partners.', 'يصبح العملاء صانعين للمحتوى ومروّجين، ويتوقعون أن يُعاملوا كشركاء.'),
        ]),
      ],
    }),

    section({
      id: 'democracy-tips',
      lessons: ['democracy-tips'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Four tips for democracy', 'أربع نصائح للديمقراطية'),
      title: L('Making democracy work: four tips', 'كيف تنجح الديمقراطية: أربع نصائح'),
      standfirst: L('Keep it fresh, give a peek backstage, make room for personalities, and fit how people consume alone.', 'حافظ على التجدد، وامنح نظرة خلف الكواليس، وأفسح مجالًا للشخصيات، وناسِب طريقة استهلاك الناس على انفراد.'),
      blocks: [
        objectives([
          L('Four tips for marketing a democratic offering', 'أربع نصائح لتسويق عرض ديمقراطي'),
          L('The idea of front stage and backstage', 'فكرة المسرح الأمامي وما خلف الكواليس'),
          L('Where democracy works best, and where it struggles', 'أين تنجح الديمقراطية أكثر، وأين تتعثر'),
        ]),
        html(L(
          `<h3>1. Keep it fresh</h3><p>Digital content goes stale quickly. A university homepage has something new every day; a review site adds a new set of reviews daily. Democratic offerings need that freshness even more, because their audience comes back to see what other people have said and made. Studio Neat has a fairly small range of products, yet it keeps its community engaged with a regular podcast about what it is working on. Freshness gives people a reason to return without being asked.</p>`,
          `<h3>1. حافظ على التجدد</h3><p>المحتوى الرقمي يتقادم بسرعة. للصفحة الرئيسية لأي جامعة جديد كل يوم، وموقع المراجعات يضيف مجموعة جديدة من المراجعات يوميًا. والعروض الديمقراطية تحتاج هذا التجدد أكثر، لأن جمهورها يعود ليرى ما قاله الآخرون وما صنعوه. لدى Studio Neat تشكيلة صغيرة نسبيًا من المنتجات، ومع ذلك تُبقي مجتمعها متفاعلًا ببودكاست منتظم عمّا تعمل عليه. التجدد يمنح الناس سببًا للعودة دون أن يُطلب منهم ذلك.</p>`,
        )),
        exercise('dmdem-q007'),
        html(L(
          `<h3>2. A peek backstage</h3><p>Successful democratic offerings feel <strong>authentic</strong>: real people with real lives, which makes customers feel “they are like me” and makes the marketing feel less commercial. The sociologist Erving Goffman described how we present ourselves on a <em>front stage</em>, the polished version others see, and keep a <em>backstage</em> hidden, where we are simply ourselves. A teacher in a video is front stage; the same teacher on the sofa that evening is backstage.</p><p>Showing a little of the backstage now and then builds trust because it reveals the authentic self. Studio Neat has posted home-made videos showing how its products are made in a garage. The point is not to share everything, but to let people see the real work and the real people behind the finished product.</p><h3>3. The cult of personality</h3><p>Democracy contains a paradox. It gives everyone a chance to be visible and join the conversation, and in doing so it lets some ordinary people become <em>digital celebrities</em>. A film fan can become a well-known reviewer whose photo and witty take millions read; a TikTok user can become famous overnight. That prospect of recognition is itself a strong reason people join, create and keep coming back. A democratic offering should give participants a way to build a name: profiles, credits, featured posts.</p>`,
          `<h3>2. نظرة خلف الكواليس</h3><p>العروض الديمقراطية الناجحة تبدو <strong>أصيلة</strong>: أناس حقيقيون بحياة حقيقية، وهذا يُشعر العملاء بأن «هؤلاء يشبهونني» ويجعل التسويق أقل تجارية. وصف عالم الاجتماع إرفينغ غوفمان كيف نقدّم أنفسنا على <em>مسرح أمامي</em>، أي النسخة المصقولة التي يراها الآخرون، ونُبقي <em>ما خلف الكواليس</em> مخفيًا، حيث نكون أنفسنا ببساطة. المعلّم في مقطع فيديو على المسرح الأمامي، والمعلّم نفسه على الأريكة في المساء خلف الكواليس.</p><p>إظهار قليل مما خلف الكواليس بين حين وآخر يبني الثقة لأنه يكشف الذات الأصيلة. نشرت Studio Neat مقاطع منزلية تُظهر كيف تُصنع منتجاتها في مرآب. الغاية ليست مشاركة كل شيء، بل أن يرى الناس العمل الحقيقي والأشخاص الحقيقيين خلف المنتج النهائي.</p><h3>3. هالة الشخصية</h3><p>في الديمقراطية مفارقة: فهي تمنح الجميع فرصة الظهور والمشاركة في الحوار، وبذلك تتيح لبعض الناس العاديين أن يصبحوا <em>مشاهير رقميين</em>. يمكن لمحب أفلام أن يصبح مراجعًا معروفًا يقرأ الملايين صورته وتعليقاته الذكية، ويمكن لمستخدم TikTok أن يشتهر بين ليلة وضحاها. وفرصة التقدير هذه هي نفسها سبب قوي لانضمام الناس وصنعهم للمحتوى وعودتهم. لذلك على العرض الديمقراطي أن يمنح المشاركين طريقة لبناء اسم: ملفات شخصية، ونسبة الفضل، ومنشورات مميّزة.</p>`,
        )),
        exercise('dmdem-q008'),
        exercise('dmdem-q010'),
        html(L(
          `<h3>4. Splendid isolation</h3><p>Democratic offerings are usually consumed <strong>alone</strong>. When we read reviews on a laptop or scroll short videos on a phone, we are probably by ourselves and rarely discuss each review with someone beside us. Remember from unit 1 that sociability, sharing a moment with others in the same place, is one of the analog world’s strengths and is hard to digitise.</p><p>The practical advice follows: focus a democratic approach on products and services that people use in private anyway, such as choosing what to watch, learning a skill or comparing products. Where the value is in being together, such as a party, a match or a family meal, democracy can help people <em>find</em> and <em>plan</em> the experience, but the experience itself stays analog.</p>`,
          `<h3>4. العزلة الرائعة</h3><p>تُستهلك العروض الديمقراطية عادةً <strong>على انفراد</strong>. حين نقرأ المراجعات على حاسوب أو نتصفح المقاطع القصيرة على هاتف نكون غالبًا وحدنا، ونادرًا ما نناقش كل مراجعة مع من يجلس بجانبنا. تذكّر من الوحدة الأولى أن الأُنس الاجتماعي، أي مشاركة لحظة مع آخرين في المكان نفسه، من نقاط قوة العالم التناظري ويصعب تحويله رقميًا.</p><p>والنصيحة العملية تتبع ذلك: ركّز نهج الديمقراطية على منتجات وخدمات يستخدمها الناس على انفراد أصلًا، مثل اختيار ما يشاهدونه، أو تعلّم مهارة، أو مقارنة المنتجات. وحيث تكمن القيمة في الاجتماع، كحفلة أو مباراة أو وجبة عائلية، تستطيع الديمقراطية أن تساعد الناس على <em>إيجاد</em> التجربة و<em>التخطيط</em> لها، لكن التجربة نفسها تبقى تناظرية.</p>`,
        )),
        exercise('dmdem-q009'),
        box('example', L('Sunrise Bakery: the four tips', 'مخبز الشروق: النصائح الأربع'), L(
          `<p><strong>Keep it fresh:</strong> a short post each Friday with the weekend’s specials. <strong>Backstage:</strong> a one-minute clip of the 5 am bake, flour and all. <strong>Personality:</strong> credit the regular whose idea became the month’s special, with their permission. <strong>Splendid isolation:</strong> use the online side for what people do alone, browsing and choosing cakes in the evening, and keep the shared moment, the celebration, for the table.</p>`,
          `<p><strong>حافظ على التجدد:</strong> منشور قصير كل جمعة بأصناف نهاية الأسبوع. <strong>خلف الكواليس:</strong> مقطع من دقيقة لخَبز الخامسة صباحًا، بطحينه وكل تفاصيله. <strong>الشخصية:</strong> انسب الفضل للزبون الدائم الذي صارت فكرته صنف الشهر، بإذنه. <strong>العزلة الرائعة:</strong> استخدم الجانب الإلكتروني لما يفعله الناس وحدهم، أي تصفّح الكعك واختياره في المساء، واترك اللحظة المشتركة، أي الاحتفال، للمائدة.</p>`,
        )),
        takeaways([
          L('Keep content fresh so people have a reason to come back.', 'حافظ على تجدد المحتوى ليكون لدى الناس سبب للعودة.'),
          L('Show a little backstage and give participants a way to be recognised.', 'أظهر قليلًا مما خلف الكواليس، وامنح المشاركين طريقة لنيل التقدير.'),
          L('Democracy works best for what people consume alone; shared moments stay analog.', 'تنجح الديمقراطية أكثر فيما يستهلكه الناس على انفراد، أما اللحظات المشتركة فتبقى تناظرية.'),
        ]),
      ],
    }),
  ],
  questions,
}
