import { SINCE, YEARS, company } from '#lib/data/site.js';

import type { Messages } from './types.js';

const { name } = company;

export const es: Messages = {
  meta: {
    title: `${name} — estudio de desarrollo de software`,
    description: `Estudio independiente de desarrollo de software: backend, aplicaciones web, herramientas de desarrollo e infraestructura eficiente, con experiencia desde ${SINCE}.`,
  },
  company: {
    tagline: 'Software bien atado.',
    description: `${name} es un estudio independiente de ingeniería de software. Diseñamos, desarrollamos y rescatamos sistemas backend, aplicaciones web y herramientas para desarrolladores, y operamos la infraestructura de producción que los sostiene, con más de una década de experiencia práctica en ingeniería detrás de cada proyecto.`,
    workMode: 'Trabajo en remoto, con sede en Europa',
    areaServed: 'Todo el mundo',
    founderJobTitle: 'Fundador, ingeniero de software',
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    backToTop: 'volver arriba',
    primaryNav: 'Principal',
    nav: {
      services: 'Servicios',
      expertise: 'Especialidades',
      work: 'Proyectos',
      about: 'Nosotros',
      faq: 'FAQ',
    },
    startProject: 'Iniciar un proyecto',
    language: 'Idioma',
    breadcrumbs: 'Ruta de navegación',
    home: 'Inicio',
    stack: 'Tecnologías',
    source: 'Código fuente',
    website: 'Sitio web',
    contentLicense: 'Contenido bajo licencia',
    trademarks:
      'Los logotipos y marcas pertenecen a sus respectivos propietarios.',
  },
  hero: {
    eyebrow: 'Estudio independiente de ingeniería de software',
    titleBefore: 'Resolvemos problemas con software ',
    titleEm: 'bien atado',
    titleAfter: '.',
    lead: `${name} diseña, desarrolla y rescata sistemas backend, aplicaciones web y herramientas para desarrolladores, y los opera sobre una infraestructura optimizada en coste y rendimiento. Más de ${YEARS} años de ingeniería práctica, bibliotecas de código abierto con millones de descargas y la costumbre de buscar la solución más sencilla que realmente funciona.`,
    ctaPrimary: 'Hablemos de su proyecto',
    ctaSecondary: 'Ver proyectos',
    facts: {
      since: 'Desarrollando software desde',
      downloadsValue: 'Millones',
      downloads: 'de descargas mensuales en npm',
      dependents: 'repositorios de GitHub dependen de nuestro código',
      projects: 'Proyectos de código abierto',
    },
    usedByLabel: 'Nuestro código abierto funciona dentro de',
    usedByTitle: (pkg, via, downloads) =>
      `${pkg} depende de ${via} (${downloads} descargas al mes)`,
  },
  clients: {
    label: 'Equipos para los que hemos trabajado',
    pause: 'Pausar animación',
  },
  services: {
    index: 'Servicios',
    title: 'Lo que podemos construir',
    lead: 'Desde un único servicio crítico hasta un producto completo, o ese problema difícil para el que nadie del equipo tiene tiempo.',
    items: [
      {
        id: 'ai',
        title: 'Ingeniería en la era de la IA',
        summary:
          'La IA puede ofrecer mil maneras de resolver un problema, y las probará todas sin dudarlo. Ayudamos a elegir el camino correcto y a implementarlo como es debido.',
        points: [
          'Evaluar las opciones generadas por IA frente a restricciones reales',
          'Convertir prototipos hechos con IA en código de producción seguro y mantenible',
          'Configurar agentes de programación con IA, salvaguardas y flujos de revisión',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps e infraestructura de producción',
        summary:
          'Llevamos el proyecto hasta producción: infraestructura, despliegues y monitorización, ajustados para pagar solo lo necesario y mantener la velocidad bajo carga real.',
        points: [
          'Infraestructura de producción definida como código, lista para escalar',
          'Optimización de costes: recursos bien dimensionados, sin gasto ocioso',
          'Rendimiento, fiabilidad y observabilidad (Prometheus, Grafana)',
          'CI/CD, versiones firmadas y seguridad de la cadena de suministro',
        ],
      },
      {
        id: 'backend',
        title: 'Backend y API',
        summary:
          'Servicios rápidos, observables y bien probados en Node.js y TypeScript: desde una primera API hasta una plataforma que no puede caerse.',
        points: [
          'API REST y orientadas a eventos (Fastify, Kafka)',
          'Control de acceso, autenticación, multitenencia',
          'Perfilado de rendimiento y optimización de memoria',
        ],
      },
      {
        id: 'web',
        title: 'Aplicaciones web',
        summary:
          'Aplicaciones web con calidad de producto, rápidas de cargar y fáciles de mantener, incluidas aplicaciones local-first que conservan los datos del usuario en el dispositivo.',
        points: [
          'Frontends con SvelteKit y TypeScript',
          'Despliegues estáticos y en el edge, con un SEO bien hecho',
          'Arquitectura centrada en la privacidad y con funcionamiento sin conexión',
        ],
      },
      {
        id: 'tooling',
        title: 'Herramientas para desarrolladores y apps nativas',
        summary:
          'CLI, daemons y utilidades de escritorio en Rust y Swift, pensadas para la velocidad y para encajar en la forma de trabajar de los ingenieros.',
        points: [
          'CLI y daemons en segundo plano en Rust',
          'Integraciones con Linux (KDE Plasma, Wayland) y macOS',
          'Herramientas y automatización para agentes de programación con IA',
        ],
      },
      {
        id: 'consulting',
        title: 'Arquitectura y consultoría',
        summary:
          'Una segunda mirada sénior: revisiones de arquitectura, auditorías de código y un plan pragmático para reconducir un proyecto en apuros.',
        points: [
          'Revisiones de arquitectura y de código',
          'Modernización de sistemas heredados y migraciones',
          'Mentoría práctica para equipos de ingeniería',
        ],
      },
    ],
  },
  approach: {
    index: 'Método',
    title: 'Primero el problema, después la tecnología',
    lead: 'Cada proyecto empieza por entender qué tiene que cambiar en el negocio. Las herramientas se eligen después, no al revés.',
    steps: [
      {
        title: 'Entender el problema',
        text: 'Partir del objetivo de negocio y de las restricciones, no del stack tecnológico. Hacer pronto las preguntas incómodas.',
      },
      {
        title: 'Diseñar lo más sencillo que funcione',
        text: 'Un plan breve y explícito con criterios de aceptación medibles, y una lista clara de lo que queda fuera del alcance.',
      },
      {
        title: 'Construir en pasos pequeños y verificables',
        text: 'Iteraciones cortas, tests automatizados y CI desde el primer día, para que el avance sea visible y las regresiones se detecten a tiempo.',
      },
      {
        title: 'Entregar con plena propiedad',
        text: 'Código legible, documentación y pipelines que el equipo puede gestionar sin nosotros. Sin dependencia del proveedor.',
      },
    ],
  },
  expertise: {
    index: 'Especialidades',
    title: 'Un amplio repertorio, usado con criterio',
    lead: 'Expertos en el ecosistema de TypeScript y Node.js, con soltura en Rust y cómodos en todas las capas, hasta el empaquetado, la CI y la monitorización en producción.',
    groups: [
      {
        title: 'Lenguajes',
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
        title: 'Backend y datos',
        items: [
          'Fastify',
          'REST y OpenAPI',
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
          'Svelte y SvelteKit',
          'Vite',
          'Local-first / IndexedDB',
          'Accesibilidad',
          'SEO técnico',
        ],
      },
      {
        title: 'DevOps e infraestructura',
        items: [
          'GitHub Actions',
          'Docker',
          'Prometheus y Grafana',
          'Empaquetado para Linux (deb, rpm)',
          'Firma OpenPGP',
          'GitHub Pages',
          'Infraestructura como código',
          'Optimización de costes en la nube',
          'Pruebas de carga y planificación de capacidad',
        ],
      },
      {
        title: 'Prácticas',
        items: [
          'Revisiones de arquitectura y diseño',
          'Automatización de pruebas',
          'Optimización del rendimiento',
          'Seguridad de la cadena de suministro',
          'Mantenimiento de código abierto',
        ],
      },
    ],
  },
  work: {
    index: 'Proyectos destacados',
    title: 'Código abierto, en producción',
    lead: 'El trabajo público es la mejor referencia: bibliotecas de las que otras empresas dependen a diario, productos y herramientas nacidas de necesidades reales. Los trabajos para clientes se comparten bajo petición.',
    more: 'Más código abierto',
    allRepos: 'Todos los repositorios en GitHub →',
    details: 'Detalles',
  },
  about: {
    index: 'Nosotros',
    title: 'Ingeniería sénior, sin estructuras innecesarias',
    paragraphs: [
      `${name} está dirigido por Alex, ingeniero de software que desarrolla software de producción desde ${SINCE}. Esa experiencia abarca varias empresas de producto de distintos tamaños y todas las capas del stack: backend, frontend, datos e infraestructura.`,
      'El hilo conductor es resolver problemas: localizar la fuga de memoria que nadie consigue reproducir, hacer rápida una API lenta, convertir un proceso de release frágil en uno aburrido o lanzar un producto nuevo desde un repositorio vacío.',
      `Trabajar con ${name} significa hablar directamente con el ingeniero que hace el trabajo. Sin gestores de cuenta, sin intermediarios y con un registro escrito claro de cada decisión.`,
    ],
    principles: [
      {
        title: 'Pragmáticos.',
        text: 'La ingeniería justa para cada problema.',
      },
      {
        title: 'Transparentes.',
        text: 'Entregas pequeñas, avance visible, estimaciones honestas.',
      },
      {
        title: 'Seguros por defecto.',
        text: 'Dependencias fijadas, mínimo privilegio, versiones firmadas.',
      },
      {
        title: 'Listos para el traspaso.',
        text: 'Documentación, tests y pipelines que el equipo puede hacer suyos.',
      },
    ],
  },
  faq: {
    index: 'Preguntas frecuentes',
    title: 'Preguntas frecuentes',
    items: [
      {
        q: `¿Qué hace ${name}?`,
        a: `${name} es un estudio independiente de ingeniería de software. Desarrollamos y mantenemos servicios backend, aplicaciones web y herramientas para desarrolladores, operamos la infraestructura de producción que los sostiene y ayudamos a los equipos a resolver problemas técnicos complejos.`,
      },
      {
        q: `¿Cuánta experiencia hay detrás de ${name}?`,
        a: `Desarrollo de software profesional desde ${SINCE} (más de ${YEARS} años en varias empresas de producto), además de bibliotecas de código abierto mantenidas durante años, como fastify-metrics y node-object-hash, que suman millones de descargas al mes en npm y de las que dependen proyectos como Gatsby, Plasmo, Netlify y Supabase.`,
      },
      {
        q: '¿Con qué tecnologías trabajan?',
        a: 'Principalmente TypeScript y Node.js (Fastify) para backend, Svelte y SvelteKit para la web, Rust y Swift para herramientas y apps nativas, y GitHub Actions, Docker y Prometheus para la entrega y la operación.',
      },
      {
        q: '¿También pueden encargarse de la infraestructura de mi proyecto?',
        a: `Sí. Además de escribir el software, ${name} configura y opera la infraestructura de producción que lo sostiene: entornos, CI/CD, despliegues, monitorización y alertas. La dimensionamos según la carga y el presupuesto reales, y seguimos ajustando coste, rendimiento y fiabilidad a medida que el proyecto crece, para no pagar por capacidad ociosa ni vivir apagando incendios.`,
      },
      {
        q: '¿Por qué contratar ingenieros si la IA puede escribir el código?',
        a: `La IA puede generar miles de soluciones posibles y probarlas todas, pero no sabe cuál encaja con el negocio, el presupuesto, los requisitos de seguridad y los sistemas existentes. En ${name} usamos herramientas de IA a diario y aportamos el criterio: reducimos las opciones al camino correcto y luego lo implementamos, probamos y ponemos en producción para que siga funcionando.`,
      },
      {
        q: '¿Pueden trabajar sobre un código existente?',
        a: 'Sí. Buena parte del trabajo consiste en incorporarse a proyectos en marcha: auditar el código, resolver problemas de rendimiento o fiabilidad, modernizar las partes heredadas y dejar al equipo un camino claro para avanzar.',
      },
      {
        q: '¿Cómo empieza un proyecto?',
        a: 'Con una conversación breve sobre el problema que hay que resolver. A partir de ahí acordamos el alcance, un primer hito y cómo se medirá el éxito, y construimos en incrementos pequeños y revisables.',
      },
      {
        q: '¿Trabajan en remoto?',
        a: `Sí. ${name} trabaja en remoto desde Europa, con clientes de todo el mundo.`,
      },
    ],
  },
  contact: {
    index: 'Contacto',
    title: '¿Un problema que merece la pena resolver?',
    lead: 'Basta con una breve descripción de lo que se está construyendo o de lo que lo está frenando. Responde un ingeniero, no un embudo de ventas.',
    email: 'Escríbanos',
    github: 'Contactar por GitHub',
    org: `${name} en GitHub`,
  },
  project: {
    titleSuffix: 'proyecto de código abierto',
    usedByTitle: 'Lo usan',
    usedByLine: (pkg, downloads) => `${pkg} · ${downloads} descargas al mes`,
    linksTitle: 'Enlaces',
    otherProjects: 'Otros proyectos',
    ctaTitle: '¿Hace falta construir algo así?',
    ctaText: `${name} desarrolla y mantiene software como este para sus clientes. Hablemos del problema.`,
    ctaButton: 'Iniciar un proyecto',
  },
  projects: {
    'node-object-hash': {
      description:
        'Hash estable de objetos para Node.js: ordena claves, arrays y estructuras anidadas para que objetos iguales produzcan siempre el mismo hash.',
      highlight:
        'Usado por Gatsby, Plasmo y Netlify · millones de descargas al mes',
    },
    'fastify-metrics': {
      description:
        'Exportador de métricas de Prometheus para Fastify: duración de las peticiones, histogramas por ruta y métricas del proceso con un solo plugin.',
      highlight:
        'Usado por Supabase, FlowFuse y Lokalise · más de 1 M de descargas al mes',
    },
    'klopit': {
      description:
        'Calculadora del impuesto polaco PIT-38 para rendimientos de brókeres extranjeros. Importa extractos, obtiene los tipos de cambio del NBP y aplica FIFO, todo en el navegador: ningún dato sale del dispositivo.',
      highlight: 'Aplicación web centrada en la privacidad',
    },
    'local-decider': {
      description:
        'Permite que un modelo local pequeño responda a las consultas rutinarias de los agentes de programación (solicitudes de permisos, riesgo de comandos, enrutamiento de modelos) en Claude Code, Codex y otros. Modo sombra por defecto y, si falla, no bloquea.',
    },
    'pkg-pages': {
      description:
        'GitHub Actions que firman paquetes .deb y .rpm y los publican como repositorios APT y DNF en GitHub Pages, con una firma OpenPGP que detiene la publicación ante cualquier fallo.',
    },
    'plasma-drop': {
      description:
        'Lanzador desplegable de aplicaciones para KDE Plasma 6 en Wayland: muestra y oculta al estilo de Yakuake cualquier aplicación configurada.',
    },
    'pinot-noir': {
      description:
        'Cliente rápido de Apache Pinot para Node.js basado en undici: etiqueta de plantilla sql con escape seguro, soporte del motor multietapa y pool de conexiones para analítica en tiempo real.',
      highlight: 'Cliente de analítica en tiempo real',
    },
    'cainary': {
      description:
        'Muestra qué rastrean y envían las herramientas de IA y la monitorización del dispositivo que las rodea, y adónde va esa información. Escáner offline y de solo lectura para macOS y Linux.',
    },
    'quartz-drop': {
      description:
        'Ventanas desplegables al estilo de Quake para cualquier app de Mac con un atajo global; el equivalente para macOS de plasma-drop.',
    },
    'fast-rbac': {
      description:
        'Control de acceso basado en roles, rápido, para Node.js y navegadores.',
    },
    'star-forge': {
      description:
        'Insignias para el prompt de la shell que nunca bloquean: un daemon de caché en Rust y un cliente diminuto que siempre responde antes del plazo.',
    },
    'memoru': {
      description:
        'Caché LRU basada en hash que descarta entradas según el uso de memoria, no por tiempo ni por número de elementos.',
    },
    'calmemo': {
      description:
        'CLI de calendario local-first para festivos, vacaciones y registros de jornada laboral sobre archivos iCalendar.',
    },
    'hass-airmaster7plus': {
      description:
        'Integración de Home Assistant para el medidor de calidad del aire AirMaster 7 Plus.',
    },
    'fastify-rbac': {
      description: 'Plugin de control de acceso basado en roles para Fastify.',
    },
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'Esta página no existe.',
    back: 'Volver a la página de inicio',
  },
};
