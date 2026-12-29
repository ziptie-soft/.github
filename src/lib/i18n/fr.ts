import { SINCE, YEARS, company } from '#lib/data/site.js';

import type { Messages } from './types.js';

const { name } = company;

export const fr: Messages = {
  meta: {
    title: `${name} — studio de développement logiciel`,
    description: `Studio indépendant de développement logiciel\u00a0: backend, applications web, outils pour développeurs et infrastructure rentable. Une expérience solide depuis ${SINCE}.`,
  },
  company: {
    tagline: 'Du logiciel qui tient la route.',
    description: `${name} est un studio indépendant d’ingénierie logicielle. Nous concevons, développons et remettons sur pied des systèmes backend, des applications web et des outils pour développeurs, et nous exploitons l’infrastructure de production qui les fait tourner, avec plus de dix ans d’expérience technique concrète derrière chaque mission.`,
    workMode: 'Travail à distance, basé en Europe',
    areaServed: 'Monde entier',
    founderJobTitle: 'Fondateur, ingénieur logiciel',
  },
  ui: {
    skipToContent: 'Aller au contenu',
    backToTop: 'retour en haut',
    primaryNav: 'Navigation principale',
    nav: {
      services: 'Services',
      expertise: 'Expertise',
      work: 'Réalisations',
      about: 'À propos',
      faq: 'FAQ',
    },
    startProject: 'Lancer un projet',
    language: 'Langue',
    breadcrumbs: 'Fil d’Ariane',
    home: 'Accueil',
    stack: 'Technologies',
    source: 'Code source',
    website: 'Site web',
    contentLicense: 'Contenu sous licence',
    trademarks:
      'Les logos et marques appartiennent à leurs propriétaires respectifs.',
  },
  hero: {
    eyebrow: 'Studio indépendant d’ingénierie logicielle',
    titleBefore: 'Nous résolvons des problèmes avec des logiciels qui ',
    titleEm: 'tiennent la route',
    titleAfter: '.',
    lead: `${name} conçoit, développe et remet sur pied des systèmes backend, des applications web et des outils pour développeurs, et les exploite sur une infrastructure optimisée en coût comme en performance. Plus de ${YEARS} ans d’ingénierie sur le terrain, des bibliothèques open source téléchargées des millions de fois et le réflexe de chercher la solution la plus simple qui fonctionne vraiment.`,
    ctaPrimary: 'Parlons de votre projet',
    ctaSecondary: 'Voir les réalisations',
    facts: {
      since: 'Développement logiciel depuis',
      downloadsValue: 'Millions',
      downloads: 'de téléchargements npm par mois',
      dependents: 'dépôts GitHub dépendent de notre code',
      projects: 'Projets open source',
    },
    usedByLabel: 'Notre code open source tourne au cœur de',
    usedByTitle: (pkg, via, downloads) =>
      `${pkg} dépend de ${via} (${downloads} téléchargements par mois)`,
  },
  clients: {
    label: 'Ils nous ont fait confiance',
    pause: 'Mettre en pause',
  },
  services: {
    index: 'Services',
    title: 'Ce que nous pouvons construire pour vous',
    lead: 'D’un service critique isolé à un produit complet, ou ce problème épineux que personne dans l’équipe n’a le temps de traiter.',
    items: [
      {
        id: 'ai',
        title: 'Accompagnement technique à l’ère de l’IA',
        summary:
          'L’IA peut vous proposer mille façons de résoudre un problème, et les essaiera volontiers toutes. Nous vous aidons à choisir la bonne voie, puis à la mettre en œuvre correctement.',
        points: [
          'Évaluer les options générées par l’IA face aux contraintes réelles',
          'Transformer des prototypes IA en code de production sûr et maintenable',
          'Mettre en place des agents de code IA, des garde-fous et des processus de revue',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps et infrastructure de production',
        summary:
          'Nous menons votre projet jusqu’à la mise en production\u00a0: infrastructure, déploiements et supervision, calibrés pour que vous ne payiez que ce dont vous avez besoin et que tout reste rapide sous une charge réelle.',
        points: [
          'Infrastructure de production définie en code, prête à monter en charge',
          'Optimisation des coûts\u00a0: ressources bien dimensionnées, aucune dépense inutile',
          'Performance, fiabilité et observabilité (Prometheus, Grafana)',
          'CI/CD, versions signées et sécurité de la chaîne d’approvisionnement',
        ],
      },
      {
        id: 'backend',
        title: 'Backend et API',
        summary:
          'Des services Node.js et TypeScript rapides, observables et bien testés, de la première API à la plateforme qui ne doit jamais tomber.',
        points: [
          'API REST et événementielles (Fastify, Kafka)',
          'Contrôle d’accès, authentification, multi-tenant',
          'Profilage des performances et optimisation mémoire',
        ],
      },
      {
        id: 'web',
        title: 'Applications web',
        summary:
          'Des applications web de qualité produit, rapides à charger et faciles à maintenir, y compris des applications local-first qui gardent les données des utilisateurs sur l’appareil.',
        points: [
          'Front-ends SvelteKit et TypeScript',
          'Déploiements statiques et en edge, un SEO bien fait',
          'Architecture respectueuse de la vie privée et utilisable hors ligne',
        ],
      },
      {
        id: 'tooling',
        title: 'Outils pour développeurs et applications natives',
        summary:
          'CLI, daemons et utilitaires de bureau en Rust et Swift, conçus pour la vitesse et pour s’intégrer aux habitudes de travail des développeurs.',
        points: [
          'CLI et daemons d’arrière-plan en Rust',
          'Intégrations Linux (KDE Plasma, Wayland) et macOS',
          'Outillage et automatisation pour agents de code IA',
        ],
      },
      {
        id: 'consulting',
        title: 'Architecture et conseil',
        summary:
          'Un regard senior extérieur\u00a0: revues d’architecture, audits de code et plan pragmatique pour remettre sur les rails un projet en difficulté.',
        points: [
          'Revues d’architecture et de code',
          'Modernisation de l’existant et migrations',
          'Mentorat concret pour les équipes techniques',
        ],
      },
    ],
  },
  approach: {
    index: 'Méthode',
    title: 'Le problème d’abord, la technologie ensuite',
    lead: 'Chaque mission commence par comprendre ce qui doit changer pour votre activité. Les outils viennent ensuite, pas l’inverse.',
    steps: [
      {
        title: 'Comprendre le problème',
        text: 'Partir de l’objectif métier et des contraintes, pas de la stack technique. Poser tôt les questions qui fâchent.',
      },
      {
        title: 'Concevoir la solution la plus simple qui fonctionne',
        text: 'Un plan court et explicite, avec des critères d’acceptation mesurables, et une liste claire de ce qui est hors périmètre.',
      },
      {
        title: 'Avancer par petites étapes vérifiables',
        text: 'Itérations courtes, tests automatisés et CI dès le premier jour\u00a0: les progrès sont visibles et les régressions détectées.',
      },
      {
        title: 'Livrer quelque chose qui vous appartient',
        text: 'Du code lisible, de la documentation et des pipelines que votre équipe peut faire tourner sans nous. Aucune dépendance envers nous.',
      },
    ],
  },
  expertise: {
    index: 'Expertise',
    title: 'Une large palette d’outils, utilisée avec discernement',
    lead: 'Une maîtrise approfondie de l’écosystème TypeScript et Node.js, une solide pratique de Rust, et une aisance qui va jusqu’au packaging, à la CI et à la supervision en production.',
    groups: [
      {
        title: 'Langages',
        items: [
          'TypeScript',
          'JavaScript / Node.js',
          'Rust',
          'Swift',
          'Python',
          'Shell',
        ],
      },
      {
        title: 'Backend et données',
        items: [
          'Fastify',
          'REST et OpenAPI',
          'Kafka',
          'PostgreSQL',
          'MongoDB',
          'Apache Pinot',
          'Redis',
          'RBAC',
        ],
      },
      {
        title: 'Front-end',
        items: [
          'Svelte et SvelteKit',
          'Vite',
          'Local-first / IndexedDB',
          'Accessibilité',
          'SEO technique',
        ],
      },
      {
        title: 'DevOps et infrastructure',
        items: [
          'GitHub Actions',
          'Docker',
          'Prometheus et Grafana',
          'Paquets Linux (deb, rpm)',
          'Signature OpenPGP',
          'GitHub Pages',
          'Infrastructure en tant que code',
          'Optimisation des coûts cloud',
          'Tests de charge et planification de capacité',
        ],
      },
      {
        title: 'Pratiques',
        items: [
          'Revues d’architecture et de conception',
          'Automatisation des tests',
          'Optimisation des performances',
          'Sécurité de la chaîne d’approvisionnement',
          'Maintenance open source',
        ],
      },
    ],
  },
  work: {
    index: 'Réalisations',
    title: 'De l’open source en production',
    lead: 'Le travail public est la meilleure référence\u00a0: des bibliothèques dont d’autres entreprises dépendent chaque jour, des produits et des outils nés de besoins bien réels. Les projets clients sont présentés sur demande.',
    more: 'Plus de projets open source',
    allRepos: 'Tous les dépôts sur GitHub →',
    details: 'Détails',
  },
  about: {
    index: 'À propos',
    title: 'Une expertise senior, sans la lourdeur',
    paragraphs: [
      `${name} est dirigé par Alex, ingénieur logiciel qui développe des logiciels de production depuis ${SINCE}. Cette expérience couvre plusieurs entreprises produit de tailles variées et toutes les couches de la stack\u00a0: backend, frontend, données et infrastructure.`,
      'Le fil conducteur, c’est la résolution de problèmes\u00a0: traquer la fuite mémoire que personne n’arrive à reproduire, rendre rapide une API lente, transformer un processus de release fragile en simple routine, ou livrer un nouveau produit à partir d’un dépôt vide.',
      `Travailler avec ${name}, c’est échanger directement avec l’ingénieur qui réalise le travail. Pas de chargé de compte, pas d’intermédiaires, et une trace écrite claire de chaque décision.`,
    ],
    principles: [
      {
        title: 'Pragmatique.',
        text: 'Juste ce qu’il faut d’ingénierie pour le problème.',
      },
      {
        title: 'Transparent.',
        text: 'Petits incréments, progrès visibles, estimations honnêtes.',
      },
      {
        title: 'Sécurisé par défaut.',
        text: 'Dépendances figées, moindre privilège, versions signées.',
      },
      {
        title: 'Pensé pour être transmis.',
        text: 'Documentation, tests et pipelines que votre équipe peut s’approprier.',
      },
    ],
  },
  faq: {
    index: 'FAQ',
    title: 'Questions fréquentes',
    items: [
      {
        q: `Que fait ${name}\u00a0?`,
        a: `${name} est un studio indépendant d’ingénierie logicielle. Nous développons et maintenons des services backend, des applications web et des outils pour développeurs, nous exploitons l’infrastructure de production qui les fait tourner, et nous aidons les équipes à démêler des problèmes techniques complexes.`,
      },
      {
        q: `Quelle expérience se cache derrière ${name}\u00a0?`,
        a: `Du développement logiciel professionnel depuis ${SINCE}, soit plus de ${YEARS} ans au sein de plusieurs entreprises produit, ainsi que des bibliothèques open source maintenues de longue date, comme fastify-metrics et node-object-hash, téléchargées des millions de fois par mois sur npm et utilisées par des projets tels que Gatsby, Plasmo, Netlify et Supabase.`,
      },
      {
        q: 'Avec quelles technologies travaillez-vous\u00a0?',
        a: 'Principalement TypeScript et Node.js (Fastify) pour le backend, Svelte et SvelteKit pour le web, Rust et Swift pour l’outillage et les applications natives, et GitHub Actions, Docker et Prometheus pour la livraison et l’exploitation.',
      },
      {
        q: 'Pouvez-vous aussi gérer l’infrastructure de mon projet\u00a0?',
        a: `Oui. En plus d’écrire le logiciel, ${name} met en place et exploite l’infrastructure de production qui le fait tourner\u00a0: environnements, CI/CD, déploiements, supervision et alertes. Nous la dimensionnons selon votre charge et votre budget réels, puis continuons d’ajuster coûts, performances et fiabilité à mesure que le projet grandit, pour que vous ne payiez pas de capacité inutilisée et n’ayez pas à éteindre des incendies.`,
      },
      {
        q: 'Pourquoi faire appel à des ingénieurs quand l’IA peut écrire le code\u00a0?',
        a: `L’IA peut générer des milliers de solutions possibles et les essayer toutes, mais elle ne sait pas laquelle convient à votre activité, à votre budget, à vos exigences de sécurité et à vos systèmes existants. ${name} utilise des outils d’IA au quotidien et y ajoute le discernement\u00a0: nous réduisons les options à la bonne voie, puis nous l’implémentons, la testons et la mettons en production pour qu’elle continue de fonctionner.`,
      },
      {
        q: 'Pouvez-vous intervenir sur une base de code existante\u00a0?',
        a: 'Oui. Une grande partie du travail consiste à rejoindre des projets en cours\u00a0: auditer le code, corriger les problèmes de performance ou de fiabilité, moderniser les parties héritées et laisser à l’équipe une feuille de route claire.',
      },
      {
        q: 'Comment démarre une collaboration\u00a0?',
        a: 'Par un court échange sur le problème à résoudre. Nous convenons ensuite du périmètre, d’un premier jalon et de la manière de mesurer le succès, puis nous avançons par petits incréments faciles à relire.',
      },
      {
        q: 'Travaillez-vous à distance\u00a0?',
        a: `Oui. ${name} travaille principalement à distance depuis l’Europe, avec des clients du monde entier.`,
      },
    ],
  },
  contact: {
    index: 'Contact',
    title: 'Un problème qui mérite d’être résolu\u00a0?',
    lead: 'Dites-nous ce que vous construisez ou ce qui vous freine. Vous recevrez la réponse d’un ingénieur, pas d’un tunnel de vente.',
    email: 'Écrivez-nous',
    github: 'Nous contacter sur GitHub',
    org: `${name} sur GitHub`,
  },
  project: {
    titleSuffix: 'projet open source',
    usedByTitle: 'Utilisé par',
    usedByLine: (pkg, downloads) =>
      `${pkg} · ${downloads} téléchargements par mois`,
    linksTitle: 'Liens',
    otherProjects: 'Autres projets',
    ctaTitle: 'Besoin d’un projet similaire\u00a0?',
    ctaText: `${name} conçoit et maintient ce type de logiciel pour ses clients. Parlez-nous de votre problème.`,
    ctaButton: 'Lancer un projet',
  },
  projects: {
    'node-object-hash': {
      description:
        'Hachage stable d’objets pour Node.js\u00a0: trie les clés, les tableaux et les structures imbriquées pour que des objets identiques produisent toujours le même hash.',
      highlight:
        'Utilisé par Gatsby, Plasmo et Netlify · des millions de téléchargements par mois',
    },
    'fastify-metrics': {
      description:
        'Exportateur de métriques Prometheus pour Fastify\u00a0: durée des requêtes, histogrammes par route et métriques de processus en un seul plugin.',
      highlight:
        'Utilisé par Supabase, FlowFuse et Lokalise · plus d’un million de téléchargements par mois',
    },
    'klopit': {
      description:
        'Calculateur de l’impôt polonais PIT-38 pour les revenus perçus via des courtiers étrangers. Importe les relevés, récupère les taux de la NBP et applique la méthode FIFO, entièrement dans le navigateur\u00a0: aucune donnée ne quitte l’appareil.',
      highlight: 'Application web respectueuse de la vie privée',
    },
    'local-decider': {
      description:
        'Confie à un petit modèle local les questions de routine des agents de code (demandes d’autorisation, risque des commandes, routage des modèles) pour Claude Code, Codex et d’autres. En mode observation par défaut, sans blocage en cas de panne.',
    },
    'pkg-pages': {
      description:
        'GitHub Actions qui signent les paquets .deb et .rpm et les publient sous forme de dépôts APT et DNF sur GitHub Pages, avec une signature OpenPGP qui bloque toute publication en cas d’échec.',
    },
    'plasma-drop': {
      description:
        'Lanceur d’applications déroulant pour KDE Plasma 6 sous Wayland\u00a0: affichage à la Yakuake pour n’importe quelle application configurée.',
    },
    'pinot-noir': {
      description:
        'Client Apache Pinot rapide pour Node.js, basé sur undici\u00a0: tag de template sql à échappement sûr, prise en charge du moteur multi-stage et pool de connexions pour l’analytique en temps réel.',
      highlight: 'Client d’analytique en temps réel',
    },
    'cainary': {
      description:
        'Montre ce que vos outils d’IA et la surveillance de l’appareil qui les entoure collectent et envoient, et où partent ces données. Scanner hors ligne en lecture seule pour macOS et Linux.',
    },
    'quartz-drop': {
      description:
        'Fenêtres déroulantes façon Quake pour n’importe quelle app Mac via un raccourci global\u00a0; le pendant macOS de plasma-drop.',
    },
    'fast-rbac': {
      description:
        'Contrôle d’accès rapide basé sur les rôles pour Node.js et les navigateurs.',
    },
    'star-forge': {
      description:
        'Badges de prompt shell qui ne bloquent jamais\u00a0: un daemon Rust avec cache et un client minuscule qui répond toujours avant l’échéance.',
    },
    'memoru': {
      description:
        'Cache LRU à base de hachage qui évince les entrées selon la mémoire utilisée plutôt que selon le temps ou le nombre d’éléments.',
    },
    'calmemo': {
      description:
        'CLI de calendrier local-first pour les jours fériés, les congés et les feuilles de temps sur fichiers iCalendar.',
    },
    'hass-airmaster7plus': {
      description:
        'Intégration Home Assistant pour le capteur de qualité de l’air AirMaster 7 Plus.',
    },
    'fastify-rbac': {
      description:
        'Plugin de contrôle d’accès basé sur les rôles pour Fastify.',
    },
  },
  notFound: {
    title: 'Page introuvable',
    text: 'Cette page n’existe pas.',
    back: 'Retour à l’accueil',
  },
};
