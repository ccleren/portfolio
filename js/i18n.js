const TRANSLATIONS = {
  es: {
    'nav.about':      'Sobre mí',
    'nav.skills':     'Habilidades',
    'nav.experience': 'Experiencia',
    'nav.education':  'Formación',
    'nav.projects':   'Proyectos',
    'nav.certs':      'Certificaciones',
    'nav.contact':    'Contacto',

    'hero.greeting':      'Hola, soy',
    'hero.remote':        'Remoto',
    'hero.available':     'en búsqueda activa',
    'hero.desc':          'De resolver incidencias L2 en sistemas críticos a desplegar infraestructura en GCP y AWS. 4+ años construyendo resiliencia en entornos con más de 30 millones de clientes.',
    'hero.btn.projects':  'Ver proyectos',
    'hero.btn.contact':   'Contactar',
    'hero.btn.cv':        'Descargar CV',

    'about.title':        'Sobre mí',
    'about.p1':           'Más de 4 años de experiencia haciendo que los sistemas no fallen. Empecé gestionando incidencias L2 en proyectos de telecomunicaciones — <em>CRM, facturación, SAP, Geneva</em> — en entornos con más de <strong>30 millones de clientes</strong>. Reduje las reaperturas de tickets un <strong>32 %</strong> y aprendí de primera mano por qué la infraestructura importa cuando el sistema falla a medianoche.',
    'about.p2':           'Hoy trabajo con <strong>Kubernetes en GCP</strong> y servicios <strong>AWS</strong> en producción para MasOrange (vía Accenture), construyendo la infraestructura que antes me tocaba mantener. Certificada en <em>Microsoft Azure</em> (AZ-900) y con formación en ASIR con matrícula de honor.',
    'about.p3':           'Tecnologías con las que trabajo habitualmente:',
    'about.stat.years':   'Años de experiencia',
    'about.stat.clients': 'Clientes en producción',
    'about.stat.certs':   'Certificaciones',
    'about.stat.clouds':  'Proveedores cloud',

    'skills.title':      'Habilidades',
    'skills.cloud':      '☁️  Cloud',
    'skills.containers': '🐳  Contenedores & Orquestación',
    'skills.iac':        '🏗️  IaC & Automatización',
    'skills.cicd':       '🔄  CI/CD',
    'skills.observability': '📊  Observabilidad',
    'skills.db':         '🗄️  Bases de Datos',
    'skills.systems':    '📋  Sistemas & ITSM',
    'skills.dev':        '💻  Lenguajes',
    'skills.tag.logs':    'Trazas y logs',
    'skills.tag.alerts':  'Alarmas',
    'skills.tag.network': 'Redes',

    'exp.title':      'Experiencia',
    'exp.present':    'Presente',
    'exp.job1.pill':  '● active',
    'exp.job1.co':    'Accenture · Proyecto MasOrange · Remoto/Málaga',
    'exp.job1.b1':    'Soporte L2 de microservicios para suscripciones digitales (Netflix, HBO, Disney+) sobre <strong>PostgreSQL en GCP</strong> para más de 30 M de clientes.',
    'exp.job1.b2':    'Diagnóstico de incidencias en producción mediante análisis de trazas de logs en GCP (conversión Java-to-JSON) e identificación de patrones de error en código.',
    'exp.job1.b3':    'Automatización de altas y bajas de suscripciones mediante ficheros <strong>S3 en Kubernetes/GCP</strong>, reduciendo tiempos de procesado manual.',
    'exp.job2.pill':  '● completed',
    'exp.job2.co':    'Accenture · Proyecto Vodafone · Remoto/Málaga',
    'exp.job2.promo': '↑ ascenso Nov 2024',
    'exp.job2.b1':    'Reducción de reaperturas de tickets un <strong>32 %</strong> mediante documentación paso a paso de soluciones y análisis de causa raíz.',
    'exp.job2.b2':    'Gestión de <strong>~35–60 incidencias diarias</strong> en sistemas de Provisioning, Facturación y CRM (Amdocs, SAP, Geneva, RMCA) con más de <strong>15 M de clientes</strong>.',
    'exp.job2.b3':    'Análisis de datos con <strong>Oracle PL/SQL</strong> y SAP para resolución de problemas de facturación; formación de nuevos compañeros mediante shadowing.',

    'edu.title':   'Formación',
    'edu.1.year':  '2025 – hoy',
    'edu.1.title': 'Bootcamp Cloud Computing &amp; DevOps',
    'edu.2.title': 'FP Superior — Desarrollo de Aplicaciones Multiplataforma (DAM)',
    'edu.3.title': 'FP Superior — Administración de Sistemas Informáticos en Red (ASIR)',
    'edu.3.honor': 'Matrícula de honor',
    'edu.4.title': 'FP Medio — Sistemas Microinformáticos y Redes (SMR)',

    'proj.title':   'Proyectos',
    'proj.status.active':   'ACTIVO',
    'proj.status.stable':   'ESTABLE',
    'proj.status.archived': 'ARCHIVADO',
    'proj.viewDiagram': 'Ver diagrama completo →',
    'proj.1.title': 'AWS Organizations Landing Zone',
    'proj.1.desc':  'El reto: organizar un entorno AWS multi-equipo con aislamiento real entre Dev y Prod sin perder visibilidad centralizada. Diseñé con Terraform la estructura de cuentas completa — Management, Security, Log Archive y cuentas por entorno — con SCPs que bloquean regiones no autorizadas a nivel raíz. El resultado es un baseline de seguridad aplicado por política, no por convención, con todos los logs auditables desde una única cuenta.',
    'proj.1.diagram': 'Management Account\n├── Security Account  (CloudTrail · GuardDuty)\n├── Log Archive       (S3 audit · immutable)\n├── Dev Account       (VPC · IAM · sandbox)\n└── Prod Account      (VPC · IAM · SCPs enforced)\n         ↑ todo provisionado con Terraform',
    'proj.2.title': 'Pipeline CI/CD con Jenkins',
    'proj.2.desc':  'Los despliegues manuales de una aplicación PHP eran lentos, propensos a errores y sin trazabilidad. Automaticé el proceso completo con un pipeline en Jenkins: clona el repositorio, despliega los contenedores con Docker Compose, copia los ficheros PHP al volumen de Apache, carga las tablas SQL en la base de datos y ejecuta Composer para las dependencias. Cada merge a main pasa exactamente por el mismo proceso — sin variabilidad humana.',
    'proj.2.diagram': 'GitHub push → main\n        │\n        ▼\nJenkins  (clone → deploy → copia PHP → carga SQL → composer)\n        │\n        ▼\nDocker Compose  (Apache · MySQL · phpMyAdmin)\n        ↑ mismo proceso en cada merge a main',
    'proj.3.title': 'HAProxy + Apache: Alta Disponibilidad',
    'proj.3.desc':  'Un servidor Apache único es un punto de fallo: si cae, cae el servicio. Configuré HAProxy como balanceador delante de un cluster de servidores Apache con health checks activos y distribución round-robin. Cuando un nodo falla, el tráfico se redirige automáticamente al resto en segundos — sin intervención manual y sin que el usuario note nada.',
    'proj.3.diagram': 'Cliente (peticiones HTTP)\n        │\n        ▼\n   HAProxy  (health checks · round-robin)\n        │\n   ┌────┴────┐\n   ▼         ▼\nApache 1   Apache 2\n        ↑ nodo caído → tráfico redirigido en segundos',
    'proj.4.title': 'Reserva de Salas',
    'proj.4.desc':  'La gestión manual de salas generaba solapamientos y nadie tenía visibilidad real de la disponibilidad. Desarrollé una aplicación móvil en Flutter conectada a Firebase Firestore, con listado de salas disponibles, gestión de reservas y una pantalla de login. La integración con Firebase Auth, Google y Facebook Sign-In (ya añadidas como dependencia) y la detección automática de solapamientos siguen en el roadmap.',
    'proj.4.diagram': 'Flutter app (Dart)\n        │\n        ▼\n   Firebase Firestore\n        │\n        ↓ listado de salas · gestión de reservas en la nube',
    'proj.5.title': 'Angular + AWS Static Hosting',
    'proj.5.desc':  'Publicar una SPA en un bucket S3 abierto al público es un riesgo de seguridad innecesario. Provisioné con Terraform una arquitectura completa — S3 privado con Block Public Access, CloudFront como CDN con Origin Access Control, ACM para el certificado SSL y Route 53 para el DNS — con despliegue automatizado vía GitHub Actions autenticado por OIDC, sin credenciales estáticas. El resultado es contenido servido globalmente con HTTPS forzado y el bucket completamente inaccesible desde fuera de CloudFront.',
    'proj.5.diagram': 'Cliente\n   │\n   ▼\nRoute 53  (DNS)\n   │\n   ▼\nCloudFront  (CDN · HTTPS · OAC)\n   │\n   ▼\nS3 privado  (build de Angular)\n        ↑ ACM (SSL) · GitHub Actions (OIDC, sin claves)',

    'certs.title': 'Certificaciones',
    'certs.group.cloud':  '☁️ &nbsp;Cloud e Infraestructura',
    'certs.group.devops': '⚙️ &nbsp;DevOps &amp; Automatización',
    'certs.group.dev':    '💻 &nbsp;Desarrollo &amp; Datos',

    'contact.title':        'Contacto',
    'contact.lead':         '¿Buscas una Cloud Engineer con experiencia real en producción? Estoy abierta a nuevas oportunidades: roles Cloud, DevOps o infraestructura full-time y remoto.',
    'contact.form.name':    'Nombre',
    'contact.form.name.ph': 'Tu nombre',
    'contact.form.email':   'Email',
    'contact.form.email.ph':'tu@email.com',
    'contact.form.msg':     'Mensaje',
    'contact.form.msg.ph':  'Cuéntame sobre la oportunidad...',
    'contact.form.submit':  'Enviar mensaje',
    'contact.form.sent':    '✓ Mensaje enviado',

    'footer.copy': 'Diseñado y construido por',

    'cmdk.placeholder': 'escribe un comando o pulsa 1-8 + Intro…',
    'cmdk.welcome':     'bienvenida — pulsa 1-8, o escribe help para ver todos los comandos.',
    'cmdk.notfound':    'command not found — escribe help para ver los comandos disponibles',
    'cmdk.helphead':    'comandos disponibles:',
    'cmdk.cmd.about':       'quién soy',
    'cmdk.cmd.skills':      'habilidades',
    'cmdk.cmd.experience':  'trayectoria',
    'cmdk.cmd.education':   'formación',
    'cmdk.cmd.projects':    'proyectos',
    'cmdk.cmd.certs':       'certificaciones',
    'cmdk.cmd.contact':     'contacto',
    'cmdk.cmd.cv':          'descargar CV',
    'cmdk.cmd.github':      'abrir GitHub',
    'cmdk.cmd.linkedin':    'abrir LinkedIn',
    'cmdk.cmd.email':       'enviar email',
    'cmdk.cmd.theme':       'claro / oscuro',
    'cmdk.cmd.lang':        'español / english',
    'cmdk.cmd.whoami':      '???',
    'cmdk.cmd.clear':       'limpiar pantalla',
    'cmdk.cmd.help':        'ver todos los comandos',
    'cmdk.out.cv':      'descargando Carmen_Clemente_Rentero_CV.pdf…',
    'cmdk.out.github':   'abriendo github.com/ccleren…',
    'cmdk.out.linkedin': 'abriendo linkedin.com/in/carmen-clemente-rentero…',
    'cmdk.out.email':    'abriendo cliente de correo…',
    'cmdk.out.theme':    'tema →',
    'cmdk.out.lang':     'idioma →',
    'cmdk.out.whoami':   'De resolver incidencias a las 3 AM a diseñar para que no ocurran. Cloud & DevOps Engineer. 4+ años aprendiendo cómo se sostiene todo esto.',
  },

  en: {
    'nav.about':      'About',
    'nav.skills':     'Skills',
    'nav.experience': 'Experience',
    'nav.education':  'Education',
    'nav.projects':   'Projects',
    'nav.certs':      'Certifications',
    'nav.contact':    'Contact',

    'hero.greeting':     "Hi, I'm",
    'hero.remote':        'Remote',
    'hero.available':     'open to work',
    'hero.desc':         'From managing L2 incidents in critical telecom systems to deploying infrastructure on GCP and AWS. 4+ years building resilience in environments serving over 30 million clients.',
    'hero.btn.projects': 'View projects',
    'hero.btn.contact':  'Get in touch',
    'hero.btn.cv':       'Download CV',

    'about.title':        'About me',
    'about.p1':           'Over 4 years of experience keeping systems from failing. I started managing L2 incidents on telecom projects — <em>CRM, billing, SAP, Geneva</em> — in environments with over <strong>30 million clients</strong>. I reduced ticket reopenings by <strong>32%</strong> and learned first-hand why infrastructure matters when the system fails at midnight.',
    'about.p2':           'Today I work with <strong>Kubernetes on GCP</strong> and <strong>AWS</strong> services in production for MasOrange (Accenture), building the infrastructure I used to maintain. Certified in <em>Microsoft Azure</em> (AZ-900), with top honours in my ASIR degree.',
    'about.p3':           'Technologies I work with regularly:',
    'about.stat.years':   'Years of experience',
    'about.stat.clients': 'Clients in production',
    'about.stat.certs':   'Certifications',
    'about.stat.clouds':  'Cloud providers',

    'skills.title':      'Skills',
    'skills.cloud':      '☁️  Cloud',
    'skills.containers': '🐳  Containers & Orchestration',
    'skills.iac':        '🏗️  IaC & Automation',
    'skills.cicd':       '🔄  CI/CD',
    'skills.observability': '📊  Observability',
    'skills.db':         '🗄️  Databases',
    'skills.systems':    '📋  Systems & ITSM',
    'skills.dev':        '💻  Languages',
    'skills.tag.logs':    'Trace & log analysis',
    'skills.tag.alerts':  'Alerts',
    'skills.tag.network': 'Networking',

    'exp.title':      'Experience',
    'exp.present':    'Present',
    'exp.job1.pill':  '● active',
    'exp.job1.co':    'Accenture · MasOrange Project · Remote/Málaga',
    'exp.job1.b1':    'L2 support for digital subscription microservices (Netflix, HBO, Disney+) on <strong>PostgreSQL on GCP</strong> for over 30M clients.',
    'exp.job1.b2':    'Production incident diagnosis through GCP log trace analysis (Java-to-JSON conversion) and production code error pattern identification.',
    'exp.job1.b3':    'Automated subscription sign-ups and cancellations through <strong>S3 files on Kubernetes/GCP</strong>, reducing manual processing time.',
    'exp.job2.pill':  '● completed',
    'exp.job2.co':    'Accenture · Vodafone Project · Remote/Málaga',
    'exp.job2.promo': '↑ promoted Nov 2024',
    'exp.job2.b1':    'Reduced ticket reopenings by <strong>32%</strong> through step-by-step solution documentation and root cause analysis.',
    'exp.job2.b2':    'Managed <strong>~35–60 daily incidents</strong> across Provisioning, Billing and CRM systems (Amdocs, SAP, Geneva, RMCA) for over <strong>15M clients</strong>.',
    'exp.job2.b3':    '<strong>Oracle PL/SQL</strong> and SAP data analysis for billing issue resolution; onboarded new team members through shadowing.',

    'edu.title':   'Education',
    'edu.1.year':  '2025 – present',
    'edu.1.title': 'Cloud Computing &amp; DevOps Bootcamp',
    'edu.2.title': 'Higher Degree in Multiplatform App Development (DAM)',
    'edu.3.title': 'Higher Degree in Network Systems Administration (ASIR)',
    'edu.3.honor': 'Top honours',
    'edu.4.title': 'Mid-Level Degree in Microcomputer Systems &amp; Networks (SMR)',

    'proj.title':   'Projects',
    'proj.status.active':   'ACTIVE',
    'proj.status.stable':   'STABLE',
    'proj.status.archived': 'ARCHIVED',
    'proj.viewDiagram': 'View full diagram →',
    'proj.1.title': 'AWS Organizations Landing Zone',
    'proj.1.desc':  'The challenge: organise a multi-team AWS environment with real isolation between Dev and Prod without losing centralised visibility. I designed the full account structure with Terraform — Management, Security, Log Archive and per-environment accounts — with SCPs blocking unauthorised regions at the root level. The result is a security baseline enforced by policy, not convention, with all logs auditable from a single account.',
    'proj.1.diagram': 'Management Account\n├── Security Account  (CloudTrail · GuardDuty)\n├── Log Archive       (S3 audit · immutable)\n├── Dev Account       (VPC · IAM · sandbox)\n└── Prod Account      (VPC · IAM · SCPs enforced)\n         ↑ fully provisioned with Terraform',
    'proj.2.title': 'CI/CD Pipeline with Jenkins',
    'proj.2.desc':  'Manual deployments of a PHP application were slow, error-prone and untraceable. I automated the whole process with a Jenkins pipeline: it clones the repository, deploys the containers with Docker Compose, copies the PHP files to the Apache volume, loads the SQL tables into the database, and runs Composer for dependencies. Every merge to main goes through the exact same process — no human variability.',
    'proj.2.diagram': 'GitHub push → main\n        │\n        ▼\nJenkins  (clone → deploy → copy PHP → load SQL → composer)\n        │\n        ▼\nDocker Compose  (Apache · MySQL · phpMyAdmin)\n        ↑ same process on every merge to main',
    'proj.3.title': 'HAProxy + Apache: High Availability',
    'proj.3.desc':  'A single Apache server is a single point of failure — if it goes down, the service goes down. I set up HAProxy as a load balancer in front of an Apache cluster with active health checks and round-robin distribution. When a node fails, traffic is automatically rerouted in seconds — no manual intervention, invisible to the user.',
    'proj.3.diagram': 'Client (HTTP requests)\n        │\n        ▼\n   HAProxy  (health checks · round-robin)\n        │\n   ┌────┴────┐\n   ▼         ▼\nApache 1   Apache 2\n        ↑ node down → traffic rerouted in seconds',
    'proj.4.title': 'Room Booking System',
    'proj.4.desc':  'Manual room management was generating scheduling conflicts with no real visibility into availability. I built a Flutter mobile app connected to Firebase Firestore, with a list of available rooms, booking management, and a login screen. Integrating Firebase Auth, Google and Facebook Sign-In (already added as dependencies) and automatic overlap detection are still on the roadmap.',
    'proj.4.diagram': 'Flutter app (Dart)\n        │\n        ▼\n   Firebase Firestore\n        │\n        ↓ room listing · cloud-based booking management',
    'proj.5.title': 'Angular + AWS Static Hosting',
    'proj.5.desc':  'Publishing an SPA to a publicly-open S3 bucket is an unnecessary security risk. I provisioned a full architecture with Terraform — private S3 with Block Public Access, CloudFront as a CDN with Origin Access Control, ACM for the SSL certificate, and Route 53 for DNS — with automated deployment through GitHub Actions authenticated with OIDC, no static credentials. The result is content served globally with HTTPS enforced and the bucket completely unreachable from outside CloudFront.',
    'proj.5.diagram': 'Client\n   │\n   ▼\nRoute 53  (DNS)\n   │\n   ▼\nCloudFront  (CDN · HTTPS · OAC)\n   │\n   ▼\nPrivate S3  (Angular build)\n        ↑ ACM (SSL) · GitHub Actions (OIDC, no static keys)',

    'certs.title': 'Certifications',
    'certs.group.cloud':  '☁️ &nbsp;Cloud &amp; Infrastructure',
    'certs.group.devops': '⚙️ &nbsp;DevOps &amp; Automation',
    'certs.group.dev':    '💻 &nbsp;Development &amp; Data',

    'contact.title':        'Contact',
    'contact.lead':         "Looking for a Cloud Engineer with real production experience? I'm open to new opportunities: Cloud, DevOps or infrastructure roles — full-time and remote.",
    'contact.form.name':    'Name',
    'contact.form.name.ph': 'Your name',
    'contact.form.email':   'Email',
    'contact.form.email.ph':'your@email.com',
    'contact.form.msg':     'Message',
    'contact.form.msg.ph':  'Tell me about the opportunity...',
    'contact.form.submit':  'Send message',
    'contact.form.sent':    '✓ Message sent',

    'footer.copy': 'Designed and built by',

    'cmdk.placeholder': 'type a command or press 1-8 + Enter…',
    'cmdk.welcome':     'welcome — press 1-8, or type help to see every command.',
    'cmdk.notfound':    'command not found — type help to see available commands',
    'cmdk.helphead':    'available commands:',
    'cmdk.cmd.about':       'who I am',
    'cmdk.cmd.skills':      'skills',
    'cmdk.cmd.experience':  'work history',
    'cmdk.cmd.education':   'education',
    'cmdk.cmd.projects':    'projects',
    'cmdk.cmd.certs':       'certifications',
    'cmdk.cmd.contact':     'contact',
    'cmdk.cmd.cv':          'download CV',
    'cmdk.cmd.github':      'open GitHub',
    'cmdk.cmd.linkedin':    'open LinkedIn',
    'cmdk.cmd.email':       'send an email',
    'cmdk.cmd.theme':       'light / dark',
    'cmdk.cmd.lang':        'español / english',
    'cmdk.cmd.whoami':      '???',
    'cmdk.cmd.clear':       'clear screen',
    'cmdk.cmd.help':        'list every command',
    'cmdk.out.cv':      'downloading Carmen_Clemente_Rentero_CV.pdf…',
    'cmdk.out.github':   'opening github.com/ccleren…',
    'cmdk.out.linkedin': 'opening linkedin.com/in/carmen-clemente-rentero…',
    'cmdk.out.email':    'opening mail client…',
    'cmdk.out.theme':    'theme →',
    'cmdk.out.lang':     'language →',
    'cmdk.out.whoami':   'From firefighting incidents at 3 AM to designing so they never happen. Cloud & DevOps Engineer. 4+ years learning how it all stays standing.',
  }
};

let currentLang = localStorage.getItem('cc-lang') || 'es';

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? key;
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('cc-lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = TRANSLATIONS[lang][el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = TRANSLATIONS[lang][el.dataset.i18nHtml];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const v = TRANSLATIONS[lang][el.dataset.i18nPlaceholder];
    if (v !== undefined) el.placeholder = v;
  });

  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = lang === 'es' ? 'EN' : 'ES';

  window.renderAllProjectStatuses?.();
}

window.t = t;

document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });
});
