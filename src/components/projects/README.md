# Projets et études de cas

## Sources éditables

- `src/data/projects.ts` : informations, contributions et liens existants.
- `src/data/projectCaseStudies.ts` : contexte, démarche, usage de chaque technologie et périmètre réalisé, en FR/EN/AR.
- `src/i18n/projectCaseStudies.ts` : libellés des études de cas et des simulations.
- `images.ts` : une seule `coverImage` par projet, utilisée par la carte et la fenêtre de détails ; les anciennes captures sont dans `gallery`.
- `images/homepage-captures.json` : provenance et dimensions des captures d’accueil réelles.

Les galeries conservent les fichiers fournis sans les modifier. Les couvertures restent en 1920 × 1080. Les données éditoriales restent séparées des imports d’images pour préserver la génération SEO côté Node.

## Démonstrations

`DemoShell` partage les contrôles, la lecture facultative, les transitions et la prise en compte immédiate de la réduction des animations.

- `BadgeJourney` : inscription, message, QR illustratif, scan simulé et aperçu du badge. Les champs sont des éléments de présentation ; il n’y a ni formulaire de collecte ni API d’envoi, de caméra ou d’impression.
- `EventJourney` : quatre événements explicitement fictifs, filtrés par date de début et catégorie. La règle de comparaison est pédagogique ; ce n’est pas une copie du code PHP privé. Une date identique à la référence est incluse dans les événements à venir.

Les simulations sont des interfaces HTML/SVG identifiées comme telles, pas des captures d’écran du produit réel. Le sélecteur global FR/EN reste inchangé ; AR est disponible dans les données et via la propriété `locale` du composant.

## Captures privées complémentaires, facultatives

Les dix captures existantes suffisent à la version intégrée. Aucun accès administrateur n’a été utilisé. Pour ajouter ensuite des preuves visuelles des interfaces privées, fournir uniquement les vues suivantes, avec les informations personnelles et confidentielles masquées :

| Projet | Vue complémentaire |
| --- | --- |
| TiranStyle | Espace de gestion des commandes et fiche produit dans l’administration ; masquer clients, adresses et références de commandes. |
| S4U | Écran Search Console d’indexation et rapport PageSpeed correspondant à la page étudiée ; préciser la date et le contexte avant toute comparaison de résultats. |
| TekAfrika | Configuration de la requête Elementor et extrait du filtre PHP date/catégorie réellement utilisé ; masquer clés, chemins privés et accès. |
| PassEvent | E-mail de confirmation anonymisé, interface réelle de scan et aperçu réel du badge ; masquer nom, adresse et QR utilisable. |
| UNE | Fiche produit dans WooCommerce montrant les champs renseignés ; masquer données clients et informations commerciales internes. |

Ces éléments ne bloquent pas les études de cas actuelles. Les légendes distinguent les anciennes captures réelles des simulations.
