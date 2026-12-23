const capabilities = [
  {
    title: 'Web foundations',
    description: 'I’m certified in HTML, CSS and JavaScript through COITB.',
    skills: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    title: 'React coursework',
    description:
      'At ERA Solutions, I’m learning to build responsive pages with reusable components.',
    skills: [
      'React',
      'JSX',
      'Component-based development',
      'Responsive web design',
    ],
  },
  {
    title: 'Portfolio tools',
    description:
      'I’m getting hands-on practice with these tools as I develop this site.',
    skills: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Visual Studio Code'],
  },
];

const projects = [
  {
    number: '01',
    title: 'Personal Developer Portfolio',
    category: 'Personal project · In development',
    description:
      'I started this site with an AI-assisted scaffold. I’m reviewing the code and refining the design as I add projects, skills and experience.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    theme: 'cobalt',
  },
  {
    number: '02',
    title: 'Coffee Website',
    category: 'Course project',
    description:
      'I’m building a coffee-themed website to practice writing JSX, organizing React components, importing them and rendering lists.',
    tags: ['React', 'JSX'],
    theme: 'teal',
  },
];

const training = [
  {
    title: 'Certified HTML/CSS Web Designer',
    provider: 'COITB',
    detail: 'Issued October 24, 2026',
  },
  {
    title: 'JavaScript Certification',
    provider: 'COITB',
    detail: 'Passed November 28, 2026 · 87%',
  },
  {
    title: 'Software Development Coursework',
    provider: 'ERA Solutions',
    detail: 'React coursework in progress',
  },
];

const en = {
  ...{
    role: 'Web developer in training',
    lead: 'I’m learning React at ERA Solutions and serving as a Specialist in the U.S. Army Reserve. I’m looking for a remote, entry-level web development role.',
    view: 'View projects',
    touch: 'Get in touch',
    bilingual: 'English & Spanish',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    history: 'Work history',
    training: 'Training & certifications',
    languages: 'Languages',
    levels: 'Spanish (native) · English (fluent)',
    availability: 'Open to remote, entry-level web development opportunities.',
    home: 'Home',
    open: 'Open navigation',
    close: 'Close navigation',
    nav: 'Primary navigation',
    contact: 'Contact',
    play: 'Play aurora',
    pause: 'Pause aurora',
    top: 'Back to top',
    change: 'Change language',
    jobs: [
      [
        'Ammunition Specialist (89B)',
        'U.S. Army Reserve · Aguadilla, PR · Jan 2024–present',
        'I maintain inventory records and work with my team to receive, inspect and store materials on tight schedules. I completed a 2025 mobilization in Iraq and Kuwait, earned a promotion to Specialist (E-4) and received the Army Achievement Medal.',
      ],
      [
        'Field Documentation Assistant',
        'CR Consultor · Bosque Urbano, Puerto Rico · 2019–present, occasional since Jan 2024',
        'I help an arborist document field inspections, recording measurements, locations and observations for reports.',
      ],
      [
        'Back-of-House Associate',
        'Burlington · Mayagüez, PR · Sep–Dec 2026',
        'I processed incoming merchandise, organized stock and helped replenish shelves.',
      ],
      [
        'Independent Sales Contractor',
        'Carico · Puerto Rico · Nov 2026',
        'I presented products to customers and explained their benefits.',
      ],
      [
        'Kitchen Maintenance',
        'Mr. Special · Puerto Rico · Aug–Nov 2022',
        'I kept the kitchen sanitary, organized supplies and supported coworkers during busy shifts.',
      ],
    ],
  },
  capabilities,
  work: projects,
  certificates: training,
};
const es: typeof en = {
  ...{
    role: 'Desarrollador web en formación',
    lead: 'Estudio React en ERA Solutions y sirvo como especialista en la Reserva del Ejército de Estados Unidos. Busco mi primer empleo remoto en desarrollo web.',
    view: 'Ver proyectos',
    touch: 'Escríbeme',
    bilingual: 'Inglés y español',
    projects: 'Proyectos',
    skills: 'Habilidades',
    experience: 'Experiencia',
    history: 'Historial laboral',
    training: 'Formación y certificaciones',
    languages: 'Idiomas',
    levels: 'Español (nativo) · Inglés (fluido)',
    availability:
      'Busco oportunidades de trabajo remoto como desarrollador web junior.',
    home: 'Inicio',
    open: 'Abrir menú',
    close: 'Cerrar menú',
    nav: 'Navegación principal',
    contact: 'Contacto',
    play: 'Reproducir la aurora',
    pause: 'Pausar la aurora',
    top: 'Volver arriba',
    change: 'Cambiar idioma',
    jobs: [
      [
        'Especialista en municiones (89B)',
        'Reserva del Ejército de Estados Unidos · Aguadilla, PR · Enero de 2024–actualidad',
        'Mantengo al día los registros de inventario y trabajo en equipo para recibir, inspeccionar y almacenar materiales en plazos ajustados. En 2025 participé en una movilización en Irak y Kuwait. Ascendí al rango de especialista (E-4) y recibí la condecoración Army Achievement Medal.',
      ],
      [
        'Asistente de documentación de campo',
        'CR Consultor · Bosque Urbano, Puerto Rico · 2019–actualidad, de forma ocasional desde enero de 2024',
        'Ayudo a un arborista a documentar las inspecciones de campo. Registro medidas, ubicaciones y observaciones para los informes.',
      ],
      [
        'Asociado de almacén',
        'Burlington · Mayagüez, PR · Septiembre–diciembre de 2026',
        'Recibí y procesé mercancía, organicé el inventario y ayudé a reabastecer los estantes.',
      ],
      [
        'Contratista independiente de ventas',
        'Carico · Puerto Rico · Noviembre de 2026',
        'Presenté productos a los clientes y les expliqué sus beneficios.',
      ],
      [
        'Mantenimiento de cocina',
        'Mr. Special · Puerto Rico · Agosto–noviembre de 2022',
        'Mantuve la cocina limpia y desinfectada, organicé los suministros y apoyé a mis compañeros en los turnos de mayor actividad.',
      ],
    ],
  },
  capabilities: [
    {
      ...capabilities[0],
      title: 'Fundamentos del desarrollo web',
      description:
        'Cuento con certificaciones de COITB en HTML, CSS y JavaScript.',
    },
    {
      title: 'Curso de React',
      description:
        'En ERA Solutions aprendo a crear páginas adaptables a distintas pantallas con componentes reutilizables.',
      skills: [
        'React',
        'JSX',
        'Desarrollo basado en componentes',
        'Diseño web adaptable',
      ],
    },
    {
      ...capabilities[2],
      title: 'Herramientas del portafolio',
      description:
        'Practico con estas herramientas mientras desarrollo este sitio.',
    },
  ],
  work: [
    {
      ...projects[0],
      title: 'Portafolio personal',
      category: 'Proyecto personal · En desarrollo',
      description:
        'Comencé este sitio con una estructura inicial creada con ayuda de IA. Reviso el código y ajusto el diseño a medida que añado proyectos, habilidades y experiencia.',
    },
    {
      ...projects[1],
      title: 'Sitio web sobre café',
      category: 'Proyecto de curso',
      description:
        'Estoy creando un sitio sobre café para practicar cómo escribir JSX, organizar e importar componentes de React y mostrar listas.',
    },
  ],
  certificates: [
    {
      ...training[0],
      title: 'Certificación en diseño web con HTML y CSS',
      detail: 'Emitida el 24 de octubre de 2026',
    },
    {
      ...training[1],
      title: 'Certificación en JavaScript',
      detail: 'Examen aprobado el 28 de noviembre de 2026 · 87 %',
    },
    {
      ...training[2],
      title: 'Formación en desarrollo de software',
      detail: 'Curso de React en progreso',
    },
  ],
};
export const translations = { en, es };
export type Language = keyof typeof translations;
export const metadataByLanguage = {
  en: {
    title: 'Ignacio José García Padilla | Web Developer in Training',
    description:
      'Explore Ignacio José García Padilla’s web projects, React coursework, HTML/CSS and JavaScript certifications, and U.S. Army Reserve experience in logistics.',
  },
  es: {
    title: 'Ignacio José García Padilla | Desarrollador web en formación',
    description:
      'Conoce los proyectos web de Ignacio José García Padilla, su formación en React, sus certificaciones en HTML, CSS y JavaScript y su experiencia en logística en la Reserva del Ejército de Estados Unidos.',
  },
};
