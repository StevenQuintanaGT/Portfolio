// All interface text lives here. Edit both `en` and `es` to keep routes in sync.
// Project entries live in src/content/projects/{en,es}/.

export const languages = {
  en: 'English',
  es: 'Español',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'meta.title': 'Steven Quintana — Cybersecurity · Cloud',
    'meta.description':
      'Steven Quintana — Information Systems Engineering graduate (coursework completed) focused on Cloud architecture, Zero Trust, and defensive security.',

    'nav.label': 'Main navigation',
    'nav.home': 'msquintana.com — Home',
    'nav.projects': 'Projects',
    'nav.writing': 'Writing',
    'nav.background': 'Background',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.langLabel': 'Language selector',
    'nav.switch': 'Ver en español',
    'nav.themeDark': 'Switch to dark mode',
    'nav.themeLight': 'Switch to light mode',

    'hero.availability': 'Available · Cybersecurity & Cloud',
    'hero.role': 'CYBERSECURITY · CLOUD',
    'hero.tagline':
      'Information Systems Engineering graduate focused on cloud architecture, Zero Trust access, and defensive security.',
    'hero.tagline2':
      'Building hardened infrastructure and writing practical technical notes from Guatemala.',
    'hero.visualAlt': 'Monochromatic astronomical illustration of a black hole with accretion disk and orbital rings',

    'projects.heading': 'Projects',
    'projects.problem': 'Problem',
    'projects.solution': 'Solution',
    'projects.readNote': 'Technical note',
    'projects.viewDemo': 'Live site',
    'projects.viewRepo': 'Repository',
    'projects.prev': 'Previous project',
    'projects.next': 'Next project',
    'projects.carouselLabel': 'Featured projects carousel',

    'writing.heading': 'Recent Writing',
    'writing.all': 'All writing',
    'writing.minShort': '{n} min',

    'background.heading': 'Background & Credentials',
    'background.summaryTitle': 'Profile',
    'background.p1':
      'Completed Information Systems Engineering coursework at Universidad Mariano Gálvez de Guatemala, specializing in defensive security, hardened cloud infrastructure, and reproducible Linux systems.',
    'background.location': 'Guatemala',
    'background.languages': 'Spanish (native) · English (technical)',

    'experience.heading': 'Experience',
    'experience.employer': 'Municipality of Monjas, Jalapa',
    'experience.omas': 'Head of the Municipal Water & Sanitation Office (OMAS)',
    'experience.omas.period': '2025.03 — PRESENT',
    'experience.omas.summary':
      'Lead a six-person technical and administrative team; coordinate field operations, service resolution, and official reporting.',
    'experience.ospm': 'Assistant, Municipal Public Services Office (OSPM)',
    'experience.ospm.period': '2024.08 — 2025.02',
    'experience.ospm.summary':
      'Managed service intake, operational records, supply inventory, and field verification of public works.',

    'stack.heading': 'Technical Focus',
    'skills.cloud': 'Cloud',
    'skills.security': 'Security',
    'skills.systems': 'Systems',
    'skills.ipv4': 'IPv4 Subnetting',

    'certs.heading': 'Certifications',
    'certs.completed': 'Earned',
    'certs.inProgress': 'In progress / Admitted',
    'certs.credly': 'Credly',
    'certs.status.completed': 'Completed',
    'certs.status.earned': 'Certified',
    'certs.status.preparing': 'In preparation',
    'certs.status.admitted': 'Admitted · 2027',
    'certs.nse.expiry': 'Valid through Nov 2028',
    'certs.nse2.expiry': 'Valid through Dec 2028',

    'education.heading': 'Education',
    'education.degree': 'B.S. Information Systems Engineering',
    'education.degree.issuer': 'Universidad Mariano Gálvez de Guatemala',
    'education.degree.period': '2022–2026 · Coursework completed',
    'education.masters': "Master's in Information Security",
    'education.masters.issuer': 'Universidad Mariano Gálvez de Guatemala',
    'education.masters.period': 'Starting 2027',
    'education.irsi': 'IRSI 2027 Certification Program (Cybersecurity Scholarship)',
    'education.irsi.issuer': 'IRSI',

    'contact.heading': 'Contact',
    'contact.text':
      'Available for junior roles in Cloud Infrastructure, Systems, or Defensive Cybersecurity.',
    'contact.copy': 'Copy email',
    'contact.copied': 'Copied ✓',
    'contact.copyFailed': 'Copy failed',

    'footer.built': 'Astro · Cloudflare Pages',
    'footer.top': 'Top',

    'blog.metaTitle': 'Writing — Steven Quintana',
    'blog.description': 'Technical notes, guides, and architecture write-ups on networking, cloud, and security.',
    'blog.intro': 'Technical notes, guides, and architecture write-ups on networking, cloud infrastructure, and defensive security.',
    'blog.empty': 'No articles published yet.',
    'blog.readingTime': '{n} min read',
    'blog.updated': 'Updated',
    'blog.draft': 'Draft',
    'blog.back': 'All writing',
    'blog.onThisPage': 'Contents',
    'blog.copyCode': 'Copy',
    'blog.codeCopied': 'Copied ✓',
    'blog.copyFailed': 'Error',
    'blog.enlargeImage': 'Enlarge image',
    'blog.enlargeLabel': 'Zoom',
    'blog.imageView': 'Enlarged image',
    'blog.originalImage': 'Original size',
    'blog.closeImage': 'Close',
    'blog.scrollTable': 'Scrollable table',
    'blog.tags': 'Topics',
    'blog.allPosts': 'All',
    'blog.tagTitle': 'Writing tagged',
    'blog.rss': 'RSS',
    'blog.prev': 'Newer',
    'blog.next': 'Older',
    'blog.more': 'More writing',
    'blog.lang.es': 'Spanish',
    'blog.lang.en': 'English',

    'notFound.title': '404 — Not Found',
    'notFound.heading': 'Page not found',
    'notFound.text': 'The requested coordinates do not exist on this atlas or have been relocated.',
    'notFound.home': 'Return home',
    'notFound.blog': 'Browse writing',
  },
  es: {
    'meta.title': 'Steven Quintana — Ciberseguridad · Nube',
    'meta.description':
      'Steven Quintana — Egresado de Ingeniería en Sistemas (pensum cerrado) enfocado en arquitectura Cloud, Zero Trust y seguridad defensiva.',

    'nav.label': 'Navegación principal',
    'nav.home': 'msquintana.com — Inicio',
    'nav.projects': 'Proyectos',
    'nav.writing': 'Escritos',
    'nav.background': 'Trayectoria',
    'nav.contact': 'Contacto',
    'nav.menu': 'Menú',
    'nav.langLabel': 'Selector de idioma',
    'nav.switch': 'View in English',
    'nav.themeDark': 'Cambiar a modo oscuro',
    'nav.themeLight': 'Cambiar a modo claro',

    'hero.availability': 'Disponible · Ciberseguridad y Nube',
    'hero.role': 'CIBERSEGURIDAD · NUBE',
    'hero.tagline':
      'Ingeniería en Sistemas con enfoque en arquitectura Cloud, acceso Zero Trust y seguridad defensiva.',
    'hero.tagline2':
      'Construyendo infraestructura endurecida y documentación técnica desde Guatemala.',
    'hero.visualAlt': 'Ilustración astronómica monocromática de un agujero negro con disco de acreción y anillos orbitales',

    'projects.heading': 'Proyectos',
    'projects.problem': 'Problema',
    'projects.solution': 'Solución',
    'projects.readNote': 'Nota técnica',
    'projects.viewDemo': 'Sitio en vivo',
    'projects.viewRepo': 'Repositorio',
    'projects.prev': 'Proyecto anterior',
    'projects.next': 'Proyecto siguiente',
    'projects.carouselLabel': 'Carrusel de proyectos destacados',

    'writing.heading': 'Escritos Recientes',
    'writing.all': 'Todos los escritos',
    'writing.minShort': '{n} min',

    'background.heading': 'Formación y Trayectoria',
    'background.summaryTitle': 'Perfil',
    'background.p1':
      'Cierre de pensum en Ingeniería en Sistemas de Información y Ciencias de la Computación (UMG), orientado a seguridad defensiva, arquitectura en la nube y administración reproducible en Linux.',
    'background.location': 'Guatemala',
    'background.languages': 'Español (nativo) · Inglés (técnico)',

    'experience.heading': 'Experiencia profesional',
    'experience.employer': 'Municipalidad de Monjas, Jalapa',
    'experience.omas': 'Encargado de la Oficina Municipal de Agua y Saneamiento (OMAS)',
    'experience.omas.period': '2025.03 — ACTUALIDAD',
    'experience.omas.summary':
      'Liderazgo de un equipo de seis personas (técnicos y administrativos), planificación operativa, seguimiento de incidencias e informes oficiales.',
    'experience.ospm': 'Asistente, Oficina de Servicios Públicos Municipales (OSPM)',
    'experience.ospm.period': '2024.08 — 2025.02',
    'experience.ospm.summary':
      'Gestión de solicitudes ciudadanas, control documental, inventarios y verificación de trabajos en campo.',

    'stack.heading': 'Stack técnico',
    'skills.cloud': 'Nube',
    'skills.security': 'Seguridad',
    'skills.systems': 'Sistemas',
    'skills.ipv4': 'Subnetting IPv4',

    'certs.heading': 'Certificaciones',
    'certs.completed': 'Obtenidas',
    'certs.inProgress': 'En curso / Admitido',
    'certs.credly': 'Credly',
    'certs.status.completed': 'Completado',
    'certs.status.earned': 'Certificado',
    'certs.status.preparing': 'En preparación',
    'certs.status.admitted': 'Admitido · 2027',
    'certs.nse.expiry': 'Vigente hasta nov 2028',
    'certs.nse2.expiry': 'Vigente hasta dic 2028',

    'education.heading': 'Formación académica',
    'education.degree': 'Ingeniería en Sistemas de Información',
    'education.degree.issuer': 'Universidad Mariano Gálvez de Guatemala',
    'education.degree.period': '2022–2026 · Pensum cerrado',
    'education.masters': 'Maestría en Seguridad Informática',
    'education.masters.issuer': 'Universidad Mariano Gálvez de Guatemala',
    'education.masters.period': 'Inicio 2027',
    'education.irsi': 'Programa de Certificación IRSI 2027 (Beca)',
    'education.irsi.issuer': 'IRSI',

    'contact.heading': 'Contacto',
    'contact.text':
      'Disponible para roles junior en Infraestructura Cloud, Sistemas o Ciberseguridad defensiva.',
    'contact.copy': 'Copiar correo',
    'contact.copied': 'Copiado ✓',
    'contact.copyFailed': 'No se pudo copiar',

    'footer.built': 'Astro · Cloudflare Pages',
    'footer.top': 'Arriba',

    'blog.metaTitle': 'Escritos — Steven Quintana',
    'blog.description': 'Notas técnicas, guías y ensayos sobre redes, arquitectura en la nube y seguridad.',
    'blog.intro': 'Notas técnicas, guías y ensayos sobre redes, infraestructura en la nube y seguridad defensiva.',
    'blog.empty': 'Todavía no hay artículos publicados.',
    'blog.readingTime': '{n} min de lectura',
    'blog.updated': 'Actualizado',
    'blog.draft': 'Borrador',
    'blog.back': 'Todos los escritos',
    'blog.onThisPage': 'Contenido',
    'blog.copyCode': 'Copiar',
    'blog.codeCopied': 'Copiado ✓',
    'blog.copyFailed': 'Error',
    'blog.enlargeImage': 'Ampliar imagen',
    'blog.enlargeLabel': 'Ampliar',
    'blog.imageView': 'Imagen ampliada',
    'blog.originalImage': 'Tamaño original',
    'blog.closeImage': 'Cerrar',
    'blog.scrollTable': 'Tabla desplazable',
    'blog.tags': 'Temas',
    'blog.allPosts': 'Todos',
    'blog.tagTitle': 'Escritos en',
    'blog.rss': 'RSS',
    'blog.prev': 'Más reciente',
    'blog.next': 'Anterior',
    'blog.more': 'Más escritos',
    'blog.lang.es': 'Español',
    'blog.lang.en': 'Inglés',

    'notFound.title': '404 — No encontrada',
    'notFound.heading': 'Página no encontrada',
    'notFound.text': 'Las coordenadas solicitadas no existen en este atlas o fueron reubicadas.',
    'notFound.home': 'Volver al inicio',
    'notFound.blog': 'Explorar escritos',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export const skills = {
  cloud: ['AWS', 'Cloudflare Workers', 'Cloudflare Access (Zero Trust)', 'Cloudflare DNS', 'Email Routing'],
  security: ['Zero Trust', 'Nmap', 'Web Hardening (CSP, HSTS, security.txt)', 'DNS'],
  systems: ['Linux (Arch, Ubuntu, Fedora)', 'Windows Server', 'Bash', 'Docker', 'Git'],
} as const;

export function getExperience(lang: Lang) {
  const t = useTranslations(lang);
  return [
    {
      title: t('experience.omas'),
      employer: t('experience.employer'),
      period: t('experience.omas.period'),
      summary: t('experience.omas.summary'),
    },
    {
      title: t('experience.ospm'),
      employer: t('experience.employer'),
      period: t('experience.ospm.period'),
      summary: t('experience.ospm.summary'),
    },
  ];
}

export function getEducation(lang: Lang) {
  const t = useTranslations(lang);
  return [
    {
      title: t('education.masters'),
      school: t('education.masters.issuer'),
      period: t('education.masters.period'),
      active: true,
    },
    {
      title: t('education.degree'),
      school: t('education.degree.issuer'),
      period: t('education.degree.period'),
      active: false,
    },
  ];
}

export function getCredentials(lang: Lang) {
  const t = useTranslations(lang);
  return {
    completed: [
      {
        name: 'Fortinet NSE 2 Certified in Cybersecurity',
        issuer: `Fortinet · ${t('certs.nse2.expiry')}`,
        meta: t('certs.status.earned'),
        badge: '/badges/fortinet-nse2.webp',
        url: 'https://www.credly.com/badges/6aab7e32-3709-4973-b5a0-32f2692ec75f/public_url',
      },
      {
        name: 'Fortinet NSE 1 Certified in Cybersecurity',
        issuer: `Fortinet · ${t('certs.nse.expiry')}`,
        meta: t('certs.status.earned'),
        badge: '/badges/fortinet-nse1.webp',
        url: 'https://www.credly.com/badges/3d05a324-57a5-4153-a8f1-36660cdbf470/public_url',
      },
      {
        name: 'Fortinet Cybersecurity & Cloud Fundamentals 1.0',
        issuer: 'Fortinet · 2026',
        meta: t('certs.status.completed'),
        badge: '/badges/fortinet-cloud-fundamentals.webp',
        url: 'https://www.credly.com/badges/847d841e-ab47-46db-9687-e89d711de0e2/public_url',
      },
      {
        name: 'Introduction to Cybersecurity',
        issuer: 'Cisco · 2026',
        meta: t('certs.status.completed'),
        badge: '/badges/cisco-intro-cyber.webp',
        url: 'https://www.credly.com/badges/e44d2fd3-30a2-492c-881e-9d6676014bed/public_url',
      },
    ],
    inProgress: [
      {
        name: 'AWS Certified Cloud Practitioner (CLF-C02)',
        issuer: 'Amazon Web Services',
        meta: t('certs.status.preparing'),
      },
      {
        name: 'Cisco CCST Cybersecurity',
        issuer: 'Cisco',
        meta: t('certs.status.preparing'),
      },
      {
        name: t('education.irsi'),
        issuer: t('education.irsi.issuer'),
        meta: t('certs.status.admitted'),
      },
    ],
  };
}
