// Original course content. Real companies, places and people are described from public facts and from the original
// course's lectures and expert interview, as examples, not endorsements. Sunrise Bakery is fictional, the course's
// running example. Figures marked as illustrations are made up for teaching.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, html, mcq, objectives, section, takeaways } from '../../helpers'

const W = 'physicality'
const P = 'dmphy'

const questions = [
  mcq(P, W, 1, 'definition',
    L('In this course, when does an analog offering resist the digital through “physicality”?', 'في هذا المساق، متى يقاوم العرض التناظري الرقميَّ عبر «الطابع المادي»؟'),
    [L('When people prefer it because of its physical qualities, such as its shape, size or weight', 'حين يفضّله الناس بسبب صفاته المادية، مثل شكله أو حجمه أو وزنه'), L('When it is cheaper than the digital version', 'حين يكون أرخص من النسخة الرقمية'), L('When it has more features than the digital version', 'حين تكون فيه ميزات أكثر من النسخة الرقمية')], 0,
    L('Physicality is about the object itself: something you can hold, flip, smell or carry gives a value that a file or a screen cannot.', 'الطابع المادي يتعلق بالشيء نفسه: ما يمكنك حمله وقلبه وشمّه يمنح قيمة لا يمنحها ملف أو شاشة.')),
  mcq(P, W, 2, 'vinyl',
    L('Vinyl records came back after two decades of decline. Which reason fits physicality best?', 'عادت أسطوانات الفينيل بعد عقدين من التراجع. أي سبب يناسب الطابع المادي أكثر من غيره؟'),
    [L('A big record in a striking cover can be held, flipped and shown off, which a music file cannot', 'الأسطوانة الكبيرة بغلافها اللافت يمكن حملها وقلبها وعرضها، وهذا ما لا يستطيعه ملف موسيقي'), L('Records are cheaper than streaming', 'الأسطوانات أرخص من البث'), L('Records hold more songs than a phone', 'الأسطوانات تتسع لأغانٍ أكثر من الهاتف')], 0,
    L('A record is tangible and fragile, so people handle it with care and value it more; the shop around it is also a social place.', 'الأسطوانة ملموسة وهشّة، فيتعامل الناس معها بعناية ويقدّرونها أكثر، والمتجر الذي يبيعها مكان اجتماعي أيضًا.')),
  mcq(P, W, 3, 'features',
    L('Which two analog features does physicality lean on most?', 'على أي ميزتين تناظريتين يعتمد الطابع المادي أكثر من غيرهما؟'),
    [L('Tangibility and sociability', 'الملموسية والأُنس الاجتماعي'), L('Visibility and trackability', 'الظهور وقابلية التتبّع'), L('Affordability and conversability', 'انخفاض التكلفة وقابلية الحوار')], 0,
    L('Physical things can be touched (tangibility), and they bring people together in shops, book groups and races (sociability).', 'الأشياء المادية يمكن لمسها (الملموسية)، وهي تجمع الناس في المتاجر ونوادي الكتب والسباقات (الأُنس الاجتماعي).')),
  mcq(P, W, 4, 'coexist',
    L('A record shop runs a website, posts on social media and takes part in Record Store Day. What does this show?', 'متجر أسطوانات يدير موقعًا إلكترونيًا وينشر على مواقع التواصل ويشارك في «يوم متاجر الأسطوانات». ماذا يُظهر ذلك؟'),
    [L('An analog offering can resist the digital and still coexist with it', 'العرض التناظري يستطيع أن يقاوم الرقمي وأن يتعايش معه في الوقت نفسه'), L('The shop has given up on records', 'المتجر تخلّى عن الأسطوانات'), L('Digital has completely replaced the shop', 'الرقمي حلّ محل المتجر تمامًا')], 0,
    L('Resistance rarely means avoiding the digital. Analog products usually live alongside their digital versions and use digital tools to be seen.', 'المقاومة نادرًا ما تعني تجنّب الرقمي. المنتجات التناظرية تعيش عادةً إلى جانب نسخها الرقمية وتستخدم الأدوات الرقمية لتُرى.')),
  mcq(P, W, 5, 'opposition',
    L('Why can owning analog products, such as records and paper books, make people feel different or “cool” today?', 'لماذا قد يجعل امتلاكُ منتجات تناظرية، كالأسطوانات والكتب الورقية، الناسَ يشعرون اليوم بالتميّز؟'),
    [L('Digital is now the mainstream, so choosing analog sets people apart from it', 'لأن الرقمي صار هو السائد، فاختيار التناظري يميّزهم عنه'), L('Analog products are always more expensive', 'لأن المنتجات التناظرية أغلى دائمًا'), L('Digital products are banned in many places', 'لأن المنتجات الرقمية ممنوعة في أماكن كثيرة')], 0,
    L('When almost everyone is online, the analog choice becomes part of a counterculture, and that opposition gives it new meaning.', 'حين يكون الجميع تقريبًا على الإنترنت يصبح الخيار التناظري جزءًا من ثقافة مضادة، وهذه المعارضة تمنحه معنى جديدًا.')),
  mcq(P, W, 6, 'form',
    L('“People are not really buying records to listen to music, but to own records.” Which idea does this describe?', '«الناس لا يشترون الأسطوانات حقًا للاستماع إلى الموسيقى، بل لامتلاك الأسطوانات». أي فكرة يصفها ذلك؟'),
    [L('A product’s form can be worth as much as its function', 'شكل المنتج قد يساوي في قيمته وظيفته'), L('Records sound worse than files', 'الأسطوانات أسوأ صوتًا من الملفات'), L('People no longer listen to music', 'الناس لم يعودوا يستمعون إلى الموسيقى')], 0,
    L('A music file wins on function. Record makers compete on form: the physical object is what the buyer really wants.', 'الملف الموسيقي يتفوّق في الوظيفة، أما صانعو الأسطوانات فينافسون بالشكل: الشيء المادي هو ما يريده المشتري حقًا.')),
  mcq(P, W, 7, 'museum',
    L('According to the museum manager in this lesson, what does a physical museum give that a digital archive struggles to?', 'بحسب مدير المتحف في هذا الدرس، ماذا يمنح المتحف المادي مما يصعب على الأرشيف الرقمي تقديمه؟'),
    [L('A relationship with the past, through objects, sounds and the senses', 'علاقة بالماضي، عبر الأشياء والأصوات والحواس'), L('More information than a website', 'معلومات أكثر من موقع إلكتروني'), L('Free entry for everyone', 'دخولًا مجانيًا للجميع')], 0,
    L('Digital archives are great for research, but seeing, hearing and standing near real objects helps visitors connect with the history.', 'الأرشيفات الرقمية رائعة للبحث، لكن رؤية الأشياء الحقيقية وسماعها والوقوف بقربها يساعد الزوار على الارتباط بالتاريخ.')),
  mcq(P, W, 8, 'touch',
    L('Research suggests that touching a product makes people more likely to buy it. Which tip uses this?', 'تشير الأبحاث إلى أن لمس المنتج يزيد احتمال شرائه. أي نصيحة تستفيد من ذلك؟'),
    [L('Touchy-feely: let customers handle the product before they buy', 'دعهم يلمسون: اسمح للعملاء بتجربة المنتج بأيديهم قبل الشراء'), L('Seek out collectors', 'ابحث عن الهواة الجامعين'), L('Look for a partner', 'ابحث عن شريك')], 0,
    L('Touch gives “haptic satisfaction”. Shoppers who handle something first tend to buy it more often and may even pay more.', 'اللمس يمنح «رضا لمسيًا». المتسوقون الذين يجرّبون الشيء بأيديهم أولًا يميلون إلى شرائه أكثر، وقد يدفعون أكثر أيضًا.')),
  mcq(P, W, 9, 'rituals',
    L('Why do rituals such as birthdays and weddings still rely mostly on physical objects?', 'لماذا ما زالت الطقوس، كأعياد الميلاد والأعراس، تعتمد في الغالب على أشياء مادية؟'),
    [L('They happen in front of other people, and physical objects are better at bringing people together', 'لأنها تجري أمام الآخرين، والأشياء المادية أقدر على جمع الناس'), L('Digital objects are not allowed at rituals', 'لأن الأشياء الرقمية غير مسموحة في الطقوس'), L('Physical objects are always cheaper', 'لأن الأشياء المادية أرخص دائمًا')], 0,
    L('Rituals are social moments. Opening a card or a ring in front of others is a shared experience a digital message rarely matches.', 'الطقوس لحظات اجتماعية. فتح بطاقة أو علبة خاتم أمام الآخرين تجربة مشتركة نادرًا ما تضاهيها رسالة رقمية.')),
  mcq(P, W, 10, 'collectors',
    L('Why are music files poor collectibles compared with vinyl records?', 'لماذا تُعدّ الملفات الموسيقية مقتنيات ضعيفة مقارنةً بأسطوانات الفينيل؟'),
    [L('They sit hidden in a folder and cannot be displayed or shown off', 'لأنها تبقى مخفية في مجلد ولا يمكن عرضها أو التباهي بها'), L('They are too expensive to collect', 'لأن جمعها مكلف جدًا'), L('They take up too much shelf space', 'لأنها تشغل مساحة كبيرة على الرفوف')], 0,
    L('Collecting is tangible and social: people enjoy displaying the pieces and telling where they found them.', 'الجمع فعل ملموس واجتماعي: يستمتع الناس بعرض القطع وحكاية أين وجدوها.')),
]

export const physicality: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 4,
  cover: cover(L('Unit 4', 'الوحدة 4'), L('Resistance through physicality', 'المقاومة عبر الطابع المادي'), L('≈ 30 min', '≈ 30 دقيقة')),
  sections: [
    section({
      id: 'what-physicality',
      lessons: ['what-physicality'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Why vinyl came back', 'لماذا عادت أسطوانات الفينيل'),
      title: L('Physicality: why vinyl came back', 'الطابع المادي: لماذا عادت أسطوانات الفينيل'),
      standfirst: L('The first route of analog resistance: people prefer the physical version because of its shape, size and weight.', 'الطريق الأول للمقاومة التناظرية: يفضّل الناس النسخة المادية بسبب شكلها وحجمها ووزنها.'),
      blocks: [
        objectives([
          L('What “physicality” means as a form of analog resistance', 'ما معنى «الطابع المادي» كشكل من أشكال المقاومة التناظرية'),
          L('Three real examples: vinyl records, independent bookstores and an obstacle race', 'ثلاثة أمثلة حقيقية: أسطوانات الفينيل، والمكتبات المستقلة، وسباق للعقبات'),
          L('Which analog features physicality relies on', 'على أي ميزات تناظرية يعتمد الطابع المادي'),
        ]),
        html(L(
          `<h3>From dominance to resistance</h3><p>Units 2 and 3 looked at <strong>digital dominance</strong>: cases where customers prefer the digital version, through efficiency or democracy. But unit 1 also named the opposite pattern, <strong>analog resistance</strong>: the analog version keeps winning, even when a digital alternative exists. This unit and the next look at two forms of it. The first is physicality: people choose something because it is a real object.</p><h3>A record shop on Main Street</h3><p>In downtown Champaign, Illinois, a shop called Exile on Main sells old and new vinyl records. For decades, records like these were how most people listened to recorded music. Then music went digital, first on compact discs and then as MP3 files and streams, and vinyl became nearly obsolete. The key word is <em>nearly</em>. After two decades of decline, vinyl records have made a dramatic comeback in many countries.</p><p>At first most of the growth came from used records and small labels. Then the big companies returned. In 2018 Sony began pressing vinyl in Japan again, for the first time in almost thirty years. In the United States, the music industry’s yearly report for 2022 showed more vinyl albums sold than CDs, for the first time since the 1980s. Vinyl has successfully resisted music’s digital revolution, even though unit 1 showed that most listening is now digital.</p>`,
          `<h3>من الهيمنة إلى المقاومة</h3><p>تناولت الوحدتان الثانية والثالثة <strong>الهيمنة الرقمية</strong>: حالات يفضّل فيها العملاء النسخة الرقمية، عبر الكفاءة أو الديمقراطية. لكن الوحدة الأولى سمّت أيضًا النمط المعاكس، <strong>المقاومة التناظرية</strong>: تبقى النسخة التناظرية هي الرابحة حتى مع وجود بديل رقمي. تتناول هذه الوحدة والتي تليها شكلين منها. الأول هو الطابع المادي: يختار الناس شيئًا لأنه شيء حقيقي ملموس.</p><h3>متجر أسطوانات في الشارع الرئيسي</h3><p>في وسط مدينة شامبين بولاية إلينوي يبيع متجر اسمه Exile on Main أسطوانات فينيل قديمة وجديدة. لعقود كانت هذه الأسطوانات الطريقةَ التي يستمع بها معظم الناس إلى الموسيقى المسجّلة. ثم تحوّلت الموسيقى إلى الرقمي، أولًا على الأقراص المدمجة ثم ملفاتٍ وبثًّا، فكادت أسطوانات الفينيل تنقرض. والكلمة المهمة هنا هي <em>كادت</em>. فبعد عقدين من التراجع عادت أسطوانات الفينيل عودة لافتة في بلدان كثيرة.</p><p>في البداية جاء معظم النمو من الأسطوانات المستعملة وشركات التسجيل الصغيرة. ثم عادت الشركات الكبرى. ففي عام 2018 استأنفت سوني كبس أسطوانات الفينيل في اليابان لأول مرة منذ نحو ثلاثين عامًا. وفي الولايات المتحدة أظهر التقرير السنوي لصناعة الموسيقى لعام 2022 أن ما بيع من ألبومات الفينيل فاق ما بيع من الأقراص المدمجة، لأول مرة منذ الثمانينيات. لقد قاومت أسطوانات الفينيل ثورة الموسيقى الرقمية بنجاح، مع أن الوحدة الأولى أظهرت أن معظم الاستماع صار رقميًا.</p>`,
        )),
        diagram({
          fig: L('Figure', 'شكل'),
          title: L('Albums sold in the United States in 2022, in millions', 'الألبومات المبيعة في الولايات المتحدة عام 2022، بالملايين'),
          src: '/diagrams/vinyl-cd.svg',
          alt: L(
            'Two bars. Vinyl records, a dark bar over a record: 41 million. CDs, a blue bar over a disc: 33 million.',
            'عمودان. أسطوانات الفينيل، عمود داكن فوق أسطوانة: 41 مليونًا. الأقراص المدمجة، عمود أزرق فوق قرص: 33 مليونًا.',
          ),
          caption: L('Dark bar over a record: vinyl. Blue bar over a disc: CDs. Rounded, from the US music industry’s report for 2022 (RIAA).', 'العمود الداكن فوق الأسطوانة: الفينيل. العمود الأزرق فوق القرص: الأقراص المدمجة. أرقام مقرّبة من تقرير صناعة الموسيقى الأمريكية لعام 2022 (RIAA).'),
        }),
        html(L(
          `<h3>Why a record, when a file is free?</h3><p>There are many reasons for the comeback, but one stands out: the record’s physical form. An MP3 file cannot be seen or touched. A record is big and bulky and usually comes in an eye-catching cover. It is fragile, so it has to be handled and stored with care, and that care makes people value the music more. Many fans love that a record has two sides: getting up from the couch to turn it over is a small, satisfying ritual that no playlist offers. Some listeners also say records sound warmer and more authentic. And the format suits collectors, who enjoy spending time in record shops and showing their collections to friends.</p><p>This is our definition in action. <strong>Physicality</strong> is the condition in which an analog product or service is preferred to its digital alternative because of its physical qualities, such as its shape, size or weight.</p>`,
          `<h3>لماذا الأسطوانة والملف مجاني؟</h3><p>أسباب العودة كثيرة، لكن أحدها يبرز: الشكل المادي للأسطوانة. ملف MP3 لا يُرى ولا يُلمس، أما الأسطوانة فكبيرة وضخمة وتأتي عادةً في غلاف لافت. وهي هشّة، فلا بد من التعامل معها وحفظها بعناية، وهذه العناية تجعل الناس يقدّرون الموسيقى أكثر. يحب كثير من المعجبين أن للأسطوانة وجهين: النهوض عن الأريكة لقلبها طقس صغير ممتع لا تقدّمه أي قائمة تشغيل. ويقول بعض المستمعين أيضًا إن صوت الأسطوانات أدفأ وأكثر أصالة. وهذا الشكل يناسب الهواة الجامعين الذين يستمتعون بقضاء الوقت في متاجر الأسطوانات وعرض مجموعاتهم على أصدقائهم.</p><p>هذا هو تعريفنا عمليًا. <strong>الطابع المادي</strong> هو الحالة التي يُفضَّل فيها منتج أو خدمة تناظرية على البديل الرقمي بسبب صفاته المادية، مثل شكله أو حجمه أو وزنه.</p>`,
        )),
        exercise('dmphy-q001'),
        exercise('dmphy-q002'),
        html(L(
          `<h3>Independent bookstores: the weight of a book</h3><p>In an age of e-readers and tablets, you might expect most people to download their books. Many do. Yet in the United States the number of independent bookstores has grown again since around 2009, after years of closures. One reason is the physical book itself: turning a page and feeling its weight in your hands is an experience a screen does not give. Another is the shop. An independent bookstore is a place where people from different walks of life cross paths, and by hosting author events, festivals and book groups it turns its tangible products into a sociable atmosphere.</p><h3>Tough Mudder: mud, teams and fire</h3><p>Tough Mudder, founded in 2010, runs obstacle courses of about 16 to 19 kilometres (10 to 12 miles) that test physical and mental strength. Participants crawl through mud and get past obstacles involving barbed wire, electric shocks and fire. It grew into one of the world’s fastest-growing athletic events. Its appeal is entirely physical: the action, a sense of danger and the dirt on your clothes afterwards. It is also sociable, because people enter in teams and many obstacles can only be passed by helping each other. No video game gives the same feeling of finishing it together.</p>`,
          `<h3>المكتبات المستقلة: ثِقل الكتاب</h3><p>في زمن القارئات الإلكترونية والأجهزة اللوحية قد تتوقع أن معظم الناس ينزّلون كتبهم. كثيرون يفعلون ذلك فعلًا. ومع ذلك عاد عدد المكتبات المستقلة في الولايات المتحدة إلى النمو منذ نحو عام 2009، بعد سنوات من الإغلاقات. أحد الأسباب هو الكتاب المادي نفسه: تقليب الصفحة والإحساس بثِقل الكتاب بين يديك تجربة لا تمنحها الشاشة. وسبب آخر هو المكان. فالمكتبة المستقلة مكان يلتقي فيه أناس من خلفيات مختلفة، وحين تستضيف لقاءات مع المؤلفين ومهرجانات ونوادي قراءة تحوّل منتجاتها الملموسة إلى أجواء اجتماعية.</p><h3>Tough Mudder: الطين والفرق والنار</h3><p>تنظّم Tough Mudder، التي تأسست عام 2010، مسارات عقبات بطول 16 إلى 19 كيلومترًا تقريبًا تختبر القوة البدنية والذهنية. يزحف المشاركون في الطين ويجتازون عقبات فيها أسلاك شائكة وصدمات كهربائية ونار. وقد صارت من أسرع الفعاليات الرياضية نموًا في العالم. جاذبيتها مادية بالكامل: الحركة، والإحساس بالخطر، والطين على الثياب بعد السباق. وهي اجتماعية أيضًا، لأن الناس يشاركون في فرق، وكثير من العقبات لا يُجتاز إلا بمساعدة بعضهم بعضًا. لا تمنح أي لعبة فيديو الإحساس نفسه بإنهاء السباق معًا.</p>`,
        )),
        exercise('dmphy-q003'),
        html(L(
          `<h3>The features behind physicality</h3><p>All three examples lean on two of the four analog features from unit 1. <strong>Tangibility</strong>: a record, a book and a muddy obstacle are things you touch, carry and feel. <strong>Sociability</strong>: the record shop, the book group and the team race bring people together face to face. In a digital age, fewer things are tangible and more social contact happens through a screen. Online shopping, for example, is more efficient than a shop, but also more intangible and impersonal. Efficiency is welcome, yet sometimes people need or want things they can hold and share in person, and that need seems to be growing.</p>`,
          `<h3>الميزات خلف الطابع المادي</h3><p>الأمثلة الثلاثة كلها تعتمد على ميزتين من الميزات التناظرية الأربع في الوحدة الأولى. <strong>الملموسية</strong>: الأسطوانة والكتاب والعقبة الموحلة أشياء تلمسها وتحملها وتحسّ بها. و<strong>الأُنس الاجتماعي</strong>: متجر الأسطوانات ونادي القراءة وسباق الفرق تجمع الناس وجهًا لوجه. في العصر الرقمي صارت الأشياء الملموسة أقل، وصار التواصل الاجتماعي يجري أكثر عبر الشاشات. التسوق الإلكتروني مثلًا أكفأ من المتجر، لكنه أقل ملموسية وأبعد عن الطابع الشخصي. الكفاءة مرحّب بها، لكن الناس أحيانًا يحتاجون إلى أشياء يمسكونها بأيديهم ويتشاركونها حضوريًا أو يريدونها، ويبدو أن هذه الحاجة تتزايد.</p>`,
        )),
        box('example', L('Sunrise Bakery: what is physical?', 'مخبز الشروق: ما الذي هو مادي؟'), L(
          `<p>The smell of bread at 7 am, a warm loaf in a paper bag, the glass case of pastries and a taste of a new biscuit at the counter: none of these can travel through a screen. The online order form from unit 2 saves time, but it should lead customers <em>to</em> the shop, not replace the visit. A good test for any change: does it keep or remove something customers can touch, smell or share?</p>`,
          `<p>رائحة الخبز في السابعة صباحًا، ورغيف دافئ في كيس ورقي، وواجهة المعجنات الزجاجية، وتذوّق بسكويت جديد عند المنضدة: لا شيء من هذا يعبر الشاشة. نموذج الطلب الإلكتروني من الوحدة الثانية يوفّر الوقت، لكن عليه أن يقود العملاء <em>إلى</em> المتجر، لا أن يحلّ محل الزيارة. اختبار جيد لأي تغيير: هل يُبقي شيئًا يلمسه العملاء أو يشمّونه أو يتشاركونه، أم يحذفه؟</p>`,
        )),
        takeaways([
          L('Physicality is when analog is preferred because of its physical qualities: shape, size and weight.', 'الطابع المادي هو حين يُفضَّل التناظري بسبب صفاته المادية: الشكل والحجم والوزن.'),
          L('Vinyl records, independent bookstores and obstacle races all resist the digital through physicality.', 'أسطوانات الفينيل والمكتبات المستقلة وسباقات العقبات تقاوم الرقمي كلها عبر الطابع المادي.'),
          L('Physicality relies mainly on tangibility and sociability.', 'يعتمد الطابع المادي أساسًا على الملموسية والأُنس الاجتماعي.'),
        ]),
      ],
    }),

    section({
      id: 'physicality-ideas',
      lessons: ['physicality-ideas'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Three things to know', 'ثلاثة أمور يجب معرفتها'),
      title: L('Physicality: three things to know', 'الطابع المادي: ثلاثة أمور يجب معرفتها'),
      standfirst: L('Living alongside the digital, standing against it, and selling the form as well as the function.', 'العيش إلى جانب الرقمي، والوقوف في وجهه، وبيع الشكل لا الوظيفة وحدها.'),
      blocks: [
        objectives([
          L('Why analog resistance usually means coexisting with the digital', 'لماذا تعني المقاومة التناظرية عادةً التعايش مع الرقمي'),
          L('How opposition to the digital gives analog products new meaning', 'كيف تمنح معارضةُ الرقمي المنتجاتِ التناظريةَ معنى جديدًا'),
          L('Why form can matter as much as function, with a museum as a case', 'لماذا قد يهم الشكل بقدر الوظيفة، مع متحف كحالة دراسية'),
        ]),
        html(L(
          `<h3>1. Coexistence with the digital</h3><p>Vinyl records and independent bookstores resist the digital world, but they also live inside it. Most record shops and bookstores have websites, and many are active on social media. Since 2008, record shops around the world have used digital tools to organise and promote <strong>Record Store Day</strong>, held every April, with special releases that bring more visibility to records and more visitors to the shops.</p><p>The products coexist too. Records live alongside music files, and paper books alongside e-books. The digital versions are not going away; they often serve different needs. A record is a great way to listen at home, but you cannot take it on a train or a run, so a file or a stream fills that gap. An analog product that resists the digital is far more likely to share the market with it than to push it out.</p>`,
          `<h3>1. التعايش مع الرقمي</h3><p>تقاوم أسطوانات الفينيل والمكتبات المستقلة العالمَ الرقمي، لكنها تعيش داخله أيضًا. فمعظم متاجر الأسطوانات والمكتبات لها مواقع إلكترونية، وكثير منها نشط على مواقع التواصل. ومنذ عام 2008 تستخدم متاجر الأسطوانات حول العالم الأدوات الرقمية لتنظيم <strong>يوم متاجر الأسطوانات</strong> والترويج له، وهو يُقام كل أبريل بإصدارات خاصة تمنح الأسطوانات ظهورًا أكبر وتجلب للمتاجر زوارًا أكثر.</p><p>والمنتجات تتعايش أيضًا. تعيش الأسطوانات إلى جانب الملفات الموسيقية، والكتب الورقية إلى جانب الكتب الإلكترونية. النسخ الرقمية لن تختفي، وكثيرًا ما تلبّي حاجات مختلفة. الأسطوانة طريقة رائعة للاستماع في البيت، لكنك لا تستطيع أخذها في القطار أو أثناء الجري، فيسدّ الملف أو البث هذه الحاجة. والمنتج التناظري الذي يقاوم الرقمي أقرب بكثير إلى أن يتقاسم السوق معه من أن يُخرجه منها.</p>`,
        )),
        exercise('dmphy-q004'),
        html(L(
          `<h3>2. Opposition to the digital</h3><p>Part of the appeal of physicality is that it <em>opposes</em> the digital. An e-book or a music file is intangible: it is downloaded or streamed, and we never touch it. A record or a book has to be touched to be used at all. The digital world gave analog products this new meaning. Before music files, few people saw holding a record as a special benefit; it was simply how music came.</p><p>Digital is also no longer new; it is the mainstream. More than five billion people now use the internet, and around nine in ten American adults own a smartphone. As the digital becomes ordinary, buying and using analog products becomes part of a <strong>counterculture</strong>. By standing apart from the digital mainstream, people who play records or read paper books can show that they are different, thoughtful or simply cool. For a marketer, the contrast itself is a message.</p>`,
          `<h3>2. معارضة الرقمي</h3><p>جزء من جاذبية الطابع المادي أنه <em>يعارض</em> الرقمي. الكتاب الإلكتروني أو الملف الموسيقي غير ملموس: يُنزَّل أو يُبثّ ولا نلمسه أبدًا. أما الأسطوانة أو الكتاب فلا بد من لمسهما لاستعمالهما أصلًا. العالم الرقمي هو الذي منح المنتجات التناظرية هذا المعنى الجديد. فقبل الملفات الموسيقية قلّما رأى أحد في إمساك الأسطوانة ميزة خاصة، فقد كانت ببساطة الطريقة التي تأتي بها الموسيقى.</p><p>والرقمي لم يعد جديدًا، بل صار هو السائد. فأكثر من خمسة مليارات إنسان يستخدمون الإنترنت اليوم، ونحو تسعة من كل عشرة بالغين أمريكيين يملكون هاتفًا ذكيًا. وكلما صار الرقمي عاديًا صار شراء المنتجات التناظرية واستعمالها جزءًا من <strong>ثقافة مضادة</strong>. فبالابتعاد عن التيار الرقمي السائد يستطيع من يستمعون إلى الأسطوانات أو يقرؤون الكتب الورقية أن يُظهروا أنهم مختلفون أو متأمّلون أو ببساطة أصحاب ذوق. وبالنسبة للمسوّق فإن هذا التباين في حد ذاته رسالة.</p>`,
        )),
        exercise('dmphy-q005'),
        html(L(
          `<h3>3. Records are records</h3><p>The original course quotes the American composer John Cage: people have to learn to use records “not as music, but as records”. One reading is that every product has both a <strong>function</strong> and a <strong>form</strong>. We usually focus on function, yet both give value. A music file beats a record on function: it is portable, searchable and almost free. But that function comes in a very different form. So record makers and shops compete on form, and present the record’s physicality as its point of difference. They have understood that many people are not really buying records to listen to music; they are buying records to own records, something a file cannot offer.</p>`,
          `<h3>3. الأسطوانات أسطوانات</h3><p>يقتبس المساق الأصلي قول الملحّن الأمريكي جون كيج إن على الناس أن يتعلموا استعمال الأسطوانات «لا بوصفها موسيقى، بل بوصفها أسطوانات». إحدى القراءات أن لكل منتج <strong>وظيفة</strong> و<strong>شكلًا</strong>. نحن نركّز عادةً على الوظيفة، لكن كليهما يمنح قيمة. الملف الموسيقي يتفوّق على الأسطوانة في الوظيفة: يُحمل في الجيب، ويُبحث فيه، ويكاد يكون مجانيًا. لكن هذه الوظيفة تأتي في شكل مختلف تمامًا. لذلك ينافس صانعو الأسطوانات ومتاجرها بالشكل، ويقدّمون الطابع المادي للأسطوانة على أنه ما يميّزها. لقد أدركوا أن كثيرين لا يشترون الأسطوانات حقًا للاستماع إلى الموسيقى، بل لامتلاك الأسطوانات، وهذا ما لا يستطيع الملف تقديمه.</p>`,
        )),
        exercise('dmphy-q006'),
        html(L(
          `<h3>A case: a small history museum</h3><p>In an interview for the original course, William Best, manager of the Champaign County Historical Museum in Illinois, explained why a physical museum still matters. Visitors, he said, are looking for more than information. They want to close a gap in their relationship with the past: history they remember, have lost or never knew. A small museum has limited space, so it picks its stories carefully and goes deep into particular people and events.</p><p>One exhibition shows a nativity scene whose figures were collected in Italy by a local newspaper publisher. It was displayed at the newspaper each Christmas from 1988, and the museum now carries on the tradition. Another tells the story of the Illinois Traction System, an early electric railway of the 1900s. No tracks are left in the county, but at the museum visitors can see the seats, hear the cars and imagine the journey. People learn through more than sight, Best said, and a physical place can build experiences for several senses.</p><p>The museum does not reject the digital. It publishes an oral history collection, a searchable digital archive and past exhibitions online, and expects to add more digital content over the next decade. But in his view, seeing it on a screen does not compare with standing in front of the real thing: coexistence, opposition and form, all in one building.</p>`,
          `<h3>حالة دراسية: متحف تاريخ صغير</h3><p>في مقابلة للمساق الأصلي شرح ويليام بيست، مدير متحف مقاطعة شامبين التاريخي في إلينوي، لماذا ما زال المتحف المادي مهمًا. قال إن الزوار يبحثون عن أكثر من المعلومات. إنهم يريدون سدّ فجوة في علاقتهم بالماضي: تاريخ يتذكرونه، أو فقدوه، أو لم يعرفوه قط. والمتحف الصغير مساحته محدودة، فهو ينتقي قصصه بعناية ويتعمّق في أشخاص وأحداث بعينها.</p><p>يعرض أحد المعارض مشهدًا للميلاد جمعت تماثيله في إيطاليا ناشرةُ صحيفة محلية. عُرض المشهد في مبنى الصحيفة كل عيد ميلاد منذ عام 1988، ويواصل المتحف الآن هذا التقليد. ويروي معرض آخر قصة Illinois Traction System، وهو خط سكك حديدية كهربائي مبكر من أوائل القرن العشرين. لم يبق من سككه شيء في المقاطعة، لكن الزوار يستطيعون في المتحف رؤية المقاعد وسماع أصوات العربات وتخيّل الرحلة. قال بيست إن الناس يتعلمون بأكثر من البصر، وإن المكان المادي يستطيع بناء تجارب تخاطب عدة حواس.</p><p>والمتحف لا يرفض الرقمي. فهو ينشر على الإنترنت مجموعة من التاريخ الشفهي وأرشيفًا رقميًا قابلًا للبحث ومعارضه السابقة، ويتوقع أن يضيف محتوى رقميًا أكثر في العقد القادم. لكن رؤية الشيء على الشاشة، في رأيه، لا تقارن بالوقوف أمام الشيء الحقيقي: التعايش والمعارضة والشكل، كلها في مبنى واحد.</p>`,
        )),
        exercise('dmphy-q007'),
        box('example', L('Sunrise Bakery: three ideas in practice', 'مخبز الشروق: ثلاث أفكار عمليًا'), L(
          `<p><strong>Coexist:</strong> post the weekend’s bread on social media on Friday, so people come in on Saturday. <strong>Oppose:</strong> keep a hand-written chalkboard menu and a paper order book on the counter as part of the shop’s character. <strong>Sell the form:</strong> a sturdy, good-looking cake box that people keep, reuse and photograph is part of what they buy, not just packaging.</p>`,
          `<p><strong>التعايش:</strong> انشر خبز نهاية الأسبوع على مواقع التواصل يوم الجمعة، ليأتي الناس يوم السبت. <strong>المعارضة:</strong> أبقِ لوح قائمة مكتوبًا باليد ودفتر طلبات ورقيًا على المنضدة جزءًا من شخصية المحل. <strong>بيع الشكل:</strong> علبة كعك متينة وجميلة يحتفظ بها الناس ويعيدون استعمالها ويصوّرونها جزءٌ مما يشترونه، لا مجرد تغليف.</p>`,
        )),
        takeaways([
          L('Analog resistance usually means coexisting with the digital, not avoiding it.', 'المقاومة التناظرية تعني عادةً التعايش مع الرقمي، لا تجنّبه.'),
          L('As digital becomes the mainstream, choosing analog becomes a way to stand apart.', 'كلما صار الرقمي هو السائد صار اختيار التناظري طريقة للتميّز.'),
          L('Form can be worth as much as function: people buy records to own records.', 'الشكل قد يساوي الوظيفة قيمةً: يشتري الناس الأسطوانات لامتلاك الأسطوانات.'),
        ]),
      ],
    }),

    section({
      id: 'physicality-tips',
      lessons: ['physicality-tips'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Four tips for physicality', 'أربع نصائح للطابع المادي'),
      title: L('Physicality: four tips for marketers', 'الطابع المادي: أربع نصائح للمسوّقين'),
      standfirst: L('Let people touch, find the right partners, build rituals and serve collectors.', 'دع الناس يلمسون، وابحث عن الشركاء المناسبين، وابنِ الطقوس، وخدم الهواة الجامعين.'),
      blocks: [
        objectives([
          L('Why touch sells, and how to use it', 'لماذا يبيع اللمس، وكيف تستفيد منه'),
          L('How partners and cross-selling help analog offerings', 'كيف يساعد الشركاء والبيع المتقاطع العروضَ التناظرية'),
          L('Why rituals and collecting favour physical products', 'لماذا تميل الطقوس والجمع إلى المنتجات المادية'),
        ]),
        html(L(
          `<h3>1. Touchy-feely</h3><p>Calling someone “touchy-feely” is not usually a compliment. For analog products, though, it is a strength: they can be picked up, turned over and felt. Marketing researchers have found that many people have a real need to touch products, and that handling a physical product gives a kind of <strong>haptic satisfaction</strong>, a pleasure that comes through the hands. Research also suggests that when we touch a product we are more likely to buy it, and may even be willing to pay more for it.</p><p>Owners of vinyl records often say that what they like best is being able to touch their music. Tough Mudder participants get deep satisfaction from touching and conquering tyres, ropes and mud. The lesson for marketers is simple: let potential customers touch and feel the product as much as possible before they buy. Samples, displays people can handle, try-before-you-buy corners and open packaging all turn tangibility into sales.</p>`,
          `<h3>1. دعهم يلمسون</h3><p>وصف شخص بأنه يكثر من اللمس والعاطفة ليس مديحًا في العادة. لكنه بالنسبة للمنتجات التناظرية نقطة قوة: يمكن حملها وتقليبها والإحساس بها. وجد باحثو التسويق أن لدى كثير من الناس حاجة حقيقية إلى لمس المنتجات، وأن الإمساك بمنتج مادي يمنح نوعًا من <strong>الرضا اللمسي</strong>، أي متعة تأتي عبر اليدين. وتشير الأبحاث أيضًا إلى أننا حين نلمس منتجًا يزيد احتمال شرائنا له، وقد نكون مستعدين لدفع مبلغ أكبر مقابله.</p><p>كثيرًا ما يقول مالكو أسطوانات الفينيل إن أكثر ما يحبونه هو قدرتهم على لمس موسيقاهم. ويشعر المشاركون في Tough Mudder برضا عميق حين يلمسون الإطارات والحبال والطين ويتغلبون عليها. والدرس للمسوّقين بسيط: دع العملاء المحتملين يلمسون المنتج ويحسّون به قدر الإمكان قبل الشراء. العيّنات، وواجهات العرض التي يستطيع الناس تناول ما فيها، وزوايا التجربة قبل الشراء، والتغليف المفتوح، كلها تحوّل الملموسية إلى مبيعات.</p>`,
        )),
        exercise('dmphy-q008'),
        html(L(
          `<h3>2. Look for a partner</h3><p>“Birds of a feather flock together”: things that are alike are often found together. People interested in one analog product or service are likely to be interested in others. That is why many bookstores sell records and many record shops sell books. Marketers call this <strong>cross-selling</strong>: offering people who came for one product another they were not looking for but may want. It works well for analog offerings because their customers share a taste for the physical.</p><p>Partnerships can go further. The course describes a partnership between Tough Mudder and the car maker Jeep, which seems a natural fit: Tough Mudder sends people through mud on foot, and a Jeep gets them through mud on the way to the race. When you market an analog offering, look for a partner whose customers already love what you love.</p><h3>3. Leverage rituals</h3><p>Humans are ritual creatures. Birthdays, weddings and funerals are marked in nearly every culture, and they usually involve buying, using or giving physical things. In Korea, for example, a baby’s hundredth day is celebrated with a party where the child is photographed among fruit and rice cakes. Even in a digital age, most ritual objects are still analog. One reason is sociability: rituals happen in front of other people, and physical objects bring people together better. At a birthday party we usually bring a paper card rather than send a digital one, so we are there when it is opened.</p>`,
          `<h3>2. ابحث عن شريك</h3><p>«إن الطيور على أشكالها تقع»: الأشياء المتشابهة توجد معًا في الغالب. ومن يهتم بمنتج أو خدمة تناظرية واحدة يُرجَّح أن يهتم بغيرها. لهذا تبيع مكتبات كثيرة الأسطوانات، وتبيع متاجر أسطوانات كثيرة الكتب. يسمّي المسوّقون هذا <strong>البيع المتقاطع</strong>: أن تعرض على من جاء من أجل منتج منتجًا آخر لم يكن يبحث عنه لكنه قد يريده. وهو ينجح مع العروض التناظرية لأن عملاءها يشتركون في حب الأشياء المادية.</p><p>ويمكن للشراكات أن تذهب أبعد. يصف المساق شراكة بين Tough Mudder وشركة السيارات جيب، وهي تبدو ملائمة بطبيعتها: Tough Mudder تجعل الناس يعبرون الطين سيرًا، وسيارة جيب تعبر بهم الطين في الطريق إلى السباق. حين تسوّق عرضًا تناظريًا ابحث عن شريك يحب عملاؤه أصلًا ما تحبه أنت.</p><h3>3. استثمر الطقوس</h3><p>الإنسان كائن يحب الطقوس. أعياد الميلاد والأعراس والجنائز تُحيا في كل الثقافات تقريبًا، وهي تشمل عادةً شراء أشياء مادية أو استعمالها أو إهداءها. ففي كوريا مثلًا يُحتفل باليوم المئة من عمر الطفل بحفلة يُصوَّر فيها بين الفواكه وكعك الأرز. وحتى في العصر الرقمي ما زالت معظم أشياء الطقوس تناظرية. أحد الأسباب هو الأُنس الاجتماعي: الطقوس تجري أمام الآخرين، والأشياء المادية أقدر على جمع الناس. ففي حفلة عيد ميلاد نحمل عادةً بطاقة ورقية بدلًا من إرسال بطاقة رقمية، لنكون حاضرين حين تُفتح.</p>`,
        )),
        html(L(
          `<p>Marketers can strengthen this advantage by creating and celebrating rituals. A famous example is De Beers. From the late 1930s its advertising helped make the diamond engagement ring a ritual in the United States, and in 1947 its agency coined the slogan “A diamond is forever”. A more recent example is Tough Mudder itself, which is a ritual performance; finishers receive an orange headband and some wear it to work on the Monday after the race, a custom the course calls “Headband Mondays”.</p><h3>4. Seek out collectors</h3><p>Humans seem to have a built-in desire to collect: coins, stamps and action figures, but also drinks cans, nails and bars of soap. What all these objects have in common is that they are physical. Collecting is also one reason for the comeback of vinyl. Music files make poor collectibles: they sit hidden in a folder, and nobody shows them to guests. Much of the joy of collecting lies in displaying the pieces on a shelf and telling where and when you found each one. Collecting is an act of tangibility and sociability, and digital products lack both.</p><p>So sell not just the object but the <em>collectible</em>. Coca-Cola’s “Share a Coke” campaign, first run in Australia in 2011, put popular first names on bottles, and people searched shelves for their own name and their friends’ names to buy, keep and share.</p>`,
          `<p>ويستطيع المسوّقون تعزيز هذه الميزة بابتكار الطقوس والاحتفاء بها. ومن الأمثلة الشهيرة شركة دي بيرز. فمنذ أواخر الثلاثينيات ساعدت إعلاناتها في جعل خاتم الخطوبة الماسي طقسًا في الولايات المتحدة، وفي عام 1947 صاغت وكالتها الإعلانية شعار «الماس يدوم إلى الأبد». ومثال أحدث هو Tough Mudder نفسها، فهي أداء طقسي، ويحصل من يُنهون السباق على عصابة رأس برتقالية يرتديها بعضهم في العمل يوم الاثنين التالي، في عادة يسميها المساق «اثنين العصابات».</p><h3>4. ابحث عن الهواة الجامعين</h3><p>يبدو أن لدى الإنسان رغبة فطرية في الجمع: العملات والطوابع ودمى الشخصيات، بل حتى علب المشروبات والمسامير وألواح الصابون. وما يجمع هذه الأشياء كلها أنها مادية. والجمع أيضًا أحد أسباب عودة الفينيل. فالملفات الموسيقية مقتنيات ضعيفة: تبقى مخفية في مجلد، ولا يعرضها أحد على ضيوفه. وكثير من متعة الجمع يكمن في عرض القطع على رف وحكاية أين ومتى وجدت كل واحدة منها. الجمع فعل ملموس واجتماعي، والمنتجات الرقمية تفتقر إلى الأمرين.</p><p>لذلك لا تبِع الشيء وحده، بل بِع <em>القطعة التي تُجمع</em>. فقد وضعت حملة «شارك كوكاكولا»، التي انطلقت أولًا في أستراليا عام 2011، أسماء شائعة على الزجاجات، فراح الناس يبحثون في الرفوف عن أسمائهم وأسماء أصدقائهم ليشتروها ويحتفظوا بها ويتشاركوها.</p>`,
        )),
        exercise('dmphy-q009'),
        exercise('dmphy-q010'),
        box('example', L('Sunrise Bakery: the four tips', 'مخبز الشروق: النصائح الأربع'), L(
          `<p><strong>Touch:</strong> a free tasting tray of the new bread every Saturday morning. <strong>Partner:</strong> the florist next door adds a bakery voucher to birthday bouquets, and the bakery displays the florist’s cards. <strong>Rituals:</strong> a “first birthday” cake with the child’s name in icing and a candle lit at pick-up. <strong>Collectors:</strong> a paper loyalty card with a different stamp each season, so regulars want the full set.</p>`,
          `<p><strong>اللمس:</strong> صينية تذوّق مجانية للخبز الجديد كل صباح سبت. <strong>الشريك:</strong> محل الزهور المجاور يضيف قسيمة من المخبز إلى باقات أعياد الميلاد، ويعرض المخبز بطاقات محل الزهور. <strong>الطقوس:</strong> كعكة «عيد الميلاد الأول» عليها اسم الطفل بالسكر، وشمعة تُضاء عند الاستلام. <strong>الجامعون:</strong> بطاقة ولاء ورقية بختم مختلف كل موسم، ليرغب الزبائن الدائمون في جمع المجموعة كاملة.</p>`,
        )),
        takeaways([
          L('Let people touch and try the product before they buy.', 'دع الناس يلمسون المنتج ويجرّبونه قبل الشراء.'),
          L('Partner with offerings that share your customers’ love of the physical.', 'اعقد شراكات مع عروض يشاركك عملاؤها حب الأشياء المادية.'),
          L('Rituals and collecting are social and tangible, so they favour analog products.', 'الطقوس والجمع أفعال اجتماعية وملموسة، ولذلك تميل إلى المنتجات التناظرية.'),
        ]),
      ],
    }),
  ],
  questions,
}
