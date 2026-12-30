export type Language = 'fr' | 'en' | 'ar'
export type Filter = 'all' | 'web' | 'seo' | 'automation'
type ProjectCopy = {
  discipline: string
  summary: string
  contributions: string[]
  alt: string
}
export type Project = {
  id: 'tiranstyle' | 's4u' | 'tekafrika' | 'passevent' | 'une'
  name: string
  url: string
  source?: string
  example?: { url: string; label: Record<Language, string> }
  categories: Exclude<Filter, 'all'>[]
  tools: string[]
  text: Record<Language, ProjectCopy>
}

export const projects: Project[] = [
  {
    id: 'tiranstyle', name: 'TiranStyle', url: 'https://tiranstyle.net/',
    categories: ['web','seo'], tools: ['React', 'Laravel', 'MySQL', 'JSON-LD'],
    text: {
      fr: {
        discipline: 'Développement full-stack',
        summary: 'Une boutique de mode en trois langues avec un catalogue filtrable et un espace de gestion des commandes.',
        contributions: [
          'Création de la boutique en français, arabe et anglais avec React et Laravel.',
          'Développement du catalogue filtrable, des fiches produits et de l’espace de gestion des commandes.',
          'Ajout d’un sitemap XML et de données structurées JSON-LD pour faciliter l’indexation des produits.',
          'Tests automatisés de l’inscription, du passage de commande et du dépôt d’avis.',
        ],
        alt: 'Page d’accueil de TiranStyle et accès à la collection de vêtements.',
      },
      en: {
        discipline: 'Full-stack development',
        summary: 'A fashion store in three languages with product filters and an order management dashboard.',
        contributions: [
          'Built the storefront in French, Arabic and English with React and Laravel.',
          'Developed catalog filters, product pages and an order management area.',
          'Added an XML sitemap and JSON-LD structured data to help search engines index products.',
          'Wrote automated tests for account registration, checkout and product reviews.',
        ],
        alt: 'TiranStyle homepage with a link to the clothing collection.',
      },
      ar: {
        discipline: 'تطوير الويب المتكامل',
        summary: 'متجر أزياء بثلاث لغات يضمّ فلاتر لاختيار المنتجات ولوحة لإدارة الطلبات.',
        contributions: [
          'إنشاء المتجر بالعربية والفرنسية والإنجليزية باستخدام React وLaravel.',
          'تطوير فلاتر المنتجات وصفحات التفاصيل ولوحة إدارة الطلبات.',
          'إضافة خريطة موقع XML وبيانات منظّمة بصيغة JSON-LD لتسهيل فهرسة المنتجات.',
          'كتابة اختبارات آلية لإنشاء الحسابات وإتمام الطلبات وإضافة التقييمات.',
        ],
        alt: 'الصفحة الرئيسية لمتجر TiranStyle مع رابط لتصفح تشكيلة الملابس.',
      },
    },
  },
  {
    id: 's4u', name: 'S4U.ma', url: 'https://s4u.ma/',
    example: {
      url: 'https://s4u.ma/agence-evenementielle-maroc/',
      label: { fr: 'Voir la page événementielle', en: 'See the events page', ar: 'زيارة صفحة الفعاليات' },
    },
    categories: ['web','seo'], tools: ['WordPress', 'Elementor', 'Google Search Console', 'PageSpeed Insights'],
    text: {
      fr: {
        discipline: 'SEO & performance web',
        summary: 'Optimisation du référencement et du temps de chargement des pages de services de S4U.',
        contributions: [
          'Développement et maintenance des pages sous WordPress avec Elementor.',
          'Révision des titres, des métadescriptions et du maillage interne. Suivi des requêtes et de l’indexation dans Google Search Console.',
          'Analyse des ralentissements sur mobile et ordinateur, puis désactivation de l’extension WordPress en cause.',
        ],
        alt: 'Page de S4U consacrée à l’organisation et à la production d’événements professionnels.',
      },
      en: {
        discipline: 'SEO & web performance',
        summary: 'Search visibility and page speed improvements for the service pages on S4U’s website.',
        contributions: [
          'Development and maintenance of WordPress pages using Elementor.',
          'Page title, meta description and internal link improvements, with query and indexing checks in Google Search Console.',
          'Mobile and desktop performance analysis to identify and disable the WordPress plugin slowing down the site.',
        ],
        alt: 'S4U service page for corporate event planning and production.',
      },
      ar: {
        discipline: 'تحسين الظهور في البحث وأداء الموقع',
        summary: 'تحسين ظهور صفحات خدمات S4U في نتائج البحث وتسريع تحميلها على الهاتف والحاسوب.',
        contributions: [
          'تطوير صفحات الموقع وصيانتها باستخدام ووردبريس وElementor.',
          'مراجعة عناوين الصفحات وأوصافها وروابطها الداخلية، ومتابعة عبارات البحث والفهرسة عبر Google Search Console.',
          'تحليل أسباب بطء التحميل على الهاتف والحاسوب وتحديد إضافة ووردبريس المسبّبة للمشكلة وتعطيلها.',
        ],
        alt: 'صفحة خدمات تنظيم وإنتاج الفعاليات المهنية على موقع S4U.',
      },
    },
  },
  {
    id: 'tekafrika', name: 'TekAfrika.tv', url: 'https://tekafrika.tv/',
    example: {
      url: 'https://tekafrika.tv/events/',
      label: { fr: 'Voir l’agenda', en: 'See the event calendar', ar: 'زيارة أجندة الفعاليات' },
    },
    categories: ['web','automation'], tools: ['WordPress', 'PHP', 'Elementor', 'Polylang'],
    text: {
      fr: {
        discipline: 'Automatisation éditoriale',
        summary: 'Un agenda tech qui distingue automatiquement les événements à venir des événements passés.',
        contributions: [
          'Création d’un filtre PHP dans Elementor pour classer les événements selon leur date de début.',
          'Séparation des partenariats média et des événements à couvrir dans les listes de l’agenda.',
          'Publication d’articles en français et en arabe avec une mise en page adaptée au sens de lecture.',
        ],
        alt: 'Agenda de TekAfrika avec les filtres par catégorie et par continent et les événements à venir.',
      },
      en: {
        discipline: 'Editorial automation',
        summary: 'A technology calendar that automatically separates upcoming events from past ones.',
        contributions: [
          'A custom PHP filter in Elementor sorts events by start date.',
          'Separate calendar listings distinguish media partnerships from events selected for coverage.',
          'Article publishing in Arabic and French with layouts adapted to each reading direction.',
        ],
        alt: 'TekAfrika event calendar with category and continent filters and upcoming events.',
      },
      ar: {
        discipline: 'أتمتة النشر',
        summary: 'أجندة تقنية تفصل تلقائياً بين الفعاليات القادمة والفعاليات السابقة.',
        contributions: [
          'برمجة فلتر بلغة PHP داخل Elementor لتصنيف الفعاليات حسب تاريخ بدايتها.',
          'فصل الشراكات الإعلامية عن الفعاليات المخصّصة للتغطية في قوائم الأجندة.',
          'نشر المقالات بالعربية والفرنسية وتنسيق الصفحات حسب اتجاه القراءة في كل لغة.',
        ],
        alt: 'أجندة TekAfrika مع خيارات التصفية حسب الفئة والقارة وقائمة الفعاليات القادمة.',
      },
    },
  },
  {
    id: 'passevent', name: 'PassEvent', url: 'https://passevent.ma/',
    categories: ['web','automation'], tools: ['WordPress', 'QR Code'],
    text: {
      fr: {
        discipline: 'Automatisation événementielle',
        summary: 'Après inscription, le participant reçoit un QR code par e-mail. À l’accueil, un scan sur smartphone déclenche l’impression du badge.',
        contributions: [
          'Création du site WordPress et du formulaire d’inscription accessible depuis la page de l’événement.',
          'Configuration des extensions WordPress pour envoyer le QR code par e-mail dès la validation du formulaire.',
          'Création d’une page de scan sur smartphone qui déclenche automatiquement l’impression du badge.',
        ],
        alt: 'Page d’accueil de PassEvent et accès aux événements.',
      },
      en: {
        discipline: 'Event automation',
        summary: 'Attendees receive a QR code by email after registration. At check-in, a smartphone scan triggers badge printing.',
        contributions: [
          'Built the WordPress site, the registration form and the button that leads to it.',
          'Configured WordPress plugins to email each attendee a QR code automatically after registration.',
          'Set up a mobile scanning page and configured badge printing to start as soon as the code is scanned.',
        ],
        alt: 'PassEvent homepage with a link to explore events.',
      },
      ar: {
        discipline: 'أتمتة تسجيل الحضور',
        summary: 'يتلقى المشارك رمز QR بالبريد الإلكتروني بعد التسجيل. وعند الوصول، يكفي مسح الرمز بالهاتف لتُطبع شارة الحضور تلقائياً.',
        contributions: [
          'إنشاء موقع ووردبريس واستمارة التسجيل وزر الوصول إليها.',
          'إعداد إضافات ووردبريس لإرسال رسالة إلكترونية تتضمّن رمز QR تلقائياً بعد كل تسجيل.',
          'إنشاء صفحة لمسح الرمز عبر الهاتف وضبط الطباعة التلقائية لشارة الحضور فور قراءة الرمز.',
        ],
        alt: 'الصفحة الرئيسية لمنصة PassEvent مع رابط لاستكشاف الفعاليات.',
      },
    },
  },
  {
    id: 'une', name: 'UNE.ma', url: 'https://une.ma/',
    example: {
      url: 'https://une.ma/shop/',
      label: { fr: 'Voir le catalogue', en: 'Browse the catalog', ar: 'تصفّح المنتجات' },
    },
    categories: ['seo'], tools: ['WordPress', 'WooCommerce', 'SEO'],
    text: {
      fr: {
        discipline: 'Gestion e-commerce & SEO',
        summary: 'Ajout de matériel informatique au catalogue WooCommerce, suivi des demandes clients et optimisation du site.',
        contributions: [
          'Ajout de produits et renseignement de leurs fiches dans le catalogue WooCommerce.',
          'Réponses aux questions des clients sur les produits et la boutique.',
          'Optimisation du référencement naturel et des performances du site.',
        ],
        alt: 'Boutique de matériel informatique UNE.ma et sélection de produits.',
      },
      en: {
        discipline: 'E-commerce operations & SEO',
        summary: 'Catalog management, customer support and site optimization for a WooCommerce store selling IT equipment.',
        contributions: [
          'Added products and filled in their details in the WooCommerce catalog.',
          'Answered customer questions about products and the store.',
          'Worked on organic search visibility and website performance.',
        ],
        alt: 'UNE.ma computer hardware store and product selection.',
      },
      ar: {
        discipline: 'إدارة المتجر وتحسين الظهور في البحث',
        summary: 'إدارة منتجات متجر WooCommerce المتخصص في معدات الحاسوب، والرد على العملاء وتحسين أداء المتجر.',
        contributions: [
          'إضافة المنتجات وإدخال بياناتها في كتالوج WooCommerce.',
          'الرد على استفسارات العملاء حول المنتجات والمتجر.',
          'تحسين ظهور الموقع في نتائج البحث والعمل على تسريع تحميله.',
        ],
        alt: 'متجر UNE.ma لمعدات الحاسوب ومجموعة من المنتجات المعروضة.',
      },
    },
  },
]
