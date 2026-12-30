import type { Language, Project } from './projects'

export type Localized = Record<Language, string>
type TechnologyUse = { name: string; where: Localized; how: Localized; why: Localized }
type CaseStudy = {
  context: Localized
  approach: Localized
  delivery: Localized
  technologies: TechnologyUse[]
  galleryCaption: Localized
}
const l = (fr: string, en: string, ar: string): Localized => ({ fr, en, ar })

// Based on the supplied project descriptions. No inferred metrics, plugin names,
// database schemas or private interfaces are presented as implementation facts.
export const caseStudies: Record<Project['id'], CaseStudy> = {
  tiranstyle: {
    context: l(
      'TiranStyle est une boutique de mode destinée à être consultée en français, en arabe et en anglais. Le parcours relie la découverte du catalogue, la consultation des produits et le passage de commande, avec un espace de gestion côté administration.',
      'TiranStyle is a fashion store available in French, Arabic and English. The journey connects catalog discovery, product details and checkout, with a separate order management area for administration.',
      'TiranStyle متجر أزياء متاح بالفرنسية والعربية والإنجليزية. يربط مسار الاستخدام بين تصفّح الكتالوج وتفاصيل المنتجات وإتمام الطلب، مع مساحة لإدارة الطلبات.'),
    approach: l(
      'Le travail associe une interface React à un back-end Laravel. Les filtres rendent le catalogue plus facile à parcourir, tandis que les tests automatisés couvrent l’inscription, la commande et le dépôt d’avis. Le référencement est également traité à travers un sitemap XML et des données structurées.',
      'The work combines a React interface with a Laravel back end. Filters make the catalog easier to navigate, while automated tests cover registration, checkout and product reviews. An XML sitemap and structured data also address product discoverability.',
      'يجمع العمل بين واجهة React وخلفية Laravel. تسهّل الفلاتر تصفّح المنتجات، وتغطي الاختبارات الآلية إنشاء الحساب وإتمام الطلب وإضافة التقييمات. وتدعم خريطة XML والبيانات المنظّمة اكتشاف المنتجات في محركات البحث.'),
    delivery: l(
      'Le périmètre réalisé réunit une boutique multilingue, un catalogue filtrable, des fiches produits et la gestion des commandes. Les tests fonctionnels ciblent les actions importantes du parcours d’achat, de l’inscription au dépôt d’avis.',
      'The delivered scope brings together a multilingual storefront, catalog filters, product pages and order management. Functional tests target key shopping actions, from registration to product reviews.',
      'يشمل نطاق العمل متجرًا متعدد اللغات وفلاتر للكتالوج وصفحات للمنتجات وإدارة الطلبات. تستهدف الاختبارات الوظائف الأساسية للشراء، من إنشاء الحساب إلى إضافة التقييمات.'),
    galleryCaption: l('Vue d’accueil antérieure fournie avec le projet.', 'Earlier homepage capture supplied with the project.', 'لقطة سابقة للصفحة الرئيسية مرفقة بالمشروع.'),
    technologies: [
      { name: 'React',
        where: l('Interface de la boutique.', 'Storefront interface.', 'واجهة المتجر.'),
        how: l('Construction du catalogue filtrable et des vues produit dans les trois langues.', 'Builds the filterable catalog and product views across the three languages.', 'بناء كتالوج قابل للتصفية وواجهات المنتجات باللغات الثلاث.'),
        why: l('Organiser les interactions de navigation et la présentation des produits dans une interface cohérente.', 'Keeps browsing interactions and product presentation consistent.', 'تنظيم التصفح وعرض المنتجات ضمن واجهة متناسقة.') },
      { name: 'Laravel',
        where: l('Back-end et gestion des commandes.', 'Back end and order management.', 'الخلفية وإدارة الطلبات.'),
        how: l('Prise en charge de la logique serveur de la boutique et de son espace de gestion.', 'Supports the store’s server-side logic and management area.', 'معالجة منطق المتجر على الخادم ومساحة إدارته.'),
        why: l('Séparer le traitement métier de l’affichage et centraliser les opérations de la boutique.', 'Separates business processing from presentation and centralizes store operations.', 'فصل منطق الأعمال عن العرض وتجميع عمليات المتجر.') },
      { name: 'MySQL',
        where: l('Couche de données de la boutique.', 'Store data layer.', 'طبقة بيانات المتجر.'),
        how: l('Base relationnelle associée au back-end pour la persistance des données e-commerce.', 'The relational database used alongside the back end for persistent e-commerce data.', 'قاعدة علائقية مرتبطة بالخلفية لحفظ بيانات التجارة الإلكترونية.'),
        why: l('Conserver les informations au-delà d’une session de navigation, au lieu de dépendre de l’état de l’interface.', 'Keeps information beyond a browsing session rather than relying on interface state.', 'الاحتفاظ بالمعلومات بعد انتهاء التصفح بدل الاعتماد على حالة الواجهة.') },
      { name: 'JSON-LD · XML',
        where: l('Référencement des pages et produits.', 'Page and product discoverability.', 'اكتشاف الصفحات والمنتجات.'),
        how: l('Ajout de données structurées JSON-LD et d’un sitemap XML.', 'Adds JSON-LD structured data and an XML sitemap.', 'إضافة بيانات منظّمة بصيغة JSON-LD وخريطة موقع XML.'),
        why: l('Aider les moteurs à découvrir les URL et à interpréter les informations produit, sans garantir de classement.', 'Helps search engines discover URLs and interpret product information without guaranteeing rankings.', 'مساعدة محركات البحث على اكتشاف الروابط وفهم المنتجات دون ضمان ترتيب معيّن.') },
    ],
  },
  s4u: {
    context: l(
      'S4U présente des services technologiques et événementiels. Mon intervention porte sur les pages WordPress, leur visibilité dans les moteurs de recherche et leur performance, notamment sur mobile.',
      'S4U presents technology and event services. My contribution focuses on its WordPress pages, search visibility and performance, including on mobile.',
      'تقدّم S4U خدمات تقنية وخدمات للفعاليات. تركز مساهمتي على صفحات ووردبريس وظهورها في البحث وأدائها، بما في ذلك الهاتف.'),
    approach: l(
      'Les pages ont été développées et maintenues avec Elementor. Le travail SEO porte sur les titres, les métadescriptions et les liens internes. L’analyse des ralentissements sur mobile et ordinateur a permis d’identifier puis de désactiver l’extension WordPress en cause.',
      'Pages were developed and maintained with Elementor. SEO work covers titles, meta descriptions and internal links. Mobile and desktop performance analysis identified the WordPress plugin responsible for slowdowns, which was then disabled.',
      'تم تطوير الصفحات وصيانتها باستخدام Elementor. شمل عمل SEO العناوين والأوصاف والروابط الداخلية. وأتاح تحليل البطء على الهاتف والحاسوب تحديد إضافة ووردبريس المسبّبة للمشكلة وتعطيلها.'),
    delivery: l(
      'Mon intervention associe le développement de pages de services, la maintenance et l’optimisation du site existant. La page événementielle présentée dans la galerie situe ce travail dans le parcours public de S4U.',
      'My contribution combines service page development, maintenance and optimization of the existing site. The events page shown in the gallery places this work within S4U’s public visitor journey.',
      'تجمع مساهمتي بين تطوير صفحات الخدمات والصيانة وتحسين الموقع الحالي. توضّح صفحة الفعاليات في المعرض موضع هذا العمل ضمن تجربة زائر S4U.'),
    galleryCaption: l('Page interne : agence événementielle au Maroc.', 'Internal page: event services in Morocco.', 'صفحة داخلية: خدمات تنظيم الفعاليات في المغرب.'),
    technologies: [
      { name: 'WordPress',
        where: l('Pages de services et maintenance.', 'Service pages and maintenance.', 'صفحات الخدمات والصيانة.'),
        how: l('Gestion des contenus et intervention sur l’extension identifiée comme source de ralentissement.', 'Manages content and allows intervention on the plugin identified as causing slowdowns.', 'إدارة المحتوى ومعالجة الإضافة المحددة كمصدر للبطء.'),
        why: l('Faire évoluer le contenu existant tout en maîtrisant le comportement des extensions.', 'Updates existing content while keeping plugin behavior under control.', 'تطوير المحتوى الحالي مع متابعة سلوك الإضافات.') },
      { name: 'Elementor',
        where: l('Mise en page des services.', 'Service page layouts.', 'تنسيق صفحات الخدمات.'),
        how: l('Développement et ajustement des sections des pages WordPress.', 'Develops and adjusts sections within WordPress pages.', 'تطوير أقسام صفحات ووردبريس وتعديلها.'),
        why: l('Structurer les informations et rendre les pages maintenables dans l’éditeur existant.', 'Structures information and keeps pages maintainable in the existing editor.', 'تنظيم المعلومات وتسهيل صيانة الصفحات في المحرّر الحالي.') },
      { name: 'Google Search Console',
        where: l('Suivi du référencement naturel.', 'Organic search monitoring.', 'متابعة الظهور في البحث.'),
        how: l('Consultation des requêtes et de l’état d’indexation en complément du travail sur les métadonnées.', 'Reviews search queries and indexing alongside metadata improvements.', 'مراجعة عبارات البحث والفهرسة إلى جانب تحسين بيانات الصفحات.'),
        why: l('Relier les modifications SEO à ce que Google découvre et affiche réellement.', 'Connects SEO work with what Google actually discovers and displays.', 'ربط تحسينات SEO بما يكتشفه Google ويعرضه فعليًا.') },
      { name: 'PageSpeed Insights',
        where: l('Diagnostic mobile et ordinateur.', 'Mobile and desktop diagnostics.', 'تشخيص الأداء على الهاتف والحاسوب.'),
        how: l('Analyse des problèmes de chargement pour orienter l’investigation des ralentissements.', 'Analyzes loading issues to guide the slowdown investigation.', 'تحليل مشاكل التحميل لتوجيه البحث عن أسباب البطء.'),
        why: l('Prioriser une cause concrète de lenteur avant de modifier la configuration du site.', 'Prioritizes a concrete cause of slow loading before changing the site configuration.', 'تحديد سبب ملموس لبطء التحميل قبل تعديل إعدادات الموقع.') },
    ],
  },
  tekafrika: {
    context: l(
      'TekAfrika.tv est une plateforme média technologique multilingue avec un agenda événementiel. Mon travail concerne le classement de cet agenda et la publication de contenus en français et en arabe, sans attribution du développement intégral de la plateforme.',
      'TekAfrika.tv is a multilingual technology media platform with an event calendar. My work concerns calendar classification and French and Arabic publishing, not development of the entire platform.',
      'TekAfrika.tv منصة إعلام تقني متعددة اللغات تضم أجندة فعاليات. يخص عملي تصنيف الأجندة ونشر المحتوى بالفرنسية والعربية، وليس تطوير المنصة بالكامل.'),
    approach: l(
      'Un filtre PHP intégré aux requêtes Elementor utilise la date de début pour distinguer les événements à venir des événements passés. Les listes séparent également les partenariats média des événements à couvrir. Cela évite de reclasser manuellement chaque événement au fil du temps.',
      'A PHP filter integrated into Elementor queries uses start dates to distinguish upcoming events from past ones. Listings also separate media partnerships from events selected for coverage. This avoids manually reclassifying every event as time passes.',
      'يستخدم فلتر PHP مدمج في استعلامات Elementor تاريخ البداية للفصل بين الفعاليات القادمة والسابقة. وتفصل القوائم أيضًا بين الشراكات الإعلامية وفعاليات التغطية، لتجنب إعادة التصنيف اليدوي مع مرور الوقت.'),
    delivery: l(
      'L’agenda affiche des listes adaptées à la date et au type de contenu. La démonstration ci-dessous rend cette logique manipulable avec des événements fictifs ; la galerie montre la véritable page publique de l’agenda.',
      'The calendar displays lists adapted to dates and content types. The demonstration below makes that logic interactive using fictional events; the gallery shows the real public calendar page.',
      'تعرض الأجندة قوائم بحسب التاريخ ونوع المحتوى. يتيح العرض أدناه تجربة المنطق بفعاليات افتراضية، بينما يعرض المعرض لقطة حقيقية لصفحة الأجندة العامة.'),
    galleryCaption: l('Page interne : agenda public, filtres et événements à venir.', 'Internal page: public calendar, filters and upcoming events.', 'صفحة داخلية: الأجندة العامة والفلاتر والفعاليات القادمة.'),
    technologies: [
      { name: 'WordPress',
        where: l('Publication des articles et événements.', 'Article and event publishing.', 'نشر المقالات والفعاليات.'),
        how: l('Gestion du contenu éditorial et des informations utilisées dans les listes de l’agenda.', 'Manages editorial content and the information used in calendar listings.', 'إدارة المحتوى التحريري والمعلومات المستخدمة في قوائم الأجندة.'),
        why: l('Centraliser les contenus dans l’outil de publication déjà utilisé par la plateforme.', 'Keeps content in the publishing tool already used by the platform.', 'تجميع المحتوى في أداة النشر المستخدمة أصلًا بالمنصة.') },
      { name: 'PHP',
        where: l('Filtrage des requêtes événementielles.', 'Event query filtering.', 'تصفية استعلامات الفعاليات.'),
        how: l('Personnalisation du filtre selon la date de début et la catégorie des événements.', 'Customizes filtering by event start date and category.', 'تخصيص التصفية حسب تاريخ البداية وفئة الفعالية.'),
        why: l('Automatiser la sélection des événements pertinents plutôt que corriger les listes à la main.', 'Automates selection of relevant events rather than editing lists manually.', 'أتمتة اختيار الفعاليات المناسبة بدل تصحيح القوائم يدويًا.') },
      { name: 'Elementor',
        where: l('Présentation des listes et des articles.', 'Calendar and article presentation.', 'عرض القوائم والمقالات.'),
        how: l('Intégration des requêtes personnalisées dans les listes affichées et adaptation des mises en page.', 'Connects custom queries to displayed lists and adapts page layouts.', 'ربط الاستعلامات المخصصة بالقوائم المعروضة وتكييف تنسيق الصفحات.'),
        why: l('Faire correspondre la présentation visible à la sélection effectuée côté serveur.', 'Aligns the visible presentation with server-side content selection.', 'مطابقة العرض المرئي مع اختيار المحتوى على الخادم.') },
      { name: 'Polylang',
        where: l('Contenus français et arabes.', 'French and Arabic content.', 'المحتوى الفرنسي والعربي.'),
        how: l('Organisation des versions linguistiques dans WordPress, avec une mise en page adaptée au sens de lecture.', 'Organizes language versions in WordPress, alongside layouts adapted to reading direction.', 'تنظيم النسخ اللغوية في ووردبريس مع تنسيق ملائم لاتجاه القراءة.'),
        why: l('Maintenir une navigation cohérente entre les contenus des deux langues.', 'Maintains consistent navigation between content in both languages.', 'الحفاظ على تنقّل متناسق بين محتويات اللغتين.') },
    ],
  },
  passevent: {
    context: l(
      'PassEvent relie l’inscription en ligne à l’accueil d’un participant sur place. Le parcours va du formulaire au QR code reçu par e-mail, puis du scan sur smartphone à l’impression du badge.',
      'PassEvent connects online registration to on-site check-in. The journey runs from a form to an emailed QR code, then from a smartphone scan to badge printing.',
      'يربط PassEvent التسجيل عبر الإنترنت باستقبال المشارك في الفعالية. يبدأ المسار باستمارة ثم رمز QR عبر البريد، وينتهي بمسحه بالهاتف وطباعة الشارة.'),
    approach: l(
      'J’ai créé le site WordPress et l’accès au formulaire depuis la page de l’événement. La configuration des extensions relie la validation du formulaire à l’envoi du QR code. Une page de scan sur smartphone déclenche ensuite l’impression, afin de poursuivre le parcours sans nouvelle saisie à l’accueil.',
      'I built the WordPress site and access to the form from the event page. Plugin configuration connects form validation to QR email delivery. A smartphone scanning page then triggers printing, continuing the journey without re-entering details at check-in.',
      'أنشأت موقع ووردبريس والوصول إلى الاستمارة من صفحة الفعالية. تربط إعدادات الإضافات تأكيد الاستمارة بإرسال رمز QR. ثم تبدأ صفحة المسح بالهاتف الطباعة دون إعادة إدخال المعلومات عند الاستقبال.'),
    delivery: l(
      'Les quatre captures documentent une contribution réelle, de la page d’inscription à l’aperçu du badge avant impression. La fiche du portfolio présente ces éléments et n’exécute aucune inscription, aucun envoi d’e-mail, aucun scan ni aucune impression.',
      'The four screenshots document a real contribution, from the registration page to the badge preview before printing. The portfolio presents this work without submitting registrations, sending emails, scanning codes or printing badges.',
      'توثّق اللقطات الأربع مساهمة فعلية تبدأ من صفحة التسجيل وتنتهي بمعاينة الشارة قبل الطباعة. تعرض صفحة الأعمال هذه المساهمة دون إرسال تسجيل أو بريد أو مسح رمز أو بدء طباعة.'),
    galleryCaption: l('Vue d’accueil antérieure fournie avec le projet ; le parcours interactif est présenté séparément.', 'Earlier homepage capture supplied with the project; the interactive journey is shown separately.', 'لقطة سابقة للصفحة الرئيسية مرفقة بالمشروع؛ يُعرض المسار التفاعلي بشكل منفصل.'),
    technologies: [
      { name: 'WordPress',
        where: l('Site, page événementielle et inscription.', 'Website, event page and registration.', 'الموقع وصفحة الفعالية والتسجيل.'),
        how: l('Création des pages et du parcours d’accès au formulaire d’inscription.', 'Builds the pages and the path to the registration form.', 'إنشاء الصفحات ومسار الوصول إلى استمارة التسجيل.'),
        why: l('Rassembler la présentation de l’événement et le point d’entrée de l’inscription.', 'Brings event information and the registration entry point together.', 'جمع عرض الفعالية ونقطة بدء التسجيل في مكان واحد.') },
      { name: 'WordPress · Extensions',
        where: l('Liaison formulaire, e-mail et badge.', 'Form, email and badge connections.', 'الربط بين الاستمارة والبريد والشارة.'),
        how: l('Configuration de l’envoi automatique après validation et de l’impression déclenchée par le scan.', 'Configures automatic delivery after validation and printing triggered by a scan.', 'إعداد الإرسال التلقائي بعد التأكيد والطباعة التي يبدأها المسح.'),
        why: l('Enchaîner les étapes sans envoyer chaque message ni saisir chaque badge manuellement.', 'Connects the stages without manually sending each message or entering each badge.', 'ربط المراحل دون إرسال كل رسالة أو إدخال كل شارة يدويًا.') },
      { name: 'QR Code',
        where: l('E-mail du participant et accueil sur smartphone.', 'Attendee email and smartphone check-in.', 'بريد المشارك والاستقبال عبر الهاتف.'),
        how: l('Le code reçu dans le message est présenté puis scanné pour déclencher le badge.', 'The code received in the message is presented and scanned to trigger the badge.', 'يُقدَّم الرمز الوارد في الرسالة ويُمسح لبدء تجهيز الشارة.'),
        why: l('Faire le lien entre l’inscription et l’accueil sans demander de ressaisir les informations.', 'Links registration to check-in without asking for the information to be entered again.', 'ربط التسجيل بالاستقبال دون طلب إدخال المعلومات مجددًا.') },
    ],
  },
  une: {
    context: l(
      'UNE.ma est une boutique de matériel informatique. Mon intervention concerne l’exploitation du catalogue WooCommerce, les réponses aux questions clients et l’optimisation du référencement et des performances du site.',
      'UNE.ma is a computer hardware store. My contribution concerns WooCommerce catalog operations, responses to customer questions, and search and performance optimization.',
      'UNE.ma متجر لمعدات الحاسوب. تتعلق مساهمتي بإدارة كتالوج WooCommerce والرد على أسئلة العملاء وتحسين ظهور الموقع وأدائه.'),
    approach: l(
      'Le travail commence par l’ajout des produits et le renseignement de leurs fiches. Il se poursuit avec les demandes des clients sur les produits et la boutique, puis les interventions SEO et performance sur le site existant.',
      'The work starts with adding products and filling in their details. It continues with customer questions about products and the store, alongside SEO and performance work on the existing website.',
      'يبدأ العمل بإضافة المنتجات وإكمال بياناتها، ثم متابعة أسئلة العملاء حول المنتجات والمتجر، إلى جانب تحسين SEO والأداء في الموقع الحالي.'),
    delivery: l(
      'Ma contribution porte sur le fonctionnement quotidien de la boutique existante : enrichissement des fiches, suivi des demandes clients et optimisation du site. La capture du catalogue permet de situer les produits et leur organisation dans l’interface publique.',
      'My contribution focuses on the existing store’s day-to-day operations: product information, customer questions and site optimization. The catalog capture shows the products and their organization in the public interface.',
      'تركّز مساهمتي على العمل اليومي للمتجر الحالي: إثراء معلومات المنتجات ومتابعة أسئلة العملاء وتحسين الموقع. توضّح لقطة الكتالوج المنتجات وتنظيمها في الواجهة العامة.'),
    galleryCaption: l('Page interne : catalogue WooCommerce et navigation par produits.', 'Internal page: WooCommerce catalog and product navigation.', 'صفحة داخلية: كتالوج WooCommerce وتصفّح المنتجات.'),
    technologies: [
      { name: 'WordPress',
        where: l('Site e-commerce existant.', 'Existing e-commerce website.', 'موقع التجارة الإلكترونية الحالي.'),
        how: l('Utilisation de l’environnement de gestion du site pour intervenir sur les contenus et leur optimisation.', 'Uses the site management environment to work on content and optimization.', 'استخدام بيئة إدارة الموقع للعمل على المحتوى وتحسينه.'),
        why: l('Faire évoluer la boutique dans son environnement actuel, sans reconstruire la plateforme.', 'Improves the store in its current environment without rebuilding the platform.', 'تطوير المتجر ضمن بيئته الحالية دون إعادة بناء المنصة.') },
      { name: 'WooCommerce',
        where: l('Catalogue et fiches produits.', 'Catalog and product pages.', 'الكتالوج وصفحات المنتجات.'),
        how: l('Ajout de matériel informatique et renseignement des informations de chaque fiche.', 'Adds computer hardware and fills in each product’s information.', 'إضافة معدات الحاسوب وإكمال معلومات كل منتج.'),
        why: l('Permettre aux visiteurs de consulter les informations utiles avant de demander conseil ou de commander.', 'Lets visitors review useful information before asking for advice or placing an order.', 'تمكين الزائر من الاطلاع على المعلومات المفيدة قبل الاستفسار أو الطلب.') },
      { name: 'SEO · Performance',
        where: l('Visibilité et consultation de la boutique.', 'Store visibility and browsing.', 'ظهور المتجر وتصفّحه.'),
        how: l('Travail sur le référencement naturel et les performances en complément de la gestion des produits.', 'Works on organic search visibility and performance alongside catalog management.', 'تحسين الظهور الطبيعي في البحث والأداء إلى جانب إدارة المنتجات.'),
        why: l('Faciliter la découverte du catalogue dans les moteurs de recherche et sa consultation par les visiteurs.', 'Makes the catalog easier to discover in search engines and browse as a visitor.', 'تسهيل اكتشاف الكتالوج في محركات البحث وتصفّحه من طرف الزوار.') },
    ],
  },
}

// Deliberately fictional records for the isolated TekAfrika demonstration.
export const demoEvents = [
  { id: 'A', date: '2026-09-12', category: 'media' },
  { id: 'B', date: '2026-09-15', category: 'coverage' },
  { id: 'C', date: '2026-09-20', category: 'media' },
  { id: 'D', date: '2026-10-02', category: 'coverage' },
] as const
export const demoReferenceDate = '2026-09-15'
