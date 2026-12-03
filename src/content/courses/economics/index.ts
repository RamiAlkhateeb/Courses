import type { Course } from '../../courses'
import { L } from '../../helpers'

// Longer stand-alone lessons read as one page, with quick checks inline (`format: 'reading'`), like Digital Marketing.
// Each unit follows one question through a real story, the key ideas, and stops in Germany, the Arab world and a tech
// company. Written from the owner's book "Economics for Decision Makers, Book 1".
export const economics: Course = {
  id: 'economics',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Economics for Decision Makers', 'الاقتصاد لصنّاع القرار'),
  description: L(
    'The economics companies use to decide: what caused a result, who pays when a price changes, and which costs matter. Real stories from Germany, the Arab world and tech.',
    'الاقتصاد الذي تستخدمه الشركات لتقرر: ما الذي سبّب النتيجة، ومن يدفع حين يتغير السعر، وأي التكاليف تهم. قصص حقيقية من ألمانيا والعالم العربي والتكنولوجيا.',
  ),
  audience: L(
    'Engineers and employees who want the language of management, without studying economics at university.',
    'للمهندسين والموظفين الذين يريدون فهم لغة الإدارة دون دراسة الاقتصاد أكاديميًا.',
  ),
  notice: L(
    'Built on the structure of MIT OpenCourseWare 15.010 and 14.03 (CC BY-NC-SA 4.0); the text is written fresh. Numbers marked as illustrations are simplified.',
    'مبني على بنية مقرري MIT OpenCourseWare رقم 15.010 و14.03 (CC BY-NC-SA 4.0)، والشرح مكتوب من جديد. الأرقام الموسومة بأنها توضيحية مبسطة.',
  ),
  groups: [
    {
      label: L('Cause and effect', 'السبب والنتيجة'),
      items: [{ id: 'causality', title: L('How do we know a decision caused the result?', 'كيف نعرف أن قرارًا ما هو سبب النتيجة؟') }],
    },
    {
      label: L('Markets and prices', 'الأسواق والأسعار'),
      items: [{ id: 'prices', title: L('When the price changes, who pays?', 'حين يتغير السعر، من يدفع الثمن؟') }],
    },
    {
      label: L('Costs and decisions', 'التكاليف والقرارات'),
      items: [{ id: 'costs', title: L('Which costs matter when you decide?', 'أي التكاليف تهم حين تتخذ قرارًا؟') }],
    },
  ],
  loaders: {
    causality: () => import('./causality').then((m) => m.causality),
    prices: () => import('./prices').then((m) => m.prices),
    costs: () => import('./costs').then((m) => m.costs),
  },
}
