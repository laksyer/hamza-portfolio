export type JourneyLocale = 'fr' | 'en' | 'ar'
export type JourneyText = Record<JourneyLocale, string>
export const text = (fr: string, en: string, ar: string): JourneyText => ({ fr, en, ar })

// These sections also accept Arabic without changing the global FR/EN selector.
export const journeyCopy = {
  fr: {
    education: 'Formation', academic: 'PARCOURS ACADÉMIQUE', educationIntro: 'Des fondations solides. Une curiosité qui avance.',
    current: 'En cours', domains: 'Domaines étudiés', cvTitle: 'Intitulé dans le CV',
    method: 'Ma méthode', methodLabel: 'DE LA RÉFLEXION À LA RÉALISATION', subtitle: 'De l’idée à l’impact.',
    intro: 'Une approche structurée qui combine développement web, stratégie SEO, performance et automatisation pour concevoir des solutions digitales fiables, évolutives et adaptées aux besoins réels.',
    select: 'Explorez chaque étape pour découvrir mon approche.', steps: 'Les huit étapes de ma méthode',
    step: 'Étape', of: 'sur', goals: 'Objectif', actions: 'Actions clés', tools: 'Outils pertinents',
    toolsNote: 'À adapter aux besoins du projet.', deliverables: 'Livrables possibles',
    continuous: 'Observer. Apprendre. Améliorer.', loop: 'Revenir à l’analyse', back: 'Revenir au parcours',
    pillars: 'Trois piliers complémentaires',
  },
  en: {
    education: 'Education', academic: 'ACADEMIC JOURNEY', educationIntro: 'Strong foundations. A curiosity that keeps growing.',
    current: 'In progress', domains: 'Areas of study', cvTitle: 'Title listed in the CV',
    method: 'My workflow', methodLabel: 'FROM THINKING TO BUILDING', subtitle: 'From idea to impact.',
    intro: 'A structured approach combining web development, SEO strategy, performance and automation to build reliable, scalable digital solutions grounded in real needs.',
    select: 'Explore each step to discover my approach.', steps: 'The eight steps of my workflow',
    step: 'Step', of: 'of', goals: 'Objective', actions: 'Key actions', tools: 'Relevant tools',
    toolsNote: 'Selected to suit the needs of each project.', deliverables: 'Possible deliverables',
    continuous: 'Observe. Learn. Improve.', loop: 'Return to discovery', back: 'Back to the workflow',
    pillars: 'Three complementary pillars',
  },
  ar: {
    education: 'التكوين', academic: 'المسار الأكاديمي', educationIntro: 'أسس متينة وفضول يدفعني إلى التعلّم.',
    current: 'قيد الدراسة', domains: 'مجالات الدراسة', cvTitle: 'المسمّى الوارد في السيرة الذاتية',
    method: 'منهجيتي', methodLabel: 'من التفكير إلى التنفيذ', subtitle: 'من الفكرة إلى الأثر.',
    intro: 'نهج منظّم يجمع بين تطوير الويب واستراتيجية تحسين محركات البحث والأداء والأتمتة، لبناء حلول رقمية موثوقة وقابلة للتطوير وتستجيب للاحتياجات الفعلية.',
    select: 'استكشف كل مرحلة للتعرّف على منهجيتي.', steps: 'المراحل الثماني لمنهجيتي',
    step: 'المرحلة', of: 'من', goals: 'الهدف', actions: 'الإجراءات الأساسية', tools: 'أدوات مناسبة',
    toolsNote: 'تُختار حسب احتياجات المشروع.', deliverables: 'مخرجات محتملة',
    continuous: 'ملاحظة. تعلّم. تحسين.', loop: 'العودة إلى التحليل', back: 'العودة إلى المسار',
    pillars: 'ثلاثة مجالات متكاملة',
  },
} as const
