// All page copy lives here, once per language. Add a language by adding a key.

export const links = {
  email: 'dundivet@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dundivet/',
  github: 'https://github.com/dundivet',
  codersrank: 'https://profile.codersrank.io/user/dundivet',
}

const stack = [
  ['PHP', 'Symfony', 'JavaScript', 'Node.js', 'Fastify', 'Vue', 'Python', 'Flask', 'Flutter'],
  ['PHPUnit', 'Playwright', 'PHPStan', 'Rector', 'PHP-CS-Fixer'],
  ['GitLab CI/CD', 'Docker', 'Linux', 'MySQL', 'PostgreSQL'],
  ['Claude Code', 'Codex', 'n8n', 'MCP'],
]

export const content = {
  en: {
    langName: 'English',
    skip: 'Skip to content',
    role: 'Tech Lead & software engineer',
    headline: 'I lead teams and stay in the code every day.',
    lede: 'I build and modernize web platforms with PHP/Symfony, Node.js and Python, and keep them shipping with CI/CD, observability and AI-assisted development.',
    place: 'Sancti Spíritus, Cuba. Working remotely.',
    photoAlt: 'Portrait of Carlos J. Infante Ramos',
    nav: { work: 'Work', stack: 'Tools', career: 'Career', contact: 'Contact' },
    work: {
      title: 'What I do',
      items: [
        {
          term: 'HR and payroll platforms',
          text: 'PHP/Symfony systems for time and attendance, shifts, payroll runs and employee records, deployed for several client companies.',
        },
        {
          term: 'Legacy modernization',
          text: 'Symfony and PHP upgrades that keep the business running, backed by integration and end-to-end tests before anything ships.',
        },
        {
          term: 'Delivery infrastructure',
          text: 'GitLab CI/CD pipelines, self-managed runners, hardened Docker images, automated backups and database administration.',
        },
        {
          term: 'Observability',
          text: 'I designed and built a frontend-tracking and request-telemetry service: a JavaScript client, a Fastify collector on PostgreSQL and dashboards with p95 timings per route.',
        },
        {
          term: 'AI-assisted development',
          text: 'Coding agents working on existing codebases, with shared context files and reusable skills, plus workflow automation with n8n and MCP.',
        },
        {
          term: 'Team and project leadership',
          text: 'Backlog, specs, test plans, code review and releases across several projects, coordinating team leaders, developers and QA.',
        },
      ],
    },
    stack: {
      title: 'Tools I work with',
      groups: ['Languages and frameworks', 'Quality', 'Delivery and data', 'AI and automation'],
    },
    career: {
      title: 'Career',
      note: 'More than 15 years building web software.',
      current: 'Current',
      done: 'Completed',
      stages: [
        {
          when: '2023 to today',
          role: 'Tech Lead & Project Manager',
          where: 'Remote',
          text: 'Technical leadership and hands-on development for HR, payroll and access-control platforms.',
          current: true,
        },
        {
          when: '2022 to 2023',
          role: 'Lead Information Technology Specialist',
          where: 'National Office of Statistics and Information (ONEI), Sancti Spíritus',
          text: 'Lead of the technology group, main developer and DevOps.',
        },
        {
          when: '2017 to 2022',
          role: 'Lead Specialist, Technology Group',
          where: 'Infomed, University of Medical Sciences of Sancti Spíritus',
          text: 'Main developer and DevOps: PHP/Symfony, JavaScript, Linux and MySQL.',
        },
        {
          when: '2015 to 2017',
          role: 'Lead Developer',
          where: 'Web projects',
          text: 'Principal developer across frontend and backend, and software analyst.',
        },
        {
          when: '2011 to 2015',
          role: 'General Specialist',
          where: 'University of Informatics Sciences (UCI), Havana',
          text: 'Started as a trainee in 2011 and moved to General Specialist in 2013.',
        },
      ],
    },
    education: {
      title: 'Education and certification',
      items: [
        { name: 'Engineer in Informatics Sciences', detail: 'University of Informatics Sciences (UCI), 2006 to 2011' },
        { name: 'Accredited Scrum Fundamentals Certification', detail: 'AICS ASFC' },
        { name: 'Languages', detail: 'Spanish and English' },
      ],
    },
    contact: {
      title: 'Get in touch',
      text: 'The fastest way to reach me is email. You can also find me on these profiles.',
      emailLabel: 'Email me',
    },
    footer: 'Built with Vue 3 and Vite.',
    stackItems: stack,
  },

  es: {
    langName: 'Español',
    skip: 'Saltar al contenido',
    role: 'Tech Lead e ingeniero de software',
    headline: 'Lidero equipos y sigo en el código todos los días.',
    lede: 'Construyo y modernizo plataformas web con PHP/Symfony, Node.js y Python, y las mantengo en producción con CI/CD, observabilidad y desarrollo asistido por IA.',
    place: 'Sancti Spíritus, Cuba. Trabajo en remoto.',
    photoAlt: 'Retrato de Carlos J. Infante Ramos',
    nav: { work: 'Trabajo', stack: 'Herramientas', career: 'Trayectoria', contact: 'Contacto' },
    work: {
      title: 'Qué hago',
      items: [
        {
          term: 'Plataformas de RR. HH. y planillas',
          text: 'Sistemas en PHP/Symfony para control de asistencia, turnos, planillas y expedientes de empleados, desplegados en varias empresas cliente.',
        },
        {
          term: 'Modernización de sistemas legados',
          text: 'Migraciones de Symfony y PHP sin detener el negocio, respaldadas por pruebas de integración y de extremo a extremo antes de publicar.',
        },
        {
          term: 'Infraestructura de entrega',
          text: 'Pipelines de GitLab CI/CD, runners propios, imágenes Docker endurecidas, respaldos automatizados y administración de bases de datos.',
        },
        {
          term: 'Observabilidad',
          text: 'Diseñé y construí un servicio de seguimiento de frontend y telemetría por petición: cliente en JavaScript, colector en Fastify sobre PostgreSQL y paneles con tiempos p95 por ruta.',
        },
        {
          term: 'Desarrollo asistido por IA',
          text: 'Agentes de código sobre repositorios existentes, con archivos de contexto compartidos y skills reutilizables, además de automatización con n8n y MCP.',
        },
        {
          term: 'Liderazgo de equipo y proyectos',
          text: 'Backlog, especificaciones, planes de prueba, revisión de código y versiones en varios proyectos, coordinando líderes de equipo, desarrolladores y QA.',
        },
      ],
    },
    stack: {
      title: 'Herramientas con las que trabajo',
      groups: ['Lenguajes y frameworks', 'Calidad', 'Entrega y datos', 'IA y automatización'],
    },
    career: {
      title: 'Trayectoria',
      note: 'Más de 15 años construyendo software web.',
      current: 'Actual',
      done: 'Completado',
      stages: [
        {
          when: '2023 a hoy',
          role: 'Tech Lead y Project Manager',
          where: 'En remoto',
          text: 'Liderazgo técnico y desarrollo directo en plataformas de RR. HH., planillas y control de acceso.',
          current: true,
        },
        {
          when: '2022 a 2023',
          role: 'Especialista principal en Tecnologías de la Información',
          where: 'Oficina Nacional de Estadísticas e Información (ONEI), Sancti Spíritus',
          text: 'Responsable del grupo de tecnología, desarrollador principal y DevOps.',
        },
        {
          when: '2017 a 2022',
          role: 'Especialista principal del Grupo de Tecnología',
          where: 'Infomed, Universidad de Ciencias Médicas de Sancti Spíritus',
          text: 'Desarrollador principal y DevOps: PHP/Symfony, JavaScript, Linux y MySQL.',
        },
        {
          when: '2015 a 2017',
          role: 'Desarrollador líder',
          where: 'Proyectos web',
          text: 'Desarrollador principal de frontend y backend, y analista de software.',
        },
        {
          when: '2011 a 2015',
          role: 'Especialista General',
          where: 'Universidad de las Ciencias Informáticas (UCI), La Habana',
          text: 'Comencé como adiestrado en 2011 y pasé a Especialista General en 2013.',
        },
      ],
    },
    education: {
      title: 'Formación y certificación',
      items: [
        { name: 'Ingeniero en Ciencias Informáticas', detail: 'Universidad de las Ciencias Informáticas (UCI), 2006 a 2011' },
        { name: 'Accredited Scrum Fundamentals Certification', detail: 'AICS ASFC' },
        { name: 'Idiomas', detail: 'Español e inglés' },
      ],
    },
    contact: {
      title: 'Contacto',
      text: 'La vía más rápida para escribirme es el correo. También me encuentras en estos perfiles.',
      emailLabel: 'Escríbeme',
    },
    footer: 'Hecho con Vue 3 y Vite.',
    stackItems: stack,
  },
}
