// Original course content. Real companies are described from public facts as examples, not endorsements. Sunrise
// Bakery is fictional, the course's running example. Figures marked as illustrations are made up for teaching.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'efficiency'
const P = 'dmeff'

const questions = [
  mcq(P, W, 1, 'definition',
    L('In this course, when is a digital offering “efficient”?', 'في هذا المساق، متى يكون العرض الرقمي «كفؤًا»؟'),
    [L('When it gives the same or a better result for less money, time or energy', 'حين يعطي النتيجة نفسها أو أفضل بمال أو وقت أو جهد أقل'), L('When it has the most features', 'حين يملك أكبر عدد من الميزات'), L('When it is the newest on the market', 'حين يكون الأحدث في السوق')], 0,
    L('Efficiency is a good ratio of inputs to outputs. Digital tools often cut the inputs, the money, time and energy a task needs.', 'الكفاءة نسبة جيدة بين المدخلات والمخرجات. والأدوات الرقمية كثيرًا ما تخفّض المدخلات، أي المال والوقت والجهد الذي تحتاجه المهمة.')),
  mcq(P, W, 2, 'toll',
    L('An electronic toll tag lets drivers pay without stopping. Which inputs does it save the driver?', 'تتيح شريحة الرسوم الإلكترونية للسائقين الدفع دون توقف. أي مدخلات توفّرها للسائق؟'),
    [L('Time, and often money, because tag users pay a lower rate', 'الوقت، وغالبًا المال، لأن مستخدمي الشريحة يدفعون سعرًا أقل'), L('Only the cost of fuel', 'تكلفة الوقود فقط'), L('Nothing: it only helps the road operator', 'لا شيء: إنها تفيد مشغّل الطريق فقط')], 0,
    L('No queue at the booth saves time, and many toll roads charge tag users less than cash payers, which saves money too.', 'عدم الوقوف في طابور الكشك يوفّر الوقت، وكثير من الطرق تفرض على مستخدمي الشريحة سعرًا أقل ممن يدفعون نقدًا، فيوفّر المال أيضًا.')),
  mcq(P, W, 3, 'instructions',
    L('A website lets anyone post step-by-step guides for making and fixing things. What makes it efficient for its readers?', 'موقع يتيح لأي شخص نشر أدلة خطوة بخطوة لصنع الأشياء وإصلاحها. ما الذي يجعله كفؤًا لقرّائه؟'),
    [L('They can do things themselves without paying an expert or buying a book', 'يستطيعون إنجاز الأشياء بأنفسهم دون دفع أجر لخبير أو شراء كتاب'), L('It sells the tools at a discount', 'يبيع الأدوات بخصم'), L('It sends an expert to their home', 'يرسل خبيرًا إلى منازلهم')], 0,
    L('Free, searchable guides cut the money and time it takes to learn a task, so people can do what they could not do before.', 'الأدلة المجانية القابلة للبحث تخفّض المال والوقت اللازمين لتعلّم مهمة، فيستطيع الناس فعل ما لم يكونوا قادرين عليه من قبل.')),
  mcq(P, W, 4, 'twice',
    L('Why do we say efficiency is often “twice as nice”?', 'لماذا نقول إن الكفاءة كثيرًا ما تكون «مكسبًا مضاعفًا»؟'),
    [L('Both the buyer and the seller usually gain', 'لأن المشتري والبائع كليهما يكسبان عادةً'), L('Customers pay twice as much', 'لأن العملاء يدفعون ضعف المبلغ'), L('It works twice as fast as anything analog', 'لأنها تعمل بضعف سرعة أي شيء تناظري')], 0,
    L('A toll tag saves the driver time and saves the operator the cost of handling cash; it is a win on both sides of the exchange.', 'شريحة الرسوم توفّر وقت السائق وتوفّر على المشغّل تكلفة التعامل مع النقد، فهي مكسب لطرفَي التبادل.')),
  mcq(P, W, 5, 'subtraction',
    L('Which is an example of “addition by subtraction”?', 'أي مما يلي مثال على «الإضافة بالحذف»؟'),
    [L('Removing the need to carry cash at a toll booth', 'إلغاء الحاجة لحمل النقود عند كشك الرسوم'), L('Adding more buttons to an app', 'إضافة أزرار أكثر إلى تطبيق'), L('Printing a longer menu', 'طباعة قائمة أطول')], 0,
    L('The offering gets better by taking something away: no coins, no stop, no queue.', 'يتحسّن العرض بحذف شيء منه: لا عملات، ولا توقف، ولا طابور.')),
  mcq(P, W, 6, 'forms',
    L('A customer says, “It is not cheaper, but it saves me an hour every week.” What does that show?', 'يقول عميل: «ليس أرخص، لكنه يوفّر لي ساعة كل أسبوع». ماذا يُظهر ذلك؟'),
    [L('Efficiency comes in many forms: time saved can matter more than money', 'الكفاءة تأتي بأشكال كثيرة: توفير الوقت قد يهم أكثر من المال'), L('The product is not efficient', 'المنتج ليس كفؤًا'), L('Only price matters to customers', 'السعر وحده يهم العملاء')], 0,
    L('Money, time and energy are all inputs. Saving any one of them can make customers prefer the digital option.', 'المال والوقت والجهد كلها مدخلات، وتوفير أي منها قد يجعل العملاء يفضّلون الخيار الرقمي.')),
  mcq(P, W, 7, 'patience',
    L('Online shopping existed for many years before most people used it regularly. What is the lesson for marketers?', 'وُجد التسوق الإلكتروني لسنوات طويلة قبل أن يستخدمه معظم الناس بانتظام. ما الدرس للمسوّقين؟'),
    [L('Be patient: changing habits takes time, even when the new way is better', 'التحلّي بالصبر: تغيير العادات يستغرق وقتًا حتى حين تكون الطريقة الجديدة أفضل'), L('A slow start means the idea is bad', 'البداية البطيئة تعني أن الفكرة سيئة'), L('Customers adopt new things at once if they are cheaper', 'العملاء يتبنّون الجديد فورًا إن كان أرخص')], 0,
    L('Efficiency often asks people to give up a familiar routine. Adoption builds slowly, so plan for a long horizon.', 'الكفاءة كثيرًا ما تطلب من الناس التخلّي عن روتين مألوف. ينمو التبنّي ببطء، فخطّط لأفق زمني طويل.')),
  mcq(P, W, 8, 'deal',
    L('A toll road advertises that tag users pay half the cash rate. Which tip does that follow?', 'يعلن طريق برسوم أن مستخدمي الشريحة يدفعون نصف سعر الدفع النقدي. أي نصيحة يتبع ذلك؟'),
    [L('Make a deal', 'قدّم صفقة'), L('Share stories', 'شارك القصص'), L('Provide options', 'قدّم خيارات')], 0,
    L('A financial incentive, a discount here, gives people a reason to try the new way and change their habit.', 'الحافز المالي، وهو الخصم هنا، يعطي الناس سببًا لتجربة الطريقة الجديدة وتغيير عادتهم.')),
  mcq(P, W, 9, 'options',
    L('A driver forgets the toll tag but can pay the toll online later. Which tip does that show?', 'نسي سائق شريحة الرسوم لكنه يستطيع دفع الرسوم عبر الإنترنت لاحقًا. أي نصيحة يُظهرها ذلك؟'),
    [L('Provide options', 'قدّم خيارات'), L('Be patient', 'تحلَّ بالصبر'), L('Make a deal', 'قدّم صفقة')], 0,
    L('Digital makes it cheap to offer a backup when the first choice fails, so customers are not stuck.', 'الرقمي يجعل تقديم بديل احتياطي حين يفشل الخيار الأول رخيصًا، فلا يعلق العملاء.')),
  mcq(P, W, 10, 'stories',
    L('Why should an efficiency offering feature customers’ stories, not just its features?', 'لماذا يجب أن يُبرز عرض الكفاءة قصص العملاء لا ميزاته فقط؟'),
    [L('Stories make a practical product feel personal and believable', 'القصص تجعل المنتج العملي يبدو شخصيًا وقابلًا للتصديق'), L('Stories are required by law', 'القصص مطلوبة قانونًا'), L('Features do not matter to customers', 'الميزات لا تهم العملاء')], 0,
    L('Digital is about people as much as technology. A real customer explaining what the product changed for them is more convincing than a list of features.', 'الرقمي يتعلق بالناس بقدر ما يتعلق بالتقنية. عميل حقيقي يشرح ما غيّره المنتج في حياته أكثر إقناعًا من قائمة ميزات.')),
]

export const efficiency: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 2,
  cover: cover(L('Unit 2', 'الوحدة 2'), L('Dominance through efficiency', 'الهيمنة عبر الكفاءة'), L('≈ 30 min', '≈ 30 دقيقة')),
  sections: [
    section({
      id: 'what-efficiency',
      lessons: ['what-efficiency'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('What efficiency means', 'ما معنى الكفاءة'),
      title: L('Efficiency: the same result for less', 'الكفاءة: النتيجة نفسها بتكلفة أقل'),
      standfirst: L('The first route to digital dominance: doing what people already do, with less money, time or energy.', 'الطريق الأول إلى الهيمنة الرقمية: فعل ما يفعله الناس أصلًا بمال أو وقت أو جهد أقل.'),
      blocks: [
        objectives([
          L('What efficiency means, as a ratio of inputs to outputs', 'ما معنى الكفاءة، كنسبة بين المدخلات والمخرجات'),
          L('Three real examples of digital efficiency', 'ثلاثة أمثلة حقيقية على الكفاءة الرقمية'),
          L('How to spot efficiency opportunities in a small business', 'كيف تكتشف فرص الكفاءة في مشروع صغير'),
        ]),
        html(L(
          `<h3>Inputs and outputs</h3><p>Almost everything we do takes some mix of three scarce inputs: <strong>money</strong>, <strong>time</strong> and <strong>energy</strong>. Fixing a leaking tap means buying parts, giving up an evening and doing tiring work, or paying someone else to do it. Getting a birthday cake means travelling to a bakery, waiting, choosing and travelling back.</p><p><strong>Efficiency</strong> is a favourable ratio between what goes in and what comes out. Something is more efficient when it gets the same result, or a better one, with fewer inputs. Digital efficiency is when a digital product or service is preferred to its analog alternative because it cuts those inputs. In this unit we look mostly at the input side: what digital lets people stop spending.</p>`,
          `<h3>المدخلات والمخرجات</h3><p>تقريبًا كل ما نفعله يحتاج مزيجًا من ثلاثة مدخلات نادرة: <strong>المال</strong> و<strong>الوقت</strong> و<strong>الجهد</strong>. إصلاح صنبور يقطر يعني شراء قطع، والتخلّي عن أمسية، وعملًا متعبًا، أو دفع أجر لغيرك ليقوم به. والحصول على كعكة عيد ميلاد يعني الذهاب إلى مخبز، والانتظار، والاختيار، ثم العودة.</p><p><strong>الكفاءة</strong> نسبة مواتية بين ما يدخل وما يخرج. يكون الشيء أكفأ حين يحقق النتيجة نفسها، أو أفضل منها، بمدخلات أقل. والكفاءة الرقمية هي حين يُفضَّل منتج أو خدمة رقمية على البديل التناظري لأنه يخفّض هذه المدخلات. في هذه الوحدة ننظر في الغالب إلى جانب المدخلات: ما الذي يتيح الرقمي للناس أن يتوقفوا عن إنفاقه.</p>`,
        )),
        exercise('dmeff-q001'),
        html(L(
          `<h3>Example 1: paying a toll without stopping</h3><p>On many highways, drivers once had to slow down, queue at a booth and hand over cash or coins. Electronic toll tags, such as Illinois’s I-PASS, changed that. A small device on the windscreen is read by sensors as the car passes, and the toll is charged to an account. Drivers save the time of stopping and queuing, and many toll roads charge tag users far less than people who pay in cash. In Illinois, the course notes, nearly 90% of tollway customers use the tag, which saves an estimated ten minutes a trip and more than half the toll. The road operator saves too: handling cash is slow, costly and easy to get wrong, and the tag data shows how traffic moves.</p><h3>Example 2: learning to make things yourself</h3><p>Sites such as Instructables let anyone post step-by-step guides, with photos, for building, cooking, repairing and crafting almost anything. Before, learning to make a birdhouse or fix a bicycle meant buying a book, taking a class or asking someone who knew. Now a reader can search, follow along on a phone and do it the same afternoon. The guides are free to read on the web; members can pay for extras, such as downloading guides as PDFs.</p>`,
          `<h3>المثال 1: دفع الرسوم دون توقف</h3><p>على طرق سريعة كثيرة كان السائقون يضطرون إلى إبطاء السير والوقوف في طابور عند كشك ودفع نقود أو عملات معدنية. غيّرت شرائح الرسوم الإلكترونية ذلك، مثل شريحة I-PASS في ولاية إلينوي. جهاز صغير على الزجاج الأمامي تقرؤه أجهزة استشعار حين تمر السيارة، فتُخصم الرسوم من حساب. يوفّر السائقون وقت التوقف والانتظار، وكثير من الطرق تفرض على مستخدمي الشريحة رسومًا أقل بكثير ممن يدفعون نقدًا. وفي إلينوي، كما يذكر المساق الأصلي، يستخدم الشريحةَ قرابة 90% من مستخدمي الطرق المدفوعة، فتوفّر نحو عشر دقائق في الرحلة وأكثر من نصف الرسوم. ويوفّر مشغّل الطريق أيضًا: التعامل مع النقد بطيء ومكلف وعرضة للأخطاء، وبيانات الشريحة تكشف كيف تتحرك حركة المرور.</p><h3>المثال 2: أن تتعلم صنع الأشياء بنفسك</h3><p>مواقع مثل Instructables تتيح لأي شخص نشر أدلة خطوة بخطوة، بالصور، لبناء أي شيء تقريبًا أو طبخه أو إصلاحه أو صنعه يدويًا. في السابق كان تعلّم صنع بيت للطيور أو إصلاح دراجة يعني شراء كتاب أو حضور دورة أو سؤال من يعرف. الآن يستطيع القارئ أن يبحث ويتابع الخطوات على هاتفه وينجز العمل في العصر نفسه. الأدلة مجانية للقراءة على الويب، ويمكن للأعضاء الدفع مقابل إضافات مثل تنزيل الأدلة بصيغة PDF.</p>`,
        )),
        exercise('dmeff-q002'),
        html(L(
          `<h3>Example 3: shopping without going to the shop</h3><p>Online stores such as Amazon cut the time and energy of shopping: no travel, no parking, no searching shelves, and a catalogue far bigger than any single shop. For many everyday purchases, people now prefer the digital way. But, as the last lesson of this unit shows, that preference took many years to form.</p><h3>The features behind efficiency</h3><p>Efficiency leans mostly on two of the four digital features from unit 1. <strong>Affordability</strong> cuts the cost: how-to guides are free to read, and an online shop saves rent and staff. <strong>Trackability</strong> cuts the search: a toll tag charges the right account without stopping, and a site that remembers what you looked at, through cookies, can point you straight to what you need.</p>`,
          `<h3>المثال 3: التسوق دون الذهاب إلى المتجر</h3><p>المتاجر الإلكترونية مثل أمازون تخفّض وقت التسوق وجهده: لا تنقّل ولا بحث عن موقف ولا تفتيش بين الرفوف، مع تشكيلة أكبر بكثير من أي متجر منفرد. صار الناس يفضّلون الطريقة الرقمية في كثير من مشترياتهم اليومية. لكن، كما سيبيّن الدرس الأخير من هذه الوحدة، استغرق تكوّن هذا التفضيل سنوات طويلة.</p><h3>الميزات وراء الكفاءة</h3><p>تعتمد الكفاءة في الغالب على ميزتين من الميزات الرقمية الأربع في الوحدة الأولى. <strong>انخفاض التكلفة</strong> يخفّض الثمن: أدلة «اصنعها بنفسك» مجانية القراءة، والمتجر الإلكتروني يوفّر الإيجار والموظفين. و<strong>قابلية التتبّع</strong> تختصر البحث: شريحة الرسوم تخصم من الحساب الصحيح دون توقف، والموقع الذي يتذكر ما بحثت عنه، عبر ملفات تعريف الارتباط، يستطيع أن يدلّك مباشرة على ما تحتاجه.</p>`,
        )),
        exercise('dmeff-q003'),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Minutes one cake order takes at Sunrise Bakery', 'الدقائق التي يستغرقها طلب كعكة واحد في مخبز الشروق'),
          src: '/diagrams/order-minutes.svg',
          alt: L(
            'Bar chart in two cards. The customer (a person): 25 minutes ordering in person, 3 minutes online. The bakery (a chef’s hat): 10 minutes in person, 1 minute online.',
            'رسم بالأعمدة في بطاقتين. العميل (شخص): 25 دقيقة للطلب حضوريًا، و3 دقائق عبر الإنترنت. المخبز (قبعة الطاهي): 10 دقائق حضوريًا، ودقيقة واحدة عبر الإنترنت.',
          ),
          caption: L('Person: the customer. Chef’s hat: the bakery. Dark bar over a shop: ordering in person; blue bar over a globe: ordering online. Illustrative figures.', 'الشخص: العميل. قبعة الطاهي: المخبز. العمود الداكن فوق المتجر: الطلب حضوريًا، والعمود الأزرق فوق الكرة الأرضية: الطلب عبر الإنترنت. أرقام توضيحية.'),
        }),
        box('example', L('Sunrise Bakery: where are the inputs?', 'مخبز الشروق: أين المدخلات؟'), L(
          `<p>To order a birthday cake today, a customer walks to the shop, waits behind the morning queue, describes the cake while someone writes it in the notebook, and often comes back to confirm. The bakery spends staff time at the counter and on the phone. A simple online order form with photos, sizes and a pick-up time cuts minutes on both sides. The cake itself, its taste and the pick-up in a warm shop stay exactly as they were.</p>`,
          `<p>لطلب كعكة عيد ميلاد اليوم يمشي العميل إلى المتجر، وينتظر خلف طابور الصباح، ويصف الكعكة بينما يكتبها أحدهم في الدفتر، وكثيرًا ما يعود للتأكيد. ويصرف المخبز وقت موظفيه عند المنضدة وعلى الهاتف. نموذج طلب إلكتروني بسيط بالصور والأحجام وموعد الاستلام يوفّر دقائق على الطرفين، بينما تبقى الكعكة نفسها وطعمها واستلامها في المتجر الدافئ كما كانت تمامًا.</p>`,
        )),
        takeaways([
          L('Efficiency is a good ratio of outputs to inputs; the inputs are money, time and energy.', 'الكفاءة نسبة جيدة بين المخرجات والمدخلات، والمدخلات هي المال والوقت والجهد.'),
          L('Toll tags, do-it-yourself guides and online stores each win by cutting what people spend.', 'شرائح الرسوم وأدلة «اصنعها بنفسك» والمتاجر الإلكترونية تفوز كلها بتخفيض ما ينفقه الناس.'),
          L('Look for the slow, repetitive, costly steps in a business: they are where efficiency starts.', 'ابحث عن الخطوات البطيئة والمتكررة والمكلفة في أي مشروع: منها تبدأ الكفاءة.'),
        ]),
      ],
    }),

    section({
      id: 'efficiency-ideas',
      lessons: ['efficiency-ideas'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Three things to know', 'ثلاثة أمور يجب معرفتها'),
      title: L('Efficiency: three things to know', 'الكفاءة: ثلاثة أمور يجب معرفتها'),
      standfirst: L('Efficiency takes many forms, it usually helps both sides, and it often works by taking something away.', 'للكفاءة أشكال كثيرة، وتفيد الطرفين عادةً، وكثيرًا ما تعمل بحذف شيء ما.'),
      blocks: [
        objectives([
          L('Why efficiency means different things to different customers', 'لماذا تعني الكفاءة أشياء مختلفة لعملاء مختلفين'),
          L('How efficiency can benefit buyer and seller at once', 'كيف يمكن أن تفيد الكفاءة المشتري والبائع معًا'),
          L('The idea of “addition by subtraction”', 'فكرة «الإضافة بالحذف»'),
        ]),
        html(L(
          `<h3>1. Efficiency comes in many forms</h3><p>Efficiency is a broad idea, and customers weigh its forms differently. A student may care most about money; a parent of three young children about time; someone tired after a long shift about energy. The same digital service can be efficient for very different reasons. A food delivery app is not cheaper than cooking, but it saves time and energy, and for many people on many evenings that is what they want.</p><p>It also helps to count hidden inputs. Doing something yourself looks free, but it has an <em>opportunity cost</em>: the time and energy could have gone elsewhere. Installing a toilet yourself saves the plumber’s fee and costs a weekend and a sore back. Digital tools that cut time and energy can win even when they cost money.</p><p>New tools keep widening the forms. Generative AI can draft a text, an image or a summary in seconds instead of hours. That is a real efficiency, as long as it is used honestly: in a course or at work, handing in a machine’s work as your own saves time and loses what the task was for.</p>`,
          `<h3>1. للكفاءة أشكال كثيرة</h3><p>الكفاءة فكرة واسعة، والعملاء يزنون أشكالها بطرق مختلفة. قد يهتم الطالب بالمال أكثر من غيره، وأم أو أب لثلاثة أطفال صغار بالوقت، ومن عاد متعبًا بعد نوبة عمل طويلة بالجهد. يمكن للخدمة الرقمية نفسها أن تكون كفؤة لأسباب مختلفة جدًا. تطبيق توصيل الطعام ليس أرخص من الطبخ، لكنه يوفّر الوقت والجهد، وهذا ما يريده كثيرون في أمسيات كثيرة.</p><p>ومن المفيد أيضًا حساب المدخلات الخفية. أن تفعل الشيء بنفسك يبدو مجانيًا، لكن له <em>تكلفة فرصة بديلة</em>: كان يمكن صرف الوقت والجهد في شيء آخر. تركيب مرحاض بنفسك يوفّر أجر السبّاك ويكلّفك عطلة نهاية أسبوع وظهرًا متعبًا. لذلك قد تفوز الأدوات الرقمية التي توفّر الوقت والجهد حتى لو كلّفت مالًا.</p><p>والأدوات الجديدة توسّع هذه الأشكال باستمرار. يستطيع الذكاء الاصطناعي التوليدي صياغة نص أو صورة أو ملخص في ثوانٍ بدلًا من ساعات. هذه كفاءة حقيقية ما دام استخدامها صادقًا: ففي الدراسة أو العمل، تسليم عمل الآلة على أنه عملك يوفّر الوقت ويُضيع الغاية من المهمة نفسها.</p>`,
        )),
        exercise('dmeff-q006'),
        html(L(
          `<h3>2. Twice as nice</h3><p>A welcome feature of efficiency is that it usually benefits <strong>both sides</strong> of an exchange. Toll tags save drivers time and money, and they save the road operator the cost of collecting cash while giving it better traffic data. A how-to site helps readers do things they could not do before, and it gives the people who post guides visibility and the satisfaction of helping others. When both sides gain, the change spreads more easily, because nobody has a reason to resist it.</p><p>A useful check for any efficiency idea is to ask: who saves what? If only the business saves and the customer pays the price, for example a phone menu that saves staff time but makes callers wait longer, customers will not prefer it, and it will not dominate.</p>`,
          `<h3>2. مكسب مضاعف</h3><p>من سمات الكفاءة المحبّبة أنها تفيد عادةً <strong>طرفَي</strong> التبادل. شرائح الرسوم توفّر على السائقين الوقت والمال، وتوفّر على مشغّل الطريق تكلفة جمع النقد وتمنحه بيانات مرور أفضل. وموقع الأدلة العملية يساعد القرّاء على فعل ما لم يكونوا قادرين عليه، ويمنح من ينشرون الأدلة ظهورًا ورضا مساعدة الآخرين. وحين يكسب الطرفان ينتشر التغيير بسهولة أكبر، لأنه لا أحد لديه سبب لمقاومته.</p><p>اختبار مفيد لأي فكرة كفاءة هو أن تسأل: من يوفّر ماذا؟ إن كان المشروع وحده يوفّر ويدفع العميل الثمن، مثل قائمة هاتفية آلية توفّر وقت الموظفين لكنها تجعل المتصلين ينتظرون أطول، فلن يفضّلها العملاء ولن تهيمن.</p>`,
        )),
        exercise('dmeff-q004'),
        html(L(
          `<h3>3. Addition by subtraction</h3><p>We usually assume that adding things makes a product better: more features, more options, more pages. <strong>Addition by subtraction</strong> is the opposite idea: sometimes a thing improves when something is taken away. Many digital efficiencies work exactly like this. The toll tag removes coins, stopping and queues. Online banking removes the trip to the branch. A digital ticket removes the paper that gets lost.</p><p>Subtraction has a catch. What is removed is often something people are used to, and some of them liked it: the chat with the cashier, the paper receipt in the drawer, the feeling of holding a ticket. Taking it away can feel like a loss even when the new way is better. That is why the next lesson begins with patience.</p>`,
          `<h3>3. الإضافة بالحذف</h3><p>نفترض عادةً أن إضافة الأشياء تحسّن المنتج: ميزات أكثر، وخيارات أكثر، وصفحات أكثر. أما <strong>الإضافة بالحذف</strong> فهي الفكرة المعاكسة: أحيانًا يتحسّن الشيء حين يُحذف منه شيء ما. وكثير من الكفاءات الرقمية تعمل بهذه الطريقة تمامًا. شريحة الرسوم تحذف العملات والتوقف والطوابير، والخدمات المصرفية عبر الإنترنت تحذف مشوار الفرع، والتذكرة الرقمية تحذف الورقة التي تضيع.</p><p>لكن للحذف ثمنًا. ما يُحذف كثيرًا ما يكون شيئًا اعتاده الناس وأحبه بعضهم: الحديث مع أمين الصندوق، والإيصال الورقي في الدرج، وشعور الإمساك بتذكرة. وحذفه قد يبدو خسارة حتى لو كانت الطريقة الجديدة أفضل. لهذا يبدأ الدرس التالي بالصبر.</p>`,
        )),
        table(
          [L('Offering', 'العرض'), L('What it subtracts', 'ما الذي يحذفه'), L('What some people miss', 'ما قد يفتقده بعض الناس')],
          [
            [L('Toll tag', 'شريحة الرسوم'), L('Coins, stopping, queues', 'العملات والتوقف والطوابير'), L('Knowing exactly what each trip cost', 'معرفة تكلفة كل رحلة بدقة')],
            [L('Online banking', 'الخدمات المصرفية عبر الإنترنت'), L('The trip to the branch', 'مشوار الفرع'), L('A person to ask', 'شخص تسأله')],
            [L('Digital ticket', 'التذكرة الرقمية'), L('Paper that gets lost', 'الورق الذي يضيع'), L('A keepsake', 'تذكار يُحتفظ به')],
          ],
        ),
        exercise('dmeff-q005'),
        box('example', L('Sunrise Bakery: who saves what?', 'مخبز الشروق: من يوفّر ماذا؟'), L(
          `<p>With online cake orders, customers save the trip and the wait; the bakery saves counter time and stops losing orders from the notebook. Both sides gain, so the idea passes the “twice as nice” check. The subtraction is the counter chat about the design, so the form keeps a notes box and a phone number for anyone who wants to talk it through.</p>`,
          `<p>مع طلبات الكعك عبر الإنترنت يوفّر العملاء المشوار والانتظار، ويوفّر المخبز وقت المنضدة ويتوقف عن فقدان الطلبات من الدفتر. يكسب الطرفان، فتجتاز الفكرة اختبار «المكسب المضاعف». أما ما يُحذف فهو الحديث عند المنضدة عن التصميم، لذلك يحتفظ النموذج بخانة للملاحظات ورقم هاتف لمن يريد أن يناقش طلبه.</p>`,
        )),
        takeaways([
          L('Efficiency can mean saving money, time or energy, and different customers value each differently.', 'الكفاءة قد تعني توفير المال أو الوقت أو الجهد، ويقدّر العملاء كلًّا منها بشكل مختلف.'),
          L('The strongest efficiencies benefit both buyer and seller.', 'أقوى الكفاءات تفيد المشتري والبائع معًا.'),
          L('Many digital efficiencies work by subtraction, and what is removed can feel like a loss.', 'كثير من الكفاءات الرقمية تعمل بالحذف، وما يُحذف قد يبدو خسارة.'),
        ]),
      ],
    }),

    section({
      id: 'efficiency-tips',
      lessons: ['efficiency-tips'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Four tips for efficiency', 'أربع نصائح للكفاءة'),
      title: L('Making efficiency work: four tips', 'كيف تنجح الكفاءة: أربع نصائح'),
      standfirst: L('Be patient, make a deal, provide options and share stories.', 'تحلَّ بالصبر، وقدّم صفقة، وقدّم خيارات، وشارك القصص.'),
      blocks: [
        objectives([
          L('Why efficient offerings are often adopted slowly', 'لماذا تُتبنّى العروض الكفؤة ببطء في الغالب'),
          L('Four tips for marketing an efficiency approach', 'أربع نصائح لتسويق نهج الكفاءة'),
          L('How the tips apply to a small business', 'كيف تنطبق النصائح على مشروع صغير'),
        ]),
        html(L(
          `<h3>1. Be patient</h3><p>People are reluctant to change routines, even for something better. Think of anyone who resisted an electric toothbrush, a banking app or a new phone for years, then could not imagine going back. Digital efficiency usually asks people to change their behaviour and to give up something they took for granted, so adoption is slow at first.</p><p>Online shopping is the classic case. Amazon was founded in 1994 and listed on the stock market in 1997, yet for more than a decade most people still bought most things in shops. Only around 2010 did online shopping become an everyday habit for the many, and the company’s growth followed. The lesson for marketers: if you choose an efficiency approach, plan for a long horizon and judge progress by steady growth in use, not by the first month.</p>`,
          `<h3>1. تحلَّ بالصبر</h3><p>الناس مترددون في تغيير عاداتهم حتى من أجل شيء أفضل. فكّر في أي شخص قاوم فرشاة الأسنان الكهربائية أو التطبيق المصرفي أو هاتفًا جديدًا لسنوات، ثم صار لا يتخيّل العودة. الكفاءة الرقمية تطلب عادةً من الناس تغيير سلوكهم والتخلّي عن شيء اعتادوه، فيكون التبنّي بطيئًا في البداية.</p><p>التسوق الإلكتروني هو المثال الكلاسيكي. تأسست أمازون عام 1994 وأُدرجت في سوق الأسهم عام 1997، ومع ذلك ظل معظم الناس لأكثر من عقد يشترون معظم حاجاتهم من المتاجر. ولم يصبح التسوق الإلكتروني عادة يومية لدى الأغلبية إلا نحو عام 2010، وتبعه نمو الشركة. الدرس للمسوّقين: إن اخترت نهج الكفاءة فخطّط لأفق زمني طويل، وقِس التقدّم بالنمو المطّرد في الاستخدام لا بالشهر الأول.</p>`,
        )),
        exercise('dmeff-q007'),
        html(L(
          `<h3>2. Make a deal</h3><p>Because habits are hard to change, a <strong>financial incentive</strong> helps people take the first step. Two common forms:</p><ul><li><strong>A discount</strong> for using the new way. Toll operators often charge tag users much less than cash payers; the Illinois tollway has advertised that I-PASS users pay half.</li><li><strong>A freemium model</strong>: the basic service is free, and extras cost money. Instructables lets anyone read guides on the web for free, while members pay for conveniences such as PDF downloads.</li></ul><p>A deal lowers the risk of trying. Once people have tried and felt the saving, the habit can take over and the deal matters less.</p><h3>3. Provide options</h3><p>Digital makes it cheap to offer <strong>alternatives</strong> when the first choice is not available or does not work. A driver who forgets the toll tag can pay the missed toll online at home instead of being fined. A generative AI tool offers several versions of an image or a paragraph to choose from. In the analog world, every extra option costs space, stock or staff; online it often costs almost nothing. Options turn a failure into a small detour, and that keeps customers trusting the efficient way.</p>`,
          `<h3>2. قدّم صفقة</h3><p>لأن تغيير العادات صعب، يساعد <strong>الحافز المالي</strong> الناس على اتخاذ الخطوة الأولى. ومن أشكاله الشائعة:</p><ul><li><strong>خصم</strong> على استخدام الطريقة الجديدة. كثيرًا ما يفرض مشغّلو الطرق على مستخدمي الشريحة رسومًا أقل بكثير ممن يدفعون نقدًا، وقد أعلنت هيئة طرق إلينوي أن مستخدمي I-PASS يدفعون النصف.</li><li><strong>نموذج «مجاني مع إضافات مدفوعة»</strong>: الخدمة الأساسية مجانية والإضافات بمقابل. يتيح Instructables لأي شخص قراءة الأدلة على الويب مجانًا، بينما يدفع الأعضاء مقابل وسائل راحة مثل تنزيل ملفات PDF.</li></ul><p>الصفقة تخفّض مخاطرة التجربة. وما إن يجرّب الناس ويشعروا بالتوفير حتى تتولى العادة الأمر وتقل أهمية الصفقة.</p><h3>3. قدّم خيارات</h3><p>يجعل الرقمي تقديم <strong>بدائل</strong> رخيصًا حين لا يتوفر الخيار الأول أو لا يعمل. السائق الذي نسي الشريحة يستطيع دفع الرسوم الفائتة عبر الإنترنت من بيته بدلًا من أن يُغرَّم. وأداة الذكاء الاصطناعي التوليدي تقدّم عدة نسخ من صورة أو فقرة للاختيار بينها. في العالم التناظري يكلّف كل خيار إضافي مساحة أو مخزونًا أو موظفين، أما على الإنترنت فكثيرًا ما لا يكلّف شيئًا تقريبًا. الخيارات تحوّل الإخفاق إلى انعطافة صغيرة، وهذا يبقي العملاء واثقين بالطريقة الكفؤة.</p>`,
        )),
        exercise('dmeff-q008'),
        exercise('dmeff-q009'),
        html(L(
          `<h3>4. Share stories</h3><p>It is easy to think of digital as a world of devices and code. But the digital world is also about <strong>people</strong>, and people like hearing and telling stories. Social media platforms are, at heart, places to share stories in words and pictures. Successful efficiency offerings make room for them. Instructables projects often open with a short story about the maker and why they built it. Toll operators have invited drivers to share their tag stories, and some do, warmly, about time saved on a summer of trips to the city.</p><p>A real customer explaining what changed for them gives a practical product a personal, believable voice that no list of features can match.</p>`,
          `<h3>4. شارك القصص</h3><p>من السهل أن نتصوّر الرقمي عالمًا من الأجهزة والبرمجيات. لكن العالم الرقمي يتعلق أيضًا <strong>بالناس</strong>، والناس يحبون سماع القصص وروايتها. منصات التواصل الاجتماعي في جوهرها أماكن لمشاركة القصص بالكلمات والصور. والعروض الكفؤة الناجحة تفسح مجالًا لها: مشاريع Instructables كثيرًا ما تبدأ بقصة قصيرة عن صانعها ولماذا صنعها، ودعت هيئات طرق السائقين إلى مشاركة قصصهم مع الشريحة، وبعضهم يفعل بحماس، متحدثًا عن الوقت الذي وفّره في صيف من المشاوير إلى المدينة.</p><p>عميل حقيقي يشرح ما الذي تغيّر بالنسبة له يمنح المنتج العملي صوتًا شخصيًا قابلًا للتصديق لا تضاهيه أي قائمة ميزات.</p>`,
        )),
        box('example', L('Sunrise Bakery: the four tips', 'مخبز الشروق: النصائح الأربع'), L(
          `<p><strong>Be patient:</strong> expect regulars to keep ordering at the counter for months; count online orders each month, not each day. <strong>Make a deal:</strong> a small discount or a free name on the cake for the first online order. <strong>Provide options:</strong> pick-up or delivery, and a phone number when the form is not enough. <strong>Share stories:</strong> with permission, post a photo of a happy customer with the cake they ordered and one line about the occasion.</p>`,
          `<p><strong>تحلَّ بالصبر:</strong> توقّع أن يواصل الزبائن الدائمون الطلب عند المنضدة لأشهر، واحسب الطلبات الإلكترونية كل شهر لا كل يوم. <strong>قدّم صفقة:</strong> خصم صغير أو كتابة الاسم على الكعكة مجانًا لأول طلب إلكتروني. <strong>قدّم خيارات:</strong> الاستلام أو التوصيل، ورقم هاتف حين لا يكفي النموذج. <strong>شارك القصص:</strong> بعد الاستئذان، انشر صورة عميل سعيد مع الكعكة التي طلبها وسطرًا عن المناسبة.</p>`,
        )),
        exercise('dmeff-q010'),
        takeaways([
          L('Be patient: efficiency changes habits, and habits change slowly.', 'تحلَّ بالصبر: الكفاءة تغيّر العادات، والعادات تتغير ببطء.'),
          L('Make a deal, such as a discount or a free tier, to lower the risk of trying.', 'قدّم صفقة، كخصم أو مستوى مجاني، لتخفيض مخاطرة التجربة.'),
          L('Provide options for when things go wrong, and share real customers’ stories.', 'قدّم خيارات لحين تسوء الأمور، وشارك قصص عملاء حقيقيين.'),
        ]),
      ],
    }),
  ],
  questions,
}
