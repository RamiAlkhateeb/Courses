// Original course content, written from the owner's book "Economics for Decision Makers, Book 1", chapter 3 and the
// closing of the three chapters. The stories and figures are real and come from the sources named in the text; numbers
// marked as illustrations are simplified for teaching.
import type { Module } from '../../types'
import { L, cover, diagram, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'costs'
const P = 'ecco'

const questions = [
  mcq(P, W, 1, 'fixed-variable',
    L('For an airline, which cost is variable?', 'بالنسبة لشركة طيران، أي التكاليف متغيرة؟'),
    [L('The fuel for a flight', 'وقود الرحلة'), L('The lease on a plane', 'إيجار الطائرة'), L('Permanent staff salaries', 'رواتب الموظفين الدائمين')], 0,
    L('The lease is paid whether the plane flies or stays on the ground, so it is fixed. Fuel is paid only for flights that happen, so it varies with output.', 'الإيجار يُدفع سواء طارت الطائرة أم بقيت على الأرض، فهو ثابت. أما الوقود فيُدفع فقط للرحلات التي تحدث، فيتغير مع الإنتاج.')),
  mcq(P, W, 2, 'sunk',
    L('You paid €50 for a concert ticket and fell ill on the day. What should decide whether you go?', 'دفعت 50 يورو ثمن تذكرة حفلة، ثم مرضت يوم الحفلة. ما الذي يجب أن يحدد إن كنت ستذهب؟'),
    [L('Whether you would enjoy it more than staying home, now that you are ill', 'هل ستستمتع بالحفلة وأنت مريض أكثر من بقائك في البيت'), L('That you paid €50, so you must go', 'أنك دفعت 50 يورو فيجب أن تذهب'), L('That you paid €50, so it would be a waste to go ill', 'أنك دفعت 50 يورو فمن الخسارة أن تذهب مريضًا')], 0,
    L('The €50 is gone either way: it is sunk. Only what happens from now on, costs ahead against benefits ahead, belongs in the decision.', 'الـ 50 يورو ذهبت في الحالتين، فهي غارقة. وما يدخل القرار هو ما سيحدث من الآن فقط: التكاليف القادمة مقابل الفوائد القادمة.')),
  mcq(P, W, 3, 'fixed-not-sunk',
    L('Is every fixed cost a sunk cost?', 'هل كل تكلفة ثابتة تكلفة غارقة؟'),
    [L('No: a lease you can end next month is fixed but avoidable, so it is not sunk', 'لا: إيجار تستطيع إنهاءه الشهر القادم ثابت لكن يمكن تجنبه، فليس غارقًا'), L('Yes, always', 'نعم، دائمًا'), L('Only in the long run', 'فقط على المدى الطويل')], 0,
    L('Fixed means it does not change with output in the short run. Sunk means it can no longer be recovered whatever you decide. A cancellable lease is the first but not the second.', 'الثابت يعني أنه لا يتغير مع الإنتاج على المدى القصير، والغارق يعني أنه لا يمكن استرجاعه مهما قررت. الإيجار القابل للإنهاء ثابت لكنه ليس غارقًا.')),
  mcq(P, W, 4, 'extra-order',
    L('Illustration: a workshop has €1,000 of fixed costs and each unit costs €2 more. At 500 units its average cost is €4. A customer offers €3 a unit for 100 extra units. Is the order worth taking, on cost alone?', 'مثال توضيحي: ورشة تكاليفها الثابتة 1,000 يورو، وكل وحدة تكلف 2 يورو إضافية. عند 500 وحدة متوسط التكلفة 4 يورو. عرض عميل 3 يورو للوحدة مقابل 100 وحدة إضافية. هل الطلب مجدٍ من حيث التكلفة وحدها؟'),
    [L('Yes: €3 is above the €2 marginal cost, so it adds €100 of profit', 'نعم: 3 يورو أعلى من التكلفة الحدية البالغة 2، فيضيف 100 يورو ربحًا'), L('No: €3 is below the €4 average cost', 'لا: 3 يورو أقل من التكلفة المتوسطة البالغة 4'), L('Only if the customer pays the fixed costs too', 'فقط إذا دفع العميل التكاليف الثابتة أيضًا')], 0,
    L('The fixed €1,000 is paid anyway. The extra order costs only 100 × €2 = €200 and brings in €300, so it adds €100. Decisions about one more unit use the marginal cost.', 'الـ 1,000 يورو الثابتة تُدفع على أي حال. الطلب الإضافي يكلف 100 × 2 = 200 يورو فقط ويجلب 300، فيضيف 100 يورو. قرارات الوحدة الإضافية تُحسب بالتكلفة الحدية.')),
  mcq(P, W, 5, 'opportunity',
    L('Illustration: Ahmed’s kiosk earns €30,000 a year after all expenses. As an employee he could earn €45,000. What is his economic result?', 'مثال توضيحي: يربح كشك أحمد 30,000 يورو في السنة بعد كل المصاريف. لو عمل موظفًا لكسب 45,000. ما نتيجته الاقتصادية؟'),
    [L('A loss of €15,000 a year against his best alternative', 'خسارة 15,000 يورو في السنة مقارنة بأفضل بديل لديه'), L('A profit of €30,000 a year', 'ربح 30,000 يورو في السنة'), L('A profit of €45,000 a year', 'ربح 45,000 يورو في السنة')], 0,
    L('Accounting counts what you paid; economics adds the opportunity cost, the value of the best option given up. €30,000 − €45,000 = −€15,000.', 'المحاسبة تحسب ما دفعته، والاقتصاد يضيف تكلفة الفرصة البديلة، أي قيمة أفضل خيار تخليت عنه: 30,000 − 45,000 = −15,000 يورو.')),
  mcq(P, W, 6, 'capital',
    L('An airline owns a plane outright. Why does keeping it in the fleet still have a cost?', 'تملك شركة طيران طائرة مدفوعة بالكامل. لماذا يبقى لإبقائها في الأسطول تكلفة؟'),
    [L('The airline could sell it or lease it out instead', 'لأن الشركة تستطيع بيعها أو تأجيرها بدل ذلك'), L('Paid-off planes pay a special tax', 'لأن الطائرات المدفوعة تدفع ضريبة خاصة'), L('It has no cost once it is paid for', 'ليست لها تكلفة بعد سداد ثمنها')], 0,
    L('This is the cost of using capital: money tied up in the plane could earn a return elsewhere, so its best alternative use is the cost of keeping it.', 'هذه تكلفة استخدام رأس المال: المال المحبوس في الطائرة كان يمكن أن يربح عائدًا في مكان آخر، فأفضل استخدام بديل لها هو تكلفة إبقائها.')),
  mcq(P, W, 7, 'shutdown',
    L('In the short run, when should a firm that is losing money keep operating?', 'على المدى القصير، متى يجب أن تستمر شركة خاسرة في العمل؟'),
    [L('As long as revenue covers its variable costs', 'ما دام الإيراد يغطي التكاليف المتغيرة'), L('Only if revenue covers all its costs', 'فقط إذا غطى الإيراد كل التكاليف'), L('Never: a loss means close at once', 'أبدًا: الخسارة تعني الإغلاق فورًا')], 0,
    L('Fixed costs are paid either way in the short run. Anything revenue earns above variable costs helps pay them, so stopping would lose more. In the long run, revenue must cover total costs.', 'التكاليف الثابتة تُدفع في الحالتين على المدى القصير، وما يجلبه الإيراد فوق التكاليف المتغيرة يساعد في دفعها، فالتوقف يخسر أكثر. أما على المدى الطويل فيجب أن يغطي الإيراد التكاليف الكلية.')),
  mcq(P, W, 8, 'build-buy',
    L('When does building your own system usually become cheaper than renting a service?', 'متى يصبح بناء نظامك الخاص عادة أرخص من استئجار خدمة؟'),
    [L('Beyond a certain large, steady volume, when the fixed cost is spread over many units', 'بعد حجم كبير ومستقر معين، حين تتوزع التكلفة الثابتة على وحدات كثيرة'), L('Always, from the first day', 'دائمًا، من اليوم الأول'), L('Only when demand is small and uncertain', 'فقط حين يكون الطلب صغيرًا وغير مؤكد')], 0,
    L('Renting is a variable cost with no big upfront spend; building is a large fixed cost with a lower cost per unit afterwards. At small volumes renting wins; past some volume, building does.', 'الاستئجار تكلفة متغيرة بلا استثمار كبير في البداية، والبناء تكلفة ثابتة كبيرة مع تكلفة أقل لكل وحدة بعدها. عند الكميات الصغيرة يفوز الاستئجار، وبعد حجم معين يفوز البناء.')),
  mcq(P, W, 9, 'concorde',
    L('Which reason for continuing Concorde was a fair one for decision makers to weigh?', 'أي أسباب الاستمرار في الكونكورد كان من حق صانعي القرار أن يحسبوه؟'),
    [L('The future cost of leaving the treaty, such as the relationship with France', 'التكلفة المستقبلية للخروج من المعاهدة، مثل العلاقة مع فرنسا'), L('The large sums already spent on development', 'المبالغ الكبيرة التي أُنفقت على التطوير'), L('That stopping would admit a mistake', 'أن التوقف اعتراف بالخطأ')], 0,
    L('Money already spent was sunk and should not count. But exit costs lay ahead, so they belonged in the decision: leave out what was spent, put in what leaving would cost.', 'المال الذي أُنفق غارق ولا يجب أن يُحسب. أما تكاليف الخروج فكانت قادمة، فهي تدخل القرار: أخرج ما أُنفق، وأدخل ما سيكلّفه الخروج.')),
  mcq(P, W, 10, 'berlin',
    L('By 2012 Berlin’s new airport had used up most of its budget and was far from finished. What was the right question?', 'بحلول 2012 كان مطار برلين الجديد قد استهلك معظم ميزانيته وما زال بعيدًا عن الاكتمال. ما السؤال الصحيح؟'),
    [L('From today, is paying the extra to finish it better than the alternatives?', 'من اليوم، هل دفع المبلغ الإضافي لإكماله أفضل من البدائل؟'), L('We have spent billions, so we must finish', 'أنفقنا المليارات، فيجب أن نكمل'), L('The project is a scandal, so we must stop', 'المشروع فضيحة، فيجب أن نتوقف')], 0,
    L('The fallacy works both ways: “we spent too much to stop” and “we spent so much it’s a scandal, stop” both look backwards. Compare the remaining cost, including the monthly cost of waiting, with what the airport is worth from now.', 'المغالطة تعمل في الاتجاهين: «أنفقنا كثيرًا فلا يمكن أن نتوقف» و«أنفقنا كثيرًا وهذه فضيحة فلنتوقف» كلاهما ينظر إلى الماضي. قارن التكلفة المتبقية، بما فيها تكلفة الانتظار الشهرية، بقيمة المطار من الآن.')),
  mcq(P, W, 11, 'emirates',
    L('In 2020 Emirates flew cargo-only flights on passenger planes. On what basis does such a flight make sense?', 'في 2020 شغّلت طيران الإمارات رحلات شحن فقط على طائرات ركاب. على أي أساس تكون هذه الرحلة مجدية؟'),
    [L('Its revenue covers the extra costs of flying: fuel, crew hours, landing and handling fees', 'أن يغطي إيرادها التكاليف الإضافية للطيران: الوقود، وساعات الطاقم، ورسوم الهبوط والمناولة'), L('Its revenue covers the plane’s lease and all salaries', 'أن يغطي إيرادها إيجار الطائرة وكل الرواتب'), L('It carries as much as a dedicated freighter', 'أن تحمل بقدر طائرة شحن متخصصة')], 0,
    L('Leases, basic maintenance and many salaries are paid whether the plane flies or not. If a flight covers its variable costs, the rest helps pay those fixed costs, so flying cuts the loss.', 'الأقساط والصيانة الأساسية وكثير من الرواتب تُدفع سواء طارت الطائرة أم لا. فإذا غطت الرحلة تكاليفها المتغيرة، ساعد الباقي في دفع التكاليف الثابتة، فيقلل الطيران الخسارة.')),
  mcq(P, W, 12, 'dropbox',
    L('Dropbox saved about $74.6 million over two years by moving storage off a cloud provider. Why shouldn’t every company copy it?', 'وفّرت Dropbox نحو 74.6 مليون دولار خلال عامين بنقل التخزين من مزوّد سحابي. لماذا لا يجب أن تقلّدها كل شركة؟'),
    [L('Storage is its core service and its volume is huge and steady; a smaller firm with uneven demand may pay less renting', 'لأن التخزين خدمتها الأساسية وحجمها ضخم ومستقر، وشركة أصغر أو طلبها متقلب قد تدفع أقل بالاستئجار'), L('Cloud services are always cheaper', 'لأن الخدمات السحابية أرخص دائمًا'), L('Building data centres is illegal for most firms', 'لأن بناء مراكز البيانات ممنوع على معظم الشركات')], 0,
    L('Building pays off only past a large, reliable volume, and brings hidden costs: the team to run it, the risk if volume falls short, and time taken from the core business.', 'البناء يُجدي فقط بعد حجم كبير ومضمون، ويجلب تكاليف خفية: الفريق الذي سيديره، والمخاطرة إن لم يصل الحجم المتوقع، والانشغال عن العمل الأساسي.')),
]

export const costs: Module = {
  id: W,
  courseId: 'economics',
  order: 3,
  cover: cover(L('Unit 3', 'الوحدة 3'), L('Which costs matter when you decide?', 'أي التكاليف تهم حين تتخذ قرارًا؟'), L('≈ 50 min', '≈ 50 دقيقة')),
  sections: [
    section({
      id: 'concorde',
      lessons: ['concorde'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('The plane nobody could stop', 'الطائرة التي لم يستطع أحد إيقافها'),
      title: L('The plane nobody could stop', 'الطائرة التي لم يستطع أحد إيقافها'),
      standfirst: L('Concorde, the fallacy named after it, and the first two kinds of cost every decision has to sort.', 'الكونكورد، والمغالطة التي سُميت باسمها، وأول نوعين من التكاليف يجب أن يفرزهما كل قرار.'),
      blocks: [
        objectives([
          L('The true story of Concorde and the “Concorde effect”', 'القصة الحقيقية للكونكورد و«تأثير الكونكورد»'),
          L('The question this unit follows: which costs belong in a decision?', 'السؤال الذي تتابعه الوحدة: أي التكاليف تدخل القرار؟'),
          L('Fixed and variable costs', 'التكاليف الثابتة والمتغيرة'),
          L('Sunk costs, and why they stay out of a decision', 'التكاليف الغارقة، ولماذا تبقى خارج القرار'),
        ]),
        html(L(
          `<h3>The story: the plane nobody could stop</h3><p>In 1962 Britain and France signed a treaty to build a supersonic passenger plane together: Concorde. It was a technical dream and a symbol of Europe’s place in the aircraft industry.</p><p>But over the years the costs swelled, and the orders the project needed never came. In the end the only airlines that bought the plane were the two owned by the two states: British Airways and Air France.</p><p>The two governments knew the project would not make money commercially, yet they kept funding it on the grounds that they had already invested large sums in it. When a new government came to power in Britain in 1974, it was not keen on the project because of the cost overruns, but it found itself bound by the 1962 treaty and facing a French partner determined to carry on.</p><p>The plane’s name became a term. In 1976 the biologists Richard Dawkins and Tom Carlisle called this behaviour the “Concorde effect”: carrying on with something because you have spent a lot on it, not because carrying on is worthwhile. In economics today it is called the <strong>sunk cost fallacy</strong>.</p><p>But the story has a detail we will come back to: was all of the carrying on a mistake? Or did leaving the treaty have a real price?</p>`,
          `<h3>القصة: الطائرة التي لم يستطع أحد إيقافها</h3><p>في 1962 وقّعت بريطانيا وفرنسا معاهدة لبناء طائرة ركاب أسرع من الصوت معًا: الكونكورد. كانت حلمًا تقنيًا ورمزًا لمكانة أوروبا في صناعة الطيران.</p><p>لكن مع مرور السنوات تضخمت التكاليف كثيرًا، ولم تأتِ طلبات الشراء التي كان المشروع يحتاجها. في النهاية لم يشترِ الطائرة إلا شركتا الطيران المملوكتان للدولتين: الخطوط البريطانية والخطوط الفرنسية.</p><p>كانت الحكومتان تعرفان أن المشروع لن يربح تجاريًا، ومع ذلك استمرتا في تمويله بحجة أنهما استثمرتا فيه مبالغ كبيرة بالفعل. وحين جاءت حكومة جديدة في بريطانيا عام 1974، لم تكن متحمسة للمشروع بسبب تجاوز التكاليف، لكنها وجدت نفسها مقيّدة بمعاهدة 1962 وأمام شريك فرنسي مصرّ على الاستمرار.</p><p>صار اسم الطائرة مصطلحًا. في 1976 سمّى عالما الأحياء ريتشارد دوكينز وتوم كارلايل هذا السلوك «تأثير الكونكورد»: أن تستمر في شيء لأنك أنفقت عليه كثيرًا، لا لأن الاستمرار مفيد. وفي الاقتصاد يسمى اليوم <strong>مغالطة التكاليف الغارقة</strong>.</p><p>لكن في القصة تفصيلًا سنعود إليه: هل كان كل الاستمرار خطأ؟ أم كان للخروج من المعاهدة ثمن حقيقي؟</p>`,
        )),
        html(L(
          `<h3>The question that runs through this unit</h3><p><strong>When you decide whether to carry on or stop, to build or to buy, which costs should you count, and which should you forget?</strong></p><p>After Concorde we go to Germany and Berlin’s airport, which opened nine years late; then to Emirates, which in 2020 faced a whole fleet with no passengers; and we end with Dropbox, which decided to build its own data centres instead of renting.</p><h3>Fixed costs and variable costs</h3><ul><li><strong>A fixed cost</strong> does not change with the amount produced in the short run: rent, aircraft payments, permanent staff salaries.</li><li><strong>A variable cost</strong> rises the more you produce: raw materials, fuel, overtime hours.</li></ul><p>An example: an airline pays the lease on a plane whether it flies or stays on the ground, so that is a fixed cost. But it does not pay for fuel on a flight it did not make, so fuel is a variable cost.</p><p>And “fixed” depends on the time frame. Over ten years almost every cost becomes variable: you can end contracts and sell machines.</p>`,
          `<h3>السؤال الذي يربط الوحدة كلها</h3><p><strong>حين تقرر أن تستمر أو تتوقف، أن تبني أو تشتري، أي التكاليف يجب أن تحسبها، وأيها يجب أن تنساه؟</strong></p><p>بعد الكونكورد نذهب إلى ألمانيا ومطار برلين الذي تأخر افتتاحه تسع سنوات، ثم إلى طيران الإمارات التي واجهت في 2020 أسطولًا كاملًا بلا ركاب، وننتهي عند Dropbox التي قررت أن تبني مراكز بياناتها بدل أن تستأجرها.</p><h3>تكاليف ثابتة وتكاليف متغيرة</h3><ul><li><strong>التكلفة الثابتة</strong> لا تتغير مع كمية الإنتاج على المدى القصير: إيجار، وأقساط طائرة، ورواتب الموظفين الدائمين.</li><li><strong>التكلفة المتغيرة</strong> تزيد كلما أنتجت أكثر: مواد خام، ووقود، وساعات عمل إضافية.</li></ul><p>مثال: شركة الطيران تدفع إيجار الطائرة سواء طارت أم بقيت على الأرض، فهذه تكلفة ثابتة. لكنها لا تدفع وقود رحلة لم تقم بها، فهذه تكلفة متغيرة.</p><p>وكلمة «ثابتة» تعتمد على المدة. على مدى عشر سنوات تصبح كل التكاليف تقريبًا متغيرة: يمكنك إنهاء العقود وبيع الآلات.</p>`,
        )),
        exercise('ecco-q001'),
        html(L(
          `<h3>Sunk costs: forget what you spent</h3><p>A <strong>sunk cost</strong> is money that has been spent and cannot be recovered, whatever you decide now. The rule is simple: <strong>sunk costs do not enter the decision.</strong> A decision compares only what will happen from now on: the costs ahead against the benefits ahead.</p><p>An example: you paid €50 for a concert ticket, then fell ill on the day. The €50 is gone either way. The only question now is: would you enjoy the concert while ill more than staying at home?</p><p><strong>A warning:</strong> the fallacy works in both directions. “We have spent so much, we can’t stop” is wrong, and so is “We have spent so much, it’s a scandal, let’s stop”. Both look at the past instead of the future.</p><p>You will meet sunk costs at work more often than you think: a feature that took six months to build and nobody uses, a tool the team paid for last year, a hire who is not working out. The months, the licence fee and the recruiting cost are spent. The only useful question is what each option costs and brings from today.</p>`,
          `<h3>التكاليف الغارقة: انسَ ما أنفقته</h3><p><strong>التكلفة الغارقة</strong> مال أُنفق ولا يمكن استرجاعه مهما قررت الآن. والقاعدة بسيطة: <strong>التكاليف الغارقة لا تدخل في القرار.</strong> القرار يقارن ما سيحدث من الآن فقط: التكاليف القادمة مقابل الفوائد القادمة.</p><p>مثال: دفعت 50 يورو ثمن تذكرة حفلة، ثم مرضت يوم الحفلة. الـ 50 يورو ذهبت في الحالتين. السؤال الوحيد الآن: هل ستستمتع بالحفلة وأنت مريض أكثر من بقائك في البيت؟</p><p><strong>تحذير:</strong> المغالطة تعمل في الاتجاهين. «أنفقنا كثيرًا فلا يمكن أن نتوقف» خطأ، و«أنفقنا كثيرًا وهذه فضيحة فلنتوقف» خطأ أيضًا. كلاهما ينظر إلى الماضي بدل المستقبل.</p><p>ستقابل التكاليف الغارقة في العمل أكثر مما تظن: ميزة استغرق بناؤها ستة أشهر ولا يستخدمها أحد، أداة دفع الفريق ثمنها العام الماضي، موظف جديد لا يناسب العمل. الأشهر ورسم الترخيص وتكلفة التوظيف أُنفقت. السؤال المفيد الوحيد هو ماذا سيكلف كل خيار وماذا سيجلب، من اليوم.</p>`,
        )),
        exercise('ecco-q002'),
        html(L(
          `<h3>Fixed is not the same as sunk</h3><p>Not every fixed cost is sunk. A lease you can end next month is a fixed cost, but it is not sunk, because you can avoid it. A machine you could sell for half its price is only half sunk: the half you can get back is still a cost of keeping it. When you sort costs for a decision, ask two questions about each one: does it change with how much we produce, and can we still avoid it?</p>`,
          `<h3>الثابت ليس هو الغارق</h3><p>ليست كل تكلفة ثابتة غارقة. إيجار تستطيع إنهاءه الشهر القادم تكلفة ثابتة، لكنها ليست غارقة لأنك تستطيع تجنبها. وآلة تستطيع بيعها بنصف ثمنها غارقة بالنصف فقط: النصف الذي تستطيع استرجاعه ما زال تكلفة لإبقائها. حين تفرز التكاليف لقرار ما، اسأل عن كل تكلفة سؤالين: هل تتغير مع كمية الإنتاج؟ وهل ما زال بإمكاننا تجنبها؟</p>`,
        )),
        exercise('ecco-q003'),
        takeaways([
          L('Concorde kept going partly because so much had been spent: the “Concorde effect”.', 'استمر الكونكورد جزئيًا لأن الكثير قد أُنفق عليه: «تأثير الكونكورد».'),
          L('Fixed costs do not change with output in the short run; variable costs do.', 'التكاليف الثابتة لا تتغير مع الإنتاج على المدى القصير، والمتغيرة تتغير.'),
          L('Sunk costs cannot be recovered, so they stay out of the decision, in both directions.', 'التكاليف الغارقة لا يمكن استرجاعها، فتبقى خارج القرار، في الاتجاهين.'),
          L('A fixed cost you can still avoid is not sunk.', 'التكلفة الثابتة التي ما زال يمكن تجنبها ليست غارقة.'),
        ]),
      ],
    }),
    section({
      id: 'marginal',
      lessons: ['marginal'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Marginal cost and opportunity cost', 'التكلفة الحدية وتكلفة الفرصة'),
      title: L('The next unit, and the road not taken', 'الوحدة التالية، والطريق الذي لم تسلكه'),
      standfirst: L('Why the cost of one more unit decides extra orders, and why economists count what you gave up.', 'لماذا تقرر تكلفة الوحدة الإضافية قبول الطلبات الإضافية، ولماذا يحسب الاقتصاديون ما تخليت عنه.'),
      blocks: [
        objectives([
          L('Average cost and marginal cost', 'التكلفة المتوسطة والتكلفة الحدية'),
          L('Which one to use for an extra order', 'أيهما تستخدم لطلب إضافي'),
          L('Economic cost and opportunity cost', 'التكلفة الاقتصادية وتكلفة الفرصة البديلة'),
          L('The cost of using capital you already own', 'تكلفة استخدام رأس مال تملكه أصلًا'),
        ]),
        html(L(
          `<h3>Average cost and marginal cost</h3><ul><li><strong>Average cost</strong> = total cost ÷ number of units.</li><li><strong>Marginal cost</strong> = the cost of one more unit.</li></ul><p>An example with simplified numbers: a workshop has fixed costs of €1,000, and each unit costs €2 more.</p>`,
          `<h3>التكلفة المتوسطة والتكلفة الحدية</h3><ul><li><strong>التكلفة المتوسطة</strong> = إجمالي التكاليف ÷ عدد الوحدات.</li><li><strong>التكلفة الحدية</strong> = تكلفة وحدة إضافية واحدة.</li></ul><p>مثال بأرقام مبسطة: ورشة تكاليفها الثابتة 1,000 يورو، وكل وحدة تكلف 2 يورو إضافية.</p>`,
        )),
        table(
          [L('Units', 'الوحدات'), L('Total cost (€)', 'إجمالي التكلفة (يورو)'), L('Average cost (€)', 'التكلفة المتوسطة (يورو)'), L('Marginal cost (€)', 'التكلفة الحدية (يورو)')],
          [
            [L('100', '100'), L('1,200', '1,200'), L('12.00', '12.00'), L('2', '2')],
            [L('200', '200'), L('1,400', '1,400'), L('7.00', '7.00'), L('2', '2')],
            [L('500', '500'), L('2,000', '2,000'), L('4.00', '4.00'), L('2', '2')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Average cost falls; marginal cost stays flat', 'التكلفة المتوسطة تنخفض، والحدية ثابتة'),
          src: '/diagrams/econ-avg-marginal.svg',
          alt: L(
            'A falling curve of average cost: 12 at 100 units, 7 at 200 and 4 at 500. A flat line of marginal cost at 2.',
            'منحنى نازل للتكلفة المتوسطة: 12 عند 100 وحدة، و7 عند 200، و4 عند 500. وخط أفقي للتكلفة الحدية عند 2.',
          ),
          caption: L('Curve: average cost per unit. Flat line: marginal cost, the cost of one more unit. Bottom: units made. Illustrative numbers from the table.', 'المنحنى: التكلفة المتوسطة للوحدة. الخط الأفقي: التكلفة الحدية، أي تكلفة وحدة إضافية. في الأسفل: عدد الوحدات. أرقام توضيحية من الجدول.'),
        }),
        html(L(
          `<p>The average falls because the fixed costs are spread over more units, while the marginal cost stays the same. And the decision “should I accept one more order?” is made with the marginal cost: if a customer pays more than €2 a unit, the extra order is profitable, even if its price is below the average cost.</p><p>This is where many teams go wrong. They see an average cost of €4, receive an offer of €3, and say no, “we would be selling at a loss”. But the €1,000 of fixed costs is paid whether or not the order comes. What the order really costs is the extra €2 a unit. Two cautions, though: the extra order must not crowd out customers who would pay full price, and in the long run the prices you charge overall must still cover all your costs.</p>`,
          `<p>المتوسطة تنخفض لأن التكاليف الثابتة تتوزع على وحدات أكثر، أما الحدية فثابتة. وقرار «هل أقبل طلبًا إضافيًا؟» يُحسب بالحدية: إن دفع العميل أكثر من 2 يورو للوحدة، فالطلب الإضافي مربح حتى لو كان سعره أقل من التكلفة المتوسطة.</p><p>وهنا يخطئ كثير من الفرق. يرون تكلفة متوسطة قدرها 4 يورو، ويصلهم عرض بـ 3، فيرفضونه قائلين «سنبيع بخسارة». لكن الـ 1,000 يورو الثابتة تُدفع سواء جاء الطلب أم لم يأتِ، وما يكلّفه الطلب فعلًا هو 2 يورو إضافية للوحدة. مع تنبيهين: ألا يزاحم الطلب الإضافي عملاء كانوا سيدفعون السعر الكامل، وأن تغطي أسعارك ككل، على المدى الطويل، كل تكاليفك.</p>`,
        )),
        exercise('ecco-q004'),
        html(L(
          `<h3>Economic cost: don’t forget what you gave up</h3><p>Accounting counts what you paid. Economics adds the <strong>opportunity cost</strong>: the value of the best option you gave up.</p><p>An example with simplified numbers: Ahmed runs a kiosk that earns him €30,000 a year after all expenses. As an employee he would earn €45,000. In accounting terms he makes a profit of €30,000; in economic terms he loses €15,000 a year compared with his best alternative.</p><p>That does not mean Ahmed must close the kiosk. He may value being his own boss, or expect the kiosk to grow. But he should make that choice knowing its price, not believing the kiosk is “making money” when, against his alternative, it is not.</p><p>The same holds for your own time at work. A senior engineer who spends two days building an internal tool that could be bought for a small monthly fee has not saved money: the two days had a price, the work they could have done instead.</p>`,
          `<h3>التكلفة الاقتصادية: لا تنسَ ما تخليت عنه</h3><p>المحاسبة تحسب ما دفعته. والاقتصاد يضيف <strong>تكلفة الفرصة البديلة</strong>: قيمة أفضل خيار تخليت عنه.</p><p>مثال بأرقام مبسطة: أحمد يدير كشكًا يربح منه 30,000 يورو في السنة بعد كل المصاريف. لو عمل موظفًا لكسب 45,000. محاسبيًا هو رابح 30,000، واقتصاديًا يخسر 15,000 في السنة مقارنة بأفضل بديل لديه.</p><p>هذا لا يعني أن على أحمد أن يغلق الكشك. ربما يقدّر أن يكون صاحب عمله، أو يتوقع أن ينمو الكشك. لكن عليه أن يختار وهو يعرف الثمن، لا وهو يظن أن الكشك «يربح» بينما هو، مقارنة ببديله، لا يربح.</p><p>والأمر نفسه ينطبق على وقتك في العمل. المهندس الخبير الذي يقضي يومين في بناء أداة داخلية كان يمكن شراؤها برسم شهري صغير لم يوفّر مالًا: لليومين ثمن، وهو العمل الذي كان يمكن أن يقوم به بدلًا من ذلك.</p>`,
        )),
        exercise('ecco-q005'),
        html(L(
          `<h3>Capital has a cost too</h3><p>The same applies to capital. Money invested in a project could have earned a return somewhere else. The MIT lecture calls this, in its airline example, the <strong>cost of using capital</strong>: even if a plane is fully paid for, keeping it in your fleet has a price, because you could sell it or lease it out.</p><p>The same is true of a building your company owns, cash sitting in the account, or a server bought outright. “It’s free, we already own it” is never quite true. Ask what you could get for it elsewhere: that is what using it costs you.</p>`,
          `<h3>لرأس المال تكلفة أيضًا</h3><p>والأمر نفسه ينطبق على رأس المال. المال المستثمر في مشروع كان يمكن أن يربح عائدًا في مكان آخر. وتسمي محاضرة MIT هذا، في مثال شركات الطيران، <strong>تكلفة استخدام رأس المال</strong>: حتى لو كانت الطائرة مدفوعة بالكامل، فإبقاؤها في أسطولك له ثمن، لأنك كنت تستطيع بيعها أو تأجيرها.</p><p>وكذلك مبنى تملكه شركتك، أو نقد ينتظر في الحساب، أو خادم اشتُري بالكامل. عبارة «إنه مجاني، نحن نملكه أصلًا» ليست صحيحة تمامًا أبدًا. اسأل ماذا تستطيع أن تحصل عليه منه في مكان آخر: هذا هو ما يكلّفك استخدامه.</p>`,
        )),
        exercise('ecco-q006'),
        takeaways([
          L('Average cost spreads fixed costs over units; marginal cost is the cost of one more.', 'التكلفة المتوسطة توزع التكاليف الثابتة على الوحدات، والحدية هي تكلفة وحدة إضافية.'),
          L('Decide on an extra order with the marginal cost, not the average.', 'قرر قبول طلب إضافي بالتكلفة الحدية لا بالمتوسطة.'),
          L('Economic cost adds the opportunity cost: the best option you gave up.', 'التكلفة الاقتصادية تضيف تكلفة الفرصة البديلة: أفضل خيار تخليت عنه.'),
          L('Capital you already own still costs what you could get for it elsewhere.', 'رأس المال الذي تملكه أصلًا يكلّفك ما تستطيع الحصول عليه منه في مكان آخر.'),
        ]),
      ],
    }),
    section({
      id: 'shutdown',
      lessons: ['shutdown'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Shut down, scale up, build or buy', 'الإغلاق والحجم والبناء أو الشراء'),
      title: L('When to keep going, how scale helps, and build or buy', 'متى تستمر، وكيف يساعد الحجم، وأبني أم أشتري'),
      standfirst: L('Three everyday decisions that turn on the split between fixed and variable costs, and the answer to Concorde.', 'ثلاثة قرارات يومية تتوقف على الفرق بين التكاليف الثابتة والمتغيرة، وجواب سؤال الكونكورد.'),
      blocks: [
        objectives([
          L('The shutdown rule, in the short and the long run', 'قاعدة الإغلاق، على المدى القصير والطويل'),
          L('Economies of scale and the experience curve', 'وفورات الحجم ومنحنى الخبرة'),
          L('How to think about build or buy', 'كيف تفكر في البناء أو الشراء'),
          L('What was and was not a mistake in Concorde', 'ما كان خطأ وما لم يكن في الكونكورد'),
        ]),
        html(L(
          `<h3>The shutdown rule: when to keep going while losing money</h3><ul><li><strong>In the short run:</strong> keep operating as long as revenue covers the variable costs. Even if you are losing money overall, every unit you sell helps pay the fixed costs you will pay anyway. If you stop, you lose the whole of the fixed costs.</li><li><strong>In the long run:</strong> if revenue does not cover total costs, fixed and variable together, leave the market, because the fixed costs themselves become avoidable as contracts end.</li></ul><p>An illustration: a hotel out of season has monthly fixed costs of €40,000 (rent, loan payments, core staff) and variable costs of €30 per occupied room-night. If it can fill 600 room-nights at €60, revenue is €36,000 and variable costs €18,000; it still loses €22,000 that month, but closing would lose the full €40,000. Staying open cuts the loss by €18,000. If every month looked like that, though, the owners should plan to sell or close when the lease ends.</p>`,
          `<h3>قاعدة الإغلاق: متى تستمر وأنت تخسر؟</h3><ul><li><strong>على المدى القصير:</strong> استمر في العمل ما دام الإيراد يغطي التكاليف المتغيرة. حتى لو كنت تخسر إجمالًا، فكل وحدة تبيعها تساهم في دفع التكاليف الثابتة التي ستدفعها على أي حال. إذا توقفت، تخسر التكاليف الثابتة كاملة.</li><li><strong>على المدى الطويل:</strong> إذا لم يغطِّ الإيراد التكاليف الكلية، الثابتة والمتغيرة معًا، فاخرج من السوق، لأن التكاليف الثابتة نفسها تصبح قابلة للتجنب حين تنتهي العقود.</li></ul><p>مثال توضيحي: فندق خارج الموسم تكاليفه الثابتة الشهرية 40,000 يورو (إيجار، وأقساط قرض، وموظفون أساسيون)، وتكاليفه المتغيرة 30 يورو لكل ليلة غرفة مشغولة. إذا استطاع ملء 600 ليلة غرفة بسعر 60 يورو، فالإيراد 36,000 والتكاليف المتغيرة 18,000. ما زال يخسر 22,000 في ذلك الشهر، لكن الإغلاق يخسر الـ 40,000 كاملة، فالبقاء مفتوحًا يقلل الخسارة بـ 18,000. أما لو كانت كل الأشهر هكذا، فعلى الملاك أن يخططوا للبيع أو الإغلاق حين ينتهي العقد.</p>`,
        )),
        exercise('ecco-q007'),
        html(L(
          `<h3>Economies of scale and the experience curve</h3><ul><li><strong>Economies of scale:</strong> when you produce more, average cost falls, because fixed costs are spread over more units, and because a large volume allows specialisation and better machines. You saw the first half of this in the workshop table.</li><li><strong>The experience curve:</strong> as your output builds up over time, you learn how to produce at lower cost. But it is not an automatic advantage, because competitors learn too; that is the argument of Pankaj Ghemawat’s well-known 1985 article in the Harvard Business Review, a reading in the course.</li></ul><h3>Build or buy?</h3><p>Buying from a supplier, or renting from a cloud service, means a variable cost: you pay for what you use, with no big upfront investment. Building means a large fixed cost at the start, but a lower cost per unit afterwards. At a small volume buying is cheaper; beyond a certain volume building becomes cheaper.</p><p>An illustration: renting costs €0.10 per unit a month. Building costs €4,000 a month in fixed costs plus €0.02 per unit. The two are equal where €0.08 × units = €4,000, at 50,000 units a month. Below that, rent; above it, building is cheaper, and the gap grows with volume.</p><p>But watch for costs that do not show up in the first calculation: the team that will run what you built, the risk if the expected volume never arrives, and the distraction from your core business.</p>`,
          `<h3>وفورات الحجم ومنحنى الخبرة</h3><ul><li><strong>وفورات الحجم:</strong> حين تنتج أكثر تنخفض التكلفة المتوسطة، لأن التكاليف الثابتة تتوزع على وحدات أكثر، ولأن الحجم الكبير يسمح بالتخصص وبآلات أفضل. رأيت النصف الأول من هذا في جدول الورشة.</li><li><strong>منحنى الخبرة:</strong> كلما تراكم إنتاجك عبر الزمن، تعلمت كيف تنتج بتكلفة أقل. لكنه ليس ميزة تلقائية، فالمنافسون يتعلمون أيضًا، وهذا ما تناقشه قراءة المقرر الشهيرة لبانكاج غيماوات في Harvard Business Review عام 1985.</li></ul><h3>أبني أم أشتري؟</h3><p>الشراء من مورد، أو الاستئجار من خدمة سحابية، يعني تكلفة متغيرة: تدفع حسب الاستخدام، بلا استثمار كبير في البداية. والبناء يعني تكلفة ثابتة كبيرة في البداية، لكن تكلفة أقل لكل وحدة بعدها. عند كمية صغيرة يكون الشراء أرخص، وبعد حجم معين يصبح البناء أرخص.</p><p>مثال توضيحي: الاستئجار يكلّف 0.10 يورو للوحدة شهريًا، والبناء يكلّف 4,000 يورو شهريًا تكاليف ثابتة إضافة إلى 0.02 يورو للوحدة. يتساوى الخياران حين 0.08 × الوحدات = 4,000، أي عند 50,000 وحدة شهريًا. تحت ذلك استأجر، وفوقه يصبح البناء أرخص، ويكبر الفرق مع الحجم.</p><p>لكن انتبه لتكاليف لا تظهر في الحساب الأول: الفريق الذي سيدير ما بنيته، والمخاطرة إن لم يصل الحجم المتوقع، وانشغالك عن عملك الأساسي.</p>`,
        )),
        exercise('ecco-q008'),
        html(L(
          `<h3>Back to Concorde: was carrying on all a mistake?</h3><p>The money spent developing the plane was sunk and should not have entered the decision. When the two governments justified carrying on because they had “invested so much”, that was exactly the fallacy.</p><p>But not every reason to carry on was sunk. Leaving the treaty had a real future price: the diplomatic relationship with France, a partner with a say in ending the project, and jobs and prestige that France valued. Those are costs and benefits that lay ahead, and a decision maker is right to count them.</p><p><strong>The lesson:</strong> don’t ask “how much have we spent?” Ask “what will each option cost and bring, from today?” Put the exit costs in, and leave what was spent out.</p>`,
          `<h3>عودة إلى الكونكورد: هل كان الاستمرار كله خطأ؟</h3><p>المال الذي أُنفق على تطوير الطائرة غارق، ولم يكن يجب أن يدخل في القرار. حين بررت الحكومتان الاستمرار بأنهما «استثمرتا كثيرًا»، فهذه هي المغالطة بالضبط.</p><p>لكن ليست كل أسباب الاستمرار غارقة. الخروج من المعاهدة كان له ثمن مستقبلي حقيقي: علاقة دبلوماسية مع فرنسا، وشريك يملك كلمة في إنهاء المشروع، ووظائف ومكانة رأت فيها فرنسا قيمة. هذه تكاليف وفوائد قادمة، ومن حق صانع القرار أن يحسبها.</p><p><strong>الدرس:</strong> لا تسأل «كم أنفقنا؟». اسأل «ماذا سيكلف كل خيار وماذا سيجلب، من اليوم؟». أدخل تكاليف الخروج، وأخرج ما أُنفق.</p>`,
        )),
        exercise('ecco-q009'),
        takeaways([
          L('Short run: keep going while revenue covers variable costs. Long run: it must cover total costs.', 'على المدى القصير: استمر ما دام الإيراد يغطي التكاليف المتغيرة. وعلى المدى الطويل: يجب أن يغطي التكاليف الكلية.'),
          L('Scale spreads fixed costs; experience lowers costs too, but rivals learn as well.', 'الحجم يوزع التكاليف الثابتة، والخبرة تخفض التكاليف أيضًا، لكن المنافسين يتعلمون كذلك.'),
          L('Renting is variable; building is fixed, and pays off only past a certain volume.', 'الاستئجار تكلفة متغيرة، والبناء ثابتة لا تُجدي إلا بعد حجم معين.'),
          L('Leave out what was spent; put in the costs of leaving.', 'أخرج ما أُنفق، وأدخل تكاليف الخروج.'),
        ]),
      ],
    }),
    section({
      id: 'cost-stops',
      lessons: ['cost-stops'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Berlin, Emirates and Dropbox', 'برلين والإمارات وDropbox'),
      title: L('Costs in action: Berlin, Emirates and Dropbox', 'التكاليف في الواقع: برلين والإمارات وDropbox'),
      standfirst: L('An airport nine years late, a fleet with no passengers, and a company that stopped renting its cloud.', 'مطار تأخر تسع سنوات، وأسطول بلا ركاب، وشركة توقفت عن استئجار سحابتها.'),
      blocks: [
        objectives([
          L('How sunk costs and the cost of waiting apply to Berlin’s airport', 'كيف تنطبق التكاليف الغارقة وتكلفة الانتظار على مطار برلين'),
          L('Why Emirates flew passenger planes with cargo only', 'لماذا شغّلت طيران الإمارات طائرات الركاب للبضائع وحدها'),
          L('When building beat renting for Dropbox', 'متى تفوّق البناء على الاستئجار عند Dropbox'),
          L('The questions all three units leave you with', 'الأسئلة التي تتركها لك الوحدات الثلاث'),
        ]),
        html(L(
          `<h3>Germany: Berlin’s airport, nine years late</h3><p>Construction of Berlin’s new airport (BER) began in September 2006. Officials expected it to cost about €2 billion and to open on 30 October 2011. The opening was then moved to 3 June 2012, and in May 2012 it was cancelled a few weeks before the date, mainly because of the fire protection system. After that the opening was postponed six more times because of planning errors, construction defects and technical problems.</p><p>By 2012 most of the money originally set aside had been spent. In September 2012 the federal government and the states of Berlin and Brandenburg decided to put in a further €1.2 billion, raising the budget to €4.3 billion. The airport finally opened on 31 October 2020, and building its first phase cost about €5.9 billion according to the operator, roughly three times the first estimate.</p><p>Should the project have been stopped in 2012? Many people get this wrong in both directions. The billions spent by 2012 were sunk, so they justified neither carrying on nor stopping. The right question was: from today, is paying the extra to finish the airport better than the alternatives? The alternatives were giving up the airport while Berlin still needed one, or starting again somewhere else. With the building already standing, finishing was probably the cheaper choice from then on, even though the whole project had become a scandal.</p><p>And each new estimate reopens the same question. The €1.2 billion was not the end of the story; costs reached about €5.9 billion. Each time the remaining cost rises, it has to be compared again with the alternatives, not with what has been spent. Nor should you forget <strong>the cost of waiting</strong>. Every month of delay had a price: maintaining and guarding an empty airport, running the two old airports, and revenue that never came. In 2018 the airport’s chief put it at about €9–10 million a month, and older estimates gave higher figures. Those are future costs that speed can avoid, so they enter the decision, unlike the money already spent.</p>`,
          `<h3>ألمانيا: مطار برلين الذي تأخر تسع سنوات</h3><p>بدأ بناء مطار برلين الجديد (BER) في سبتمبر 2006. كان المسؤولون يتوقعون تكلفة تقارب 2 مليار يورو وافتتاحًا في 30 أكتوبر 2011. ثم أُجّل الافتتاح إلى 3 يونيو 2012، وفي مايو 2012 أُلغي قبل موعده بأسابيع قليلة، أساسًا بسبب نظام الحماية من الحرائق. وبعدها تأجل الافتتاح ست مرات بسبب أخطاء في التخطيط وعيوب في البناء ومشكلات تقنية.</p><p>بحلول 2012 كانت الأموال المخصصة أصلًا قد أُنفقت في معظمها. وفي سبتمبر 2012 قررت الحكومة الاتحادية وولايتا برلين وبراندنبورغ ضخّ 1.2 مليار يورو إضافية، فارتفع الإطار المالي إلى 4.3 مليار. افتُتح المطار أخيرًا في 31 أكتوبر 2020، وبلغت تكلفة بناء مرحلته الأولى نحو 5.9 مليار يورو حسب الشركة المشغلة، أي نحو ثلاثة أضعاف التقدير الأول.</p><p>هل كان يجب إيقاف المشروع في 2012؟ هنا يخطئ كثيرون في الاتجاهين. المليارات التي أُنفقت حتى 2012 غارقة، فلا تبرر الاستمرار ولا تبرر التوقف. السؤال الصحيح كان: من اليوم، هل دفع المبلغ الإضافي لإكمال المطار أفضل من البدائل؟ والبدائل كانت التخلي عن المطار مع بقاء حاجة برلين إليه، أو البدء من الصفر في مكان آخر. وبما أن المبنى كان قائمًا، فالإكمال كان على الأرجح الخيار الأرخص من الآن، رغم أن المشروع كله صار فضيحة.</p><p>وكل تقدير جديد يعيد السؤال نفسه. لم تكن الـ 1.2 مليار نهاية القصة، فقد وصلت التكلفة إلى نحو 5.9 مليار. وكلما ارتفع ما بقي من التكلفة، يجب أن يُقارن من جديد بالبدائل، لا بما أُنفق. ولا تنسَ <strong>تكلفة الانتظار</strong>. كل شهر تأخير كان له ثمن: صيانة مطار فارغ وحراسته، وتشغيل المطارين القديمين، وإيرادات لم تأتِ. قدّرها مدير المطار في 2018 بنحو 9 إلى 10 ملايين يورو شهريًا، وذكرت تقديرات أقدم أرقامًا أعلى. هذه تكاليف قادمة يمكن تجنبها بالإسراع، فهي تدخل في القرار، على عكس المال الذي أُنفق.</p>`,
        )),
        exercise('ecco-q010'),
        html(L(
          `<h3>The Arab world: Emirates when the passengers stopped</h3><p>In March 2020 passenger flights stopped around the world; Emirates suspended passenger flights from 25 March. A whole fleet of giant aircraft had no passengers, but its payments, maintenance and many salaries stayed the same. Before the pandemic about two-thirds of Emirates’ cargo travelled in the holds of passenger planes. With those planes grounded, a large amount of cargo space vanished from the market, while demand to move medicines, medical equipment and goods remained.</p><p>So the airline decided to use passenger planes for cargo only. On 16 March 2020 the first such flight left Dubai for Kuwait with about 34 tonnes of goods and not one passenger. It then removed the economy seats from a number of Boeing 777s to turn them into “mini-freighters”. Within a year it had flown more than 27,800 cargo flights on passenger aircraft.</p><p>Why fly a plane that does not cover all its costs? This is the shutdown rule. Payments, basic maintenance and many salaries are fixed in the short run: the airline pays them whether the plane flies or not. So the question for each flight is not “does it cover all costs?” but “does its revenue cover the extra costs of flying: fuel, crew hours, landing and handling fees?” If yes, flying reduces the loss. And why was revenue enough? The disappearance of passenger-plane cargo space worldwide pushed freight rates up, high enough to fly passenger planes with goods alone, even though they carry less than dedicated freighters.</p>`,
          `<h3>العالم العربي: طيران الإمارات حين توقف الركاب</h3><p>في مارس 2020 توقفت رحلات الركاب حول العالم، وعلّقت طيران الإمارات رحلات الركاب ابتداءً من 25 مارس. أسطول كامل من الطائرات العملاقة صار بلا ركاب، لكن أقساطه وتكاليف صيانته وكثير من رواتبه بقيت كما هي. وقبل الجائحة كان نحو ثلثي شحنات الإمارات يُنقل في عنابر طائرات الركاب. توقفت هذه الطائرات، فاختفت مساحة شحن كبيرة من السوق، بينما بقي الطلب على نقل الأدوية والمعدات الطبية والبضائع.</p><p>فقررت الشركة استخدام طائرات الركاب للشحن فقط. في 16 مارس 2020 طارت أول رحلة من هذا النوع، من دبي إلى الكويت بنحو 34 طنًا من البضائع ودون أي راكب. ثم أزالت المقاعد من الدرجة السياحية في عدد من طائرات Boeing 777 لتحويلها إلى «طائرات شحن صغيرة». وخلال عام واحد شغّلت أكثر من 27,800 رحلة شحن على طائرات ركاب.</p><p>لماذا تطير طائرة لا تغطي كل تكاليفها؟ هذه قاعدة الإغلاق. الأقساط والصيانة الأساسية وكثير من الرواتب تكاليف ثابتة على المدى القصير، تدفعها الشركة سواء طارت الطائرة أم لم تطر. لذلك السؤال لكل رحلة ليس «هل تغطي كل التكاليف؟» بل «هل يغطي إيرادها التكاليف الإضافية للطيران: الوقود، وساعات الطاقم، ورسوم الهبوط والمناولة؟». إن كانت الإجابة نعم، فالطيران يقلل الخسارة. ولماذا كان الإيراد كافيًا؟ لأن اختفاء مساحة الشحن في طائرات الركاب حول العالم رفع أسعار الشحن بما يكفي لتشغيل طائرات ركاب بالبضائع وحدها، رغم أنها تحمل أقل من طائرات الشحن المتخصصة.</p>`,
        )),
        exercise('ecco-q011'),
        html(L(
          `<h3>Tech: Dropbox builds instead of renting</h3><p>From its start Dropbox stored its users’ files on Amazon Web Services servers, paying for what it used. That let it, as a start-up, grow without building its own infrastructure. But once it had hundreds of millions of users, it decided to build its own storage system in data centres it leased and ran itself. It began the move in 2015 and moved about 90% of user data.</p><p>Its stock-market filing revealed the numbers. In 2016 what it paid the outside provider fell by about $92.5 million, against $53 million of costs for its own centres: a saving of $39.5 million. In 2017 it saved a further $35.1 million, $74.6 million over two years. This is build-or-buy and economies of scale together: renting is a variable cost that suits a small company, but it includes the provider’s profit margin. When volume is huge and steady, the fixed cost of building is spread over vast amounts of data, and the cost per unit falls.</p><p>But don’t copy it in a hurry. Analysts see Dropbox as an exception, because storage is its core service and its volume and demand are stable. For a smaller company, or one with uneven demand, the cloud may stay cheaper. And Dropbox did not leave the cloud entirely: it still uses AWS in some regions.</p><h3>What we learned on the journey</h3>`,
          `<h3>التكنولوجيا: Dropbox تبني بدل أن تستأجر</h3><p>منذ تأسيسها كانت Dropbox تخزن ملفات مستخدميها على خوادم Amazon Web Services، وتدفع حسب الاستخدام، وهذا ما سمح لها، كشركة ناشئة، بأن تنمو دون أن تبني بنيتها التحتية بنفسها. لكن حين صار لديها مئات الملايين من المستخدمين، قررت أن تبني نظام تخزين خاصًا بها في مراكز بيانات تستأجرها وتديرها بنفسها. بدأت النقل في 2015، ونقلت نحو 90% من بيانات المستخدمين.</p><p>كشفت وثيقة طرحها في البورصة الأرقام. في 2016 انخفض ما تدفعه لمزود الخدمة الخارجي بنحو 92.5 مليون دولار، مقابل 53 مليونًا تكاليف مراكزها الخاصة، فكان التوفير 39.5 مليونًا. وفي 2017 وفّرت 35.1 مليونًا إضافية، أي 74.6 مليونًا خلال عامين. هذا هو البناء أو الشراء مع وفورات الحجم معًا: الاستئجار تكلفة متغيرة تناسب الشركة الصغيرة، لكنه يتضمن هامش ربح المزود. وحين يصبح الحجم ضخمًا ومنتظمًا، تتوزع تكلفة البناء الثابتة على كميات هائلة من البيانات، فتنخفض تكلفة الوحدة.</p><p>لكن لا تقلّدها بسرعة. يرى محللون أن Dropbox حالة استثنائية لأن خدمتها الأساسية هي التخزين نفسه، ولأن حجمها وطلبها مستقران. شركة أصغر، أو طلبها متقلب، قد تبقى الخدمة السحابية أرخص لها. ولم تترك Dropbox السحابة كليًا: ما زالت تستخدم AWS في بعض المناطق.</p><h3>ماذا تعلمنا من الرحلة؟</h3>`,
        )),
        table(
          [L('Stop', 'المحطة'), L('The decision', 'القرار'), L('The cost that mattered', 'التكلفة المهمة'), L('The rule', 'القاعدة')],
          [
            [L('Concorde', 'الكونكورد'), L('Keep funding it', 'الاستمرار في التمويل'), L('What was spent versus the cost of leaving', 'ما أُنفق مقابل تكلفة الخروج'), L('The past stays out; exit costs go in', 'الماضي لا يدخل القرار، وتكلفة الخروج تدخله')],
            [L('Berlin airport', 'مطار برلين'), L('Finish it despite costs tripling', 'إكمال المطار رغم تضاعف التكلفة'), L('The remaining cost, and the cost of waiting', 'المتبقي، وتكلفة الانتظار'), L('Compare what is left with the airport’s value from now', 'قارن ما بقي بقيمة المطار من الآن')],
            [L('Emirates', 'طيران الإمارات'), L('Fly passenger planes with cargo', 'تشغيل طائرات الركاب للشحن'), L('Fixed versus variable', 'الثابتة مقابل المتغيرة'), L('Keep going while revenue covers variable costs', 'استمر ما دام الإيراد يغطي المتغيرة')],
            [L('Dropbox', 'Dropbox'), L('Build data centres instead of AWS', 'بناء مراكز بيانات بدل AWS'), L('A large fixed cost versus a variable one', 'ثابتة كبيرة مقابل متغيرة'), L('Building is cheaper only past a certain volume', 'البناء أرخص بعد حجم معين فقط')],
          ],
        ),
        exercise('ecco-q012'),
        html(L(
          `<h3>Five questions before you carry on or stop, build or buy</h3><ol><li><strong>What have I spent that I cannot get back?</strong> Take it out of the calculation.</li><li><strong>Which costs can still be avoided from now?</strong> Including the costs of leaving and of waiting.</li><li><strong>Does revenue cover at least the variable costs?</strong> And will it cover total costs in the long run?</li><li><strong>What is the opportunity cost?</strong> Where else could my time and money have gone?</li><li><strong>At what volume does building become cheaper than buying?</strong> And am I sure I will reach it?</li></ol><h3>The closing of the three units</h3><p>The three units give you a fixed set of questions to ask before any business decision:</p><ul><li><strong>What is the evidence?</strong> Do we know that this caused that, or do we only see them happen together? (Unit 1)</li><li><strong>What is the market, and what moves supply and demand in it?</strong> How much do customers change if the price changes? (Unit 2)</li><li><strong>Which costs does the decision really change?</strong> And what alternative are we giving up? (Unit 3)</li></ul><p>To go deeper, for free: the lecture notes and worked problems of MIT OpenCourseWare 15.010 (units 2 and 3), the first lectures of MIT OCW 14.03 on causality and the minimum wage (unit 1), and Marginal Revolution University’s short videos on supply and demand, elasticity and costs. Next, in Book 2: consumer behaviour and demand, why people buy what they buy, and how firms measure what customers are willing to pay.</p>`,
          `<h3>خمسة أسئلة قبل أن تستمر أو تتوقف، تبني أو تشتري</h3><ol><li><strong>ما الذي أنفقته ولا يمكن استرجاعه؟</strong> أخرجه من الحساب.</li><li><strong>ما التكاليف التي يمكن تجنبها من الآن؟</strong> بما فيها تكاليف الخروج والانتظار.</li><li><strong>هل يغطي الإيراد التكاليف المتغيرة على الأقل؟</strong> وهل سيغطي التكاليف الكلية على المدى الطويل؟</li><li><strong>ما تكلفة الفرصة البديلة؟</strong> أين كان يمكن أن يذهب وقتي ومالي؟</li><li><strong>عند أي حجم يصبح البناء أرخص من الشراء؟</strong> وهل أنا متأكد أنني سأصل إليه؟</li></ol><h3>خاتمة الوحدات الثلاث</h3><p>تعطيك الوحدات الثلاث أسئلة ثابتة تطرحها قبل أي قرار تجاري:</p><ul><li><strong>ما الدليل؟</strong> هل نعرف أن هذا سبب ذاك، أم نرى فقط أنهما يحدثان معًا؟ (الوحدة 1)</li><li><strong>ما السوق، وما الذي يحرك العرض والطلب فيه؟</strong> وكم يتغير العملاء إذا تغير السعر؟ (الوحدة 2)</li><li><strong>ما التكاليف التي يغيرها القرار فعلًا؟</strong> وما البديل الذي نتنازل عنه؟ (الوحدة 3)</li></ul><p>للتعمق مجانًا: مذكرات المحاضرات والمسائل المحلولة في MIT OpenCourseWare 15.010 (للوحدتين 2 و3)، والمحاضرات الأولى في MIT OCW 14.03 حول السببية والحد الأدنى للأجور (للوحدة 1)، وفيديوهات Marginal Revolution University القصيرة بالإنجليزية عن العرض والطلب والمرونة والتكاليف. وفي الكتاب الثاني: سلوك المستهلك والطلب، لماذا يشتري الناس ما يشترونه، وكيف تقيس الشركات استعداد العملاء للدفع.</p>`,
        )),
        takeaways([
          L('Berlin: compare the remaining cost and the cost of waiting with the airport’s value, not with what was spent.', 'برلين: قارن التكلفة المتبقية وتكلفة الانتظار بقيمة المطار، لا بما أُنفق.'),
          L('Emirates: a flight that covers its variable costs reduces the loss.', 'الإمارات: الرحلة التي تغطي تكاليفها المتغيرة تقلل الخسارة.'),
          L('Dropbox: building beat renting only at a huge, steady volume.', 'Dropbox: تفوّق البناء على الاستئجار فقط عند حجم ضخم ومستقر.'),
          L('Before any decision ask: what is the evidence, what is the market, which costs really change?', 'قبل أي قرار اسأل: ما الدليل، وما السوق، وأي التكاليف تتغير فعلًا؟'),
        ]),
      ],
    }),
  ],
  questions,
}
