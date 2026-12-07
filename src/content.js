// All page copy lives here, once per language. Add a language by adding a key.

export const links = {
  email: 'dundivet@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dundivet/',
  github: 'https://github.com/dundivet',
  codersrank: 'https://profile.codersrank.io/user/dundivet',
  site: 'https://dundivet.github.io/',
}

// Facts about the person that do not change with the language. They feed the
// structured data that scripts/prerender.mjs writes into each page.
export const person = {
  name: 'Carlos J. Infante Ramos',
  handle: 'dundivet',
  locality: 'Sancti Spíritus',
  country: 'CU',
  university: 'Universidad de las Ciencias Informáticas',
  languages: ['es', 'en'],
}

export const content = {
  en: {
    langName: 'English',
    seo: {
      title: 'Carlos J. Infante Ramos · Tech Lead & software engineer',
      description:
        'Carlos J. Infante Ramos, Tech Lead & software engineer. PHP/Symfony, Node.js, Python. Legacy modernization, CI/CD, observability, AI-assisted development.',
      ogLocale: 'en_US',
      knowsAbout: ['PHP', 'Symfony', 'Node.js', 'Python', 'Legacy modernization', 'CI/CD', 'Observability', 'AI-assisted development'],
    },
    skip: 'Skip to content',
    role: 'Tech Lead & software engineer',
    place: 'Sancti Spíritus, Cuba',
    since: 'In the trade since 2011',
    photoAlt: 'Portrait of Carlos J. Infante Ramos',
    letter: {
      greeting: 'Hello, I’m Carlos.',
      paragraphs: [
        'I have been building software for the web for more than fifteen years. Most of it in PHP, and nearly all of it with Symfony, which I still defend whenever someone lets me.',
        'These days I lead a team that builds HR and payroll systems, the kind of software that decides whether people get paid correctly and on time. I plan the work and review it, and I still write code every day.',
        'A good part of my job is taking old systems and bringing them forward without stopping the business that depends on them. Tests go in first, then the upgrade. I am, sometimes, a little perfectionist about it.',
        'Lately I work with AI coding agents on real, lived-in codebases, and I build the tooling to see how an application behaves once it is in production. I like learning, and this is a good time for it.',
      ],
      signature: 'Carlos',
    },
    work: {
      title: 'What I spend my days on',
      intro: 'The systems I work on are for HR, payroll and access control. The work itself is software engineering, and it looks like this.',
      items: [
        {
          term: 'Planning and design.',
          text: 'Backlog, specs and the technical design behind them: the data model, where one module ends and the next begins, and what “done” means for developers and QA.',
        },
        {
          term: 'Writing code.',
          text: 'Backend first, in PHP and Symfony: business rules, APIs, queries and database migrations, and the long tail of fixes that only real users find.',
        },
        {
          term: 'Old code, made current.',
          text: 'Framework and language upgrades on systems that cannot stop, done with the tests in place first so nothing breaks quietly.',
        },
        {
          term: 'Tests and code quality.',
          text: 'Unit, integration and end-to-end suites, static analysis and automated refactoring, so a change can be trusted before it is merged.',
        },
        {
          term: 'Review and releases.',
          text: 'I review merge requests, keep the branches for each client in order, write the changelog and ship the version.',
        },
        {
          term: 'Pipelines and infrastructure.',
          text: 'GitLab pipelines, our own runners, Docker images I patch myself, backups, and the databases underneath it all.',
        },
        {
          term: 'Seeing what happens in production.',
          text: 'I designed and built a small telemetry service: a JavaScript tracker, a Fastify collector on PostgreSQL, and dashboards that show which routes are slow.',
        },
        {
          term: 'Working with agents.',
          text: 'Coding agents on existing repositories, with shared context files and reusable skills, and automation with n8n and MCP.',
        },
      ],
    },
    tools: {
      title: 'Tools on the desk',
      rows: [
        ['Most days', 'PHP, Symfony, JavaScript'],
        ['Often', 'Node.js, Fastify, Vue, Python, Flask'],
        ['For testing', 'PHPUnit, Playwright, PHPStan, Rector'],
        ['For shipping', 'GitLab CI/CD, Docker, Linux, MySQL, PostgreSQL'],
        ['Lately', 'Claude Code, Codex, n8n, MCP'],
        ['On the side', 'Flutter'],
      ],
    },
    career: {
      title: 'Where I have worked',
      columns: ['Years', 'Position', 'Place'],
      rows: [
        ['2023 – today', 'Tech Lead & Project Manager', 'Remote, on HR, payroll and access-control platforms'],
        ['2022 – 2023', 'Lead Information Technology Specialist', 'National Office of Statistics and Information (ONEI), Sancti Spíritus'],
        ['2017 – 2022', 'Lead Specialist, Technology Group', 'Infomed, University of Medical Sciences of Sancti Spíritus'],
        ['2015 – 2017', 'Lead Developer', 'Web projects, frontend and backend'],
        ['2011 – 2015', 'Trainee, then General Specialist', 'University of Informatics Sciences (UCI), Havana'],
      ],
    },
    studies: {
      title: 'Studies',
      lines: [
        'Engineer in Informatics Sciences, University of Informatics Sciences (UCI), Havana, 2006 – 2011.',
        'Accredited Scrum Fundamentals Certification (AICS ASFC).',
        'I work in Spanish and English.',
      ],
    },
    contact: {
      title: 'Write to me',
      text: 'Email is the surest way to find me.',
      elsewhere: 'Elsewhere',
    },
    colophon: 'Built with Vue 3 and Vite. Set in Archivo and IBM Plex Mono.',
    language: 'Language',
    cv: {
      button: 'Download CV',
      hint: 'PDF, one page',
      file: '/cv/carlos-j-infante-ramos-cv-en.pdf',
      profile: 'Profile',
    },
    card: {
      text: 'CARLOS J. INFANTE RAMOS  TECH LEAD & SOFTWARE ENGINEER',
      caption: 'The holes are not decoration. They spell my name and my trade in Hollerith code, the way an 80-column card would.',
      alt: 'An 80-column punch card punched with: Carlos J. Infante Ramos, Tech Lead and software engineer.',
    },
    flow: { start: 'Start, 2011', now: 'Today' },
  },

  es: {
    langName: 'Español',
    seo: {
      title: 'Carlos J. Infante Ramos · Tech Lead e ingeniero de software',
      description:
        'Carlos J. Infante Ramos, Tech Lead e ingeniero de software. PHP/Symfony, Node.js, Python. Modernización de sistemas heredados, CI/CD, observabilidad e IA.',
      ogLocale: 'es_ES',
      knowsAbout: ['PHP', 'Symfony', 'Node.js', 'Python', 'Modernización de sistemas heredados', 'CI/CD', 'Observabilidad', 'Desarrollo asistido por IA'],
    },
    skip: 'Saltar al contenido',
    role: 'Tech Lead e ingeniero de software',
    place: 'Sancti Spíritus, Cuba',
    since: 'En el oficio desde 2011',
    photoAlt: 'Retrato de Carlos J. Infante Ramos',
    letter: {
      greeting: 'Hola, soy Carlos.',
      paragraphs: [
        'Llevo más de quince años haciendo software para la web. Casi todo en PHP y casi siempre con Symfony, que sigo defendiendo cada vez que me dejan.',
        'Hoy lidero un equipo que construye sistemas de recursos humanos y planillas, ese tipo de software del que depende que a la gente le paguen bien y a tiempo. Planifico el trabajo, lo reviso y sigo escribiendo código todos los días.',
        'Buena parte de mi trabajo es tomar sistemas viejos y traerlos al presente sin detener el negocio que depende de ellos. Primero las pruebas, después la migración. A veces soy un poco perfeccionista con eso.',
        'Últimamente trabajo con agentes de IA sobre código real, con historia, y construyo las herramientas para ver cómo se comporta una aplicación cuando ya está en producción. Me gusta aprender, y este es un buen momento para hacerlo.',
      ],
      signature: 'Carlos',
    },
    work: {
      title: 'En qué se me van los días',
      intro: 'Los sistemas en los que trabajo son de recursos humanos, planillas y control de acceso. El trabajo en sí es ingeniería de software, y se ve así.',
      items: [
        {
          term: 'Planificación y diseño.',
          text: 'Backlog, especificaciones y el diseño técnico que hay detrás: el modelo de datos, dónde termina un módulo y empieza el siguiente, y qué significa «terminado» para desarrolladores y QA.',
        },
        {
          term: 'Escribir código.',
          text: 'Sobre todo backend, en PHP y Symfony: reglas de negocio, APIs, consultas y migraciones de base de datos, y la larga cola de correcciones que solo encuentran los usuarios reales.',
        },
        {
          term: 'Código viejo, puesto al día.',
          text: 'Migraciones de framework y de lenguaje en sistemas que no pueden detenerse, con las pruebas listas antes para que nada se rompa en silencio.',
        },
        {
          term: 'Pruebas y calidad del código.',
          text: 'Suites unitarias, de integración y de extremo a extremo, análisis estático y refactorización automatizada, para poder confiar en un cambio antes de fusionarlo.',
        },
        {
          term: 'Revisión y versiones.',
          text: 'Reviso merge requests, mantengo en orden las ramas de cada cliente, escribo el changelog y publico la versión.',
        },
        {
          term: 'Pipelines e infraestructura.',
          text: 'Pipelines de GitLab, runners propios, imágenes Docker que parcheo yo mismo, respaldos y las bases de datos que hay debajo.',
        },
        {
          term: 'Ver qué pasa en producción.',
          text: 'Diseñé y construí un pequeño servicio de telemetría: un tracker en JavaScript, un colector en Fastify sobre PostgreSQL y paneles que muestran qué rutas van lentas.',
        },
        {
          term: 'Trabajar con agentes.',
          text: 'Agentes de código sobre repositorios existentes, con archivos de contexto compartidos y skills reutilizables, y automatización con n8n y MCP.',
        },
      ],
    },
    tools: {
      title: 'Herramientas sobre la mesa',
      rows: [
        ['Casi a diario', 'PHP, Symfony, JavaScript'],
        ['A menudo', 'Node.js, Fastify, Vue, Python, Flask'],
        ['Para probar', 'PHPUnit, Playwright, PHPStan, Rector'],
        ['Para publicar', 'GitLab CI/CD, Docker, Linux, MySQL, PostgreSQL'],
        ['Últimamente', 'Claude Code, Codex, n8n, MCP'],
        ['Por mi cuenta', 'Flutter'],
      ],
    },
    career: {
      title: 'Dónde he trabajado',
      columns: ['Años', 'Puesto', 'Lugar'],
      rows: [
        ['2023 – hoy', 'Tech Lead y Project Manager', 'En remoto, en plataformas de RR. HH., planillas y control de acceso'],
        ['2022 – 2023', 'Especialista principal en Tecnologías de la Información', 'Oficina Nacional de Estadísticas e Información (ONEI), Sancti Spíritus'],
        ['2017 – 2022', 'Especialista principal del Grupo de Tecnología', 'Infomed, Universidad de Ciencias Médicas de Sancti Spíritus'],
        ['2015 – 2017', 'Desarrollador líder', 'Proyectos web, frontend y backend'],
        ['2011 – 2015', 'Adiestrado y luego Especialista General', 'Universidad de las Ciencias Informáticas (UCI), La Habana'],
      ],
    },
    studies: {
      title: 'Estudios',
      lines: [
        'Ingeniero en Ciencias Informáticas, Universidad de las Ciencias Informáticas (UCI), La Habana, 2006 – 2011.',
        'Accredited Scrum Fundamentals Certification (AICS ASFC).',
        'Trabajo en español y en inglés.',
      ],
    },
    contact: {
      title: 'Escríbeme',
      text: 'El correo es la forma más segura de encontrarme.',
      elsewhere: 'También en',
    },
    colophon: 'Hecho con Vue 3 y Vite. Compuesto en Archivo e IBM Plex Mono.',
    language: 'Idioma',
    cv: {
      button: 'Descargar CV',
      hint: 'PDF, una página',
      file: '/cv/carlos-j-infante-ramos-cv-es.pdf',
      profile: 'Perfil',
    },
    card: {
      text: 'CARLOS J. INFANTE RAMOS  TECH LEAD E INGENIERO DE SOFTWARE',
      caption: 'Los agujeros no son adorno. Deletrean mi nombre y mi oficio en código Hollerith, como lo haría una tarjeta de 80 columnas.',
      alt: 'Una tarjeta perforada de 80 columnas que dice: Carlos J. Infante Ramos, Tech Lead e ingeniero de software.',
    },
    flow: { start: 'Inicio, 2011', now: 'Hoy' },
  },
}
