export const PROJECT_FILTERS = [
  { id: 'all', label: 'Tutti' },
  { id: 'frontend', label: 'Siti Web' },
  { id: 'fullstack', label: 'Gestionali' },
  { id: 'mobile', label: 'Mobile' },
];

export const PROJECTS = [
  {
    id: 'gestionale-magazzino',
    number: '01',
    title: 'Gestionale Magazzino & Ordini',
    subtitle: 'Web App Full-Stack & Dashboard Operativa',
    year: '2026',
    categories: ['fullstack'],
    description:
      'Applicazione web full-stack per anagrafiche, scorte e reportistica, pensata per sostituire i fogli di calcolo.',
    stack: ['React', 'Python', 'PostgreSQL'],
    mockup: 'dashboard',
    demoLabel: 'Video Demo ↗',
    demoSubtitle: 'Video Walkthrough & Account Demo',
    demoDescription:
      'Questo gestionale permette di filtrare le giacenze in tempo reale, generare ordini fornitori e visualizzare lo storico movimenti su database PostgreSQL tramite API Python.',
    githubUrl: 'https://github.com',
  },
  {
    id: 'studio-architettura',
    number: '02',
    title: 'Studio Architettura — Sito Vetrina',
    subtitle: 'Sito Web Editoriale & Portfolio Progetti',
    year: '2026',
    categories: ['frontend'],
    description:
      'Sito web responsivo ad alte prestazioni con gerarchia tipografica chiara e architettura ottimizzata per mobile.',
    stack: ['HTML5', 'CSS3', 'React'],
    mockup: 'architecture',
    demoLabel: 'Live Demo ↗',
    demoSubtitle: 'Live Demo Pubblica (Vercel / GitHub Pages)',
    demoDescription:
      'Sito vetrina statico ottimizzato con punteggio Lighthouse 100/100 su prestazioni e accessibilità, layout fluido CSS Grid e animazioni leggere.',
    githubUrl: 'https://github.com',
  },
  {
    id: 'piattaforma-editoriale',
    number: '03',
    title: 'Piattaforma Editoriale & Catalogo',
    subtitle: 'Sito Strutturato a Componenti & API REST',
    year: '2025',
    categories: ['fullstack', 'frontend'],
    description:
      'Interfaccia modulare a componenti riutilizzabili con API REST in Express.js e contenuti su PostgreSQL.',
    stack: ['React', 'Express.js', 'PostgreSQL'],
    mockup: 'catalog',
    demoLabel: 'Live Demo ↗',
    demoSubtitle: 'Live Demo & Esploratore API',
    demoDescription:
      'Architettura frontend in React collegata a un backend Express.js con filtri multipli, ricerca istantanea e paginazione lato server.',
    githubUrl: 'https://github.com',
  },
  {
    id: 'prototipo-mobile',
    number: '04',
    title: 'Prototipo App Mobile — Lab',
    subtitle: 'Sviluppo Mobile & Flussi Utente Essenziali',
    year: '2026',
    categories: ['mobile'],
    description:
      'Prototipo mobile focalizzato su usabilità, gerarchia visiva su schermi ridotti e navigazione essenziale.',
    stack: ['Mobile Dev', 'UI Design'],
    mockup: 'mobile',
    demoLabel: 'Anteprima ↗',
    demoSubtitle: 'Anteprima Interattiva & Flussi',
    demoDescription:
      'Progetto sperimentale nato dallo studio dello sviluppo mobile: interfaccia pulita pensata per l’uso ad una mano e tempi di caricamento immediati.',
    githubUrl: 'https://github.com',
  },
];
