export type ResourceType = "video" | "article" | "course" | "pdf" | "tool" | "dataset" | "template";

export type ResourceLevel = "beginner" | "intermediate" | "advanced";

export interface Resource {
  title: string;
  url: string;
  type: ResourceType;
  level: ResourceLevel;
  language: "es" | "en" | "bilingual";
  description: string;
}

export interface Module {
  title: string;
  objective: string;
  topics: string[];
  exercises: string[];
  resources: Resource[];
  outcome: string;
}

export interface Project {
  title: string;
  description: string;
  deliverables: string[];
  skills: string[];
}

export interface EmploymentGuideStep {
  title: string;
  tasks: string[];
}

export interface CareerPath {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "technology" | "data" | "security" | "customer-support";
  level: "beginner";
  duration: string;
  language: "es" | "en" | "bilingual";
  outcome: string;
  skills: string[];
  modules: Module[];
  projects: Project[];
  employmentGuide: EmploymentGuideStep[];
  finalChecklist: string[];
}

export const careerPaths: CareerPath[] = [
  {
    slug: "web-developer-junior",
    title: "Web Developer Junior",
    shortTitle: "Web Developer",
    description: "Ruta práctica para aprender HTML, CSS, JavaScript, React, Git y publicación de proyectos con el objetivo de aplicar a empleos junior de desarrollo web.",
    category: "technology",
    level: "beginner",
    duration: "12 a 16 semanas",
    language: "es",
    outcome: "Al terminar, podrás construir landing pages, aplicaciones React básicas, conectar datos desde APIs simples y publicar un portafolio con proyectos demostrables.",
    skills: ["HTML", "CSS", "JavaScript", "Git", "GitHub", "React", "APIs REST", "Responsive design", "Portafolio técnico"],
    modules: [
      {
        title: "Fundamentos de la web",
        objective: "Entender cómo se estructura una página web y publicar tu primera página.",
        topics: ["Cómo funciona internet", "HTML semántico", "CSS básico", "Publicación estática"],
        exercises: ["Crea una página personal con sección de presentación, proyectos y contacto.", "Publica la página en Netlify, Vercel o GitHub Pages."],
        resources: [
          { title: "Learn HTML", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML", type: "course", level: "beginner", language: "en", description: "Guía oficial de Mozilla para aprender HTML desde cero." },
          { title: "Learn CSS", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS", type: "course", level: "beginner", language: "en", description: "Guía oficial de Mozilla para estilos, layout y diseño responsive." },
          { title: "Responsive Web Design Certification", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", type: "course", level: "beginner", language: "en", description: "Curso gratuito con ejercicios prácticos de HTML y CSS." }
        ],
        outcome: "Tienes una página personal publicada y entiendes la estructura básica de una web."
      },
      {
        title: "JavaScript aplicado",
        objective: "Aprender la lógica de programación necesaria para interacciones reales.",
        topics: ["Variables y funciones", "Arrays y objetos", "Eventos", "Manipulación del DOM", "Fetch básico"],
        exercises: ["Crea una calculadora simple.", "Crea una lista de tareas que guarde datos en localStorage.", "Consume una API pública y muestra resultados en pantalla."],
        resources: [
          { title: "JavaScript.info", url: "https://javascript.info/", type: "course", level: "beginner", language: "en", description: "Curso gratuito y detallado de JavaScript moderno." },
          { title: "JavaScript Algorithms and Data Structures", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", type: "course", level: "beginner", language: "en", description: "Ejercicios prácticos para reforzar lógica y fundamentos." },
          { title: "Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API", type: "article", level: "beginner", language: "en", description: "Documentación oficial para consumir APIs desde el navegador." }
        ],
        outcome: "Puedes crear interfaces interactivas y consumir datos externos."
      },
      {
        title: "Git, GitHub y calidad básica",
        objective: "Trabajar como desarrollador usando control de versiones y buenas prácticas mínimas.",
        topics: ["Git básico", "Pull requests", "README profesional", "Estructura de proyectos", "Deploy"],
        exercises: ["Sube 2 proyectos a GitHub con README claro.", "Crea ramas para cambios pequeños.", "Publica un proyecto en Vercel."],
        resources: [
          { title: "Pro Git Book", url: "https://git-scm.com/book/en/v2", type: "course", level: "beginner", language: "en", description: "Libro gratuito oficial de Git." },
          { title: "GitHub Skills", url: "https://skills.github.com/", type: "course", level: "beginner", language: "en", description: "Cursos interactivos gratuitos de GitHub." },
          { title: "web.dev Learn", url: "https://web.dev/learn", type: "course", level: "beginner", language: "en", description: "Buenas prácticas modernas para la web." }
        ],
        outcome: "Tus proyectos quedan organizados, versionados y publicables."
      },
      {
        title: "React básico",
        objective: "Construir interfaces modernas con componentes y estado.",
        topics: ["Componentes", "Props", "Estado", "Formularios", "Listas", "Efectos básicos"],
        exercises: ["Convierte tu landing page a componentes React.", "Crea una app de búsqueda de películas usando una API.", "Crea un formulario con validación simple."],
        resources: [
          { title: "React Learn", url: "https://react.dev/learn", type: "course", level: "beginner", language: "en", description: "Documentación oficial y tutorial interactivo de React." },
          { title: "Frontend Roadmap", url: "https://roadmap.sh/frontend", type: "article", level: "beginner", language: "en", description: "Mapa visual de habilidades frontend." }
        ],
        outcome: "Puedes construir una aplicación React pequeña y publicarla."
      },
      {
        title: "Proyecto final y portafolio",
        objective: "Crear un proyecto que demuestre tus habilidades a reclutadores.",
        topics: ["Diseño responsive", "Componentes reutilizables", "API", "Deploy", "README"],
        exercises: ["Construye una app de búsqueda de empleos, películas, recetas o criptomonedas.", "Publica el proyecto en Vercel.", "Agrega screenshots, instrucciones y enlace al README."],
        resources: [
          { title: "Public APIs", url: "https://github.com/public-apis/public-apis", type: "tool", level: "beginner", language: "en", description: "Lista de APIs públicas gratuitas para proyectos junior." },
          { title: "Vercel Documentation", url: "https://vercel.com/docs", type: "article", level: "beginner", language: "en", description: "Documentación oficial para deploy gratuito." }
        ],
        outcome: "Tienes un proyecto final listo para mostrar en tu portafolio."
      }
    ],
    projects: [
      { title: "Landing page responsive", description: "Página para un producto o servicio ficticio con secciones claras, diseño responsive y formulario visual.", deliverables: ["HTML semántico", "CSS responsive", "Deploy público"], skills: ["HTML", "CSS", "Responsive design"] },
      { title: "App React con API pública", description: "Aplicación que consume una API, muestra resultados, permite búsqueda y maneja estados de carga y error.", deliverables: ["Repositorio GitHub", "README con instrucciones", "Deploy en Vercel"], skills: ["React", "JavaScript", "APIs REST"] }
    ],
    employmentGuide: [
      { title: "Semana 1: prepara tu presencia", tasks: ["Crea o limpia tu LinkedIn.", "Sube 2 proyectos a GitHub.", "Publica tu landing page personal."] },
      { title: "Semana 2: aplica con foco", tasks: ["Aplica a 10 roles diarios: Frontend Junior, Web Developer Trainee, Junior Developer.", "Personaliza el primer párrafo de cada postulación.", "Guarda cada aplicación en una hoja de seguimiento."] },
      { title: "Semana 3: entrevista técnica básica", tasks: ["Practica explicar HTML, CSS, JavaScript y React.", "Prepara 3 historias sobre problemas que resolviste.", "Haz 2 simulacros de entrevista."] }
    ],
    finalChecklist: ["3 proyectos publicados", "README claro en cada repositorio", "LinkedIn actualizado", "CV de una página", "50 aplicaciones enviadas", "2 simulacros de entrevista"]
  },
  {
    slug: "data-analyst-entry-level",
    title: "Data Analyst Entry Level",
    shortTitle: "Data Analyst",
    description: "Ruta para aprender Excel, SQL, estadística aplicada, visualización y análisis de datos con proyectos reales para aplicar a roles junior.",
    category: "data",
    level: "beginner",
    duration: "8 a 12 semanas",
    language: "es",
    outcome: "Al terminar, podrás limpiar datos, hacer consultas SQL, crear dashboards y presentar insights de negocio en un portafolio de análisis.",
    skills: ["Excel", "SQL", "Estadística básica", "Power BI", "Looker Studio", "Limpieza de datos", "Dashboards", "Storytelling con datos"],
    modules: [
      {
        title: "Excel para análisis",
        objective: "Dominar hojas de cálculo para limpiar, analizar y presentar datos.",
        topics: ["Tablas", "Filtros", "Funciones", "Tablas dinámicas", "Gráficos básicos"],
        exercises: ["Limpia un dataset con valores duplicados y vacíos.", "Crea una tabla dinámica por categoría y fecha.", "Construye un dashboard simple en Excel."],
        resources: [
          { title: "Excel Video Training", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", type: "video", level: "beginner", language: "en", description: "Entrenamiento oficial de Microsoft para Excel." },
          { title: "Kaggle Pandas", url: "https://www.kaggle.com/learn/pandas", type: "course", level: "beginner", language: "en", description: "Curso gratuito para trabajar con datos tabulares." }
        ],
        outcome: "Puedes analizar un dataset básico y presentar resultados en Excel."
      },
      {
        title: "SQL para reportes",
        objective: "Aprender consultas esenciales para extraer y resumir datos.",
        topics: ["SELECT", "WHERE", "GROUP BY", "JOIN", "Subconsultas", "Métricas"],
        exercises: ["Responde 10 preguntas de negocio con SQL.", "Crea un reporte de ventas por mes.", "Combina dos tablas con JOIN."],
        resources: [
          { title: "SQLBolt", url: "https://sqlbolt.com/", type: "course", level: "beginner", language: "en", description: "Curso interactivo gratuito de SQL." },
          { title: "W3Schools SQL", url: "https://www.w3schools.com/sql/", type: "course", level: "beginner", language: "en", description: "Referencia práctica con ejemplos de SQL." },
          { title: "SQL and Databases Full Course", url: "https://www.freecodecamp.org/news/sql-and-databases-full-course/", type: "article", level: "beginner", language: "en", description: "Guía extensa de freeCodeCamp sobre SQL y bases de datos." }
        ],
        outcome: "Puedes escribir consultas SQL para reportes junior."
      },
      {
        title: "Estadística aplicada",
        objective: "Entender métricas, distribuciones y conclusiones básicas sin volverte teórico.",
        topics: ["Promedios", "Medianas", "Distribuciones", "Correlación", "Outliers", "Métricas de negocio"],
        exercises: ["Analiza outliers en ventas.", "Compara dos segmentos de clientes.", "Explica una métrica en lenguaje simple."],
        resources: [
          { title: "Khan Academy Statistics", url: "https://www.khanacademy.org/math/statistics-probability", type: "course", level: "beginner", language: "en", description: "Curso gratuito de estadística y probabilidad." },
          { title: "Data Analysis with Python", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/", type: "course", level: "beginner", language: "en", description: "Curso gratuito para análisis de datos con Python." }
        ],
        outcome: "Puedes interpretar datos y evitar conclusiones engañosas."
      },
      {
        title: "Visualización y dashboards",
        objective: "Crear reportes visuales claros para tomar decisiones.",
        topics: ["KPIs", "Power BI", "Looker Studio", "Filtros", "Storytelling"],
        exercises: ["Conecta un dataset a Power BI o Looker Studio.", "Crea un dashboard con 4 KPIs.", "Escribe 3 insights de negocio."],
        resources: [
          { title: "Microsoft Power BI Training", url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/", type: "course", level: "beginner", language: "en", description: "Ruta oficial de aprendizaje de Power BI." },
          { title: "Looker Studio Documentation", url: "https://lookerstudio.google.com/overview", type: "article", level: "beginner", language: "en", description: "Herramienta gratuita de dashboards de Google." },
          { title: "Tableau Training Videos", url: "https://www.tableau.com/learn/training", type: "video", level: "beginner", language: "en", description: "Videos gratuitos de visualización de datos." }
        ],
        outcome: "Tienes un dashboard público o capturas listas para portafolio."
      },
      {
        title: "Proyecto final de análisis",
        objective: "Entregar un análisis completo con problema, datos, metodología e insights.",
        topics: ["Limpieza", "Análisis exploratorio", "Visualización", "Conclusiones", "Recomendaciones"],
        exercises: ["Elige un dataset de Kaggle.", "Formula 5 preguntas de negocio.", "Entrega un dashboard y un resumen ejecutivo."],
        resources: [
          { title: "Kaggle Datasets", url: "https://www.kaggle.com/datasets", type: "dataset", level: "beginner", language: "en", description: "Repositorio gratuito de datasets públicos." },
          { title: "Kaggle Learn", url: "https://www.kaggle.com/learn", type: "course", level: "beginner", language: "en", description: "Cursos gratuitos de análisis y machine learning básico." }
        ],
        outcome: "Tienes un proyecto final para mostrar a reclutadores."
      }
    ],
    projects: [
      { title: "Dashboard de ventas", description: "Análisis de ventas por región, producto y periodo con recomendaciones de negocio.", deliverables: ["Dataset limpio", "Dashboard", "Resumen ejecutivo de 1 página"], skills: ["Excel", "Power BI", "KPIs"] },
      { title: "Análisis de clientes con SQL", description: "Consulta una base de clientes y responde preguntas de retención, ventas y segmentación.", deliverables: ["Queries SQL", "Tabla de métricas", "Conclusiones"], skills: ["SQL", "Análisis exploratorio"] }
    ],
    employmentGuide: [
      { title: "Semana 1: portafolio de datos", tasks: ["Publica 2 proyectos en GitHub o Notion.", "Incluye capturas de dashboards.", "Escribe el problema de negocio de cada proyecto."] },
      { title: "Semana 2: búsqueda dirigida", tasks: ["Aplica a Junior Data Analyst, Reporting Analyst y BI Assistant.", "Personaliza tu CV con Excel, SQL y dashboards.", "Envía 10 aplicaciones diarias."] },
      { title: "Semana 3: entrevista analítica", tasks: ["Practica explicar métricas y hallazgos.", "Prepara ejemplos de limpieza de datos.", "Repasa SQL básico en voz alta."] }
    ],
    finalChecklist: ["2 dashboards publicados", "1 proyecto con SQL", "CV orientado a datos", "LinkedIn con proyectos", "50 aplicaciones enviadas", "2 entrevistas simuladas"]
  },
  {
    slug: "cybersecurity-analyst-junior",
    title: "Cybersecurity Analyst Junior",
    shortTitle: "Cybersecurity Analyst",
    description: "Ruta para aprender fundamentos de redes, seguridad, análisis de logs, respuesta a incidentes y herramientas básicas de SOC.",
    category: "security",
    level: "beginner",
    duration: "10 a 14 semanas",
    language: "es",
    outcome: "Al terminar, podrás entender alertas básicas, analizar logs, documentar incidentes y aplicar a roles de SOC Analyst Junior o Cybersecurity Trainee.",
    skills: ["Redes", "Linux básico", "Seguridad defensiva", "Análisis de logs", "SIEM básico", "Incident response", "Documentación técnica", "Threat intelligence básica"],
    modules: [
      {
        title: "Fundamentos de redes",
        objective: "Entender cómo se comunican los sistemas antes de analizar amenazas.",
        topics: ["TCP/IP", "DNS", "HTTP/HTTPS", "Puertos", "Firewalls", "VPNs"],
        exercises: ["Mapea los dispositivos de tu red doméstica.", "Explica qué pasa cuando escribes una URL.", "Identifica puertos comunes y servicios asociados."],
        resources: [
          { title: "Pre Security Path", url: "https://tryhackme.com/path/outline/presecurity", type: "course", level: "beginner", language: "en", description: "Ruta gratuita parcial de TryHackMe para fundamentos de seguridad." },
          { title: "Networking Fundamentals", url: "https://tryhackme.com/room/networkingfundamentals", type: "course", level: "beginner", language: "en", description: "Laboratorio práctico de fundamentos de redes." }
        ],
        outcome: "Comprendes conceptos de red necesarios para ciberseguridad."
      },
      {
        title: "Linux y línea de comandos",
        objective: "Usar terminal para revisar archivos, procesos y logs.",
        topics: ["Comandos básicos", "Permisos", "Usuarios", "Logs", "Servicios"],
        exercises: ["Instala una máquina Linux o usa WSL.", "Revisa logs del sistema.", "Crea usuarios y administra permisos básicos."],
        resources: [
          { title: "Linux Journey", url: "https://linuxjourney.com/", type: "course", level: "beginner", language: "en", description: "Curso gratuito de Linux desde cero." },
          { title: "Command Line for Beginners", url: "https://www.freecodecamp.org/news/linux-command-line-basics/", type: "article", level: "beginner", language: "en", description: "Guía práctica de comandos básicos." }
        ],
        outcome: "Puedes navegar sistemas Linux y leer logs básicos."
      },
      {
        title: "Seguridad defensiva y marcos",
        objective: "Aprender vocabulario, controles y procesos de seguridad.",
        topics: ["CIA triad", "NIST CSF", "Incident response", "Vulnerabilidades", "Controles básicos"],
        exercises: ["Clasifica 10 controles de seguridad.", "Resume un incidente real usando cronología.", "Crea una matriz simple de riesgos."],
        resources: [
          { title: "NIST Cybersecurity Framework 2.0", url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf", type: "pdf", level: "beginner", language: "en", description: "Marco oficial del NIST para gestionar riesgos de ciberseguridad." },
          { title: "CISA Cybersecurity Resources", url: "https://www.cisa.gov/resources-tools/resources/free-cybersecurity-services-and-tools", type: "article", level: "beginner", language: "en", description: "Recursos gratuitos de CISA para organizaciones y principiantes." }
        ],
        outcome: "Puedes hablar de seguridad usando procesos y controles."
      },
      {
        title: "Análisis de logs y alertas",
        objective: "Interpretar eventos de seguridad y priorizar alertas.",
        topics: ["Windows Event Logs", "Sysmon", "Autenticación", "Brute force", "Priorización", "Evidencia"],
        exercises: ["Analiza intentos fallidos de login.", "Clasifica alertas por severidad.", "Escribe un resumen de incidente de una página."],
        resources: [
          { title: "NIST SP 800-61 Rev. 2", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf", type: "pdf", level: "intermediate", language: "en", description: "Guía oficial de respuesta a incidentes de seguridad." },
          { title: "Wazuh Documentation", url: "https://documentation.wazuh.com/", type: "tool", level: "beginner", language: "en", description: "Plataforma open source para monitoreo y detección." },
          { title: "Splunk Free Cybersecurity Training", url: "https://www.splunk.com/en_us/training/free-cybersecurity-training.html", type: "course", level: "beginner", language: "en", description: "Cursos gratuitos para análisis de datos de seguridad." }
        ],
        outcome: "Puedes analizar eventos básicos y documentar hallazgos."
      },
      {
        title: "Proyecto final: mini SOC",
        objective: "Construir un laboratorio simple para demostrar habilidades prácticas.",
        topics: ["Home lab", "Logs", "Detección", "Reporte", "Recomendaciones"],
        exercises: ["Instala Wazuh o usa un entorno local seguro.", "Genera eventos de login fallidos.", "Crea un reporte con hallazgos y recomendaciones."],
        resources: [
          { title: "Wazuh Quickstart", url: "https://documentation.wazuh.com/current/quickstart.html", type: "article", level: "beginner", language: "en", description: "Guía rápida oficial de Wazuh." },
          { title: "LetsDefend", url: "https://letsdefend.io/", type: "tool", level: "beginner", language: "en", description: "Plataforma de entrenamiento SOC con escenarios gratuitos limitados." }
        ],
        outcome: "Tienes un laboratorio y reporte listos para portafolio."
      }
    ],
    projects: [
      { title: "Reporte de incidente simulado", description: "Analiza eventos de login sospechosos, documenta evidencia y recomienda acciones de contención.", deliverables: ["Cronología", "Evidencias", "Recomendaciones"], skills: ["Análisis de logs", "Incident response"] },
      { title: "Mini SOC con Wazuh", description: "Monta un entorno básico de monitoreo y genera alertas controladas en laboratorio.", deliverables: ["Diagrama del lab", "Capturas", "Reporte técnico"], skills: ["SIEM", "Linux", "Detección"] }
    ],
    employmentGuide: [
      { title: "Semana 1: perfil técnico", tasks: ["Agrega habilidades: redes, Linux, SIEM, análisis de logs.", "Publica 2 proyectos en GitHub o Notion.", "Incluye capturas y explicaciones no sensibles."] },
      { title: "Semana 2: aplicación estratégica", tasks: ["Aplica a SOC Analyst Junior, Cybersecurity Trainee, Security Operations Intern y IT Support con seguridad.", "Personaliza tu CV por keywords.", "Envía 10 aplicaciones diarias."] },
      { title: "Semana 3: entrevista", tasks: ["Practica explicar TCP/IP, DNS, logs y respuesta a incidentes.", "Prepara ejemplos de priorización de alertas.", "Haz 2 simulacros técnicos."] }
    ],
    finalChecklist: ["Mini SOC documentado", "Reporte de incidente", "CV con keywords de seguridad", "LinkedIn actualizado", "50 aplicaciones enviadas", "2 simulacros de entrevista"]
  },
  {
    slug: "call-center-bilingue",
    title: "Call Center bilingüe",
    shortTitle: "Call Center",
    description: "Ruta para preparar inglés laboral, atención al cliente, manejo de objeciones, herramientas CRM y entrevistas bilingües.",
    category: "customer-support",
    level: "beginner",
    duration: "4 a 8 semanas",
    language: "bilingual",
    outcome: "Al terminar, podrás aplicar a roles de Customer Support, Call Center Agent, Bilingual Support Specialist y Help Desk básico.",
    skills: ["Inglés conversacional", "Atención al cliente", "Manejo de objeciones", "CRM básico", "Comunicación escrita", "CV en inglés", "Entrevistas bilingües"],
    modules: [
      {
        title: "Inglés laboral conversacional",
        objective: "Practicar frases reales para llamadas, emails y entrevistas.",
        topics: ["Presentaciones", "Clarificación", "Disculpas", "Escalamiento", "Cierre de llamada"],
        exercises: ["Graba una presentación de 60 segundos.", "Practica 10 frases para pedir aclaración.", "Simula una llamada de soporte."],
        resources: [
          { title: "British Council LearnEnglish", url: "https://learnenglish.britishcouncil.org/", type: "course", level: "beginner", language: "en", description: "Recursos gratuitos de inglés del British Council." },
          { title: "EngVid", url: "https://www.engvid.com/", type: "video", level: "beginner", language: "en", description: "Clases gratuitas de inglés por video." }
        ],
        outcome: "Puedes sostener conversaciones básicas de atención al cliente."
      },
      {
        title: "Atención al cliente y empatía",
        objective: "Aprender a manejar clientes molestos y entregar respuestas claras.",
        topics: ["Escucha activa", "Empatía", "Tono profesional", "Objeciones", "Cierre"],
        exercises: ["Escribe respuestas a 5 quejas comunes.", "Practica una llamada con cliente frustrado.", "Crea un guion de escalamiento."],
        resources: [
          { title: "HubSpot Customer Service", url: "https://www.hubspot.com/customer-service", type: "article", level: "beginner", language: "en", description: "Guías gratuitas sobre servicio al cliente." },
          { title: "Zendesk Customer Service Skills", url: "https://www.zendesk.com/blog/customer-service-skills/", type: "article", level: "beginner", language: "en", description: "Artículo práctico sobre habilidades de servicio al cliente." }
        ],
        outcome: "Puedes responder con empatía y estructura."
      },
      {
        title: "CRM y herramientas básicas",
        objective: "Entender cómo se registra y da seguimiento a casos.",
        topics: ["Tickets", "CRM", "Priorización", "Notas internas", "SLA básico"],
        exercises: ["Crea una tabla de seguimiento de casos.", "Clasifica 10 tickets por urgencia.", "Escribe notas claras para otro agente."],
        resources: [
          { title: "Salesforce Customer Service Resources", url: "https://www.salesforce.com/resources/articles/customer-service/", type: "article", level: "beginner", language: "en", description: "Recursos gratuitos sobre servicio al cliente." },
          { title: "Zendesk Product Tours", url: "https://www.zendesk.com/product/", type: "tool", level: "beginner", language: "en", description: "Recorridos gratuitos por una herramienta CRM común." }
        ],
        outcome: "Comprendes el flujo básico de tickets y CRM."
      },
      {
        title: "CV, LinkedIn y entrevistas bilingües",
        objective: "Preparar aplicación y entrevista para roles bilingües.",
        topics: ["CV en inglés", "LinkedIn", "Behavioral questions", "Roleplay", "Salary expectations"],
        exercises: ["Traduce tu experiencia a bullets en inglés.", "Graba respuestas a 5 preguntas comunes.", "Simula una entrevista de 20 minutos."],
        resources: [
          { title: "Indeed Resume Guide", url: "https://www.indeed.com/career-advice/resumes-cover-letters", type: "article", level: "beginner", language: "en", description: "Guías gratuitas para crear CVs efectivos." },
          { title: "LinkedIn Help", url: "https://www.linkedin.com/help/linkedin", type: "article", level: "beginner", language: "en", description: "Ayuda oficial para optimizar perfil y red profesional." }
        ],
        outcome: "Tienes materiales listos para postular a empleos bilingües."
      }
    ],
    projects: [
      { title: "Simulación de llamada bilingüe", description: "Graba o practica una llamada de soporte con apertura, diagnóstico, manejo de objeción y cierre.", deliverables: ["Guion", "Grabación privada opcional", "Autoevaluación"], skills: ["Inglés conversacional", "Atención al cliente"] },
      { title: "CRM de seguimiento", description: "Crea una hoja de seguimiento de tickets con estado, prioridad, notas y próximo paso.", deliverables: ["Plantilla", "10 casos simulados", "Reglas de priorización"], skills: ["CRM", "Organización", "Comunicación escrita"] }
    ],
    employmentGuide: [
      { title: "Semana 1: aplicación lista", tasks: ["Crea CV en español e inglés.", "Optimiza LinkedIn con título bilingüe.", "Prepara 5 respuestas de entrevista."] },
      { title: "Semana 2: búsqueda activa", tasks: ["Aplica a Bilingual Customer Support, Call Center Agent y Customer Success Associate.", "Envía 10 aplicaciones diarias.", "Practica inglés 20 minutos al día."] },
      { title: "Semana 3: entrevistas", tasks: ["Haz roleplay de llamadas.", "Prepara ejemplos de clientes difíciles.", "Pregunta por entrenamiento y horarios antes de aceptar."] }
    ],
    finalChecklist: ["CV en inglés", "LinkedIn bilingüe", "3 simulaciones grabadas", "Plantilla de tickets", "50 aplicaciones enviadas", "2 entrevistas simuladas"]
  }
];

export function getAllCareerPaths() {
  return [...careerPaths].sort((a, b) => a.title.localeCompare(b.title));
}

export function getCareerPathBySlug(slug: string) {
  return careerPaths.find((path) => path.slug === slug);
}

export function getAllResources() {
  return careerPaths.flatMap((path) =>
    path.modules.flatMap((module) =>
      module.resources.map((resource) => ({
        ...resource,
        pathSlug: path.slug,
        pathTitle: path.title,
        moduleTitle: module.title
      }))
    )
  );
}

export function getPathsByCategory(category: CareerPath["category"]) {
  return careerPaths.filter((path) => path.category === category);
}
