// Original course content. Real companies are described from public facts as examples, not endorsements. Sunrise
// Bakery is fictional, the course's running example in every unit.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'revolution'
const P = 'dmrev'

const questions = [
  mcq(P, W, 1, 'shift',
    L('A town once learned about new films from one newspaper critic. Today people read hundreds of reviews online. Which shift does this show best?', 'كانت بلدة تعرف الأفلام الجديدة من ناقد واحد في صحيفة. اليوم يقرأ الناس مئات المراجعات على الإنترنت. أي تحوّل يُظهره هذا أوضح من غيره؟'),
    [L('From one-way messages to many voices in a conversation', 'من رسائل في اتجاه واحد إلى أصوات كثيرة في حوار'), L('From cheap products to expensive ones', 'من منتجات رخيصة إلى منتجات غالية'), L('From online shopping back to shops', 'من التسوق الإلكتروني عودةً إلى المتاجر')], 0,
    L('One critic spoke and readers listened. Online, anyone can review and anyone can read, so the message became a conversation.', 'كان الناقد الواحد يتكلم والقرّاء يستمعون. على الإنترنت يستطيع أي شخص أن يكتب مراجعة وأي شخص أن يقرأها، فصارت الرسالة حوارًا.')),
  mcq(P, W, 2, 'blend',
    L('Which statement about Sunrise Bakery fits the idea of this lesson?', 'أي عبارة عن مخبز الشروق تناسب فكرة هذا الدرس؟'),
    [L('Some parts of the business may work better digitally, while others are best kept physical', 'بعض أجزاء العمل قد تنجح رقميًا أكثر، وبعضها الأفضل أن يبقى ملموسًا'), L('It must move everything online or it will close', 'يجب أن ينقل كل شيء إلى الإنترنت وإلا سيُغلق'), L('Digital tools only matter for large companies', 'الأدوات الرقمية تهمّ الشركات الكبيرة فقط')], 0,
    L('Digital is not all or nothing. Taking orders may go online while tasting fresh bread stays in the shop.', 'الرقمي ليس كل شيء أو لا شيء. قد تنتقل الطلبات إلى الإنترنت بينما يبقى تذوّق الخبز الطازج في المتجر.')),
  mcq(P, W, 3, 'copy',
    L('Why can a digital product often be offered to a million people for little more than it costs to offer it to one?', 'لماذا يمكن غالبًا تقديم منتج رقمي لمليون شخص بتكلفة لا تزيد كثيرًا عن تقديمه لشخص واحد؟'),
    [L('A digital copy costs almost nothing to make and send', 'النسخة الرقمية لا تكلّف تقريبًا شيئًا لصنعها وإرسالها'), L('Digital customers pay more', 'العملاء الرقميون يدفعون أكثر'), L('Governments pay for online products', 'الحكومات تدفع ثمن المنتجات الإلكترونية')], 0,
    L('Bits can be copied and sent for almost nothing, unlike loaves, chairs or printed pages, which each cost material and work.', 'البيانات تُنسخ وتُرسل بتكلفة شبه معدومة، بخلاف الأرغفة والكراسي والصفحات المطبوعة التي يكلّف كل منها موادّ وعملًا.')),
  mcq(P, W, 4, 'visibility',
    L('A bakery posts a photo of each morning’s fresh batch, and people across the city see it. Which digital feature is at work?', 'ينشر مخبز صورة دفعة كل صباح الطازجة، فيراها أناس في أنحاء المدينة. أي ميزة رقمية تعمل هنا؟'),
    [L('Visibility', 'الظهور'), L('Trackability', 'قابلية التتبّع'), L('Scarcity', 'الندرة')], 0,
    L('Visibility means something can be seen far beyond the place where it happens, by people who would never have walked past.', 'الظهور يعني أن شيئًا يمكن رؤيته أبعد بكثير من مكان حدوثه، من أناس لم يكونوا ليمرّوا به أبدًا.')),
  mcq(P, W, 5, 'conversability',
    L('What does “conversability” describe?', 'ماذا يصف «قابلية الحوار»؟'),
    [L('Customers can talk back, to the business and to each other', 'يستطيع العملاء الرد، على الشركة وعلى بعضهم بعضًا'), L('A product that speaks out loud', 'منتج يتكلم بصوت مسموع'), L('A sales script for phone calls', 'نص مبيعات للمكالمات الهاتفية')], 0,
    L('Digital channels run both ways: people comment, ask, review and share, so marketing becomes a conversation rather than a speech.', 'القنوات الرقمية تعمل في الاتجاهين: الناس يعلّقون ويسألون ويقيّمون ويشاركون، فيصبح التسويق حوارًا لا خطبة.')),
  mcq(P, W, 6, 'trackability',
    L('Sunrise Bakery takes orders online and sees that most come in between 9 and 10 pm. Which feature made that visible?', 'يتلقى مخبز الشروق الطلبات عبر الإنترنت ويرى أن معظمها يصل بين التاسعة والعاشرة مساءً. أي ميزة أظهرت ذلك؟'),
    [L('Trackability', 'قابلية التتبّع'), L('Visibility', 'الظهور'), L('Sociability', 'الأُنس الاجتماعي')], 0,
    L('Digital actions leave a record: when, where and what. Tracking those records shows patterns a paper order book would hide.', 'الأفعال الرقمية تترك أثرًا: متى وأين وماذا. وتتبّع هذا الأثر يكشف أنماطًا يخفيها دفتر الطلبات الورقي.')),
  mcq(P, W, 7, 'information',
    L('What is the main risk of the “information” feature for a small business?', 'ما الخطر الرئيسي لميزة «المعلومات» على مشروع صغير؟'),
    [L('Its message can get lost among far more choices than customers can read', 'قد تضيع رسالته بين خيارات أكثر بكثير مما يستطيع العملاء قراءته'), L('Customers will have too little to choose from', 'سيجد العملاء القليل جدًا للاختيار منه'), L('Information is illegal to share online', 'مشاركة المعلومات على الإنترنت ممنوعة')], 0,
    L('Digital makes information abundant, and attention becomes the scarce thing. A small business must be easy to find and quick to understand.', 'الرقمي يجعل المعلومات وفيرة، ويصبح الانتباه هو الشيء النادر. على المشروع الصغير أن يكون سهل العثور عليه وسريع الفهم.')),
  mcq(P, W, 8, 'analog',
    L('Which of these is the analog world still usually better at?', 'أي مما يلي ما زال العالم التناظري أفضل فيه عادةً؟'),
    [L('Sharing an experience together, in the same place', 'مشاركة تجربة معًا في المكان نفسه'), L('Reaching people in other countries', 'الوصول إلى أناس في بلدان أخرى'), L('Counting how many people saw an ad', 'عدّ من رأوا إعلانًا')], 0,
    L('Sociability, being with others in person, is hard to digitise. Reach and counting are where digital is strong.', 'الأُنس الاجتماعي، أي أن تكون مع الآخرين حضوريًا، يصعب تحويله رقميًا. أما الوصول والعدّ فهما نقطتا قوة الرقمي.')),
  mcq(P, W, 9, 'dominance',
    L('When do we call a digital offering “dominant”?', 'متى نسمّي عرضًا رقميًا «مهيمنًا»؟'),
    [L('When customers prefer it to the analog alternative', 'عندما يفضّله العملاء على البديل التناظري'), L('When it uses the newest technology', 'عندما يستخدم أحدث تقنية'), L('When it has more features than any rival', 'عندما يملك ميزات أكثر من أي منافس')], 0,
    L('Dominance is about the customer’s choice, not the technology. A clever app nobody prefers to the old way does not dominate.', 'الهيمنة تتعلق باختيار العميل لا بالتقنية. التطبيق الذكي الذي لا يفضّله أحد على الطريقة القديمة لا يهيمن.')),
  mcq(P, W, 10, 'routes',
    L('This course follows two routes to digital dominance. Which pair is it?', 'يتبع هذا المساق طريقين إلى الهيمنة الرقمية. ما هما؟'),
    [L('Efficiency and democracy', 'الكفاءة والديمقراطية'), L('Advertising and discounts', 'الإعلان والخصومات'), L('Speed and size', 'السرعة والحجم')], 0,
    L('Efficiency means the same result for less money, time or energy. Democracy means more people can take part and be heard.', 'الكفاءة تعني النتيجة نفسها بمال أو وقت أو جهد أقل. والديمقراطية تعني أن يشارك أناس أكثر وأن يُسمع صوتهم.')),
]

export const revolution: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 1,
  cover: cover(L('Unit 1', 'الوحدة 1'), L('The digital marketing revolution', 'ثورة التسويق الرقمي'), L('≈ 30 min', '≈ 30 دقيقة')),
  sections: [
    section({
      id: 'analog-digital',
      lessons: ['analog-digital'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('From analog to digital', 'من التناظري إلى الرقمي'),
      title: L('From analog to digital: what really changed', 'من التناظري إلى الرقمي: ما الذي تغيّر فعلًا'),
      standfirst: L('Marketing did not just move to screens. The rules of how people find, judge and buy things changed.', 'التسويق لم ينتقل إلى الشاشات فحسب، بل تغيّرت قواعد كيف يجد الناس الأشياء ويحكمون عليها ويشترونها.'),
      blocks: [
        objectives([
          L('What “analog” and “digital” mean for a business', 'ماذا يعني «التناظري» و«الرقمي» لأي مشروع'),
          L('The three big shifts digital brought to marketing', 'التحولات الثلاثة الكبرى التي جاء بها الرقمي إلى التسويق'),
          L('Why digital is rarely all or nothing, through the running example of this course', 'لماذا نادرًا ما يكون الرقمي كل شيء أو لا شيء، من خلال المثال المستمر في هذا المساق'),
        ]),
        html(L(
          `<h3>Two worlds</h3><p>For most of history, marketing was <strong>analog</strong>. A product was a physical thing in a physical place: a loaf on a shelf, a poster on a wall, a salesperson at a counter. To learn about it you walked past it, read about it in print, or heard about it from a neighbour. Every copy of a newspaper ad cost paper and ink, every shop could hold only so many goods, and every conversation happened between the few people in the room.</p><p>Today much of that is <strong>digital</strong>. The product, the message about it or the way it is bought is made of data. Data behaves very differently from things. A digital copy costs almost nothing to make and send, it can be everywhere at once, it can be changed in minutes, and every use of it can leave a trace. Those properties are why digital marketing is not just “marketing on a screen” but a different game.</p>`,
          `<h3>عالمان</h3><p>في معظم التاريخ كان التسويق <strong>تناظريًا</strong>. كان المنتج شيئًا ملموسًا في مكان ملموس: رغيفًا على رف، أو ملصقًا على جدار، أو بائعًا خلف منضدة. لتعرف عنه كنت تمرّ بجانبه، أو تقرأ عنه في صحيفة، أو تسمع عنه من جار. كل نسخة من إعلان صحفي كانت تكلّف ورقًا وحبرًا، وكل متجر كان يتسع لعدد محدود من البضائع، وكل حوار كان يدور بين القلة الموجودين في الغرفة.</p><p>اليوم صار كثير من ذلك <strong>رقميًا</strong>. المنتج، أو الرسالة عنه، أو طريقة شرائه، صار مصنوعًا من بيانات. والبيانات تتصرف بطريقة مختلفة جدًا عن الأشياء: النسخة الرقمية لا تكلّف تقريبًا شيئًا لصنعها وإرسالها، ويمكن أن تكون في كل مكان في الوقت نفسه، وتتغيّر خلال دقائق، وكل استخدام لها قد يترك أثرًا. لهذه الخصائص ليس التسويق الرقمي «تسويقًا على شاشة» فحسب، بل لعبة مختلفة.</p>`,
        )),
        table(
          [L('Task', 'المهمة'), L('The analog way', 'الطريقة التناظرية'), L('The digital way', 'الطريقة الرقمية')],
          [
            [L('Choosing a film', 'اختيار فيلم'), L('One critic’s column in the paper', 'عمود ناقد واحد في الصحيفة'), L('Hundreds of reviews from critics and viewers', 'مئات المراجعات من النقاد والمشاهدين')],
            [L('Paying a road toll', 'دفع رسوم طريق'), L('Stopping at a booth with cash', 'التوقف عند كشك والدفع نقدًا'), L('A small tag on the windscreen, paid as you drive', 'شريحة صغيرة على الزجاج تدفع وأنت تقود')],
            [L('Learning a skill', 'تعلّم مهارة'), L('A class at a fixed time and place', 'حصة في وقت ومكان محددين'), L('Lessons and videos at any hour, from anywhere', 'دروس ومقاطع في أي ساعة ومن أي مكان')],
            [L('Buying a book', 'شراء كتاب'), L('What one shop has on its shelves', 'ما يوجد على رفوف متجر واحد'), L('Millions of titles, delivered or downloaded', 'ملايين العناوين تصلك أو تنزّلها')],
          ],
        ),
        html(L(
          `<h3>Three big shifts</h3><p>Across very different industries, the move to digital changed marketing in three ways that keep coming back in this course.</p><ol><li><strong>From scarce to abundant.</strong> A shop has a few metres of shelf, a TV channel has 24 hours of airtime, a newspaper has a set number of pages. Online, space is almost unlimited. An online store can list millions of products and a video site can hold more hours of video than anyone could watch in a lifetime. When space is abundant, the scarce thing becomes people’s <em>attention</em>.</li><li><strong>From one-way to two-way.</strong> Analog marketing mostly spoke <em>to</em> people: an ad, a poster, a jingle. Digital channels let people answer back, review, ask questions and talk to each other in public. A brand no longer controls the whole story about itself.</li><li><strong>From guessing to knowing.</strong> A poster cannot tell you who looked at it. A web page, an online order or an app can record what was seen, clicked and bought, and when. Marketers can test, measure and adjust far faster, and that power brings questions about privacy too.</li></ol>`,
          `<h3>ثلاثة تحولات كبرى</h3><p>في صناعات مختلفة جدًا، غيّر الانتقال إلى الرقمي التسويقَ بثلاث طرق ستعود مرارًا في هذا المساق.</p><ol><li><strong>من الندرة إلى الوفرة.</strong> للمتجر أمتار قليلة من الرفوف، وللقناة التلفزيونية 24 ساعة بث، وللصحيفة عدد محدد من الصفحات. أما على الإنترنت فالمساحة شبه بلا حدود: يستطيع متجر إلكتروني عرض ملايين المنتجات، ويتسع موقع فيديو لساعات أكثر مما يستطيع أي إنسان مشاهدته في حياته. وحين تصبح المساحة وفيرة يصبح الشيء النادر هو <em>انتباه</em> الناس.</li><li><strong>من اتجاه واحد إلى اتجاهين.</strong> كان التسويق التناظري يتحدث <em>إلى</em> الناس في الغالب: إعلان، ملصق، لحن دعائي. أما القنوات الرقمية فتتيح للناس أن يردّوا ويقيّموا ويسألوا ويتحدثوا مع بعضهم علنًا. لم تعد العلامة التجارية تتحكم في القصة كاملة عن نفسها.</li><li><strong>من التخمين إلى المعرفة.</strong> لا يستطيع الملصق أن يخبرك من نظر إليه. أما صفحة الويب أو الطلب الإلكتروني أو التطبيق فيمكنه تسجيل ما شوهد وما نُقر عليه وما اشتُري ومتى. صار بإمكان المسوّقين أن يجرّبوا ويقيسوا ويعدّلوا بسرعة أكبر بكثير، وهذه القوة تجلب معها أسئلة عن الخصوصية أيضًا.</li></ol>`,
        )),
        exercise('dmrev-q001'),
        html(L(
          `<h3>Why a copy costs almost nothing</h3><p>Behind all three shifts sits one simple fact: making one more copy of something digital is nearly free. Baking one more loaf takes flour, an oven and an hour of work. Sending one more copy of a recipe video takes a fraction of a cent. Economists call the cost of one more unit the <em>marginal cost</em>, and for digital goods it is close to zero.</p><p>That is why a website can serve one visitor or a million, why a song can be streamed by anyone on the planet, and why so many digital services are free to use and earn money in other ways. It is also why digital competition is fierce: once something is easy to copy, the edge goes to whoever serves customers best, not to whoever owns the most shelves.</p>`,
          `<h3>لماذا لا تكلّف النسخة تقريبًا شيئًا</h3><p>خلف التحولات الثلاثة حقيقة بسيطة واحدة: صنع نسخة إضافية من شيء رقمي يكاد يكون مجانيًا. خَبز رغيف إضافي يحتاج دقيقًا وفرنًا وساعة عمل، أما إرسال نسخة إضافية من مقطع وصفة فيكلّف جزءًا من السنت. يسمّي الاقتصاديون تكلفة الوحدة الإضافية <em>التكلفة الحدّية</em>، وهي في السلع الرقمية قريبة من الصفر.</p><p>لهذا يستطيع موقع أن يخدم زائرًا واحدًا أو مليونًا، ويمكن لأي إنسان على الكوكب أن يستمع إلى أغنية، وتكون خدمات رقمية كثيرة مجانية الاستخدام وتربح بطرق أخرى. ولهذا أيضًا تشتد المنافسة الرقمية: حين يسهل نسخ الشيء تذهب الأفضلية لمن يخدم العملاء أفضل، لا لمن يملك رفوفًا أكثر.</p>`,
        )),
        exercise('dmrev-q003'),
        html(L(
          `<h3>Not all or nothing</h3><p>It is tempting to think every business must “go digital” completely. In practice, most successful businesses <strong>blend</strong> the two worlds. A bank still has branches for big decisions while most payments happen in an app. A bookshop sells online and still hosts readings. The useful question is not “should we be digital?” but <em>which parts</em> of what we offer would customers prefer in digital form, and which parts they value because they are physical.</p>`,
          `<h3>ليس كل شيء أو لا شيء</h3><p>من المغري أن نظن أن على كل مشروع أن «يتحول رقميًا» بالكامل. لكن معظم المشاريع الناجحة في الواقع <strong>تمزج</strong> العالمين. ما زال للبنك فروع للقرارات الكبيرة بينما تجري معظم المدفوعات في تطبيق. ومكتبة تبيع عبر الإنترنت وما زالت تستضيف أمسيات القراءة. السؤال المفيد ليس «هل نكون رقميين؟» بل <em>أي أجزاء</em> مما نقدّمه يفضّلها العملاء بصورة رقمية، وأي أجزاء يقدّرونها لأنها ملموسة.</p>`,
        )),
        box('example', L('Our running example: Sunrise Bakery (fictional)', 'مثالنا المستمر: مخبز الشروق (خيالي)'), L(
          `<p>Throughout this course we follow a small neighbourhood bakery. It has two ovens, a counter, a chalkboard menu and loyal regulars. Orders for birthday cakes go into a paper notebook by the till, and almost every new customer arrives because a friend told them. The bakery is busy on weekends and quiet on weekday afternoons, and its bread often sells out by noon while some pastries are left over at closing.</p><p>In each unit we ask what digital could do for it, and what it should keep exactly as it is.</p>`,
          `<p>طوال هذا المساق نتابع مخبزًا صغيرًا في أحد الأحياء. فيه فرنان ومنضدة وقائمة مكتوبة على سبّورة وزبائن أوفياء. طلبات كعكات أعياد الميلاد تُكتب في دفتر ورقي بجانب الصندوق، وكل زبون جديد تقريبًا يأتي لأن صديقًا أخبره. المخبز مزدحم في عطلة نهاية الأسبوع وهادئ بعد ظهر أيام العمل، وكثيرًا ما ينفد خبزه قبل الظهر بينما تبقى بعض المعجنات عند الإغلاق.</p><p>في كل وحدة نسأل ماذا يمكن أن يقدّم له الرقمي، وما الذي يجب أن يبقى كما هو تمامًا.</p>`,
        )),
        exercise('dmrev-q002'),
        takeaways([
          L('Analog offerings are physical things in physical places; digital ones are made of data that copies almost for free.', 'العروض التناظرية أشياء ملموسة في أماكن ملموسة، والرقمية مصنوعة من بيانات تُنسخ مجانًا تقريبًا.'),
          L('Digital moved marketing from scarce to abundant, from one-way to two-way, and from guessing to knowing.', 'نقل الرقمي التسويق من الندرة إلى الوفرة، ومن اتجاه واحد إلى اتجاهين، ومن التخمين إلى المعرفة.'),
          L('Most businesses blend both worlds: the question is which parts customers prefer digital.', 'معظم المشاريع تمزج العالمين: والسؤال هو أي الأجزاء يفضّلها العملاء رقمية.'),
        ]),
      ],
    }),

    section({
      id: 'features',
      lessons: ['features'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('The four digital features', 'الميزات الرقمية الأربع'),
      title: L('The four digital features', 'الميزات الرقمية الأربع'),
      standfirst: L('Visibility, conversability, information and trackability: the levers every digital marketing idea pulls.', 'الظهور وقابلية الحوار والمعلومات وقابلية التتبّع: الروافع التي يحرّكها كل تسويق رقمي.'),
      blocks: [
        objectives([
          L('The four features that make digital offerings different', 'الميزات الأربع التي تجعل العروض الرقمية مختلفة'),
          L('A real example of each, and what it could mean for a small business', 'مثال حقيقي على كل منها، وما قد تعنيه لمشروع صغير'),
          L('The downside that comes with each feature', 'الجانب السلبي الذي يأتي مع كل ميزة'),
        ]),
        html(L(
          `<p>Why do some things win when they go digital while others do not? A useful way to answer is to look at what digital adds. This course uses four <strong>digital features</strong>. Almost every successful digital idea leans on one or more of them, and almost every digital problem comes from one of them too.</p><h3>1. Visibility</h3><p><strong>Visibility</strong> means that something can be seen far beyond the place and moment where it happens. A shop window is seen by people who walk past; a post, a video or a product page can be seen by anyone, anywhere, at any time. Visibility is what lets a tiny business with no advertising budget reach thousands of people, and what lets an ordinary person become known worldwide for a short video.</p><p>For Sunrise Bakery, visibility could mean photos of the morning batch that people across the city see before they leave home, or a map listing that shows up when someone searches for “fresh bread near me”.</p>`,
          `<p>لماذا تنجح بعض الأشياء حين تتحول رقميًا بينما لا تنجح أخرى؟ إحدى الطرق المفيدة للإجابة هي النظر إلى ما يضيفه الرقمي. يستخدم هذا المساق أربع <strong>ميزات رقمية</strong>. تقريبًا كل فكرة رقمية ناجحة تعتمد على واحدة منها أو أكثر، وتقريبًا كل مشكلة رقمية تأتي من إحداها أيضًا.</p><h3>1. الظهور</h3><p><strong>الظهور</strong> يعني أن شيئًا يمكن رؤيته أبعد بكثير من المكان واللحظة اللذين يحدث فيهما. واجهة المتجر يراها من يمرّ بها، أما المنشور أو الفيديو أو صفحة المنتج فيمكن أن يراها أي شخص في أي مكان وفي أي وقت. الظهور هو ما يتيح لمشروع صغير بلا ميزانية إعلان أن يصل إلى آلاف الناس، وما يتيح لشخص عادي أن يُعرف في العالم كله بسبب مقطع قصير.</p><p>بالنسبة لمخبز الشروق قد يعني الظهور صورًا لدفعة الصباح يراها الناس في أنحاء المدينة قبل خروجهم من بيوتهم، أو ظهوره على الخريطة حين يبحث أحدهم عن «خبز طازج بالقرب مني».</p>`,
        )),
        html(L(
          `<h3>2. Conversability</h3><p><strong>Conversability</strong> means customers can talk back: to the business, and to each other, often in public. Reviews, comments, questions, ratings and shares turn a one-way message into a conversation. This is powerful because people trust other customers more than they trust a company’s own claims. It also means a business no longer writes its own story alone. One unhappy customer’s review can be read by thousands.</p><p>For the bakery, conversability might mean answering questions about allergens in public, thanking people for reviews, or inviting regulars to vote on next month’s special.</p>`,
          `<h3>2. قابلية الحوار</h3><p><strong>قابلية الحوار</strong> تعني أن العملاء يستطيعون الرد: على الشركة وعلى بعضهم بعضًا، وغالبًا على الملأ. المراجعات والتعليقات والأسئلة والتقييمات والمشاركات تحوّل الرسالة ذات الاتجاه الواحد إلى حوار. وهذا قوي لأن الناس يثقون بالعملاء الآخرين أكثر من ثقتهم بما تقوله الشركة عن نفسها. لكنه يعني أيضًا أن الشركة لم تعد تكتب قصتها وحدها، فمراجعة عميل واحد غير راضٍ قد يقرأها الآلاف.</p><p>بالنسبة للمخبز قد تعني قابلية الحوار الإجابة علنًا عن أسئلة مسبّبات الحساسية، أو شكر الناس على مراجعاتهم، أو دعوة الزبائن الدائمين للتصويت على صنف الشهر القادم.</p>`,
        )),
        exercise('dmrev-q004'),
        exercise('dmrev-q005'),
        html(L(
          `<h3>3. Information</h3><p>Digital makes <strong>information</strong> abundant. A customer can compare prices across ten shops in a minute, read the ingredients of every product, watch a video of how something is made, and see every option side by side. That is good for customers and good for honest businesses with something to show. But it has a cost: when everyone can publish everything, the scarce resource becomes <em>attention</em>. A message that is not easy to find and quick to understand simply gets lost.</p><p>For the bakery, information could mean an online menu with prices and ingredients that is always up to date, unlike the chalkboard that only people inside the shop can read.</p><h3>4. Trackability</h3><p><strong>Trackability</strong> means digital actions leave a record. A website knows which pages were visited, an app knows where its user is, an online order shows what was bought and when. Tracking lets a business learn what works, find what is lost and serve people better. It is also the feature that worries people most, because the same record can be used to follow, profile or harm someone.</p><p>For the bakery, trackability might reveal that most cake orders arrive late in the evening, or that the croissant photo brings more visitors than any other post.</p>`,
          `<h3>3. المعلومات</h3><p>يجعل الرقمي <strong>المعلومات</strong> وفيرة. يستطيع العميل أن يقارن الأسعار في عشرة متاجر خلال دقيقة، وأن يقرأ مكوّنات كل منتج، وأن يشاهد فيديو عن طريقة صنعه، وأن يرى كل الخيارات جنبًا إلى جنب. هذا جيد للعملاء وجيد للمشاريع الصادقة التي لديها ما تعرضه. لكن له ثمنًا: حين يستطيع الجميع نشر كل شيء يصبح المورد النادر هو <em>الانتباه</em>، والرسالة التي لا يسهل العثور عليها ولا يُفهم مضمونها بسرعة تضيع ببساطة.</p><p>بالنسبة للمخبز قد تعني المعلومات قائمة إلكترونية بالأسعار والمكوّنات محدّثة دائمًا، بخلاف السبّورة التي لا يقرؤها إلا من في داخل المتجر.</p><h3>4. قابلية التتبّع</h3><p><strong>قابلية التتبّع</strong> تعني أن الأفعال الرقمية تترك أثرًا. الموقع يعرف الصفحات التي زيرت، والتطبيق يعرف مكان مستخدمه، والطلب الإلكتروني يبيّن ما اشتُري ومتى. يتيح التتبّع للمشروع أن يتعلّم ما ينجح، وأن يجد ما ضاع، وأن يخدم الناس أفضل. وهو أيضًا الميزة التي تقلق الناس أكثر من غيرها، لأن الأثر نفسه يمكن أن يُستخدم لملاحقة أحد أو تصنيفه أو إيذائه.</p><p>بالنسبة للمخبز قد يكشف التتبّع أن معظم طلبات الكعك تصل في وقت متأخر من المساء، أو أن صورة الكرواسون تجلب زوارًا أكثر من أي منشور آخر.</p>`,
        )),
        exercise('dmrev-q006'),
        table(
          [L('Feature', 'الميزة'), L('What it adds', 'ما الذي تضيفه'), L('The catch', 'الثمن')],
          [
            [L('Visibility', 'الظهور'), L('Reach far beyond one place', 'وصول أبعد بكثير من مكان واحد'), L('Mistakes are seen widely too', 'الأخطاء أيضًا تُرى على نطاق واسع')],
            [L('Conversability', 'قابلية الحوار'), L('Customers talk back and to each other', 'العملاء يردّون ويتحاورون فيما بينهم'), L('You no longer control the story', 'لم تعد تتحكم في القصة')],
            [L('Information', 'المعلومات'), L('Easy comparison and detail', 'مقارنة وتفاصيل بسهولة'), L('Attention becomes scarce', 'الانتباه يصبح نادرًا')],
            [L('Trackability', 'قابلية التتبّع'), L('Learning what works, finding what is lost', 'معرفة ما ينجح والعثور على ما ضاع'), L('Privacy and misuse', 'الخصوصية وسوء الاستخدام')],
          ],
        ),
        box('mistake', L('A common mistake', 'خطأ شائع'), L(
          `<p>Using a feature because it exists, not because customers want it. A bakery that tracks every visitor but never answers a question online is using trackability and ignoring conversability, which is the feature its customers actually care about.</p>`,
          `<p>استخدام ميزة لأنها متاحة لا لأن العملاء يريدونها. المخبز الذي يتتبّع كل زائر لكنه لا يجيب أبدًا عن سؤال على الإنترنت يستخدم قابلية التتبّع ويتجاهل قابلية الحوار، وهي الميزة التي تهمّ زبائنه فعلًا.</p>`,
        )),
        exercise('dmrev-q007'),
        takeaways([
          L('Four features make digital different: visibility, conversability, information and trackability.', 'أربع ميزات تجعل الرقمي مختلفًا: الظهور وقابلية الحوار والمعلومات وقابلية التتبّع.'),
          L('Each one is a lever for marketing and each one has a downside to manage.', 'كل منها رافعة للتسويق، ولكل منها جانب سلبي يجب إدارته.'),
          L('Start from what customers value, then pick the feature that serves it.', 'ابدأ مما يقدّره العملاء، ثم اختر الميزة التي تخدمه.'),
        ]),
      ],
    }),

    section({
      id: 'dominance',
      lessons: ['dominance'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('What analog still does best', 'ما زال التناظري يتفوق فيه'),
      title: L('What analog still does best, and what “digital dominance” means', 'ما زال التناظري يتفوق فيه، وما معنى «الهيمنة الرقمية»'),
      standfirst: L('Digital wins only when customers prefer it. Knowing what the physical world still does better tells you where that is.', 'الرقمي لا يفوز إلا حين يفضّله العملاء. ومعرفة ما يتفوق فيه العالم الملموس تخبرك أين يحدث ذلك.'),
      blocks: [
        objectives([
          L('Three things the analog world still usually does better', 'ثلاثة أشياء ما زال العالم التناظري يتفوق فيها عادةً'),
          L('What “digital dominance” means, and why it is about customers, not technology', 'ما معنى «الهيمنة الرقمية»، ولماذا تتعلق بالعملاء لا بالتقنية'),
          L('The two routes to dominance that the next units explore', 'الطريقان إلى الهيمنة اللذان تستكشفهما الوحدات التالية'),
        ]),
        html(L(
          `<p>After a lesson on what digital adds, it is worth asking the opposite question. Some predictions said paper books, cinemas and high-street shops would disappear. They shrank in places, but they did not vanish, and some grew again. The reason is that the analog world has strengths of its own that digital struggles to copy.</p><h3>1. The senses</h3><p>Physical things can be touched, smelled, tasted and tried on. A screen can show a loaf of bread; it cannot let you smell it coming out of the oven. For products where the senses decide the purchase, such as food, perfume, furniture or clothes that must fit, the physical experience is often the reason people buy at all.</p><h3>2. Sociability</h3><p>Many experiences are better together, in the same place: a concert, a match in a stadium, a meal with friends, a class where you can turn to the person next to you. <strong>Sociability</strong>, sharing a moment with other people in person, is very hard to digitise. Digital is good at connecting people across distance, but it tends to be consumed alone, on one person’s screen.</p>`,
          `<p>بعد درس عمّا يضيفه الرقمي من المفيد أن نسأل السؤال المعاكس. توقّع البعض أن تختفي الكتب الورقية ودور السينما ومتاجر الشوارع. تقلّصت في بعض الأماكن لكنها لم تختفِ، وعاد بعضها إلى النمو. والسبب أن للعالم التناظري نقاط قوة خاصة به يصعب على الرقمي نسخها.</p><h3>1. الحواس</h3><p>الأشياء الملموسة يمكن لمسها وشمّها وتذوّقها وتجربتها. تستطيع الشاشة أن تعرض رغيف خبز، لكنها لا تتيح لك أن تشم رائحته وهو يخرج من الفرن. وفي المنتجات التي تحسم فيها الحواس قرار الشراء، مثل الطعام والعطور والأثاث والملابس التي يجب أن تناسب المقاس، تكون التجربة الملموسة غالبًا هي سبب الشراء أصلًا.</p><h3>2. الأُنس الاجتماعي</h3><p>تجارب كثيرة تكون أجمل معًا وفي المكان نفسه: حفل موسيقي، أو مباراة في الملعب، أو وجبة مع الأصدقاء، أو حصة تستطيع فيها أن تلتفت إلى من بجانبك. <strong>الأُنس الاجتماعي</strong>، أي مشاركة لحظة مع آخرين حضوريًا، يصعب جدًا تحويله رقميًا. الرقمي بارع في وصل الناس عبر المسافات، لكنه يُستهلك غالبًا على انفراد، على شاشة شخص واحد.</p>`,
        )),
        exercise('dmrev-q008'),
        html(L(
          `<h3>3. Scarcity and craft</h3><p>Digital copies are perfect and endless, which also makes them ordinary. Physical things can be rare, handmade, signed or one of a kind, and people pay for that. A limited batch of a seasonal cake, a hand-written card or a vinyl record carries a value that an endless digital copy does not. Being physically present also builds a kind of trust: you can see the kitchen, meet the baker and come back tomorrow if something was wrong.</p>`,
          `<h3>3. الندرة والصنعة</h3><p>النسخ الرقمية متطابقة ولا نهاية لها، وهذا يجعلها عادية أيضًا. أما الأشياء الملموسة فقد تكون نادرة أو مصنوعة يدويًا أو موقّعة أو فريدة، والناس يدفعون مقابل ذلك. دفعة محدودة من كعكة موسمية، أو بطاقة مكتوبة بخط اليد، أو أسطوانة موسيقية، تحمل قيمة لا تحملها نسخة رقمية لا تنتهي. والحضور الجسدي يبني أيضًا نوعًا من الثقة: ترى المطبخ، وتقابل الخبّاز، وتعود غدًا إن كان هناك خطأ.</p>`,
        )),
        html(L(
          `<h3>Digital dominance</h3><p>With both sides in view we can define the idea at the heart of this course. <strong>Digital dominance</strong> is the condition in which customers prefer a digital product or service to its analog alternative. Three words in that definition matter.</p><ul><li><strong>Customers.</strong> Dominance is decided by the people choosing, not by engineers. A clever app that nobody prefers to the old way does not dominate.</li><li><strong>Prefer.</strong> Preference can be strong (almost nobody looks up a phone number in a paper directory any more) or partial (many people read news online but still buy a weekend paper).</li><li><strong>Alternative.</strong> There is always a comparison. A digital ticket competes with a paper one, a video lesson with a classroom, an online review with a friend’s advice.</li></ul><p>When digital dominates, it is usually for one of two reasons, and each of the next two units is about one of them.</p>`,
          `<h3>الهيمنة الرقمية</h3><p>بعد أن رأينا الجانبين يمكننا تعريف الفكرة التي يقوم عليها هذا المساق. <strong>الهيمنة الرقمية</strong> هي الحالة التي يفضّل فيها العملاء منتجًا أو خدمة رقمية على بديلها التناظري. ثلاث كلمات في هذا التعريف مهمة.</p><ul><li><strong>العملاء.</strong> الهيمنة يقرّرها من يختارون لا المهندسون. التطبيق الذكي الذي لا يفضّله أحد على الطريقة القديمة لا يهيمن.</li><li><strong>يفضّلون.</strong> قد يكون التفضيل قويًا (لم يعد أحد تقريبًا يبحث عن رقم هاتف في دليل ورقي) أو جزئيًا (كثيرون يقرؤون الأخبار على الإنترنت لكنهم ما زالوا يشترون صحيفة نهاية الأسبوع).</li><li><strong>البديل.</strong> هناك دائمًا مقارنة. التذكرة الرقمية تنافس الورقية، ودرس الفيديو ينافس الفصل الدراسي، والمراجعة الإلكترونية تنافس نصيحة صديق.</li></ul><p>حين يهيمن الرقمي فغالبًا يكون ذلك لأحد سببين، وكل من الوحدتين التاليتين تتناول واحدًا منهما.</p>`,
        )),
        table(
          [L('Route', 'الطريق'), L('Customers prefer digital because…', 'يفضّل العملاء الرقمي لأنه…'), L('Example', 'مثال')],
          [
            [L('Efficiency', 'الكفاءة'), L('it gives the same result for less money, time or energy', 'يعطي النتيجة نفسها بمال أو وقت أو جهد أقل'), L('Paying a toll without stopping', 'دفع رسوم الطريق دون توقف')],
            [L('Democracy', 'الديمقراطية'), L('more people can take part, be heard and be included', 'يتيح لعدد أكبر من الناس أن يشاركوا ويُسمعوا ويُشملوا'), L('Anyone can review a film', 'يستطيع أي شخص أن يقيّم فيلمًا')],
          ],
        ),
        exercise('dmrev-q009'),
        box('example', L('Sunrise Bakery: what stays, what could move', 'مخبز الشروق: ما يبقى وما قد ينتقل'), L(
          `<p>The smell, the taste and the warm shop on a cold morning are analog strengths; no app replaces them. But the paper cake notebook is slow and easy to lose, regulars cannot check the menu from home, and new customers only come by word of mouth. Those are the places where digital could be preferred, through efficiency (easier ordering) or democracy (customers sharing their favourites with many more people).</p>`,
          `<p>الرائحة والطعم والمتجر الدافئ في صباح بارد نقاط قوة تناظرية لا يحل محلها أي تطبيق. لكن دفتر الكعك الورقي بطيء ويسهل فقدانه، والزبائن الدائمون لا يستطيعون رؤية القائمة من بيوتهم، والزبائن الجدد لا يأتون إلا بالتوصية الشفهية. هذه هي المواضع التي قد يُفضَّل فيها الرقمي، عبر الكفاءة (طلب أسهل) أو الديمقراطية (عملاء يشاركون أصنافهم المفضلة مع عدد أكبر بكثير من الناس).</p>`,
        )),
        exercise('dmrev-q010'),
        takeaways([
          L('The analog world keeps three strengths: the senses, sociability, and scarcity and craft.', 'يحتفظ العالم التناظري بثلاث نقاط قوة: الحواس، والأُنس الاجتماعي، والندرة والصنعة.'),
          L('Digital dominance means customers prefer the digital option to the analog one; technology alone does not decide it.', 'الهيمنة الرقمية تعني أن العملاء يفضّلون الخيار الرقمي على التناظري، والتقنية وحدها لا تقرّر ذلك.'),
          L('Digital usually dominates through efficiency or through democracy, the subjects of the next two units.', 'يهيمن الرقمي عادةً عبر الكفاءة أو عبر الديمقراطية، وهما موضوعا الوحدتين التاليتين.'),
        ]),
      ],
    }),
  ],
  questions,
}
