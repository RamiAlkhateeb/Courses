import type { Course } from '../../courses'
import { L } from '../../helpers'

// Longer stand-alone lessons read as one page, with quick checks inline (`format: 'reading'`), and the app's tracking:
// the path, streaks, reviews, badges and certificates.
export const digitalMarketing: Course = {
  id: 'digital-marketing',
  category: 'business',
  audiences: ['entrepreneurs', 'professionals'],
  format: 'reading',
  title: L('Digital Marketing', 'التسويق الرقمي'),
  description: L(
    'Why some products win when they go digital and others do not: the digital and analog features, dominance through efficiency and democracy, resistance through physicality and protection, real cases, and a plan for a small business.',
    'لماذا تنجح بعض المنتجات حين تتحول رقميًا ولا تنجح أخرى: الميزات الرقمية والتناظرية، والهيمنة عبر الكفاءة والديمقراطية، والمقاومة عبر الطابع المادي والحماية، وحالات حقيقية، وخطة لمشروع صغير.',
  ),
  audience: L(
    'Business owners, marketers and students who want to understand digital marketing beyond the tools, in plain language.',
    'لأصحاب المشاريع والمسوّقين والطلاب الذين يريدون فهم التسويق الرقمي أبعد من الأدوات، بلغة بسيطة.',
  ),
  groups: [
    {
      label: L('Foundations', 'الأساسيات'),
      items: [{ id: 'revolution', title: L('The digital marketing revolution', 'ثورة التسويق الرقمي') }],
    },
    {
      label: L('Digital dominance', 'الهيمنة الرقمية'),
      items: [
        { id: 'efficiency', title: L('Dominance through efficiency', 'الهيمنة عبر الكفاءة') },
        { id: 'democracy', title: L('Dominance through democracy', 'الهيمنة عبر الديمقراطية') },
      ],
    },
    {
      label: L('Analog resistance', 'المقاومة التناظرية'),
      items: [
        { id: 'physicality', title: L('Resistance through physicality', 'المقاومة عبر الطابع المادي') },
        { id: 'protection', title: L('Resistance through protection', 'المقاومة عبر الحماية') },
      ],
    },
    {
      label: L('Putting it to work', 'من الفكرة إلى التطبيق'),
      items: [{ id: 'practice', title: L('Digital marketing in practice', 'التسويق الرقمي في الواقع') }],
    },
  ],
  loaders: {
    revolution: () => import('./revolution').then((m) => m.revolution),
    efficiency: () => import('./efficiency').then((m) => m.efficiency),
    democracy: () => import('./democracy').then((m) => m.democracy),
    physicality: () => import('./physicality').then((m) => m.physicality),
    protection: () => import('./protection').then((m) => m.protection),
    practice: () => import('./practice').then((m) => m.inPractice),
  },
}
