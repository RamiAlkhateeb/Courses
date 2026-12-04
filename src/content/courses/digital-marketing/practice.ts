// Original course content. Real companies and institutions are described from public facts as examples, not
// endorsements; figures from the online-degree interview are as stated at the time. Sunrise Bakery is fictional.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'practice'
const P = 'dmapp'

const questions = [
  mcq(P, W, 1, 'tracker',
    L('Small item trackers help people find lost keys, wallets and luggage. Which digital feature do they rely on?', 'تساعد أجهزة التتبّع الصغيرة الناس على العثور على المفاتيح والمحافظ والأمتعة الضائعة. على أي ميزة رقمية تعتمد؟'),
    [L('Trackability', 'قابلية التتبّع'), L('Conversability', 'قابلية الحوار'), L('Tangibility', 'الملموسية')], 0,
    L('A tracker reports where a physical object is, so a digital record solves an analog problem: finding a lost thing.', 'يُبلغ جهاز التتبّع بمكان الشيء الملموس، فيحلّ أثر رقمي مشكلة تناظرية: العثور على شيء ضائع.')),
  mcq(P, W, 2, 'tracker',
    L('Through which route do item trackers dominate the analog alternative, such as a name tag with a phone number?', 'عبر أي طريق تتفوق أجهزة التتبّع على البديل التناظري، مثل بطاقة تحمل اسمًا ورقم هاتف؟'),
    [L('Efficiency: finding a lost item takes far less time and effort', 'الكفاءة: العثور على الشيء الضائع يستغرق وقتًا وجهدًا أقل بكثير'), L('Democracy: more people get a voice', 'الديمقراطية: يحصل عدد أكبر من الناس على صوت'), L('Neither: they are just gadgets', 'لا هذا ولا ذاك: إنها مجرد أدوات')], 0,
    L('A name tag only helps if an honest finder calls. A tracker shows the location directly, which saves time, effort and often the item itself.', 'بطاقة الاسم لا تفيد إلا إذا اتصل شخص أمين عثر على الشيء. أما جهاز التتبّع فيُظهر المكان مباشرة، فيوفّر الوقت والجهد وكثيرًا ما ينقذ الشيء نفسه.')),
  mcq(P, W, 3, 'dark-side',
    L('What is the main lesson of the trackers’ dark side for marketers?', 'ما الدرس الرئيسي من الجانب المظلم لأجهزة التتبّع للمسوّقين؟'),
    [L('A digital feature that helps customers can also be misused, so plan for harm from the start', 'الميزة الرقمية التي تساعد العملاء قد يُساء استخدامها أيضًا، فخطّط لمنع الأذى من البداية'), L('Tracking should never be used in products', 'يجب ألا يُستخدم التتبّع أبدًا في المنتجات'), L('Misuse is the customer’s problem, not the company’s', 'سوء الاستخدام مشكلة العميل لا الشركة')], 0,
    L('The same trackability that finds luggage can follow a person. Responsible companies build in warnings, alerts and cooperation with the police.', 'قابلية التتبّع نفسها التي تجد الأمتعة يمكن أن تلاحق شخصًا. والشركات المسؤولة تضمّن منتجاتها تحذيرات وتنبيهات وتعاونًا مع الشرطة.')),
  mcq(P, W, 4, 'online-degree',
    L('An online business degree costs far less than a campus one and has no on-campus requirement. Which routes to dominance does it combine?', 'شهادة جامعية في إدارة الأعمال عبر الإنترنت تكلّف أقل بكثير من نظيرتها في الحرم الجامعي ولا تتطلب حضورًا. أي طريقين إلى الهيمنة تجمع؟'),
    [L('Efficiency (cost, time) and democracy (access for learners anywhere)', 'الكفاءة (التكلفة والوقت) والديمقراطية (الوصول للمتعلّمين في أي مكان)'), L('Only efficiency', 'الكفاءة فقط'), L('Only anonymity', 'إخفاء الهوية فقط')], 0,
    L('A lower price and flexible study are efficiency; opening a quality degree to people who could never move to campus is democracy.', 'السعر الأقل والدراسة المرنة كفاءة، وفتح شهادة عالية الجودة لأناس لم يكن بإمكانهم الانتقال إلى الحرم الجامعي ديمقراطية.')),
  mcq(P, W, 5, 'redesign',
    L('Why did the business school design its online degree from scratch instead of recording its classroom lectures?', 'لماذا صمّمت كلية إدارة الأعمال شهادتها الإلكترونية من الصفر بدلًا من تسجيل محاضراتها الصفية؟'),
    [L('A digital offering works best when it is designed for digital, not copied from analog', 'لأن العرض الرقمي ينجح أكثر حين يُصمَّم للرقمي لا حين يُنسخ من التناظري'), L('Recording lectures is illegal', 'لأن تسجيل المحاضرات ممنوع'), L('Students do not like videos', 'لأن الطلاب لا يحبون الفيديو')], 0,
    L('Moving an analog product onto a screen keeps its limits. Designing for digital uses its features: flexible timing, a free open layer, online discussion and scale.', 'نقل منتج تناظري إلى شاشة يُبقي قيوده. أما التصميم للرقمي فيستخدم ميزاته: توقيت مرن، وطبقة مجانية مفتوحة، ونقاش إلكتروني، وانتشار واسع.')),
  mcq(P, W, 6, 'upskilling',
    L('Why does the expert expect continuous “upskilling” to shape education?', 'لماذا يتوقع الخبير أن «تحديث المهارات» المستمر سيشكّل مستقبل التعليم؟'),
    [L('Many skills may be outdated within a couple of years, so people keep learning through their careers', 'لأن كثيرًا من المهارات قد تتقادم خلال عامين تقريبًا، فيواصل الناس التعلّم طوال مسيرتهم'), L('Degrees will be banned', 'لأن الشهادات ستُمنع'), L('Everyone will become a teacher', 'لأن الجميع سيصبحون معلّمين')], 0,
    L('When skills age quickly, learning becomes a lifelong habit, and flexible online learning fits people who work and study at once.', 'حين تتقادم المهارات بسرعة يصبح التعلّم عادة مدى الحياة، والتعلّم المرن عبر الإنترنت يناسب من يعملون ويدرسون في الوقت نفسه.')),
  mcq(P, W, 7, 'choose',
    L('A business has slow, repetitive steps that cost customers time. Which route should it look at first?', 'لدى مشروع خطوات بطيئة ومتكررة تكلّف العملاء وقتهم. أي طريق ينبغي أن ينظر فيه أولًا؟'),
    [L('Efficiency', 'الكفاءة'), L('Democracy', 'الديمقراطية'), L('Neither: keep everything analog', 'لا هذا ولا ذاك: أبقِ كل شيء تناظريًا')], 0,
    L('Slow, repetitive, costly steps are inputs to cut, and cutting inputs is what efficiency means.', 'الخطوات البطيئة والمتكررة والمكلفة مدخلات يجب تخفيضها، وتخفيض المدخلات هو معنى الكفاءة.')),
  mcq(P, W, 8, 'measure',
    L('Sunrise Bakery starts online cake orders. Which is the most useful thing to measure in the first months?', 'بدأ مخبز الشروق تلقّي طلبات الكعك عبر الإنترنت. ما أكثر شيء مفيد يُقاس في الأشهر الأولى؟'),
    [L('The share of cake orders that arrive online, month by month', 'نسبة طلبات الكعك التي تصل عبر الإنترنت، شهرًا بشهر'), L('The number of likes on one post', 'عدد الإعجابات على منشور واحد'), L('How many apps competitors have', 'كم تطبيقًا لدى المنافسين')], 0,
    L('The goal is that customers prefer the new way, so track how use grows over time, patiently, rather than a single vanity number.', 'الهدف أن يفضّل العملاء الطريقة الجديدة، فتتبّع كيف ينمو الاستخدام مع الوقت بصبر، بدلًا من رقم واحد للتباهي.')),
  mcq(P, W, 9, 'pitfalls',
    L('Which of these would damage a democratic approach the most?', 'أي مما يلي يضر بنهج الديمقراطية أكثر من غيره؟'),
    [L('Posting fake five-star reviews', 'نشر مراجعات مزيفة بخمس نجوم'), L('Answering a bad review politely', 'الرد بأدب على مراجعة سيئة'), L('Posting new content every week', 'نشر محتوى جديد كل أسبوع')], 0,
    L('Democracy works because people trust other customers. Faking their voice destroys that trust, and fake reviews are illegal in many places.', 'تنجح الديمقراطية لأن الناس يثقون بالعملاء الآخرين. وتزييف أصواتهم يدمّر هذه الثقة، والمراجعات المزيفة مخالفة للقانون في أماكن كثيرة.')),
]

export const inPractice: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 6,
  cover: cover(L('Unit 6', 'الوحدة 6'), L('Digital marketing in practice', 'التسويق الرقمي في الواقع'), L('≈ 30 min', '≈ 30 دقيقة')),
  sections: [
    section({
      id: 'tracker-case',
      lessons: ['tracker-case'],
      label: L('Lesson 1 · Case study', 'الدرس 1 · دراسة حالة'),
      nav: L('Case study: item trackers', 'دراسة حالة: أجهزة التتبّع'),
      title: L('Case study: item trackers, and the dark side of efficiency', 'دراسة حالة: أجهزة التتبّع والجانب المظلم للكفاءة'),
      standfirst: L('A small disc that finds lost things shows digital dominance at its best, and what happens when a feature is misused.', 'قرص صغير يعثر على الأشياء الضائعة يُظهر الهيمنة الرقمية في أفضل صورها، وما يحدث حين يُساء استخدام ميزة.'),
      blocks: [
        objectives([
          L('How a small tracker shows efficiency through trackability', 'كيف يُظهر جهاز تتبّع صغير الكفاءة عبر قابلية التتبّع'),
          L('How the same feature can be misused, and how a company responded', 'كيف يمكن إساءة استخدام الميزة نفسها، وكيف استجابت شركة'),
          L('Questions to think about for any digital product', 'أسئلة للتفكير فيها لأي منتج رقمي'),
        ]),
        html(L(
          `<h3>Finding what is lost</h3><p>Most of us lose things: keys, a wallet, a bag. Apple’s AirTag, launched in 2021, is a small round disc about three centimetres across that can be attached to almost anything: a key ring, a wallet, a suitcase, a bicycle or a pet’s collar. It connects to the owner’s phone and, through a large network of nearby phones, reports its approximate location. When the owner is close, it can play a sound. At about thirty dollars each, it is not cheap, yet more than 55 million had been sold by early 2024.</p><p>A widely reported story shows why. A mother put a tracker in her daughter’s suitcase for a flight from Baltimore to Denver with a change in Chicago. When the daughter landed in Denver, the app showed the suitcase was still sitting in Chicago. The mother showed the airline the location, and staff found the bag within about 30 seconds. Without the tracker, finding it could have taken days, or never happened.</p>`,
          `<h3>العثور على ما ضاع</h3><p>معظمنا يُضيع أشياء: المفاتيح، أو المحفظة، أو حقيبة. جهاز AirTag من أبل، الذي أُطلق عام 2021، قرص دائري صغير قطره نحو ثلاثة سنتيمترات يمكن تثبيته على أي شيء تقريبًا: حلقة مفاتيح، أو محفظة، أو حقيبة سفر، أو دراجة، أو طوق حيوان أليف. يتصل بهاتف مالكه، ويُبلغ عن موقعه التقريبي عبر شبكة واسعة من الهواتف القريبة، وحين يكون المالك قريبًا يستطيع أن يُصدر صوتًا. سعر الواحد نحو ثلاثين دولارًا، وهو ليس رخيصًا، ومع ذلك بيع منه أكثر من 55 مليون قطعة بحلول أوائل 2024.</p><p>قصة تناقلتها وسائل الإعلام على نطاق واسع تُبيّن السبب. وضعت أم جهاز تتبّع في حقيبة ابنتها في رحلة جوية من بالتيمور إلى دنفر مع تغيير الطائرة في شيكاغو. حين هبطت الابنة في دنفر أظهر التطبيق أن الحقيبة ما زالت في شيكاغو. عرضت الأم الموقع على شركة الطيران، فعثر الموظفون على الحقيبة خلال نحو 30 ثانية. لولا جهاز التتبّع لربما استغرق العثور عليها أيامًا، أو لم يحدث أبدًا.</p>`,
        )),
        html(L(
          `<h3>Why it dominates</h3><p>The analog alternative is a label with your name and number, which helps only if an honest finder bothers to call. The tracker is a clear case of digital dominance through <strong>efficiency</strong>, powered by <strong>trackability</strong>: it cuts the time, effort and worry of finding something, and often saves the item itself. It also shows visibility from unit 1 at work: the network of phones makes a tiny object <em>visible</em> almost anywhere in the world, without the owner doing anything.</p>`,
          `<h3>لماذا يهيمن</h3><p>البديل التناظري ملصق باسمك ورقمك، ولا يفيد إلا إذا تكلّف شخص أمين عثر على الشيء عناء الاتصال. أما جهاز التتبّع فحالة واضحة للهيمنة الرقمية عبر <strong>الكفاءة</strong>، تحرّكها <strong>قابلية التتبّع</strong>: يخفّض وقت العثور على الشيء وجهده والقلق المصاحب له، وكثيرًا ما ينقذ الشيء نفسه. ويُظهر أيضًا ميزة الظهور من الوحدة الأولى وهي تعمل: شبكة الهواتف تجعل شيئًا صغيرًا جدًا <em>ظاهرًا</em> في أي مكان تقريبًا من العالم، دون أن يفعل مالكه أي شيء.</p>`,
        )),
        exercise('dmapp-q001'),
        exercise('dmapp-q002'),
        html(L(
          `<h3>The dark side</h3><p>Because trackers are small and can be hidden on almost anything, they can also be hidden on, or near, a <em>person</em>. Soon after launch there were reports of people being tracked without their knowledge, by former partners and others, and some of those cases led to harassment and serious harm. The very feature that makes the product valuable, trackability, became a way to hurt people.</p><p>Apple responded in several ways. It worked with law enforcement to identify people who misused trackers. It added privacy warnings that owners see when they set one up. And it improved the alerts that tell people when an unknown tracker seems to be travelling with them, with ways to make it play a sound, identify it and switch it off. Industry groups later worked on shared standards so that such alerts work across different phones.</p>`,
          `<h3>الجانب المظلم</h3><p>لأن أجهزة التتبّع صغيرة ويمكن إخفاؤها على أي شيء تقريبًا، يمكن أيضًا إخفاؤها مع <em>شخص</em> أو قربه. بعد الإطلاق بوقت قصير ظهرت تقارير عن أشخاص يُتتبّعون دون علمهم، من شركاء سابقين وغيرهم، وانتهت بعض تلك الحالات بمضايقات وأذى بالغ. الميزة نفسها التي تجعل المنتج قيّمًا، أي قابلية التتبّع، صارت وسيلة لإيذاء الناس.</p><p>استجابت أبل بعدة طرق: تعاونت مع جهات إنفاذ القانون للتعرّف على من أساؤوا استخدام الأجهزة، وأضافت تحذيرات خصوصية يراها المالك عند إعداد الجهاز، وحسّنت التنبيهات التي تُعلم الشخص حين يبدو أن جهاز تتبّع مجهولًا يرافقه، مع طرق لجعله يُصدر صوتًا والتعرّف عليه وإيقافه. ولاحقًا عملت مجموعات من الشركات على معايير مشتركة لتعمل هذه التنبيهات عبر هواتف مختلفة.</p>`,
        )),
        exercise('dmapp-q003'),
        box('example', L('Think about it (not scored)', 'فكّر في الأمر (دون تقييم)'), L(
          `<ol><li>Is the company’s response enough, or should it do more? What would you add?</li><li>Which other digital products help customers through a feature that can also be misused? Think of location sharing, smart doorbells or messaging apps.</li><li>What does this case teach you about digital dominance that the earlier units did not?</li></ol>`,
          `<ol><li>هل استجابة الشركة كافية، أم ينبغي أن تفعل المزيد؟ ماذا كنت ستضيف؟</li><li>ما المنتجات الرقمية الأخرى التي تساعد العملاء بميزة يمكن إساءة استخدامها أيضًا؟ فكّر في مشاركة الموقع، أو أجراس الأبواب الذكية، أو تطبيقات المراسلة.</li><li>ماذا تعلّمك هذه الحالة عن الهيمنة الرقمية مما لم تعلّمك إياه الوحدات السابقة؟</li></ol>`,
        )),
        box('keypoint', L('For Sunrise Bakery', 'لمخبز الشروق'), L(
          `<p>The bakery’s online orders will hold names, phone numbers and addresses. A small business has the same duty as a large one: collect only what it needs, keep it safe, never share it, and delete it when it is no longer needed.</p>`,
          `<p>ستحمل الطلبات الإلكترونية للمخبز أسماء وأرقام هواتف وعناوين. وعلى المشروع الصغير الواجب نفسه الذي على الكبير: أن يجمع ما يحتاجه فقط، ويحفظه بأمان، ولا يشاركه أبدًا، ويحذفه حين لا يعود بحاجة إليه.</p>`,
        )),
        takeaways([
          L('Item trackers dominate through efficiency, powered by trackability.', 'تهيمن أجهزة التتبّع عبر الكفاءة، وتحرّكها قابلية التتبّع.'),
          L('The feature that creates value can also cause harm; plan safeguards from the start.', 'الميزة التي تصنع القيمة قد تسبب الأذى أيضًا، فخطّط للضمانات من البداية.'),
          L('Every business that collects data, however small, is responsible for protecting it.', 'كل مشروع يجمع البيانات، مهما كان صغيرًا، مسؤول عن حمايتها.'),
        ]),
      ],
    }),

    section({
      id: 'online-degrees',
      lessons: ['online-degrees'],
      label: L('Lesson 2 · Expert view', 'الدرس 2 · رأي خبير'),
      nav: L('Expert view: online degrees', 'رأي خبير: الشهادات الإلكترونية'),
      title: L('An expert view: how online degrees opened up education', 'رأي خبير: كيف فتحت الشهادات الإلكترونية أبواب التعليم'),
      standfirst: L('A business school redesigned its degrees for a digital world. Its story uses both routes to dominance at once.', 'أعادت كلية لإدارة الأعمال تصميم شهاداتها لعالم رقمي، وتستخدم قصتها طريقي الهيمنة معًا.'),
      blocks: [
        objectives([
          L('How one business school designed a degree for digital, not just moved it online', 'كيف صمّمت كلية لإدارة الأعمال شهادة للرقمي ولم تكتفِ بنقلها إلى الإنترنت'),
          L('Where efficiency and democracy show up in online education', 'أين تظهر الكفاءة والديمقراطية في التعليم الإلكتروني'),
          L('The trends the expert expects to change education', 'الاتجاهات التي يتوقع الخبير أن تغيّر التعليم'),
        ]),
        html(L(
          `<h3>Education is being disrupted too</h3><p>In an interview for an online course, Brooke Elliott, who leads academic programs at the Gies College of Business at the University of Illinois, described how her school approached the move from analog to digital education. Like every other industry, she said, education is being disrupted, and the school chose to lead that change rather than follow it.</p><p>The key decision was not to take its campus MBA and put the lectures on video. Instead, the school asked what a graduate degree should look like if it were <em>designed for a digital world</em>. The result was a new, fully online degree, launched in January 2016: fully flexible, with no on-campus requirement, and a total price, at the time of the interview, of under $23,000 for the whole 72-credit-hour degree, far below most campus MBAs.</p>`,
          `<h3>التعليم يشهد تحولًا جذريًا أيضًا</h3><p>في مقابلة ضمن مساق إلكتروني، وصفت بروك إليوت، التي تقود البرامج الأكاديمية في كلية Gies لإدارة الأعمال بجامعة إلينوي، كيف تعاملت كليتها مع الانتقال من التعليم التناظري إلى الرقمي. قالت إن التعليم، مثل كل صناعة أخرى، يشهد تحولًا جذريًا، وإن الكلية اختارت أن تقود هذا التغيير لا أن تتبعه.</p><p>لم يكن القرار الأساسي أن تأخذ ماجستير إدارة الأعمال الذي تقدّمه في الحرم الجامعي وتضع محاضراته على الفيديو، بل أن تسأل كيف يجب أن تبدو شهادة الدراسات العليا لو <em>صُمّمت لعالم رقمي</em>. كانت النتيجة شهادة جديدة بالكامل عبر الإنترنت أُطلقت في يناير 2016: مرنة تمامًا، بلا اشتراط للحضور إلى الحرم الجامعي، وبسعر إجمالي، وقت المقابلة، أقل من 23,000 دولار للشهادة كاملة بساعاتها المعتمدة الاثنتين والسبعين، أي أقل بكثير من معظم برامج الماجستير في الحرم الجامعي.</p>`,
        )),
        exercise('dmapp-q005'),
        html(L(
          `<h3>Efficiency and democracy together</h3><p>The degree’s numbers show both routes to dominance. The first group, in 2016, had 116 students; by the time of the interview the school served nearly 7,400 online learners around the world. In some courses one lead teacher works with around 1,400 learners, supported by a teaching team and technology, and the school counts its online courses among its highest-quality and most engaging.</p><table><thead><tr><th>Route</th><th>Where it shows</th></tr></thead><tbody><tr><td>Efficiency</td><td>A lower price, no move, study around a job, teachers reaching far more learners</td></tr><tr><td>Democracy</td><td>Quality study open to people anywhere; a free open layer for all</td></tr></tbody></table><p>That free layer is a clever design. With the online learning platform Coursera, the university built “stackable” degree courses: each credit course has an open online component, a kind of high-end digital textbook, that anyone in the world can take at no cost. Learners who want the degree pay for the credit-bearing parts; everyone else still gets access to the core content.</p>`,
          `<h3>الكفاءة والديمقراطية معًا</h3><p>أرقام الشهادة تُظهر طريقي الهيمنة كليهما. ضمّت الدفعة الأولى عام 2016 مئة وستة عشر طالبًا، وبحلول وقت المقابلة كانت الكلية تخدم قرابة 7,400 متعلّم عبر الإنترنت حول العالم. في بعض المساقات يعمل أستاذ رئيسي واحد مع نحو 1,400 متعلّم، بدعم من فريق تدريس والتقنية، وتعدّ الكلية مساقاتها الإلكترونية من أعلى مساقاتها جودة وأكثرها تفاعلًا.</p><table><thead><tr><th>الطريق</th><th>أين يظهر</th></tr></thead><tbody><tr><td>الكفاءة</td><td>سعر أقل، ولا انتقال، ودراسة إلى جانب العمل، وأساتذة يصلون إلى متعلّمين أكثر بكثير</td></tr><tr><td>الديمقراطية</td><td>تعليم جيد مفتوح للناس في أي مكان، وطبقة مجانية مفتوحة للجميع</td></tr></tbody></table><p>هذه الطبقة المجانية تصميم ذكي. بالتعاون مع منصة التعلّم الإلكتروني Coursera بنت الجامعة مساقات شهادة «قابلة للتراكم»: لكل مساق معتمد جزء إلكتروني مفتوح، أشبه بكتاب رقمي متقدّم، يستطيع أي شخص في العالم أن يدرسه مجانًا. ومن يريد الشهادة يدفع مقابل الأجزاء المعتمدة، بينما يحصل الجميع على المحتوى الأساسي.</p>`,
        )),
        exercise('dmapp-q004'),
        html(L(
          `<h3>Keeping online learning engaging</h3><p>Reaching thousands of learners in many time zones raises the questions this course keeps asking: how do you keep people engaged, and how do you keep trust? The school uses a set of tools. Video meetings host group work. Discussion platforms, some using AI, encourage thoughtful online discussion and give learners feedback on the quality of their contributions without a teacher stepping in every time. A private online community just for the school’s learners keeps connections going outside class. And integrity tools can generate a different exam for every learner, however many there are.</p><h3>A competitive market and two big trends</h3><p>Today almost every major business school offers online degrees, many of them online MBAs, so the market is crowded. Many rivals still charge high prices; the school’s position is <em>high quality at low cost</em>, a different strategy that it keeps investing in. As a public land-grant university, Illinois sees affordable access to quality education as part of its mission. Looking ahead, the expert pointed to two trends. First, there are fewer high-school graduates, while around 35 million adults in the United States have some college education but no degree, a large group that flexible programs can serve. Second, people will need to <strong>keep upskilling</strong> throughout their careers: many skills may be out of date within a couple of years, so learning becomes a lifelong habit rather than something finished at 22.</p>`,
          `<h3>كيف يبقى التعلّم الإلكتروني جذابًا</h3><p>الوصول إلى آلاف المتعلّمين في مناطق زمنية كثيرة يطرح الأسئلة التي يكرّرها هذا المساق: كيف تُبقي الناس متفاعلين، وكيف تحافظ على الثقة؟ تستخدم الكلية مجموعة من الأدوات. تستضيف اجتماعات الفيديو العمل الجماعي. وتشجّع منصات نقاش، يستخدم بعضها الذكاء الاصطناعي، النقاشَ المتأني، وتعطي المتعلّمين ملاحظات على جودة مشاركاتهم دون أن يتدخل المعلّم في كل مرة. ويحافظ مجتمع إلكتروني خاص بمتعلّمي الكلية وحدهم على الروابط خارج الحصص. وتستطيع أدوات النزاهة الأكاديمية إنشاء اختبار مختلف لكل متعلّم مهما بلغ عددهم.</p><h3>سوق تنافسية واتجاهان كبيران</h3><p>اليوم تقدّم كل كلية إدارة أعمال كبرى تقريبًا شهادات عبر الإنترنت، وكثير منها برامج ماجستير إدارة أعمال إلكترونية، فالسوق مزدحمة. ما زال كثير من المنافسين يفرضون أسعارًا مرتفعة، أما موقع الكلية فهو <em>جودة عالية بتكلفة منخفضة</em>، وهي استراتيجية مختلفة تواصل الاستثمار فيها. وبوصفها جامعة حكومية من جامعات «منح الأراضي»، ترى إلينوي أن إتاحة تعليم جيد بتكلفة معقولة جزء من رسالتها. وعند النظر إلى المستقبل أشارت الخبيرة إلى اتجاهين: الأول تراجع أعداد خريجي المدارس الثانوية، بينما لدى نحو 35 مليون بالغ في الولايات المتحدة تعليم جامعي جزئي بلا شهادة، وهي فئة كبيرة تستطيع البرامج المرنة خدمتها. والثاني أن الناس سيحتاجون إلى <strong>تحديث مهاراتهم باستمرار</strong> طوال مسيرتهم المهنية: كثير من المهارات قد يتقادم خلال عامين تقريبًا، فيصبح التعلّم عادة مدى الحياة لا شيئًا ينتهي في الثانية والعشرين.</p>`,
        )),
        exercise('dmapp-q006'),
        box('example', L('Sunrise Bakery: designed for digital', 'مخبز الشروق: مصمَّم للرقمي'), L(
          `<p>The school’s lesson applies to the bakery: do not just photograph the paper notebook and post it online. Design the online order for how people actually order at 9 pm on their phone, with photos, clear sizes, a pick-up slot and a notes box. And consider a free “open layer” of its own: a monthly short video recipe that anyone can watch, which brings people to the shop for the real thing.</p>`,
          `<p>درس الكلية ينطبق على المخبز: لا تكتفِ بتصوير الدفتر الورقي ونشره على الإنترنت، بل صمّم الطلب الإلكتروني وفق الطريقة التي يطلب بها الناس فعلًا في التاسعة مساءً على هواتفهم، بالصور والأحجام الواضحة وموعد الاستلام وخانة للملاحظات. وفكّر في «طبقة مفتوحة» مجانية خاصة به: وصفة قصيرة بالفيديو كل شهر يستطيع أي شخص مشاهدتها، تجلب الناس إلى المتجر من أجل الشيء الحقيقي.</p>`,
        )),
        takeaways([
          L('Design for digital rather than copying the analog product onto a screen.', 'صمّم للرقمي بدلًا من نسخ المنتج التناظري على الشاشة.'),
          L('Online degrees combine efficiency (cost, flexibility, scale) and democracy (open access).', 'تجمع الشهادات الإلكترونية بين الكفاءة (التكلفة والمرونة والانتشار) والديمقراطية (الوصول المفتوح).'),
          L('Lifelong upskilling makes flexible digital learning more important every year.', 'تحديث المهارات مدى الحياة يجعل التعلّم الرقمي المرن أهم عامًا بعد عام.'),
        ]),
      ],
    }),

    section({
      id: 'your-plan',
      lessons: ['your-plan'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Your digital plan', 'خطتك الرقمية'),
      title: L('Your digital plan: choosing a route', 'خطتك الرقمية: اختيار الطريق'),
      standfirst: L('Bring the course together: decide where digital could be preferred, choose a route, start small and measure.', 'اجمع المساق معًا: حدّد أين قد يُفضَّل الرقمي، واختر طريقًا، وابدأ صغيرًا، وقِس النتائج.'),
      blocks: [
        objectives([
          L('A simple way to choose between efficiency and democracy', 'طريقة بسيطة للاختيار بين الكفاءة والديمقراطية'),
          L('Five steps from idea to a small, measured pilot', 'خمس خطوات من الفكرة إلى تجربة صغيرة مقيسة'),
          L('The pitfalls to avoid, and the course in one page', 'العثرات التي يجب تجنّبها، والمساق في صفحة واحدة'),
        ]),
        html(L(
          `<h3>Start from the customer, not the tool</h3><p>Every unit of this course points to the same starting place: digital dominance is decided by customers. So a digital plan starts by walking through what customers do today, step by step, and asking two questions at each step.</p><ul><li><strong>What does this step cost them?</strong> Money, time, energy, worry. Costly, slow or repetitive steps are candidates for <strong>efficiency</strong>.</li><li><strong>Who is left out, or has something to say?</strong> People who cannot reach you, customers whose opinions and ideas nobody hears. These are candidates for <strong>democracy</strong>.</li></ul><p>A third question keeps the plan honest: <strong>what do customers love because it is physical?</strong> Touch and taste (tangibility), being together (sociability), live excitement (excitability) and privacy (anonymity) are analog strengths; protect them rather than replacing them.</p>`,
          `<h3>ابدأ من العميل لا من الأداة</h3><p>كل وحدة في هذا المساق تشير إلى نقطة البداية نفسها: العملاء هم من يقرّرون الهيمنة الرقمية. لذلك تبدأ الخطة الرقمية بتتبّع ما يفعله العملاء اليوم خطوة بخطوة، وطرح سؤالين عند كل خطوة.</p><ul><li><strong>ماذا تكلّفهم هذه الخطوة؟</strong> المال والوقت والجهد والقلق. الخطوات المكلفة أو البطيئة أو المتكررة مرشحة <strong>للكفاءة</strong>.</li><li><strong>من المستبعَد، أو من لديه ما يقوله؟</strong> أناس لا يستطيعون الوصول إليك، وعملاء لا يسمع أحد آراءهم وأفكارهم. هؤلاء مرشحون <strong>للديمقراطية</strong>.</li></ul><p>وسؤال ثالث يُبقي الخطة صادقة: <strong>ما الذي يحبه العملاء لأنه ملموس؟</strong> اللمس والتذوّق (الملموسية)، والاجتماع معًا (الأُنس الاجتماعي)، والإثارة الحية (الإثارة)، والخصوصية (إخفاء الهوية) نقاط قوة تناظرية، فاحمِها بدلًا من استبدالها.</p>`,
        )),
        table(
          [L('If you see…', 'إن رأيت…'), L('Look at', 'انظر في'), L('Remember the tips', 'تذكّر النصائح')],
          [
            [L('Slow, costly or repetitive steps', 'خطوات بطيئة أو مكلفة أو متكررة'), L('Efficiency', 'الكفاءة'), L('Be patient, make a deal, provide options, share stories', 'تحلَّ بالصبر، وقدّم صفقة، وقدّم خيارات، وشارك القصص')],
            [L('People left out, or with something to say', 'أناس مستبعَدون أو لديهم ما يقولونه'), L('Democracy', 'الديمقراطية'), L('Keep it fresh, show backstage, credit people, suit solo use', 'حافظ على التجدد، وأظهر ما خلف الكواليس، وانسب الفضل للناس، وناسِب الاستخدام الفردي')],
            [L('Touch, togetherness, live excitement, privacy', 'اللمس والاجتماع والإثارة الحية والخصوصية'), L('Keep it analog', 'أبقِه تناظريًا'), L('Use digital to help people find it', 'استخدم الرقمي لمساعدة الناس على الوصول إليه')],
          ],
        ),
        exercise('dmapp-q007'),
        html(L(
          `<h3>Five steps to a first pilot</h3><ol><li><strong>Map the journey.</strong> List what a customer does from first hearing about you to coming back again.</li><li><strong>Pick one step.</strong> Choose the step where digital could most clearly be preferred, not the one with the shiniest tool.</li><li><strong>Choose the route.</strong> Efficiency, democracy, or both, using the table above.</li><li><strong>Start small.</strong> Run a simple version for a few months: a form, a page, a monthly post. Small pilots are cheap to change.</li><li><strong>Measure what matters.</strong> Pick one or two numbers that show whether customers <em>prefer</em> the new way: the share of orders made online, time saved, the number of genuine reviews, how many people come back. Check them monthly, patiently.</li></ol>`,
          `<h3>خمس خطوات إلى أول تجربة</h3><ol><li><strong>ارسم الرحلة.</strong> اكتب ما يفعله العميل من أول مرة يسمع فيها عنك إلى عودته مرة أخرى.</li><li><strong>اختر خطوة واحدة.</strong> اختر الخطوة التي قد يُفضَّل فيها الرقمي بأوضح صورة، لا الخطوة ذات الأداة الأكثر بريقًا.</li><li><strong>اختر الطريق.</strong> الكفاءة أو الديمقراطية أو كلاهما، مستعينًا بالجدول أعلاه.</li><li><strong>ابدأ صغيرًا.</strong> طبّق نسخة بسيطة لبضعة أشهر: نموذج، أو صفحة، أو منشور شهري. التجارب الصغيرة رخيصة التعديل.</li><li><strong>قِس ما يهم.</strong> اختر رقمًا أو رقمين يُظهران إن كان العملاء <em>يفضّلون</em> الطريقة الجديدة: نسبة الطلبات عبر الإنترنت، والوقت الموفَّر، وعدد المراجعات الحقيقية، وكم شخصًا يعود. راجعها شهريًا وبصبر.</li></ol>`,
        )),
        box('example', L('Sunrise Bakery’s plan', 'خطة مخبز الشروق'), L(
          `<p><strong>Step chosen:</strong> ordering celebration cakes, slow for customers and easy to lose in the notebook. <strong>Route:</strong> efficiency first (an online order form with photos and pick-up slots), with a democratic touch (customers’ cake photos and reviews, shared with permission). <strong>Kept analog:</strong> tasting, the warm shop and the pick-up chat. <strong>Measured:</strong> the share of cake orders made online each month, and the number of genuine reviews. <strong>Patience:</strong> the owner expects about six months before most regulars switch.</p>`,
          `<p><strong>الخطوة المختارة:</strong> طلب كعكات المناسبات، البطيء على العملاء والسهل الضياع في الدفتر. <strong>الطريق:</strong> الكفاءة أولًا (نموذج طلب إلكتروني بالصور ومواعيد الاستلام)، مع لمسة ديمقراطية (صور كعكات العملاء ومراجعاتهم، تُنشر بإذنهم). <strong>ما يبقى تناظريًا:</strong> التذوّق والمتجر الدافئ وحديث الاستلام. <strong>ما يُقاس:</strong> نسبة طلبات الكعك عبر الإنترنت كل شهر، وعدد المراجعات الحقيقية. <strong>الصبر:</strong> يتوقع المالك نحو ستة أشهر قبل أن ينتقل معظم الزبائن الدائمين.</p>`,
        )),
        exercise('dmapp-q008'),
        html(L(
          `<h3>Pitfalls to avoid</h3><ul><li><strong>Impatience:</strong> judging an efficiency idea by its first month.</li><li><strong>Faking voices:</strong> fake reviews or paid posts presented as honest opinions destroy the trust democracy depends on.</li><li><strong>Removing what people love:</strong> subtracting the parts that are valued because they are physical.</li><li><strong>Ignoring harm:</strong> collecting data you do not need, or forgetting how a feature could be misused.</li><li><strong>Copying instead of designing:</strong> moving the analog version onto a screen without using what digital does well.</li></ul><h3>The course in one page</h3><p>Digital changed marketing through four features: affordability, visibility, conversability and trackability. The analog world keeps four of its own: sociability, tangibility, excitability and anonymity. Digital dominates when customers prefer it, usually through <strong>efficiency</strong>, the same result for less money, time or energy, or through <strong>democracy</strong>, more access and more voices. Each route has its own tips and its own risks, and the best plans start with customers, start small and measure patiently.</p>`,
          `<h3>عثرات يجب تجنّبها</h3><ul><li><strong>نفاد الصبر:</strong> الحكم على فكرة كفاءة من شهرها الأول.</li><li><strong>تزييف الأصوات:</strong> المراجعات المزيفة أو المنشورات المدفوعة المقدّمة على أنها آراء صادقة تدمّر الثقة التي تقوم عليها الديمقراطية.</li><li><strong>حذف ما يحبه الناس:</strong> إزالة الأجزاء التي يقدّرونها لأنها ملموسة.</li><li><strong>تجاهل الأذى:</strong> جمع بيانات لا تحتاجها، أو نسيان كيف يمكن إساءة استخدام ميزة.</li><li><strong>النسخ بدل التصميم:</strong> نقل النسخة التناظرية إلى الشاشة دون استخدام ما يجيده الرقمي.</li></ul><h3>المساق في صفحة واحدة</h3><p>غيّر الرقمي التسويق عبر أربع ميزات: انخفاض التكلفة، والظهور، وقابلية الحوار، وقابلية التتبّع. ويحتفظ العالم التناظري بأربع ميزات خاصة به: الأُنس الاجتماعي، والملموسية، والإثارة، وإخفاء الهوية. يهيمن الرقمي حين يفضّله العملاء، غالبًا عبر <strong>الكفاءة</strong>، أي النتيجة نفسها بمال أو وقت أو جهد أقل، أو عبر <strong>الديمقراطية</strong>، أي وصول أكبر وأصوات أكثر. لكل طريق نصائحه ومخاطره، وأفضل الخطط تبدأ من العملاء، وتبدأ صغيرة، وتقيس بصبر.</p>`,
        )),
        exercise('dmapp-q009'),
        takeaways([
          L('Walk through what customers do: costly steps suggest efficiency, missing voices suggest democracy.', 'تتبّع ما يفعله العملاء: الخطوات المكلفة تشير إلى الكفاءة، والأصوات الغائبة تشير إلى الديمقراطية.'),
          L('Protect what customers love because it is physical.', 'احمِ ما يحبه العملاء لأنه ملموس.'),
          L('Start with one small pilot and measure whether customers prefer it, patiently.', 'ابدأ بتجربة صغيرة واحدة وقِس بصبر إن كان العملاء يفضّلونها.'),
        ]),
      ],
    }),
  ],
  questions,
}
