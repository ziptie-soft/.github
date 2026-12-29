import { SINCE, YEARS, company } from '#lib/data/site.js';

import type { Messages } from './types.js';

const { name } = company;

export const de: Messages = {
  meta: {
    title: `${name} — Studio für Softwareentwicklung`,
    description: `Unabhängiges Studio für Softwareentwicklung: Backend, Webanwendungen, Entwickler-Tools und kosteneffiziente Infrastruktur – mit Praxiserfahrung seit ${SINCE}.`,
  },
  company: {
    tagline: 'Software, die zusammenhält.',
    description: `${name} ist ein unabhängiges Studio für Software-Engineering. Wir konzipieren, entwickeln und retten Backend-Systeme, Webanwendungen und Entwickler-Tools und betreiben die Produktionsinfrastruktur dahinter – mit mehr als zehn Jahren praktischer Engineering-Erfahrung in jedem Projekt.`,
    workMode: 'Remote-first, mit Sitz in Europa',
    areaServed: 'Weltweit',
    founderJobTitle: 'Gründer, Softwareentwickler',
  },
  ui: {
    skipToContent: 'Zum Inhalt springen',
    backToTop: 'nach oben',
    primaryNav: 'Hauptnavigation',
    nav: {
      services: 'Leistungen',
      expertise: 'Expertise',
      work: 'Projekte',
      about: 'Über uns',
      faq: 'FAQ',
    },
    startProject: 'Projekt starten',
    language: 'Sprache',
    breadcrumbs: 'Brotkrümelnavigation',
    home: 'Startseite',
    stack: 'Stack',
    source: 'Quellcode',
    website: 'Website',
    contentLicense: 'Inhalte lizenziert unter',
    trademarks: 'Logos und Marken gehören ihren jeweiligen Inhabern.',
  },
  hero: {
    eyebrow: 'Unabhängiges Studio für Software-Engineering',
    titleBefore: 'Wir lösen Probleme mit Software, die ',
    titleEm: 'zusammenhält',
    titleAfter: '.',
    lead: `${name} konzipiert, entwickelt und rettet Backend-Systeme, Webanwendungen und Entwickler-Tools – und betreibt sie auf Infrastruktur, die auf Kosten und Performance optimiert ist. Mehr als ${YEARS} Jahre Engineering-Praxis, Open-Source-Bibliotheken mit Millionen Downloads und der Anspruch, die einfachste Lösung zu finden, die wirklich funktioniert.`,
    ctaPrimary: 'Projekt besprechen',
    ctaSecondary: 'Projekte ansehen',
    facts: {
      since: 'Softwareentwicklung seit',
      downloadsValue: 'Millionen',
      downloads: 'npm-Downloads pro Monat',
      dependents: 'GitHub-Repos nutzen unseren Code',
      projects: 'Open-Source-Projekte',
    },
    usedByLabel: 'Unser Open Source steckt in',
    usedByTitle: (pkg, via, downloads) =>
      `${pkg} nutzt ${via} (${downloads} Downloads pro Monat)`,
  },
  clients: {
    label: 'Teams, für die wir gearbeitet haben',
    pause: 'Animation anhalten',
  },
  services: {
    index: 'Leistungen',
    title: 'Was wir für Sie entwickeln können',
    lead: 'Vom einzelnen kritischen Service bis zum kompletten Produkt – oder dem schwierigen Problem, für das im Team niemand Zeit hat.',
    items: [
      {
        id: 'ai',
        title: 'Engineering-Beratung im KI-Zeitalter',
        summary:
          'KI bietet Ihnen tausend Wege, ein Problem zu lösen – und probiert bereitwillig jeden davon aus. Wir helfen Ihnen, den richtigen zu wählen, und setzen ihn sauber um.',
        points: [
          'KI-generierte Optionen an realen Rahmenbedingungen messen',
          'KI-Prototypen in sicheren, wartbaren Produktionscode überführen',
          'KI-Coding-Agenten, Leitplanken und Review-Workflows einrichten',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps & Produktionsinfrastruktur',
        summary:
          'Wir bringen Ihr Projekt bis in den Livebetrieb: Infrastruktur, Deployments und Monitoring – so abgestimmt, dass Sie nur zahlen, was Sie brauchen, und alles auch unter echter Last schnell bleibt.',
        points: [
          'Produktionsinfrastruktur als Code, bereit zum Skalieren',
          'Kostenoptimierung: passend dimensionierte Ressourcen, keine Leerlaufkosten',
          'Performance, Zuverlässigkeit und Observability (Prometheus, Grafana)',
          'CI/CD, signierte Releases und Supply-Chain-Sicherheit',
        ],
      },
      {
        id: 'backend',
        title: 'Backend & APIs',
        summary:
          'Schnelle, beobachtbare und gründlich getestete Services in Node.js und TypeScript – von der ersten API bis zur Plattform, die nicht ausfallen darf.',
        points: [
          'REST- und ereignisgesteuerte APIs (Fastify, Kafka)',
          'Zugriffskontrolle, Authentifizierung, Mandantenfähigkeit',
          'Performance-Profiling und Speicheroptimierung',
        ],
      },
      {
        id: 'web',
        title: 'Webanwendungen',
        summary:
          'Web-Apps in Produktqualität, die schnell laden und leicht zu warten sind – auch Local-first-Apps, bei denen die Nutzerdaten auf dem Gerät bleiben.',
        points: [
          'Frontends mit SvelteKit und TypeScript',
          'Statische und Edge-Deployments, SEO richtig gemacht',
          'Datenschutzfreundliche, offlinefähige Architektur',
        ],
      },
      {
        id: 'tooling',
        title: 'Entwickler-Tools & native Apps',
        summary:
          'CLIs, Daemons und Desktop-Utilities in Rust und Swift – auf Geschwindigkeit ausgelegt und passend zu den Arbeitsabläufen von Entwicklern.',
        points: [
          'Rust-CLIs und Hintergrund-Daemons',
          'Integrationen für Linux (KDE Plasma, Wayland) und macOS',
          'Tools und Automatisierung für KI-Coding-Agenten',
        ],
      },
      {
        id: 'consulting',
        title: 'Architektur & Beratung',
        summary:
          'Ein zweiter, erfahrener Blick: Architektur-Reviews, Code-Audits und ein pragmatischer Plan, um ein schwieriges Projekt wieder auf Kurs zu bringen.',
        points: [
          'Architektur- und Code-Reviews',
          'Modernisierung von Altsystemen und Migrationen',
          'Praxisnahes Mentoring für Entwicklungsteams',
        ],
      },
    ],
  },
  approach: {
    index: 'Vorgehen',
    title: 'Erst das Problem, dann die Technologie',
    lead: 'Jedes Projekt beginnt damit, zu verstehen, was sich für Ihr Unternehmen ändern muss – erst dann wählen wir die Werkzeuge, nicht umgekehrt.',
    steps: [
      {
        title: 'Das Problem verstehen',
        text: 'Vom Geschäftsziel und den Rahmenbedingungen ausgehen, nicht vom Tech-Stack. Unbequeme Fragen früh stellen.',
      },
      {
        title: 'Das Einfachste entwerfen, das funktioniert',
        text: 'Ein kleiner, expliziter Plan mit messbaren Abnahmekriterien – und eine klare Liste dessen, was nicht dazugehört.',
      },
      {
        title: 'In kleinen, überprüfbaren Schritten bauen',
        text: 'Kurze Iterationen, automatisierte Tests und CI ab dem ersten Tag – so bleibt der Fortschritt sichtbar und Regressionen fallen sofort auf.',
      },
      {
        title: 'Etwas übergeben, das Ihnen gehört',
        text: 'Lesbarer Code, Dokumentation und Pipelines, die Ihr Team ohne uns betreiben kann. Kein Lock-in.',
      },
    ],
  },
  expertise: {
    index: 'Expertise',
    title: 'Ein breiter Werkzeugkasten, mit Urteilsvermögen eingesetzt',
    lead: 'Tief verwurzelt im TypeScript- und Node.js-Ökosystem, sicher in Rust und zu Hause bis hinunter zu Packaging, CI und Produktionsmonitoring.',
    groups: [
      {
        title: 'Sprachen',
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
        title: 'Backend & Daten',
        items: [
          'Fastify',
          'REST & OpenAPI',
          'Kafka',
          'PostgreSQL',
          'MongoDB',
          'Apache Pinot',
          'Redis',
          'RBAC',
        ],
      },
      {
        title: 'Frontend',
        items: [
          'Svelte & SvelteKit',
          'Vite',
          'Local-first / IndexedDB',
          'Barrierefreiheit',
          'Technisches SEO',
        ],
      },
      {
        title: 'DevOps & Infrastruktur',
        items: [
          'GitHub Actions',
          'Docker',
          'Prometheus & Grafana',
          'Linux-Pakete (deb, rpm)',
          'OpenPGP-Signierung',
          'GitHub Pages',
          'Infrastruktur als Code',
          'Cloud-Kostenoptimierung',
          'Lasttests & Kapazitätsplanung',
        ],
      },
      {
        title: 'Methoden',
        items: [
          'Architektur- & Design-Reviews',
          'Testautomatisierung',
          'Performance-Tuning',
          'Supply-Chain-Sicherheit',
          'Open-Source-Pflege',
        ],
      },
    ],
  },
  work: {
    index: 'Ausgewählte Arbeiten',
    title: 'Open Source im Produktiveinsatz',
    lead: 'Öffentliche Arbeit ist die beste Referenz: Bibliotheken, auf die sich andere Unternehmen täglich verlassen, Produkte und Tools, die aus echtem Bedarf entstanden sind. Kundenprojekte stellen wir auf Anfrage vor.',
    more: 'Mehr Open Source',
    allRepos: 'Alle Repositories auf GitHub →',
    details: 'Details',
  },
  about: {
    index: 'Über uns',
    title: 'Senior-Engineering ohne Overhead',
    paragraphs: [
      `${name} wird von Alex geleitet, einem Softwareentwickler, der seit ${SINCE} Software für den Produktiveinsatz baut. Diese Erfahrung erstreckt sich über mehrere Produktunternehmen unterschiedlicher Größe und jede Ebene des Stacks – Backend, Frontend, Daten und Infrastruktur.`,
      'Der rote Faden ist das Lösen von Problemen: das Speicherleck aufspüren, das niemand reproduzieren kann, eine langsame API schnell machen, einen fragilen Release-Prozess in Routine verwandeln oder ein neues Produkt aus einem leeren Repository heraus ausliefern.',
      `Mit ${name} sprechen Sie direkt mit dem Engineer, der die Arbeit macht. Keine Account-Manager, keine Übergaben und eine klare schriftliche Dokumentation jeder Entscheidung.`,
    ],
    principles: [
      {
        title: 'Pragmatisch.',
        text: 'Genau so viel Engineering, wie das Problem braucht.',
      },
      {
        title: 'Transparent.',
        text: 'Kleine Schritte, sichtbarer Fortschritt, ehrliche Schätzungen.',
      },
      {
        title: 'Standardmäßig sicher.',
        text: 'Gepinnte Abhängigkeiten, minimale Rechte, signierte Releases.',
      },
      {
        title: 'Gebaut zur Übergabe.',
        text: 'Dokumentation, Tests und Pipelines, die Ihr Team selbst übernehmen kann.',
      },
    ],
  },
  faq: {
    index: 'FAQ',
    title: 'Häufige Fragen',
    items: [
      {
        q: `Was macht ${name}?`,
        a: `${name} ist ein unabhängiges Studio für Software-Engineering. Wir entwickeln und warten Backend-Services, Webanwendungen und Entwickler-Tools, betreiben die Produktionsinfrastruktur dahinter und helfen Teams, schwierige technische Probleme zu entwirren.`,
      },
      {
        q: `Wie viel Erfahrung steckt hinter ${name}?`,
        a: `Professionelle Softwareentwicklung seit ${SINCE} – mehr als ${YEARS} Jahre in mehreren Produktunternehmen – sowie langjährig gepflegte Open-Source-Bibliotheken wie fastify-metrics und node-object-hash, die monatlich millionenfach über npm heruntergeladen werden und auf die Projekte wie Gatsby, Plasmo, Netlify und Supabase setzen.`,
      },
      {
        q: 'Mit welchen Technologien arbeiten Sie?',
        a: 'Vor allem TypeScript und Node.js (Fastify) im Backend, Svelte und SvelteKit im Web, Rust und Swift für Tools und native Apps sowie GitHub Actions, Docker und Prometheus für Delivery und Betrieb.',
      },
      {
        q: 'Können Sie auch die Infrastruktur für mein Projekt betreiben?',
        a: `Ja. Neben der Software selbst richtet ${name} auch die Produktionsinfrastruktur dahinter ein und betreibt sie: Umgebungen, CI/CD, Deployments, Monitoring und Alerting. Wir dimensionieren sie für Ihre tatsächliche Last und Ihr Budget und optimieren Kosten, Performance und Zuverlässigkeit laufend weiter, während das Projekt wächst – damit Sie weder für ungenutzte Kapazität zahlen noch ständig Ausfälle bekämpfen müssen.`,
      },
      {
        q: 'Warum Entwickler beauftragen, wenn KI den Code schreiben kann?',
        a: `KI kann Tausende möglicher Lösungen erzeugen und probiert sie alle aus – aber sie kann nicht beurteilen, welche zu Ihrem Geschäft, Ihrem Budget, Ihren Sicherheitsanforderungen und Ihren bestehenden Systemen passt. ${name} nutzt KI-Tools täglich und bringt das Urteilsvermögen mit: Wir grenzen die Optionen auf den richtigen Weg ein, setzen ihn um, testen ihn und bringen ihn in Produktion, damit er dauerhaft funktioniert.`,
      },
      {
        q: 'Arbeiten Sie auch mit bestehendem Code?',
        a: 'Ja. Ein großer Teil der Arbeit besteht darin, in laufende Projekte einzusteigen: den Code auditieren, Performance- oder Zuverlässigkeitsprobleme beheben, Altlasten modernisieren und dem Team einen klaren Weg nach vorn hinterlassen.',
      },
      {
        q: 'Wie beginnt eine Zusammenarbeit?',
        a: 'Mit einem kurzen Gespräch über das Problem, das Sie lösen möchten. Danach einigen wir uns auf Umfang, einen ersten Meilenstein und darauf, wie Erfolg gemessen wird – und bauen dann in kleinen, überprüfbaren Schritten.',
      },
      {
        q: 'Arbeiten Sie remote?',
        a: `Ja. ${name} arbeitet remote-first mit Sitz in Europa und betreut Kunden weltweit.`,
      },
    ],
  },
  contact: {
    index: 'Kontakt',
    title: 'Ein Problem, das sich zu lösen lohnt?',
    lead: 'Erzählen Sie uns, was Sie entwickeln oder was Ihnen im Weg steht. Die Antwort kommt von einem Engineer, nicht aus einer Vertriebspipeline.',
    email: 'Schreiben Sie uns',
    github: 'Kontakt über GitHub',
    org: `${name} auf GitHub`,
  },
  project: {
    titleSuffix: 'Open-Source-Projekt',
    usedByTitle: 'Genutzt von',
    usedByLine: (pkg, downloads) => `${pkg} · ${downloads} Downloads pro Monat`,
    linksTitle: 'Links',
    otherProjects: 'Weitere Projekte',
    ctaTitle: 'Sie brauchen etwas Ähnliches?',
    ctaText: `${name} entwickelt und pflegt Software wie diese für Kunden. Erzählen Sie uns von Ihrem Problem.`,
    ctaButton: 'Projekt starten',
  },
  projects: {
    'node-object-hash': {
      description:
        'Stabiles Objekt-Hashing für Node.js: sortiert Schlüssel, Arrays und verschachtelte Strukturen, damit gleiche Objekte immer denselben Hash ergeben.',
      highlight:
        'Genutzt von Gatsby, Plasmo und Netlify · Millionen Downloads pro Monat',
    },
    'fastify-metrics': {
      description:
        'Prometheus-Metrik-Exporter für Fastify: Request-Dauern, Histogramme pro Route und Prozessmetriken mit einem einzigen Plugin.',
      highlight:
        'Genutzt von Supabase, FlowFuse und Lokalise · über 1 Mio. Downloads pro Monat',
    },
    'klopit': {
      description:
        'Polnischer PIT-38-Steuerrechner für Kapitalerträge über ausländische Broker. Importiert Abrechnungen, ruft NBP-Kurse ab und wendet FIFO an – vollständig im Browser, keine Daten verlassen das Gerät.',
      highlight: 'Datenschutzfreundliche Web-App',
    },
    'local-decider': {
      description:
        'Lässt ein kleines lokales Modell Routinefragen von Coding-Agenten beantworten – Berechtigungsabfragen, Befehlsrisiko, Modell-Routing – für Claude Code, Codex und weitere. Standardmäßig im Shadow-Modus, im Fehlerfall fail-open.',
    },
    'pkg-pages': {
      description:
        'GitHub Actions, die .deb- und .rpm-Pakete signieren und als APT- und DNF-Repositories auf GitHub Pages veröffentlichen – mit OpenPGP-Signierung nach dem Fail-closed-Prinzip.',
    },
    'plasma-drop': {
      description:
        'Dropdown-App-Launcher für KDE Plasma 6 unter Wayland: Ein- und Ausblenden im Yakuake-Stil für jede konfigurierte Anwendung.',
    },
    'pinot-noir': {
      description:
        'Schneller Apache-Pinot-Client für Node.js auf Basis von undici: sql-Template-Tag mit sicherem Escaping, Unterstützung der Multi-Stage-Engine und Connection-Pooling für Echtzeitanalysen.',
      highlight: 'Client für Echtzeitanalysen',
    },
    'cainary': {
      description:
        'Zeigt, was Ihre KI-Tools und die Geräteüberwachung um sie herum erfassen und senden – und wohin. Schreibgeschützter Offline-Scanner für macOS und Linux.',
    },
    'quartz-drop': {
      description:
        'Dropdown-Fenster im Quake-Stil für jede Mac-App per globalem Tastenkürzel; das macOS-Gegenstück zu plasma-drop.',
    },
    'fast-rbac': {
      description:
        'Schnelle rollenbasierte Zugriffskontrolle für Node.js und Browser.',
    },
    'star-forge': {
      description:
        'Shell-Prompt-Badges, die nie blockieren: ein cachender Rust-Daemon und ein winziger Client, der immer vor Ablauf der Frist antwortet.',
    },
    'memoru': {
      description:
        'Hash-basierter LRU-Cache, der Einträge nach Speicherverbrauch statt nach Zeit oder Anzahl verdrängt.',
    },
    'calmemo': {
      description:
        'Local-first-Kalender-CLI für Feiertage, Urlaub und Arbeitszeitnachweise auf Basis von iCalendar-Dateien.',
    },
    'hass-airmaster7plus': {
      description:
        'Home-Assistant-Integration für den Luftqualitätsmonitor AirMaster 7 Plus.',
    },
    'fastify-rbac': {
      description: 'Plugin für rollenbasierte Zugriffskontrolle in Fastify.',
    },
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Diese Seite existiert nicht.',
    back: 'Zurück zur Startseite',
  },
};
