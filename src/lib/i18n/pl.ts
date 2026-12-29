import { SINCE, YEARS, company } from '#lib/data/site.js';

import type { Messages } from './types.js';

const { name } = company;

export const pl: Messages = {
  meta: {
    title: `${name} — studio tworzenia oprogramowania`,
    description: `Niezależne studio inżynierii oprogramowania: backend, aplikacje webowe, narzędzia dla programistów i oszczędna infrastruktura produkcyjna. Praktyka od ${SINCE} r.`,
  },
  company: {
    tagline: 'Oprogramowanie, które spina całość.',
    description: `${name} to niezależne studio inżynierii oprogramowania. Projektujemy, budujemy i ratujemy systemy backendowe, aplikacje webowe oraz narzędzia dla programistów, a także utrzymujemy stojącą za nimi infrastrukturę produkcyjną — z ponad dziesięcioletnim praktycznym doświadczeniem inżynierskim w każdym projekcie.`,
    workMode: 'Praca zdalna, siedziba w Europie',
    areaServed: 'Cały świat',
    founderJobTitle: 'Założyciel, inżynier oprogramowania',
  },
  ui: {
    skipToContent: 'Przejdź do treści',
    backToTop: 'do góry',
    primaryNav: 'Nawigacja główna',
    nav: {
      services: 'Usługi',
      expertise: 'Kompetencje',
      work: 'Projekty',
      about: 'O nas',
      faq: 'FAQ',
    },
    startProject: 'Rozpocznij projekt',
    language: 'Język',
    breadcrumbs: 'Ścieżka nawigacji',
    home: 'Strona główna',
    stack: 'Stack',
    source: 'Kod źródłowy',
    website: 'Strona internetowa',
    contentLicense: 'Treści udostępnione na licencji',
    trademarks: 'Logotypy i znaki towarowe należą do ich właścicieli.',
  },
  hero: {
    eyebrow: 'Niezależne studio inżynierii oprogramowania',
    titleBefore: 'Rozwiązujemy problemy, tworząc oprogramowanie, które ',
    titleEm: 'spina całość',
    titleAfter: '.',
    lead: `${name} projektuje, buduje i ratuje systemy backendowe, aplikacje webowe oraz narzędzia dla programistów — i uruchamia je na infrastrukturze zoptymalizowanej pod kątem kosztów i wydajności. Ponad ${YEARS} lat praktyki inżynierskiej, biblioteki open source pobierane miliony razy i nawyk szukania najprostszego rozwiązania, które naprawdę działa.`,
    ctaPrimary: 'Porozmawiajmy o projekcie',
    ctaSecondary: 'Zobacz realizacje',
    facts: {
      since: 'Tworzymy oprogramowanie od',
      downloadsValue: 'Miliony',
      downloads: 'pobrań z npm miesięcznie',
      dependents: 'repozytoriów na GitHubie korzysta z naszego kodu',
      projects: 'projektów open source',
    },
    usedByLabel: 'Nasz kod open source działa w',
    usedByTitle: (pkg, via, downloads) =>
      `${pkg} korzysta z ${via} (${downloads} pobrań miesięcznie)`,
  },
  clients: {
    label: 'Zespoły, dla których pracowaliśmy',
    pause: 'Wstrzymaj animację',
  },
  services: {
    index: 'Usługi',
    title: 'Co możemy dla Państwa zbudować',
    lead: 'Od pojedynczej krytycznej usługi po kompletny produkt — albo trudny problem, na który nikt w zespole nie ma czasu.',
    items: [
      {
        id: 'ai',
        title: 'Doradztwo inżynierskie w erze AI',
        summary:
          'AI podsunie tysiące sposobów rozwiązania problemu — i chętnie wypróbuje każdy z nich. Pomagamy wybrać właściwą drogę, a następnie rzetelnie ją wdrażamy.',
        points: [
          'Ocena propozycji generowanych przez AI w świetle realnych ograniczeń',
          'Przekształcanie prototypów AI w bezpieczny, łatwy w utrzymaniu kod produkcyjny',
          'Konfiguracja agentów AI do programowania, zabezpieczeń i procesów code review',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps i infrastruktura produkcyjna',
        summary:
          'Doprowadzamy projekt aż do uruchomienia produkcyjnego: infrastruktura, wdrożenia i monitoring, dostrojone tak, by płacili Państwo tylko za to, czego potrzebują, a system pozostawał szybki pod realnym obciążeniem.',
        points: [
          'Infrastruktura produkcyjna jako kod, gotowa do skalowania',
          'Optymalizacja kosztów: zasoby dobrane do potrzeb, bez płacenia za bezczynność',
          'Wydajność, niezawodność i obserwowalność (Prometheus, Grafana)',
          'CI/CD, podpisywane wydania i bezpieczeństwo łańcucha dostaw',
        ],
      },
      {
        id: 'backend',
        title: 'Backend i API',
        summary:
          'Szybkie, obserwowalne i dobrze przetestowane usługi w Node.js i TypeScript — od pierwszego API po platformę, która nie może przestać działać.',
        points: [
          'API REST i oparte na zdarzeniach (Fastify, Kafka)',
          'Kontrola dostępu, uwierzytelnianie, wielodostępność (multi-tenancy)',
          'Profilowanie wydajności i optymalizacja zużycia pamięci',
        ],
      },
      {
        id: 'web',
        title: 'Aplikacje webowe',
        summary:
          'Aplikacje webowe klasy produkcyjnej, które szybko się ładują i są łatwe w utrzymaniu — w tym aplikacje local-first, w których dane użytkowników pozostają na urządzeniu.',
        points: [
          'Frontendy w SvelteKit i TypeScript',
          'Wdrożenia statyczne i na edge, SEO zrobione porządnie',
          'Architektura chroniąca prywatność i działająca offline',
        ],
      },
      {
        id: 'tooling',
        title: 'Narzędzia deweloperskie i aplikacje natywne',
        summary:
          'Narzędzia CLI, demony i aplikacje desktopowe w Rust i Swift — szybkie i dopasowane do tego, jak inżynierowie już pracują.',
        points: [
          'Narzędzia CLI i demony działające w tle w Rust',
          'Integracje z Linuksem (KDE Plasma, Wayland) i macOS',
          'Narzędzia i automatyzacja dla agentów AI do programowania',
        ],
      },
      {
        id: 'consulting',
        title: 'Architektura i doradztwo',
        summary:
          'Drugie, doświadczone spojrzenie: przeglądy architektury, audyty kodu i pragmatyczny plan, który przywróci projekt na właściwe tory.',
        points: [
          'Przeglądy architektury i kodu',
          'Modernizacja systemów legacy i migracje',
          'Praktyczny mentoring dla zespołów programistycznych',
        ],
      },
    ],
  },
  approach: {
    index: 'Podejście',
    title: 'Najpierw problem, potem technologia',
    lead: 'Każdą współpracę zaczynamy od zrozumienia, co musi się zmienić w Państwa biznesie — dopiero potem dobieramy narzędzia, nie odwrotnie.',
    steps: [
      {
        title: 'Zrozumieć problem',
        text: 'Punktem wyjścia jest cel biznesowy i ograniczenia, a nie stos technologiczny. Niewygodne pytania zadajemy na samym początku.',
      },
      {
        title: 'Zaprojektować najprostsze działające rozwiązanie',
        text: 'Krótki, konkretny plan z mierzalnymi kryteriami akceptacji — i jasną listą tego, co wykracza poza zakres.',
      },
      {
        title: 'Budować małymi, weryfikowalnymi krokami',
        text: 'Krótkie iteracje, testy automatyczne i CI od pierwszego dnia, dzięki czemu postęp jest widoczny, a regresje wychwytywane od razu.',
      },
      {
        title: 'Przekazać coś, co należy do Państwa',
        text: 'Czytelny kod, dokumentacja i pipeline’y, które Państwa zespół utrzyma bez nas. Bez uzależnienia od dostawcy.',
      },
    ],
  },
  expertise: {
    index: 'Kompetencje',
    title: 'Szeroki zestaw narzędzi, używany z rozwagą',
    lead: 'Głęboka znajomość ekosystemu TypeScript i Node.js, swoboda w Rust i doświadczenie sięgające aż do pakietowania, CI i monitoringu produkcji.',
    groups: [
      {
        title: 'Języki',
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
        title: 'Backend i dane',
        items: [
          'Fastify',
          'REST i OpenAPI',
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
          'Svelte i SvelteKit',
          'Vite',
          'Local-first / IndexedDB',
          'Dostępność',
          'Techniczne SEO',
        ],
      },
      {
        title: 'DevOps i infrastruktura',
        items: [
          'GitHub Actions',
          'Docker',
          'Prometheus i Grafana',
          'Pakiety dla Linuksa (deb, rpm)',
          'Podpisywanie OpenPGP',
          'GitHub Pages',
          'Infrastruktura jako kod',
          'Optymalizacja kosztów chmury',
          'Testy obciążeniowe i planowanie pojemności',
        ],
      },
      {
        title: 'Praktyki',
        items: [
          'Przeglądy architektury i projektu',
          'Automatyzacja testów',
          'Optymalizacja wydajności',
          'Bezpieczeństwo łańcucha dostaw',
          'Utrzymanie projektów open source',
        ],
      },
    ],
  },
  work: {
    index: 'Wybrane realizacje',
    title: 'Open source w produkcji',
    lead: 'Najlepszą referencją jest praca publiczna: biblioteki, na których inne firmy polegają każdego dnia, produkty oraz narzędzia stworzone z realnej potrzeby. Projekty dla klientów prezentujemy na życzenie.',
    more: 'Więcej open source',
    allRepos: 'Wszystkie repozytoria na GitHubie →',
    details: 'Szczegóły',
  },
  about: {
    index: 'O nas',
    title: 'Doświadczona inżynieria bez zbędnego narzutu',
    paragraphs: [
      `${name} prowadzi Alex, inżynier oprogramowania, który tworzy oprogramowanie produkcyjne od ${SINCE} roku. To doświadczenie obejmuje kilka firm produktowych różnej wielkości i każdą warstwę systemu — backend, frontend, dane i infrastrukturę.`,
      'Wspólnym mianownikiem jest rozwiązywanie problemów: wytropienie wycieku pamięci, którego nikt nie potrafi odtworzyć, przyspieszenie wolnego API, zamiana kruchego procesu wydań w nudną rutynę albo dostarczenie nowego produktu, zaczynając od pustego repozytorium.',
      `Współpraca z ${name} oznacza bezpośredni kontakt z inżynierem, który wykonuje pracę. Bez opiekunów klienta, bez przekazywania sprawy dalej — i z jasnym, pisemnym zapisem każdej decyzji.`,
    ],
    principles: [
      {
        title: 'Pragmatycznie.',
        text: 'Tyle inżynierii, ile wymaga problem.',
      },
      {
        title: 'Przejrzyście.',
        text: 'Małe przyrosty, widoczny postęp, uczciwe szacunki.',
      },
      {
        title: 'Bezpiecznie od podstaw.',
        text: 'Przypięte zależności, minimalne uprawnienia, podpisywane wydania.',
      },
      {
        title: 'Gotowe do przekazania.',
        text: 'Dokumentacja, testy i pipeline’y, które Państwa zespół przejmie bez trudu.',
      },
    ],
  },
  faq: {
    index: 'FAQ',
    title: 'Najczęściej zadawane pytania',
    items: [
      {
        q: `Czym zajmuje się ${name}?`,
        a: `${name} to niezależne studio inżynierii oprogramowania. Budujemy i utrzymujemy usługi backendowe, aplikacje webowe i narzędzia dla programistów, zarządzamy stojącą za nimi infrastrukturą produkcyjną oraz pomagamy zespołom rozwikłać trudne problemy techniczne.`,
      },
      {
        q: `Jakie doświadczenie stoi za ${name}?`,
        a: `Zawodowe tworzenie oprogramowania od ${SINCE} roku — ponad ${YEARS} lat w kilku firmach produktowych — a także długo rozwijane biblioteki open source, takie jak fastify-metrics i node-object-hash, pobierane z npm miliony razy w miesiącu i wykorzystywane przez projekty takie jak Gatsby, Plasmo, Netlify i Supabase.`,
      },
      {
        q: 'Z jakimi technologiami Państwo pracują?',
        a: 'Przede wszystkim z TypeScript i Node.js (Fastify) po stronie backendu, Svelte i SvelteKit w aplikacjach webowych, Rust i Swift w narzędziach i aplikacjach natywnych oraz GitHub Actions, Docker i Prometheus przy wdrażaniu i utrzymaniu.',
      },
      {
        q: 'Czy mogą Państwo przejąć także infrastrukturę mojego projektu?',
        a: `Tak. Oprócz pisania oprogramowania ${name} konfiguruje i utrzymuje stojącą za nim infrastrukturę produkcyjną: środowiska, CI/CD, wdrożenia, monitoring i alerty. Dobieramy ją do rzeczywistego obciążenia i budżetu, a w miarę rozwoju projektu stale optymalizujemy koszty, wydajność i niezawodność — tak, by nie płacili Państwo za niewykorzystane zasoby ani nie gasili ciągłych awarii.`,
      },
      {
        q: 'Po co zatrudniać inżynierów, skoro AI potrafi pisać kod?',
        a: `AI potrafi wygenerować tysiące możliwych rozwiązań i wypróbować każde z nich, ale nie oceni, które pasuje do Państwa biznesu, budżetu, wymagań bezpieczeństwa i istniejących systemów. ${name} korzysta z narzędzi AI na co dzień i wnosi do tego inżynierski osąd: zawężamy opcje do właściwej drogi, a następnie wdrażamy ją, testujemy i uruchamiamy tak, by działała niezawodnie.`,
      },
      {
        q: 'Czy pracują Państwo z istniejącym kodem?',
        a: 'Tak. Znaczna część pracy polega na dołączaniu do trwających projektów: audycie kodu, usuwaniu problemów z wydajnością lub niezawodnością, modernizacji przestarzałych elementów i pozostawieniu zespołu z jasnym planem dalszych działań.',
      },
      {
        q: 'Jak zaczyna się współpraca?',
        a: 'Od krótkiej rozmowy o problemie, który chcą Państwo rozwiązać. Następnie uzgadniamy zakres, pierwszy kamień milowy i sposób mierzenia sukcesu — a potem budujemy małymi przyrostami, które łatwo zweryfikować.',
      },
      {
        q: 'Czy pracują Państwo zdalnie?',
        a: `Tak. ${name} pracuje przede wszystkim zdalnie, ma siedzibę w Europie i współpracuje z klientami na całym świecie.`,
      },
    ],
  },
  contact: {
    index: 'Kontakt',
    title: 'Mają Państwo problem wart rozwiązania?',
    lead: 'Prosimy napisać, co Państwo budują lub co stoi na przeszkodzie. Odpowie inżynier, a nie dział sprzedaży.',
    email: 'Napisz do nas',
    github: 'Skontaktuj się przez GitHub',
    org: `${name} na GitHubie`,
  },
  project: {
    titleSuffix: 'projekt open source',
    usedByTitle: 'Korzystają z niego',
    usedByLine: (pkg, downloads) => `${pkg} · ${downloads} pobrań miesięcznie`,
    linksTitle: 'Linki',
    otherProjects: 'Inne projekty',
    ctaTitle: 'Potrzebują Państwo czegoś podobnego?',
    ctaText: `${name} tworzy i utrzymuje takie oprogramowanie dla klientów. Prosimy opowiedzieć nam o swoim problemie.`,
    ctaButton: 'Rozpocznij projekt',
  },
  projects: {
    'node-object-hash': {
      description:
        'Stabilne haszowanie obiektów w Node.js: sortuje klucze, tablice i zagnieżdżone struktury, dzięki czemu równe obiekty zawsze dają ten sam hash.',
      highlight:
        'Używany przez Gatsby, Plasmo i Netlify · miliony pobrań miesięcznie',
    },
    'fastify-metrics': {
      description:
        'Eksporter metryk Prometheus dla Fastify: czasy obsługi żądań, histogramy dla poszczególnych tras i metryki procesu w jednej wtyczce.',
      highlight:
        'Używany przez Supabase, FlowFuse i Lokalise · ponad 1 mln pobrań miesięcznie',
    },
    'klopit': {
      description:
        'Kalkulator PIT-38 dla dochodów z zagranicznych rachunków maklerskich. Importuje wyciągi, pobiera kursy NBP i stosuje metodę FIFO — w całości w przeglądarce, żadne dane nie opuszczają urządzenia.',
      highlight: 'Aplikacja webowa chroniąca prywatność',
    },
    'local-decider': {
      description:
        'Pozwala małemu lokalnemu modelowi odpowiadać na rutynowe pytania agentów AI do programowania — prośby o uprawnienia, ryzyko poleceń, routing modeli — w Claude Code, Codex i innych. Domyślnie działa w trybie cienia, a w razie błędu nie blokuje pracy (fail-open).',
    },
    'pkg-pages': {
      description:
        'GitHub Actions, które podpisują pakiety .deb i .rpm i publikują je jako repozytoria APT i DNF na GitHub Pages, z podpisywaniem OpenPGP w trybie fail-closed.',
    },
    'plasma-drop': {
      description:
        'Rozwijany launcher aplikacji dla KDE Plasma 6 pod Waylandem: przełączanie w stylu Yakuake dla dowolnej skonfigurowanej aplikacji.',
    },
    'pinot-noir': {
      description:
        'Szybki klient Apache Pinot dla Node.js oparty na undici: tag szablonu sql z bezpiecznym escapowaniem, obsługa silnika wieloetapowego i pula połączeń do analityki w czasie rzeczywistym.',
      highlight: 'Klient do analityki w czasie rzeczywistym',
    },
    'cainary': {
      description:
        'Pokazuje, co śledzą i wysyłają Państwa narzędzia AI oraz otaczające je oprogramowanie do monitorowania urządzeń — i dokąd trafiają te dane. Skaner offline tylko do odczytu dla macOS i Linuksa.',
    },
    'quartz-drop': {
      description:
        'Rozwijane okna w stylu Quake dla dowolnej aplikacji na Macu, wywoływane globalnym skrótem klawiszowym; odpowiednik plasma-drop dla macOS.',
    },
    'fast-rbac': {
      description:
        'Szybka kontrola dostępu oparta na rolach dla Node.js i przeglądarek.',
    },
    'star-forge': {
      description:
        'Nigdy nieblokujące znaczniki w prompcie powłoki: buforujący demon w Rust i maleńki klient, który zawsze odpowiada przed upływem limitu czasu.',
    },
    'memoru': {
      description:
        'Pamięć podręczna LRU oparta na haszach, która usuwa wpisy według zużycia pamięci, a nie czasu czy liczby elementów.',
    },
    'calmemo': {
      description:
        'Kalendarz local-first w wierszu poleceń do świąt, urlopów i ewidencji czasu pracy na plikach iCalendar.',
    },
    'hass-airmaster7plus': {
      description:
        'Integracja Home Assistant dla miernika jakości powietrza AirMaster 7 Plus.',
    },
    'fastify-rbac': {
      description: 'Wtyczka kontroli dostępu opartej na rolach dla Fastify.',
    },
  },
  notFound: {
    title: 'Nie znaleziono strony',
    text: 'Ta strona nie istnieje.',
    back: 'Wróć na stronę główną',
  },
};
