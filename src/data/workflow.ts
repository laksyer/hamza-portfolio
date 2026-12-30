import { text, type JourneyText } from '../i18n/journey.ts'

export const methodPillars = {
  web: text('Développement Web', 'Web Development', 'تطوير الويب'),
  seo: text('SEO & Performance', 'SEO & Performance', 'تحسين محركات البحث والأداء'),
  automation: text('Automatisation & IA', 'Automation & AI', 'الأتمتة والذكاء الاصطناعي'),
}
export type MethodPillar = keyof typeof methodPillars
export type MethodIcon = 'search' | 'network' | 'design' | 'code' | 'chart' | 'workflow' | 'shield' | 'rocket'
export interface MethodStep {
  id: string
  icon: MethodIcon
  pillars: MethodPillar[]
  title: JourneyText
  description: JourneyText
  goal: JourneyText
  actions: JourneyText[]
  tools: string[]
  deliverables: JourneyText[]
}

// A working method, not claims about completed projects or business results.
// Tool choices and deliverables are deliberately presented as project-dependent.
export const methodSteps: MethodStep[] = [
  {
    id: 'discovery', icon: 'search', pillars: ['web', 'seo', 'automation'],
    title: text('Analyse & compréhension', 'Discovery & understanding', 'التحليل والفهم'),
    description: text('Comprendre les besoins, analyser l’existant et définir les objectifs.', 'Understand the needs, review the existing situation and define the objectives.', 'فهم الاحتياجات وتحليل الوضع الحالي وتحديد الأهداف.'),
    goal: text('Aligner le projet sur un besoin concret et un périmètre clair.', 'Align the project with a concrete need and a clear scope.', 'ربط المشروع بحاجة فعلية ونطاق واضح.'),
    actions: [
      text('Clarifier les publics, les contraintes et les priorités.', 'Clarify the audiences, constraints and priorities.', 'تحديد الفئات المستهدفة والقيود والأولويات.'),
      text('Examiner les parcours, le contenu, la visibilité et les tâches répétitives.', 'Review user journeys, content, search visibility and repetitive tasks.', 'مراجعة مسارات المستخدم والمحتوى والظهور في البحث والمهام المتكررة.'),
    ],
    tools: ['Google Search Console', 'Google Analytics 4', 'Lighthouse'],
    deliverables: [text('Note de cadrage', 'Project brief', 'وثيقة تحديد نطاق المشروع'), text('Audit initial et priorités', 'Initial audit and priorities', 'تدقيق أولي وأولويات')],
  },
  {
    id: 'architecture', icon: 'network', pillars: ['web', 'seo', 'automation'],
    title: text('Stratégie & architecture', 'Strategy & architecture', 'الاستراتيجية والهندسة'),
    description: text('Choisir les technologies, structurer les données et planifier les fonctionnalités.', 'Choose the technologies, structure the data and plan the features.', 'اختيار التقنيات وتنظيم البيانات والتخطيط للوظائف.'),
    goal: text('Construire une base cohérente, maintenable et adaptée au projet.', 'Establish a coherent, maintainable foundation suited to the project.', 'بناء أساس متناسق وقابل للصيانة وملائم للمشروع.'),
    actions: [
      text('Définir l’arborescence, les modèles de données et les échanges entre services.', 'Define the site structure, data models and exchanges between services.', 'تحديد بنية الموقع ونماذج البيانات وتبادل المعلومات بين الخدمات.'),
      text('Prioriser les fonctionnalités et choisir les outils selon les contraintes.', 'Prioritise features and choose tools according to the constraints.', 'ترتيب الوظائف حسب الأولوية واختيار الأدوات وفق القيود.'),
    ],
    tools: ['Figma', 'MySQL', 'GitHub'],
    deliverables: [text('Architecture fonctionnelle', 'Functional architecture', 'هندسة وظيفية'), text('Modèle de données et feuille de route', 'Data model and roadmap', 'نموذج بيانات وخارطة طريق')],
  },
  {
    id: 'design', icon: 'design', pillars: ['web'],
    title: text('Conception UI/UX', 'UI/UX design', 'تصميم واجهة وتجربة المستخدم'),
    description: text('Concevoir des interfaces intuitives, accessibles et responsive.', 'Design intuitive, accessible and responsive interfaces.', 'تصميم واجهات بديهية ومتجاوبة ويسهل الوصول إليها.'),
    goal: text('Rendre les parcours compréhensibles et les interactions fluides sur chaque écran.', 'Make journeys understandable and interactions smooth on every screen.', 'جعل المسارات واضحة والتفاعلات سلسة على مختلف الشاشات.'),
    actions: [
      text('Organiser les contenus, dessiner les écrans et les états d’interaction.', 'Organise the content and design screens and interaction states.', 'تنظيم المحتوى وتصميم الشاشات وحالات التفاعل.'),
      text('Prévoir le clavier, les contrastes et les adaptations mobiles.', 'Plan for keyboard use, contrast and mobile layouts.', 'مراعاة التنقل بلوحة المفاتيح والتباين وتخطيطات الهاتف.'),
    ],
    tools: ['Figma'],
    deliverables: [text('Wireframes et maquettes', 'Wireframes and mockups', 'هياكل أولية ونماذج تصميم'), text('Prototype interactif', 'Interactive prototype', 'نموذج تفاعلي')],
  },
  {
    id: 'development', icon: 'code', pillars: ['web'],
    title: text('Développement & intégration', 'Development & integration', 'التطوير والتكامل'),
    description: text('Développer les interfaces, les API, les bases de données et intégrer les fonctionnalités.', 'Build interfaces, APIs and databases, and integrate the features.', 'تطوير الواجهات وواجهات البرمجة وقواعد البيانات ودمج الوظائف.'),
    goal: text('Transformer la conception en une solution fonctionnelle et maintenable.', 'Turn the design into a functional, maintainable solution.', 'تحويل التصميم إلى حل عملي وقابل للصيانة.'),
    actions: [
      text('Créer des composants réutilisables et relier les données aux interfaces.', 'Build reusable components and connect data to the interfaces.', 'إنشاء مكونات قابلة لإعادة الاستخدام وربط البيانات بالواجهات.'),
      text('Intégrer les services nécessaires et documenter les choix techniques.', 'Integrate the required services and document technical choices.', 'دمج الخدمات اللازمة وتوثيق الخيارات التقنية.'),
    ],
    tools: ['React', 'TypeScript', 'Laravel', 'MySQL', 'WordPress', 'Git'],
    deliverables: [text('Fonctionnalités intégrées', 'Integrated features', 'وظائف مدمجة'), text('Code structuré et documentation', 'Structured code and documentation', 'كود منظّم ووثائق تقنية')],
  },
  {
    id: 'optimization', icon: 'chart', pillars: ['seo'],
    title: text('SEO & Performance', 'SEO & Performance', 'تحسين محركات البحث والأداء'),
    description: text('Optimiser le référencement, l’indexation, les performances et l’expérience utilisateur.', 'Optimise search visibility, indexing, performance and the user experience.', 'تحسين الظهور في محركات البحث والفهرسة والأداء وتجربة المستخدم.'),
    goal: text('Faciliter la découverte des contenus et réduire les freins à la navigation.', 'Make content easier to discover and remove navigation friction.', 'تسهيل اكتشاف المحتوى وإزالة عوائق التصفح.'),
    actions: [
      text('Vérifier les métadonnées, la structure des pages et les règles d’indexation.', 'Review metadata, page structure and indexing rules.', 'مراجعة البيانات الوصفية وبنية الصفحات وقواعد الفهرسة.'),
      text('Mesurer le chargement et optimiser les images, le code et la mise en cache.', 'Measure loading performance and optimise images, code and caching.', 'قياس سرعة التحميل وتحسين الصور والكود والتخزين المؤقت.'),
    ],
    tools: ['Google Search Console', 'PageSpeed Insights', 'Lighthouse', 'Google Analytics 4'],
    deliverables: [text('Audit SEO et performance', 'SEO and performance audit', 'تدقيق تحسين البحث والأداء'), text('Plan d’optimisation priorisé', 'Prioritised optimisation plan', 'خطة تحسين مرتّبة حسب الأولوية')],
  },
  {
    id: 'automation', icon: 'workflow', pillars: ['automation'],
    title: text('Automatisation & IA', 'Automation & AI', 'الأتمتة والذكاء الاصطناعي'),
    description: text('Identifier les tâches répétitives, automatiser les processus et intégrer des solutions intelligentes lorsque cela est pertinent.', 'Identify repetitive tasks, automate processes and integrate intelligent solutions where relevant.', 'تحديد المهام المتكررة وأتمتة العمليات ودمج الحلول الذكية عندما يكون ذلك مناسبًا.'),
    goal: text('Simplifier les opérations tout en conservant le contrôle des données et des décisions.', 'Simplify operations while retaining control over data and decisions.', 'تبسيط العمليات مع الحفاظ على التحكم في البيانات والقرارات.'),
    actions: [
      text('Définir les déclencheurs, les actions, les erreurs possibles et les validations humaines.', 'Define triggers, actions, possible failures and human approval points.', 'تحديد المحفزات والإجراءات والأخطاء المحتملة ونقاط المراجعة البشرية.'),
      text('Tester les échanges API et évaluer l’intérêt d’une assistance IA selon le besoin.', 'Test API exchanges and assess whether AI assistance suits the need.', 'اختبار تبادل البيانات عبر واجهات البرمجة وتقييم ملاءمة المساعدة بالذكاء الاصطناعي.'),
    ],
    tools: ['n8n', 'Make', 'Microsoft Power Automate', 'Postman'],
    deliverables: [text('Workflow documenté', 'Documented workflow', 'سير عمل موثّق'), text('Scénarios de test et règles de contrôle', 'Test scenarios and control rules', 'سيناريوهات اختبار وقواعد تحكم')],
  },
  {
    id: 'testing', icon: 'shield', pillars: ['web', 'seo', 'automation'],
    title: text('Tests & sécurité', 'Testing & security', 'الاختبارات والأمان'),
    description: text('Vérifier la fiabilité, la compatibilité, la sécurité et les parcours utilisateurs.', 'Check reliability, compatibility, security and user journeys.', 'التحقق من الموثوقية والتوافق والأمان ومسارات المستخدم.'),
    goal: text('Valider les parcours essentiels et corriger les points bloquants avant la mise en ligne.', 'Validate essential journeys and resolve blocking issues before launch.', 'التحقق من المسارات الأساسية ومعالجة المشكلات المانعة قبل الإطلاق.'),
    actions: [
      text('Tester les formulaires, les API, les droits d’accès et les cas d’erreur.', 'Test forms, APIs, access permissions and error cases.', 'اختبار النماذج وواجهات البرمجة والصلاحيات وحالات الخطأ.'),
      text('Vérifier les écrans, les navigateurs, l’accessibilité et les dépendances.', 'Check screen sizes, browsers, accessibility and dependencies.', 'التحقق من أحجام الشاشات والمتصفحات وإمكانية الوصول والاعتماديات.'),
    ],
    tools: ['Postman', 'Lighthouse', 'GitHub'],
    deliverables: [text('Rapport de tests', 'Test report', 'تقرير اختبارات'), text('Corrections et liste de vérification', 'Fixes and verification checklist', 'إصلاحات وقائمة تحقق')],
  },
  {
    id: 'deployment', icon: 'rocket', pillars: ['web', 'seo', 'automation'],
    title: text('Déploiement & évolution', 'Deployment & evolution', 'النشر والتطوير المستمر'),
    description: text('Mettre en production, suivre les résultats et améliorer continuellement la solution.', 'Launch, monitor results and continuously improve the solution.', 'الإطلاق ومتابعة النتائج وتحسين الحل باستمرار.'),
    goal: text('Assurer une mise en ligne maîtrisée et organiser les prochaines améliorations.', 'Ensure a controlled launch and plan the next improvements.', 'ضمان إطلاق منظّم والتخطيط للتحسينات المقبلة.'),
    actions: [
      text('Préparer l’hébergement, les sauvegardes et les vérifications après déploiement.', 'Prepare hosting, backups and post-deployment checks.', 'إعداد الاستضافة والنسخ الاحتياطية والتحقق بعد النشر.'),
      text('Observer les usages et les performances pour alimenter un nouveau cycle d’analyse.', 'Observe usage and performance to inform a new discovery cycle.', 'مراقبة الاستخدام والأداء لتغذية دورة تحليل جديدة.'),
    ],
    tools: ['Hostinger', 'Git', 'Google Search Console', 'Google Analytics 4'],
    deliverables: [text('Plan de mise en production', 'Release plan', 'خطة إطلاق'), text('Suivi et liste d’améliorations', 'Monitoring and improvement backlog', 'متابعة وقائمة تحسينات')],
  },
]
