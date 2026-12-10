const header = document.getElementById("header");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const metaThemeColor = document.getElementById("metaThemeColor");
const langButtons = document.querySelectorAll(".lang-btn");

const translations = {
  en: {
    // Brand & Navigation
    "Navegación principal": "Main navigation",
    "TechSolutions inicio": "TechSolutions home",
    "Idioma": "Language",
    "Cambiar idioma a español": "Switch language to Spanish",
    "Abrir menú": "Open menu",
    "Compatibilidad multimarcas de PLC": "Multi-brand PLC compatibility",
    "Ingeniería de control y software": "Control engineering & software",
    "Servicios": "Services",
    "Experiencia": "Experience",
    "Proceso": "Process",
    "Portfolio": "Portfolio",
    "Nosotros": "About",
    "Alianzas": "Partnerships",
    "Contacto": "Contact",
    "Cotizar": "Request quote",

    // Hero & Technical Scope Panel
    "Ingeniería industrial y software": "Industrial engineering and software",
    "Automatización industrial, ingeniería de control y soluciones de software desde Argentina.": "Industrial automation, control engineering and software solutions from Argentina.",
    "Desarrollamos sistemas de control industrial, PLC, HMI y SCADA, integración robótica y puesta en marcha. También desarrollamos software empresarial, aplicaciones móviles y web.": "We develop industrial control systems, PLC, HMI and SCADA, robotic integration and commissioning. We also develop business software, mobile and web applications.",
    "Solicitar cotización": "Request a quote",
    "Ver servicios": "View services",
    "Años en automatización y control": "Years in automation and controls",
    "Años desarrollando software": "Years developing software",
    "Soporte según proyecto": "Project-based support",
    "Alcance técnico y operativo": "Technical and operational scope",
    "Operaciones internacionales": "International operations",
    "Control y supervisión": "Control and supervision",
    "PLC multimarcas, HMI, SCADA y telemetría": "Multi-brand PLC, HMI, SCADA and telemetry",
    "Robótica y visión": "Robotics and vision",
    "Celdas Fanuc y KUKA, inspección Cognex y control de movimiento": "Fanuc and KUKA cells, Cognex inspection and motion control",
    "Redes e instrumentación": "Networks and instrumentation",
    "EtherNet/IP, Profinet, Profibus, DeviceNet y Modbus": "EtherNet/IP, Profinet, Profibus, DeviceNet and Modbus",
    "Software e IA aplicada": "Software and applied AI",
    "Sistemas web, móviles, escritorio e integración con planta": "Web, mobile, desktop systems and plant integration",
    "Experiencia en campo": "Field experience",
    "Estados Unidos, Argentina y Sudáfrica": "United States, Argentina and South Africa",

    // PLC Compatibility
    "Compatibilidad y experiencia multimarcas de PLC": "Multi-brand PLC compatibility and experience",

    // Services — Industrial Automation & 10 Specialties
    "Automatización industrial y desarrollo de software.": "Industrial automation and software development.",
    "Soluciones de ingeniería y digitalización adaptadas a las necesidades de cada empresa.": "Engineering and digitalization solutions tailored to each business.",
    "Automatización industrial": "Industrial automation",
    "Servicios de ingeniería para control industrial, PLC, HMI, SCADA, integración y soporte en planta.": "Engineering services for industrial controls, PLC, HMI, SCADA, integration and plant support.",
    "Solicitar reunión técnica": "Request a technical meeting",
    "Programación de PLC": "PLC programming",
    "Allen-Bradley, Siemens, Mitsubishi, Schneider Electric, Omron, Beckhoff, ABB y Toyopuc.": "Allen-Bradley, Siemens, Mitsubishi, Schneider Electric, Omron, Beckhoff, ABB and Toyopuc.",
    "HMI y SCADA": "HMI and SCADA",
    "Interfaces de operación, alarmas, tendencias y adquisición de datos.": "Operator interfaces, alarms, trends and data acquisition.",
    "Robótica industrial": "Industrial robotics",
    "Fanuc, KUKA e integración de celdas robotizadas.": "Fanuc, KUKA and robotic cell integration.",
    "Visión artificial": "Machine vision",
    "Inspección de piezas, calibración e integración de sistemas Cognex.": "Part inspection, calibration and Cognex system integration.",
    "Redes industriales": "Industrial networking",
    "EtherNet/IP, Profinet, Profibus, DeviceNet y Modbus.": "EtherNet/IP, Profinet, Profibus, DeviceNet and Modbus.",
    "Instrumentación y control de procesos": "Instrumentation and process control",
    "Sensores, actuadores, medición y telemetría.": "Sensors, actuators, measurement and telemetry.",
    "Control de movimiento": "Motion control",
    "Parametrización y diagnóstico de servomotores y variadores de frecuencia.": "Servo motor and variable frequency drive configuration and diagnostics.",
    "Ingeniería eléctrica": "Electrical engineering",
    "Diseño de esquemas eléctricos y sistemas de control.": "Electrical schematics and control system design.",
    "Seguridad de máquinas": "Machine safety",
    "Interlocks, diagnóstico e integración de sistemas de seguridad según alcance.": "Interlocks, diagnostics and safety system integration according to project scope.",
    "Puesta en marcha y soporte": "Commissioning and support",
    "Diagnóstico, optimización, modificaciones y asistencia a producción.": "Troubleshooting, optimization, modifications and production support.",

    // Services — Software Pillars
    "Aplicaciones móviles": "Mobile applications",
    "Aplicaciones a medida para digitalizar operaciones, gestionar servicios y conectar empresas con sus clientes.": "Custom applications to digitize operations, manage services and connect businesses with customers.",
    "Gestión de operaciones y servicios": "Operations and service management",
    "Acceso seguro y gestión de información": "Secure access and information management",
    "Seguimiento y comunicación en tiempo real": "Real-time tracking and communication",
    "Publicación y mantenimiento": "Publishing and maintenance",
    "Desarrollo web": "Web development",
    "Plataformas digitales para captar clientes, gestionar operaciones y ofrecer servicios en línea.": "Digital platforms to attract customers, manage operations and deliver online services.",
    "Landing pages corporativas": "Corporate landing pages",
    "Portfolios y sitios comerciales": "Portfolios and business websites",
    "Paneles administrativos": "Admin dashboards",
    "Visibilidad comercial": "Business visibility",
    "Software empresarial": "Business software",
    "Sistemas a medida para simplificar tareas, centralizar información y mejorar la productividad.": "Custom systems to simplify tasks, centralize information and improve productivity.",
    "Aplicaciones de escritorio": "Desktop applications",
    "Automatización de procesos": "Process automation",
    "Reportes y bases de datos": "Reports and databases",
    "Integración con sistemas existentes": "Integration with existing systems",

    // Services — Applied AI
    "Inteligencia artificial aplicada a la industria y los negocios": "Artificial intelligence for industry and business",
    "Desarrollo de soluciones a medida, sujeto a evaluación técnica, disponibilidad de datos y validación de cada aplicación.": "Custom solution development, subject to technical assessment, data availability and application validation.",
    "Mantenimiento predictivo y detección de anomalías": "Predictive maintenance and anomaly detection",
    "Inspección inteligente y visión artificial": "Intelligent inspection and machine vision",
    "Análisis de producción y detección de pérdidas": "Production analytics and loss detection",
    "Asistentes inteligentes para documentación y mantenimiento": "Intelligent assistants for documentation and maintenance",
    "Agentes de IA para tareas administrativas y comerciales": "AI agents for administrative and commercial tasks",
    "Integración con SCADA, bases de datos y sistemas empresariales": "Integration with SCADA, databases and business systems",
    "Inteligencia artificial": "Artificial intelligence",

    // International Experience
    "Proyectos y experiencia internacional": "Projects and international experience",
    "Trayectoria profesional del responsable técnico en proyectos industriales, incluyendo trabajos como subcontratista.": "Professional experience of our technical lead in industrial projects, including subcontracted assignments.",
    "Optimización de estaciones automatizadas": "Optimization of automated stations",
    "Diagnóstico de fallas, modificaciones de secuencias, integración de visión artificial y soporte a producción.": "Troubleshooting, sequence modifications, machine vision integration and production support.",
    "Ensamblaje de baterías": "Battery assembly",
    "Puesta en marcha y optimización de una línea de ensamblaje de baterías.": "Commissioning and optimization of a battery assembly line.",
    "Automatización de yacimientos petroleros": "Oilfield automation",
    "Instrumentación, telemetría de pozos, supervisión y mantenimiento de sistemas de control en yacimientos operados por Pan American Energy.": "Instrumentation, well telemetry, supervision and maintenance of control systems in oilfields operated by Pan American Energy.",
    "Sudáfrica": "South Africa",
    "Automatización automotriz": "Automotive automation",
    "Automatización de procesos de fabricación automotriz.": "Automation of automotive manufacturing processes.",
    "Celdas robotizadas": "Robotic cells",
    "Puesta en marcha de sistemas robotizados.": "Commissioning of robotic systems.",

    // Capabilities
    "Capacidades": "Capabilities",
    "Especialización técnica en ingeniería de control y automatización.": "Technical specialization in control engineering and automation.",
    "Ofrecemos soporte e integración técnica avanzada para sistemas industriales, asegurando robustez y continuidad operativa.": "We offer advanced technical support and integration for industrial systems, ensuring robustness and operational continuity.",
    "Resolución de fallas de PLC": "PLC troubleshooting",
    "Diagnóstico y resolución rápida de fallas en controladores lógicos programables.": "Rapid diagnosis and troubleshooting of PLC systems.",
    "Soporte HMI/SCADA": "HMI/SCADA support",
    "Mantenimiento, desarrollo y optimización de interfaces de operación y sistemas SCADA.": "Development, maintenance and optimization of operator interfaces and SCADA systems.",
    "Integración de sistemas de control": "Control systems integration",
    "Conexión e integración de plataformas de hardware y software industrial.": "Seamless integration of industrial hardware and software platforms.",
    "Configuración y diagnóstico de redes industriales y protocolos de comunicación.": "Configuration and diagnostics of industrial networks and communication protocols.",
    "Soporte en puesta en marcha": "Commissioning support",
    "Acompañamiento en sitio y validación de sistemas de automatización durante el arranque.": "On-site assistance and verification of automation systems during start-up.",
    "Soporte técnico remoto": "Remote technical support",
    "Asistencia remota eficiente para resolver incidencias de automatización de manera ágil.": "Efficient remote troubleshooting and assistance for automation systems.",
    "Relevamientos de sitio": "Site surveys",
    "Inspecciones técnicas de campo para documentar el estado actual de sistemas de control.": "On-site technical surveys to assess and document existing control systems.",
    "Informes técnicos": "Technical reports",
    "Elaboración de reportes de diagnóstico, propuestas de mejora y especificaciones.": "Preparation of detailed diagnostic reports, upgrade paths and specifications.",
    "Coordinación de clientes": "Client coordination in Spanish",
    "Enlace y gestión de proyectos con clientes de habla hispana en Latinoamérica.": "Project coordination and communication with Spanish-speaking clients in Latin America.",
    "Soporte para propuestas": "Proposal support",
    "Asistencia en la cotización y definición técnica de alcances para proyectos.": "Technical scoping and estimation support for engineering bids.",

    // Industries
    "Sectores industriales": "Industrial sectors",
    "Industrias y experiencia técnica": "Industries and technical experience",
    "Automotriz y autopartes, alimentos, envases, metalmecánica y farmacéutica: sectores objetivo para proyectos de control y modernización.": "Automotive and components, food, packaging, metalworking and pharmaceuticals: target industries for controls and modernization projects.",
    "Experiencia profesional en proyectos vinculados a GM y Cummins: Bodyshop, robots Fanuc, PLC Allen-Bradley e integración de señales e interlocks Atlas Copco desde el PLC.": "Professional experience in projects involving GM and Cummins: Bodyshop, Fanuc robots, Allen-Bradley PLCs and PLC-side integration of Atlas Copco signals and interlocks.",

    // Work Method
    "Método de trabajo": "Work method",
    "Del problema real a una solución funcionando.": "From a real problem to a working solution.",
    "No se trata solo de hacer una página bonita o una app. La idea es entender el proceso, diseñar una solución mantenible y dejar algo que puedas usar, mejorar y escalar.": "It is not just about making a good-looking website or app. The goal is to understand the process, design a maintainable solution and deliver something you can use, improve and scale.",
    "Diagnóstico y alcance": "Diagnosis and scope",
    "Revisamos qué necesitas, para quién es la solución, qué problema resuelve y qué restricciones técnicas existen.": "We review what you need, who the solution is for, what problem it solves and what technical constraints exist.",
    "Diseño técnico y visual": "Technical and visual design",
    "Definimos arquitectura, pantallas, tecnologías, integraciones y una experiencia visual alineada a tu marca.": "We define architecture, screens, technologies, integrations and a visual experience aligned with your brand.",
    "Desarrollo e integración": "Development and integration",
    "Construimos el producto con versiones funcionales, validación continua e integración con APIs, bases de datos o sistemas industriales.": "We build the product with functional versions, continuous validation and integration with APIs, databases or industrial systems.",
    "Pruebas, entrega y soporte": "Testing, delivery and support",
    "Probamos, corregimos, documentamos y dejamos la solución lista para usar, con soporte según el tipo de proyecto.": "We test, fix, document and deliver the solution ready to use, with support depending on the project type.",

    // Portfolio
    "Soluciones que se pueden adaptar a clientes reales.": "Solutions that can be adapted to real clients.",
    "Estos bloques muestran áreas de trabajo y ejemplos de proyectos que TechSolutions puede construir y personalizar.": "These blocks show areas of work and project examples that TechSolutions can build and customize.",
    "App de servicios bajo demanda": "On-demand services app",
    "Aplicación tipo marketplace con usuarios, proveedores, ubicación, notificaciones y panel de gestión.": "Marketplace-style application with users, providers, location, notifications and a management panel.",
    "Sistema de control de planta": "Plant control system",
    "Integración de PLC, HMI/SCADA, alarmas, adquisición de datos y soporte a producción en tiempo real.": "PLC, HMI/SCADA, alarms, data acquisition and real-time production support integration.",
    "Software interno para empresas": "Internal business software",
    "Herramientas Windows o web para reportes, inventario, gestión operativa, automatización y control documental.": "Windows or web tools for reports, inventory, operations management, automation and document control.",

    // About
    "Por qué TechSolutions": "Why TechSolutions",
    "Experiencia técnica real aplicada a soluciones digitales.": "Real technical experience applied to digital solutions.",
    "TechSolutions nace de combinar desarrollo de software con experiencia directa en automatización, control industrial, diagnóstico, puesta en marcha y soporte en producción.": "TechSolutions was born from combining software development with direct experience in automation, industrial controls, diagnostics, commissioning and production support.",
    "Eso permite diseñar soluciones que no solo se ven bien, sino que también tienen sentido técnico, son prácticas y pueden crecer con tu negocio.": "This allows us to design solutions that not only look good, but also make technical sense, are practical and can grow with your business.",
    "Control industrial y automatización": "Industrial controls and automation",
    "Soluciones móviles a medida": "Custom mobile solutions",
    "Sitios rápidos y responsivos": "Fast, responsive websites",
    "Software y herramientas internas": "Software and internal tools",

    // Strategic Partnerships
    "Alianzas estratégicas": "Strategic partnerships",
    "Alianzas estratégicas y servicios de ingeniería": "Strategic partnerships and engineering services",
    "TechSolutions puede actuar como socio técnico-comercial local en Argentina para empresas internacionales de ingeniería de control que buscan soporte de habla hispana en Latinoamérica.": "TechSolutions can operate as a local technical-commercial partner in Argentina for international control engineering companies seeking Spanish-speaking support across Latin America.",
    "Socio Técnico Local": "Local Technical Partner",
    "Estructura flexible y soporte comercial para clientes regionales.": "Flexible structure and direct support for regional clients.",
    "Rol propuesto": "Proposed role",
    "Representante Técnico de Habla Hispana – Latinoamérica.": "Spanish-Speaking Technical Representative – Latin America.",
    "Sin autoridad contractual": "Without contractual authority",
    "TechSolutions puede apoyar en el desarrollo de oportunidades, la coordinación técnica y la comunicación con el cliente, mientras que las propuestas comerciales y los contratos finales son aprobados por la empresa principal.": "TechSolutions can support opportunity development, technical coordination and client communication, while commercial proposals and final contracts remain approved by the principal company.",

    // Contact & Form
    "Hablemos de tu próximo proyecto.": "Let's talk about your next project.",
    "Cuéntame qué necesitas construir: una app, una web, un software Windows o una solución industrial. Revisamos alcance, tiempos y próximos pasos.": "Tell me what you need to build: an app, a website, Windows software or an industrial solution. We will review scope, timing and next steps.",
    "Teléfono": "Phone",
    "Email": "Email",
    "WhatsApp": "WhatsApp",
    "Enviar mensaje directo": "Send direct message",
    "Contacto corporativo disponible para consultas sobre alianzas internacionales.": "Corporate contact available for international partnership inquiries.",
    "Nombre": "Name",
    "Servicio de interés": "Service of interest",
    "Mensaje": "Message",
    "Enviar mensaje": "Send message",
    "El mensaje se enviará directamente desde la página.": "The message will be sent directly from the website.",
    "Selecciona un servicio": "Select a service",
    "Aplicación móvil": "Mobile application",
    "Página web": "Website",
    "Consultoría técnica": "Technical consulting",
    "Tu nombre": "Your name",
    "tu@email.com": "your@email.com",
    "Cuéntame sobre tu proyecto...": "Tell me about your project...",
    "Completa todos los campos requeridos antes de enviar.": "Complete all required fields before sending.",
    "Enviando...": "Sending...",
    "Enviando mensaje...": "Sending message...",
    "Mensaje enviado correctamente. Te responderemos pronto.": "Message sent successfully. We will reply soon.",
    "El servidor tardó demasiado en responder. Espera unos segundos y vuelve a intentar.": "The server took too long to respond. Wait a few seconds and try again.",

    // Footer
    "© 2026 TechSolutions. Todos los derechos reservados.": "© 2026 TechSolutions. All rights reserved.",
    "Ingeniería de control, automatización industrial y software": "Control engineering, industrial automation and software"
  }
};

let currentLanguage = localStorage.getItem("techsolutions-language") || getBrowserLanguage();
let textNodesPrepared = false;

function getBrowserLanguage() {
  const browserLang = (navigator.language || navigator.userLanguage || "es").toLowerCase();
  return browserLang.startsWith("en") ? "en" : "es";
}

function prepareTextNodes() {
  if (textNodesPrepared) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const text = node.nodeValue.trim();
      if (!text) return NodeFilter.FILTER_REJECT;

      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;

      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    }
  });

  while (walker.nextNode()) {
    const node = walker.currentNode;
    node.__originalText = node.nodeValue;
  }

  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((element) => {
    element.dataset.originalPlaceholder = element.getAttribute("placeholder") || "";
  });

  document.querySelectorAll("option").forEach((element) => {
    element.dataset.originalText = element.textContent || "";
  });

  document.querySelectorAll("[aria-label]").forEach((element) => {
    if (element.id === "themeToggle") return;
    element.dataset.originalAriaLabel = element.getAttribute("aria-label") || "";
  });

  textNodesPrepared = true;
}

function translateTextNode(node, lang) {
  const originalRaw = node.__originalText || node.nodeValue;
  const original = originalRaw.trim();

  if (!original) return;

  const leading = originalRaw.match(/^\s*/)?.[0] || "";
  const trailing = originalRaw.match(/\s*$/)?.[0] || "";
  const translated = lang === "en" ? (translations.en[original] || original) : original;

  node.nodeValue = leading + translated + trailing;
}

function translatePage(lang) {
  prepareTextNodes();

  currentLanguage = lang;
  localStorage.setItem("techsolutions-language", lang);
  document.documentElement.lang = lang;
  document.title = lang === "en"
    ? "TechSolutions | Control Engineering, Automation & Software"
    : "TechSolutions | Ingeniería de Control, Automatización y Software";

  langButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const text = node.nodeValue.trim();
      if (!text) return NodeFilter.FILTER_REJECT;

      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;

      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    }
  });

  while (walker.nextNode()) {
    translateTextNode(walker.currentNode, lang);
  }

  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((element) => {
    const original = element.dataset.originalPlaceholder || element.getAttribute("placeholder") || "";
    element.setAttribute("placeholder", lang === "en" ? (translations.en[original] || original) : original);
  });

  document.querySelectorAll("option").forEach((element) => {
    const original = element.dataset.originalText || element.textContent || "";
    element.textContent = lang === "en" ? (translations.en[original] || original) : original;
  });

  document.querySelectorAll("[aria-label]").forEach((element) => {
    if (element.id === "themeToggle") return;
    const original = element.dataset.originalAriaLabel || element.getAttribute("aria-label") || "";
    element.setAttribute("aria-label", lang === "en" ? (translations.en[original] || original) : original);
  });

  updateThemeAriaLabel();
}

function t(spanishText) {
  return currentLanguage === "en" ? (translations.en[spanishText] || spanishText) : spanishText;
}

function updateThemeAriaLabel() {
  if (!themeToggle) return;
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  if (currentLanguage === "en") {
    themeToggle.setAttribute("aria-label", current === "dark" ? "Switch to light mode" : "Switch to dark mode");
  } else {
    themeToggle.setAttribute("aria-label", current === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("techsolutions-theme", theme);
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", theme === "dark" ? "#070d18" : "#e7eef8");
  }
  updateThemeAriaLabel();
}

setTheme(localStorage.getItem("techsolutions-theme") || "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}

if (langButtons.length > 0) {
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      translatePage(btn.dataset.lang);
    });
  });
}

function closeMobileMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

function updateActiveNavLink() {
  header?.classList.toggle("scrolled", window.scrollY > 24);

  const navSections = Array.from(document.querySelectorAll("main section[id]"))
    .filter((sec) => document.querySelector(`.nav-links a[href="#${sec.id}"]`));

  if (navSections.length === 0) return;

  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
  let activeId = navSections[0].id;

  if (atBottom) {
    activeId = navSections[navSections.length - 1].id;
  } else {
    const triggerLine = window.innerHeight * 0.35;
    for (const sec of navSections) {
      if (sec.getBoundingClientRect().top <= triggerLine) {
        activeId = sec.id;
      }
    }
  }

  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
  });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });
updateActiveNavLink();

// Subtle staggered scroll reveal respecting reduced motion
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(
  ".software-grid, .experience-grid, .capabilities-grid, .steps, .portfolio-grid, .stats-matrix, .partnership-details"
).forEach((group) => {
  Array.from(group.querySelectorAll(":scope > .reveal")).forEach((item, index) => {
    item.style.setProperty("--stagger", `${Math.min(index * 55, 280)}ms`);
  });
});

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

// Interactive cursor spotlight on cards
if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".interactive-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }, { passive: true });
  });
}

// Contact form using Render backend
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const API_BASE_URL = window.TECHSOLUTIONS_API_URL || "https://techsolution-website.onrender.com";

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    e.stopPropagation();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    formStatus.textContent = "";
    formStatus.className = "form-status";

    if (!contactForm.checkValidity()) {
      formStatus.textContent = t("Completa todos los campos requeridos antes de enviar.");
      formStatus.classList.add("error");
      const firstInvalid = contactForm.querySelector(":invalid");
      firstInvalid?.focus();
      return false;
    }

    submitButton.disabled = true;
    submitButton.textContent = t("Enviando...");
    formStatus.textContent = t("Enviando mensaje...");

    const payload = {
      nombre: document.getElementById("nombre").value.trim(),
      email: document.getElementById("email").value.trim(),
      servicio: document.getElementById("servicio").value.trim(),
      mensaje: document.getElementById("mensaje").value.trim()
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      let result = {};
      try {
        result = await response.json();
      } catch (_) {
        result = {};
      }

      if (!response.ok || !result.ok) {
        throw new Error(result.error || result.message || "Error al enviar el mensaje.");
      }

      formStatus.textContent = t("Mensaje enviado correctamente. Te responderemos pronto.");
      formStatus.classList.add("success");
      contactForm.reset();
    } catch (error) {
      clearTimeout(timeoutId);
      console.error("Backend contact error:", error);

      if (error.name === "AbortError") {
        formStatus.textContent = t("El servidor tardó demasiado en responder. Espera unos segundos y vuelve a intentar.");
      } else {
        formStatus.textContent = currentLanguage === "en"
          ? `The message could not be sent: ${error.message}`
          : `No se pudo enviar el mensaje: ${error.message}`;
      }

      formStatus.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }

    return false;
  });
}

// Initial translation pass
prepareTextNodes();
translatePage(currentLanguage);
