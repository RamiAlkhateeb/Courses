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
  mcq(P, W, 3, 'history',
    L('By one well-known estimate, under 1% of the world’s stored information was digital in the mid-1980s. What happened over the next two decades or so?', 'وفق تقدير معروف، كان أقل من 1% من المعلومات المخزّنة في العالم رقميًا في منتصف الثمانينيات. ماذا حدث خلال العقدين التاليين تقريبًا؟'),
    [L('Almost all of it became digital', 'أصبح كله تقريبًا رقميًا'), L('About half became digital', 'أصبح نصفه تقريبًا رقميًا'), L('It stayed mostly on paper', 'بقي معظمه على الورق')], 0,
    L('Within a few decades of the personal computer, nearly all stored information became digital. Yet most of daily life, and most purchases, still happen in the analog world.', 'خلال عقود قليلة من ظهور الحاسوب الشخصي صارت المعلومات المخزّنة كلها تقريبًا رقمية. ومع ذلك ما زال معظم الحياة اليومية ومعظم المشتريات يحدث في العالم التناظري.')),
  mcq(P, W, 4, 'visibility',
    L('A bakery posts a photo of each morning’s fresh batch, and people across the city see it. Which digital feature is at work?', 'ينشر مخبز صورة دفعة كل صباح الطازجة، فيراها أناس في أنحاء المدينة. أي ميزة رقمية تعمل هنا؟'),
    [L('Visibility', 'الظهور'), L('Trackability', 'قابلية التتبّع'), L('Tangibility', 'الملموسية')], 0,
    L('Visibility means something can be seen far beyond the place where it happens, by people who would never have walked past.', 'الظهور يعني أن شيئًا يمكن رؤيته أبعد بكثير من مكان حدوثه، من أناس لم يكونوا ليمرّوا به أبدًا.')),
  mcq(P, W, 5, 'conversability',
    L('What does “conversability” describe?', 'ماذا يصف «قابلية الحوار»؟'),
    [L('Customers can talk back, to the business and to each other', 'يستطيع العملاء الرد، على الشركة وعلى بعضهم بعضًا'), L('A product that speaks out loud', 'منتج يتكلم بصوت مسموع'), L('A sales script for phone calls', 'نص مبيعات للمكالمات الهاتفية')], 0,
    L('Digital channels run both ways: people comment, ask, review and share, so marketing becomes a conversation rather than a speech.', 'القنوات الرقمية تعمل في الاتجاهين: الناس يعلّقون ويسألون ويقيّمون ويشاركون، فيصبح التسويق حوارًا لا خطبة.')),
  mcq(P, W, 6, 'trackability',
    L('Sunrise Bakery takes orders online and sees that most come in between 9 and 10 pm. Which feature made that visible?', 'يتلقى مخبز الشروق الطلبات عبر الإنترنت ويرى أن معظمها يصل بين التاسعة والعاشرة مساءً. أي ميزة أظهرت ذلك؟'),
    [L('Trackability', 'قابلية التتبّع'), L('Visibility', 'الظهور'), L('Sociability', 'الأُنس الاجتماعي')], 0,
    L('Digital actions leave a record: when, where and what. Tracking those records shows patterns a paper order book would hide.', 'الأفعال الرقمية تترك أثرًا: متى وأين وماذا. وتتبّع هذا الأثر يكشف أنماطًا يخفيها دفتر الطلبات الورقي.')),
  mcq(P, W, 7, 'affordability',
    L('Why can an online shop often charge less than a shop on the high street?', 'لماذا يستطيع المتجر الإلكتروني غالبًا أن يبيع بسعر أقل من متجر في الشارع التجاري؟'),
    [L('It needs less property, stock and staff, and its messages cost almost nothing to send', 'يحتاج إلى عقارات ومخزون وموظفين أقل، ورسائله لا تكلّف تقريبًا شيئًا لإرسالها'), L('Online customers are willing to pay more', 'العملاء على الإنترنت مستعدون لدفع المزيد'), L('Online shops do not pay for their products', 'المتاجر الإلكترونية لا تدفع ثمن منتجاتها')], 0,
    L('That is affordability: digital activities usually cost less than their analog versions, from rent and inventory to an email that replaces paper and postage.', 'هذا هو انخفاض التكلفة: الأنشطة الرقمية تكلّف عادةً أقل من نسخها التناظرية، من الإيجار والمخزون إلى بريد إلكتروني يحل محل الورق والطوابع.')),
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
          L('What “analog” and “digital” really mean, from a song to a business', 'ماذا يعني «التناظري» و«الرقمي» فعلًا، من أغنية إلى مشروع تجاري'),
          L('How recent the digital revolution is, and why we still live in an analog world', 'كم هي حديثة الثورة الرقمية، ولماذا ما زلنا نعيش في عالم تناظري'),
          L('The three big shifts for marketing, and why digital is rarely all or nothing', 'التحولات الثلاثة الكبرى في التسويق، ولماذا نادرًا ما يكون الرقمي كل شيء أو لا شيء'),
        ]),
        html(L(
          `<h3>Two kinds of signal</h3><p>Engineers and musicians use “analog” and “digital” for two kinds of signal. An <strong>analog</strong> signal is continuous: it follows the sound or the light as it naturally occurs, like a smooth wave. A <strong>digital</strong> signal is discrete: it turns the wave into steps written as ones and zeros. Play the same song on a record player and then as a music file on a laptop. Most people find the file cleaner, with less hiss and crackle, and many find the record warmer and more authentic. Converting to digital filters out noise, and something of the original is lost on the way.</p><p>That is a useful picture of the two worlds in this course. The analog world is closer to reality: physical things in physical places, a loaf on a shelf, a poster on a wall, a conversation at a counter. The digital world is made of data. It builds on the analog world and amplifies it, but it also changes it. Data behaves very differently from things: a copy costs almost nothing, it can be everywhere at once, it can change in minutes, and its use can leave a trace.</p>`,
          `<h3>نوعان من الإشارة</h3><p>يستخدم المهندسون والموسيقيون كلمتي «تناظري» و«رقمي» لوصف نوعين من الإشارة. الإشارة <strong>التناظرية</strong> متصلة: تتبع الصوت أو الضوء كما يحدث طبيعيًا، مثل موجة ناعمة. أما الإشارة <strong>الرقمية</strong> فمتقطعة: تحوّل الموجة إلى درجات تُكتب آحادًا وأصفارًا. شغّل الأغنية نفسها على مشغّل أسطوانات ثم كملف موسيقي على حاسوب محمول. يجد معظم الناس الملف أنقى وأقل تشويشًا وطقطقة، ويجد كثيرون الأسطوانة أدفأ وأكثر أصالة. التحويل إلى الرقمي يُزيل الضجيج، ويضيع معه شيء من الأصل.</p><p>هذه صورة مفيدة للعالمين في هذا المساق. العالم التناظري أقرب إلى الواقع: أشياء ملموسة في أماكن ملموسة، رغيف على رف، وملصق على جدار، وحديث عند منضدة. أما العالم الرقمي فمصنوع من بيانات، يبني على العالم التناظري ويضخّمه، لكنه يغيّره أيضًا. والبيانات تتصرف بطريقة مختلفة جدًا عن الأشياء: النسخة لا تكلّف تقريبًا شيئًا، ويمكن أن تكون في كل مكان في الوقت نفسه، وتتغيّر خلال دقائق، وقد يترك استخدامها أثرًا.</p>`,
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
          `<h3>A recent revolution in an analog world</h3><p>Human civilisation is roughly ten thousand years old, and for almost all of that time life was entirely analog. The digital revolution is a recent blip. It took off in the early 1980s, when the personal computer let ordinary offices and homes turn information into data. By one well-known estimate, under 1% of the world’s stored information was digital in the mid-1980s; within about two decades almost all of it was. Looking something up once meant a heavy encyclopedia on a shelf; now it means a search on a phone.</p><p>Yet we still live in an analog world. Sleeping, eating, cooking, travelling, meeting friends: most of a day happens off screen. Even shopping, which moved online faster than most things, is still mostly physical: around four in five retail purchases still happen in shops. New tools such as 3D printing, augmented reality and artificial intelligence will reshape more of life, but they reshape an analog foundation rather than replace it.</p>`,
          `<h3>ثورة حديثة في عالم تناظري</h3><p>عمر الحضارة الإنسانية نحو عشرة آلاف عام، وكانت الحياة طوال معظمها تناظرية بالكامل. الثورة الرقمية ومضة حديثة؛ انطلقت في أوائل الثمانينيات حين أتاح الحاسوب الشخصي للمكاتب والبيوت العادية تحويل المعلومات إلى بيانات. وفق تقدير معروف، كان أقل من 1% من المعلومات المخزّنة في العالم رقميًا في منتصف الثمانينيات، وخلال عقدين تقريبًا صارت كلها تقريبًا رقمية. كان البحث عن معلومة يعني موسوعة ثقيلة على رف، وصار يعني بحثًا على الهاتف.</p><p>ومع ذلك ما زلنا نعيش في عالم تناظري. النوم والأكل والطبخ والسفر ولقاء الأصدقاء: معظم اليوم يجري بعيدًا عن الشاشات. وحتى التسوق، الذي انتقل إلى الإنترنت أسرع من أشياء كثيرة، ما زال في معظمه ملموسًا: نحو أربع من كل خمس عمليات شراء بالتجزئة ما زالت تتم في المتاجر. ستعيد أدوات جديدة مثل الطباعة ثلاثية الأبعاد والواقع المعزّز والذكاء الاصطناعي تشكيل المزيد من حياتنا، لكنها تعيد تشكيل أساس تناظري ولا تحل محله.</p>`,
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
          L('Analog is closer to reality, digital is made of data; the digital revolution is only a few decades old, and most of life is still analog.', 'التناظري أقرب إلى الواقع والرقمي مصنوع من بيانات؛ عمر الثورة الرقمية بضعة عقود فقط، وما زال معظم الحياة تناظريًا.'),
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
      standfirst: L('Affordability, visibility, conversability and trackability: the levers every digital marketing idea pulls.', 'انخفاض التكلفة والظهور وقابلية الحوار وقابلية التتبّع: الروافع التي يحرّكها كل تسويق رقمي.'),
      blocks: [
        objectives([
          L('The four features that make digital offerings different', 'الميزات الأربع التي تجعل العروض الرقمية مختلفة'),
          L('A real example of each, and what it could mean for a small business', 'مثال حقيقي على كل منها، وما قد تعنيه لمشروع صغير'),
          L('The downside that comes with each feature', 'الجانب السلبي الذي يأتي مع كل ميزة'),
        ]),
        html(L(
          `<p>Why do some things win when they go digital while others do not? A useful way to answer is to look at what digital adds. This course uses four <strong>digital features</strong>. Almost every successful digital idea leans on one or more of them, and almost every digital problem comes from one of them too.</p><h3>1. Affordability</h3><p>Because it is intangible, marketing in the digital world is usually more <strong>affordable</strong> than in the analog one. An online shop needs less property, less stock on hand and fewer staff than a shop on the high street. A promotional email avoids the paper and postage of an old-fashioned mailing. And one more copy of a video, a song or a page costs almost nothing, which is why so many digital services can be free to use.</p><h3>2. Visibility</h3><p>More than half of the world’s people are online, so digital activity can have enormous <strong>visibility</strong>, and even a small firm can attract a lot of attention. In 2012 a start-up called Dollar Shave Club launched with a cheeky, low-budget video on YouTube. It has been watched tens of millions of times, and the attention it created helped the company grow quickly. Four years later Unilever bought it for about a billion dollars.</p><p>For Sunrise Bakery, visibility could mean photos of the morning batch that people across the city see before they leave home, or a map listing that shows up when someone searches for “fresh bread near me”.</p>`,
          `<p>لماذا تنجح بعض الأشياء حين تتحول رقميًا بينما لا تنجح أخرى؟ إحدى الطرق المفيدة للإجابة هي النظر إلى ما يضيفه الرقمي. يستخدم هذا المساق أربع <strong>ميزات رقمية</strong>. تقريبًا كل فكرة رقمية ناجحة تعتمد على واحدة منها أو أكثر، وتقريبًا كل مشكلة رقمية تأتي من إحداها أيضًا.</p><h3>1. انخفاض التكلفة</h3><p>لأن العالم الرقمي غير ملموس فالتسويق فيه <strong>أقل تكلفة</strong> عادةً من التسويق في العالم التناظري. المتجر الإلكتروني يحتاج إلى عقارات أقل ومخزون أقل وموظفين أقل من متجر في الشارع التجاري، والبريد الإلكتروني الترويجي يوفّر ورق الرسائل البريدية التقليدية وطوابعها. ونسخة إضافية من فيديو أو أغنية أو صفحة لا تكلّف تقريبًا شيئًا، ولهذا تستطيع خدمات رقمية كثيرة أن تكون مجانية الاستخدام.</p><h3>2. الظهور</h3><p>أكثر من نصف سكان العالم متصلون بالإنترنت، لذلك يمكن أن يحظى النشاط الرقمي <strong>بظهور</strong> هائل، وحتى الشركة الصغيرة تستطيع أن تجذب انتباهًا كبيرًا. في عام 2012 انطلقت شركة ناشئة اسمها Dollar Shave Club بفيديو طريف منخفض التكلفة على يوتيوب. شوهد عشرات الملايين من المرات، وساعد الانتباه الذي صنعه على نمو الشركة بسرعة، وبعد أربع سنوات اشترتها يونيليفر بنحو مليار دولار.</p><p>بالنسبة لمخبز الشروق قد يعني الظهور صورًا لدفعة الصباح يراها الناس في أنحاء المدينة قبل خروجهم من بيوتهم، أو ظهوره على الخريطة حين يبحث أحدهم عن «خبز طازج بالقرب مني».</p>`,
        )),
        html(L(
          `<h3>3. Conversability</h3><p><strong>Conversability</strong> means customers can talk back: to the business, and to each other, often in public. Reviews, comments, questions, ratings and shares turn a one-way message into a conversation. This is powerful because people trust other customers more than they trust a company’s own claims. It also means a business no longer writes its own story alone. One unhappy customer’s review can be read by thousands.</p><p>For the bakery, conversability might mean answering questions about allergens in public, thanking people for reviews, or inviting regulars to vote on next month’s special.</p>`,
          `<h3>3. قابلية الحوار</h3><p><strong>قابلية الحوار</strong> تعني أن العملاء يستطيعون الرد: على الشركة وعلى بعضهم بعضًا، وغالبًا على الملأ. المراجعات والتعليقات والأسئلة والتقييمات والمشاركات تحوّل الرسالة ذات الاتجاه الواحد إلى حوار. وهذا قوي لأن الناس يثقون بالعملاء الآخرين أكثر من ثقتهم بما تقوله الشركة عن نفسها. لكنه يعني أيضًا أن الشركة لم تعد تكتب قصتها وحدها، فمراجعة عميل واحد غير راضٍ قد يقرأها الآلاف.</p><p>بالنسبة للمخبز قد تعني قابلية الحوار الإجابة علنًا عن أسئلة مسبّبات الحساسية، أو شكر الناس على مراجعاتهم، أو دعوة الزبائن الدائمين للتصويت على صنف الشهر القادم.</p>`,
        )),
        exercise('dmrev-q004'),
        exercise('dmrev-q005'),
        html(L(
          `<h3>4. Trackability</h3><p><strong>Trackability</strong> means nearly everything we do in the digital world leaves a trace. Buy something from an online retailer and it holds your name, address and card details, plus your search and purchase history. Buy the same thing with cash in a shop and the shop knows none of this. Tracking lets a business learn what works, find what is lost and serve people better. It is also the feature that worries people most, because the same record can be used to follow, profile or harm someone.</p><p>For the bakery, trackability might reveal that most cake orders arrive late in the evening, or that the croissant photo brings more visitors than any other post.</p>`,
          `<h3>4. قابلية التتبّع</h3><p><strong>قابلية التتبّع</strong> تعني أن كل ما نفعله تقريبًا في العالم الرقمي يترك أثرًا. اشترِ شيئًا من متجر إلكتروني فيحتفظ باسمك وعنوانك وبيانات بطاقتك، إضافة إلى سجل بحثك ومشترياتك. واشترِ الشيء نفسه نقدًا من متجر فلا يعرف المتجر شيئًا من ذلك. يتيح التتبّع للمشروع أن يتعلّم ما ينجح، وأن يجد ما ضاع، وأن يخدم الناس أفضل. وهو أيضًا الميزة التي تقلق الناس أكثر من غيرها، لأن الأثر نفسه يمكن أن يُستخدم لملاحقة أحد أو تصنيفه أو إيذائه.</p><p>بالنسبة للمخبز قد يكشف التتبّع أن معظم طلبات الكعك تصل في وقت متأخر من المساء، أو أن صورة الكرواسون تجلب زوارًا أكثر من أي منشور آخر.</p>`,
        )),
        exercise('dmrev-q006'),
        table(
          [L('Feature', 'الميزة'), L('What it adds', 'ما الذي تضيفه'), L('The catch', 'الثمن')],
          [
            [L('Affordability', 'انخفاض التكلفة'), L('Less rent, stock and staff; copies almost free', 'إيجار ومخزون وموظفون أقل، ونسخ شبه مجانية'), L('Rivals are cheap to start too', 'المنافسون أيضًا يبدؤون بتكلفة قليلة')],
            [L('Visibility', 'الظهور'), L('Reach far beyond one place', 'وصول أبعد بكثير من مكان واحد'), L('Mistakes are seen widely too', 'الأخطاء أيضًا تُرى على نطاق واسع')],
            [L('Conversability', 'قابلية الحوار'), L('Customers talk back and to each other', 'العملاء يردّون ويتحاورون فيما بينهم'), L('You no longer control the story', 'لم تعد تتحكم في القصة')],
            [L('Trackability', 'قابلية التتبّع'), L('Learning what works, finding what is lost', 'معرفة ما ينجح والعثور على ما ضاع'), L('Privacy and misuse', 'الخصوصية وسوء الاستخدام')],
          ],
        ),
        box('mistake', L('A common mistake', 'خطأ شائع'), L(
          `<p>Using a feature because it exists, not because customers want it. A bakery that tracks every visitor but never answers a question online is using trackability and ignoring conversability, which is the feature its customers actually care about.</p>`,
          `<p>استخدام ميزة لأنها متاحة لا لأن العملاء يريدونها. المخبز الذي يتتبّع كل زائر لكنه لا يجيب أبدًا عن سؤال على الإنترنت يستخدم قابلية التتبّع ويتجاهل قابلية الحوار، وهي الميزة التي تهمّ زبائنه فعلًا.</p>`,
        )),
        exercise('dmrev-q007'),
        takeaways([
          L('Four features make digital different: affordability, visibility, conversability and trackability.', 'أربع ميزات تجعل الرقمي مختلفًا: انخفاض التكلفة والظهور وقابلية الحوار وقابلية التتبّع.'),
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
          L('The four features of the analog world that digital struggles to copy', 'ميزات العالم التناظري الأربع التي يصعب على الرقمي نسخها'),
          L('Four ways the two worlds can meet, and what “digital dominance” means', 'أربع طرق يلتقي بها العالمان، وما معنى «الهيمنة الرقمية»'),
          L('Why music went digital, and the two routes to dominance the next units explore', 'لماذا تحولت الموسيقى إلى الرقمي، والطريقان إلى الهيمنة اللذان تستكشفهما الوحدات التالية'),
        ]),
        html(L(
          `<p>After a lesson on what digital adds, it is worth asking the opposite question. The analog world has four features of its own, and digital struggles to copy them.</p><h3>1. Sociability</h3><p>Digital lets us join conversations with a huge range of people, but the analog world allows deeper social contact. A face-to-face chat with the owner of a local shop is a much richer experience than an email to an online retailer. We also simply like being among other people, which is one reason we still watch films in a cinema and drink coffee in a café.</p><h3>2. Tangibility</h3><p>The digital world appeals mainly to two senses, sight and sound. It is hard to smell, taste or touch a digital object. Physical things have <strong>tangibility</strong>, and marketers can use it: research suggests many shoppers have a strong need for touch and are more likely to buy something they can handle first.</p>`,
          `<p>بعد درس عمّا يضيفه الرقمي من المفيد أن نسأل السؤال المعاكس. للعالم التناظري أربع ميزات خاصة به يصعب على الرقمي نسخها.</p><h3>1. الأُنس الاجتماعي</h3><p>يتيح لنا الرقمي أن نشارك في حوارات مع طيف واسع جدًا من الناس، لكن العالم التناظري يتيح تواصلًا اجتماعيًا أعمق. الحديث وجهًا لوجه مع صاحب متجر في الحي تجربة أغنى بكثير من رسالة بريد إلكتروني إلى متجر على الإنترنت. ونحن نحب ببساطة أن نكون بين الناس، وهذا أحد أسباب مشاهدتنا الأفلام في السينما وشربنا القهوة في المقهى.</p><h3>2. الملموسية</h3><p>يخاطب العالم الرقمي حاستين أساسًا: البصر والسمع. يصعب أن تشم شيئًا رقميًا أو تتذوقه أو تلمسه. أما الأشياء الملموسة فلها <strong>ملموسية</strong> يستطيع المسوّقون الاستفادة منها: تشير الأبحاث إلى أن كثيرًا من المتسوقين لديهم حاجة قوية إلى اللمس، وأنهم أكثر ميلًا لشراء ما يستطيعون إمساكه أولًا.</p>`,
        )),
        exercise('dmrev-q008'),
        html(L(
          `<h3>3. Excitability</h3><p>For many people, the novelty of digital has worn off. A first smartphone felt amazing; today it is routine. Digital excitement is limited by the size of a screen, the quality of a speaker and the speed of a connection. The analog world can excite us in many more ways: a live concert by a favourite artist or a home match in a full stadium is usually far more thrilling than the same event on a phone.</p><h3>4. Anonymity</h3><p>Digital records are easy to store and retrieve, so almost anything done online is hard to hide. Sometimes we want privacy. Someone planning a surprise birthday gift may buy it in a shop with cash, so it never appears in a browsing history or on a card statement.</p><h3>Four ways the worlds meet</h3><p>How much each feature matters depends on the product, the buyer and even the place. Weighing the two sides gives four patterns:</p><ul><li><strong>Digital dominance:</strong> digital’s benefits win and the analog version fades, as news moves from paper to screens.</li><li><strong>Analog resistance:</strong> analog’s benefits still win; most chocolate bars are still bought in shops.</li><li><strong>Synergy:</strong> the two together beat either alone, as when online retailers open physical stores.</li><li><strong>Transformation:</strong> mixing them changes the activity itself, as in blended learning, with video lectures at home and hands-on work in class.</li></ul><p>This course looks closely at the first two: digital dominance, and analog resistance, where the physical world holds its ground.</p>`,
          `<h3>3. الإثارة</h3><p>لدى كثيرين خفتت دهشة الرقمي. كان الهاتف الذكي الأول مذهلًا، واليوم صار أمرًا عاديًا. فالإثارة الرقمية محدودة بحجم الشاشة وجودة السماعة وسرعة الاتصال، أما العالم التناظري فيستطيع أن يثيرنا بطرق أكثر بكثير: حفل حي لفنان مفضّل أو مباراة لفريق المدينة في ملعب ممتلئ أكثر إثارة عادةً من مشاهدة الحدث نفسه على الهاتف.</p><h3>4. إخفاء الهوية</h3><p>السجلات الرقمية سهلة التخزين والاسترجاع، لذلك يصعب إخفاء أي شيء تقريبًا نفعله على الإنترنت. وأحيانًا نريد الخصوصية. من يخطّط لهدية عيد ميلاد مفاجئة قد يشتريها من متجر نقدًا، فلا تظهر أبدًا في سجل التصفّح أو في كشف حساب البطاقة.</p><h3>أربع طرق يلتقي بها العالمان</h3><p>تتوقف أهمية كل ميزة على المنتج والمشتري وحتى المكان. وموازنة الجانبين تعطي أربعة أنماط:</p><ul><li><strong>الهيمنة الرقمية:</strong> تتفوق مزايا الرقمي ويتراجع البديل التناظري، كما انتقلت الأخبار من الورق إلى الشاشات.</li><li><strong>المقاومة التناظرية:</strong> ما زالت مزايا التناظري هي الأقوى؛ فمعظم ألواح الشوكولاتة ما زالت تُشترى من المتاجر.</li><li><strong>التآزر:</strong> يتفوق الاثنان معًا على كل منهما وحده، كما حين تفتح متاجر إلكترونية فروعًا ملموسة.</li><li><strong>التحوّل:</strong> المزج بينهما يغيّر النشاط نفسه، كما في التعلّم المدمج: محاضرات بالفيديو في البيت وعمل تطبيقي في الصف.</li></ul><p>يتناول هذا المساق النمطين الأولين بالتفصيل: الهيمنة الرقمية، والمقاومة التناظرية حيث يصمد العالم المادي.</p>`,
        )),
        html(L(
          `<h3>Why music went digital</h3><p>Think of the last song you listened to. It was almost certainly digital, and the features explain why. <em>Affordability:</em> in 1985 an album on vinyl cost around $10, about $25 in today’s money, while a single song online cost 99 cents, and streaming made it cheaper still. <em>Visibility:</em> in 1985 a musician needed a contract with a big record label to reach a mass audience; now anyone can publish to the world. In 2007 the rock band Journey found Arnel Pineda, a singer performing covers in clubs in the Philippines, through videos on YouTube, and hired him as their lead singer. Meanwhile the analog benefits matter little here: we listen on headphones, alone, and rarely mind who knows our playlist.</p><h3>Digital dominance</h3><p>Music shows the idea at the heart of this course. <strong>Digital dominance</strong> is the condition in which customers prefer a digital product or service to its analog alternative. Three words in that definition matter.</p><ul><li><strong>Customers.</strong> Dominance is decided by the people choosing, not by engineers. A clever app that nobody prefers to the old way does not dominate.</li><li><strong>Prefer.</strong> Preference can be strong (almost nobody looks up a phone number in a paper directory any more) or partial (many people read news online but still buy a weekend paper).</li><li><strong>Alternative.</strong> There is always a comparison: a digital ticket against a paper one, a video lesson against a classroom.</li></ul><p>When digital dominates, it is usually for one of two reasons, and each of the next two units is about one of them.</p>`,
          `<h3>لماذا تحولت الموسيقى إلى الرقمي</h3><p>فكّر في آخر أغنية استمعت إليها. كانت رقمية على الأرجح، والميزات تفسّر السبب. <em>انخفاض التكلفة:</em> في عام 1985 كان الألبوم على أسطوانة يكلّف نحو 10 دولارات، أي نحو 25 دولارًا بأسعار اليوم، بينما كانت الأغنية الواحدة على الإنترنت تكلّف 99 سنتًا، ثم جعلها البث أرخص. <em>الظهور:</em> في عام 1985 كان الموسيقي يحتاج إلى عقد مع شركة تسجيلات كبيرة ليصل إلى جمهور واسع، أما اليوم فيستطيع أي شخص أن ينشر للعالم. في عام 2007 عثرت فرقة الروك Journey على أرنيل بينيدا، وهو مغنٍّ كان يؤدي أغاني فرق أخرى في نوادٍ بالفلبين، من خلال مقاطع على يوتيوب، وجعلته مغنيها الرئيسي. وفي المقابل لا تهمّ المزايا التناظرية هنا كثيرًا: نستمع بالسماعات وحدنا، ونادرًا ما نهتم بمن يعرف قائمة أغانينا.</p><h3>الهيمنة الرقمية</h3><p>تُظهر الموسيقى الفكرة التي يقوم عليها هذا المساق. <strong>الهيمنة الرقمية</strong> هي الحالة التي يفضّل فيها العملاء منتجًا أو خدمة رقمية على بديلها التناظري. ثلاث كلمات في هذا التعريف مهمة.</p><ul><li><strong>العملاء.</strong> الهيمنة يقرّرها من يختارون لا المهندسون. التطبيق الذكي الذي لا يفضّله أحد على الطريقة القديمة لا يهيمن.</li><li><strong>يفضّلون.</strong> قد يكون التفضيل قويًا (لم يعد أحد تقريبًا يبحث عن رقم هاتف في دليل ورقي) أو جزئيًا (كثيرون يقرؤون الأخبار على الإنترنت لكنهم ما زالوا يشترون صحيفة نهاية الأسبوع).</li><li><strong>البديل.</strong> هناك دائمًا مقارنة: تذكرة رقمية مقابل ورقية، ودرس فيديو مقابل فصل دراسي.</li></ul><p>حين يهيمن الرقمي فغالبًا يكون ذلك لأحد سببين، وكل من الوحدتين التاليتين تتناول واحدًا منهما.</p>`,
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
          `<p>The smell and taste of fresh bread (tangibility) and a chat at the counter on a cold morning (sociability) are analog strengths; no app replaces them. But the paper cake notebook is slow and easy to lose, regulars cannot check the menu from home, and new customers only come by word of mouth. Those are the places where digital could be preferred, through efficiency (easier ordering) or democracy (customers sharing their favourites with many more people).</p>`,
          `<p>رائحة الخبز الطازج وطعمه (الملموسية) والحديث عند المنضدة في صباح بارد (الأُنس الاجتماعي) نقاط قوة تناظرية لا يحل محلها أي تطبيق. لكن دفتر الكعك الورقي بطيء ويسهل فقدانه، والزبائن الدائمون لا يستطيعون رؤية القائمة من بيوتهم، والزبائن الجدد لا يأتون إلا بالتوصية الشفهية. هذه هي المواضع التي قد يُفضَّل فيها الرقمي، عبر الكفاءة (طلب أسهل) أو الديمقراطية (عملاء يشاركون أصنافهم المفضلة مع عدد أكبر بكثير من الناس).</p>`,
        )),
        exercise('dmrev-q010'),
        takeaways([
          L('The analog world keeps four strengths: sociability, tangibility, excitability and anonymity.', 'يحتفظ العالم التناظري بأربع نقاط قوة: الأُنس الاجتماعي، والملموسية، والإثارة، وإخفاء الهوية.'),
          L('Digital dominance means customers prefer the digital option to the analog one; technology alone does not decide it.', 'الهيمنة الرقمية تعني أن العملاء يفضّلون الخيار الرقمي على التناظري، والتقنية وحدها لا تقرّر ذلك.'),
          L('Digital usually dominates through efficiency or through democracy, the subjects of the next two units.', 'يهيمن الرقمي عادةً عبر الكفاءة أو عبر الديمقراطية، وهما موضوعا الوحدتين التاليتين.'),
        ]),
      ],
    }),
  ],
  questions,
}
