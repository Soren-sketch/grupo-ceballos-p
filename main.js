import './style.css';

const translations = {
  en: {
    "hero.title": "Grupo Ceballos P",
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.services": "Solutions",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy Policy",
    "hero.subtitle": "Empowering your business to reach new heights. Our dedicated team provides strategic guidance to ensure your enterprise not only meets but exceeds its goals with uncompromising excellence.",
    "hero.btn": "Get in Touch",
    "about.title": "Who We Are",
    "about.desc": "As a premier corporate consultancy, we foster meaningful alliances and drive impactful results. We work hand-in-hand with enterprises to elevate their market presence and maximize the value of their investments. Your growth is our priority, and we are committed to building resilient, long-lasting partnerships that yield sustainable success.",
    "about.btn": "Discover More",
    "services.title": "Our Professional Solutions",
    "services.ppc.title": "Targeted Advertising Management",
    "services.ppc.desc": "Accelerate your customer acquisition with our precision-engineered paid campaigns. Our specialists design compelling ad copy, optimize bid strategies, and deploy advanced targeting methods to ensure maximum ROI and consistent lead generation across all platforms.",
    "services.smm.title": "Social Presence Optimization",
    "services.smm.desc": "Elevate your brand's digital footprint with tailored social media strategies. We analyze market trends and audience behaviors to craft engaging campaigns that build loyalty, enhance visibility, and foster meaningful interactions with your target demographic.",
    "services.content.title": "Strategic Copywriting",
    "services.content.desc": "Deliver your message with authority and clarity. Our expert writers produce high-quality, SEO-optimized content that resonates with your audience and aligns with industry standards, ensuring your brand communicates its value effectively and professionally.",
    "contact.title": "Reach Out to Us",
    "contact.real_address": "456 Corporate Avenue, Suite 100, Business District, NY, USA",
    "contact.real_email": "grupoceballosp@gmail.com",
    "contact.real_phone": "+1 800 555 0199",
    "contact.name": "Name *",
    "contact.name_placeholder": "Your full name",
    "contact.email": "Email *",
    "contact.email_placeholder": "Your corporate email",
    "contact.phone": "Phone",
    "contact.phone_placeholder": "Your phone number",
    "contact.address": "Address",
    "contact.address_placeholder": "Your address",
    "contact.subject": "Subject",
    "contact.subject_placeholder": "Inquiry subject",
    "contact.message": "Message *",
    "contact.message_placeholder": "Write your message here...",
    "contact.btn": "Send Message",
    "contact.success": "Message received. Our team will be in touch shortly.",
    "footer.entity": "© 2026 Grupo Ceballos P. All rights reserved.",
    "privacy.title": "CORPORATE PRIVACY POLICY",
    "privacy.intro": "When engaging with our services, you entrust us with sensitive corporate data. Please review this document carefully to understand our strict protocols for data collection, usage, and security.",
    "privacy.q1": "What data do we collect from our corporate clients?",
    "privacy.a1": "We securely log IP addresses, session durations, submitted inquiries, and transaction histories relevant to your account.",
    "privacy.q2": "When is this information collected?",
    "privacy.a2": "Data is gathered seamlessly during your active navigation and interaction with our platform.",
    "privacy.q3": "How do we apply your data?",
    "privacy.a3": "We analyze this data exclusively to deliver comprehensive performance reports and optimize the digital solutions we provide to your organization.",
    "privacy.q4": "How can you initiate a complete data deletion?",
    "privacy.a4": "Accounts dormant for 90 days are automatically purged from our active servers. If you require immediate data erasure, please submit a formal request to our administrative team.",
    "privacy.q5": "How do you remove local service data from your systems?",
    "privacy.a5": "Standard uninstallation or clearing of local browser cache will effectively remove our service footprint from your devices.",
    "privacy.q6": "What is our policy on \"cookies\"?",
    "privacy.a6": "We deploy secure session cookies—small encrypted files on your local drive—to streamline your browsing experience and generate aggregated traffic insights.",
    "privacy.a6_2": "These cookies are dedicated to preserving your preferences for future sessions. We absolutely restrict the use of tracking cookies for unauthorized personal profiling.",
    "privacy.a6_3": "You retain full control to configure browser alerts for cookie placement or to disable them entirely. Note that absolute restriction may limit the functionality of certain platform features.",
    "privacy.q7": "External Party Disclosure Protocol",
    "privacy.a7": "We operate under a strict non-disclosure framework. Your corporate data is never sold, traded, or shared with unauthorized third parties. Our infrastructure maintains a zero-breach historical record."
  },
  es: {
    "hero.title": "Grupo Ceballos P",
    "nav.home": "Inicio",
    "nav.about": "Quiénes Somos",
    "nav.services": "Soluciones",
    "nav.contact": "Contacto",
    "nav.privacy": "Privacidad",
    "hero.subtitle": "Impulsando su negocio hacia nuevas metas. Nuestro equipo dedicado brinda orientación estratégica para asegurar que su empresa no solo alcance, sino que supere sus objetivos con una excelencia inquebrantable.",
    "hero.btn": "Contáctenos",
    "about.title": "Quiénes Somos",
    "about.desc": "Como consultora corporativa de primer nivel, fomentamos alianzas significativas e impulsamos resultados impactantes. Trabajamos de la mano con las empresas para elevar su presencia en el mercado y maximizar el valor de sus inversiones. Su crecimiento es nuestra prioridad, y estamos comprometidos a construir relaciones sólidas y duraderas que generen un éxito sostenible.",
    "about.btn": "Descubrir Más",
    "services.title": "Nuestras Soluciones Profesionales",
    "services.ppc.title": "Gestión de Publicidad Dirigida",
    "services.ppc.desc": "Acelere la adquisición de clientes con nuestras campañas pagas de alta precisión. Nuestros especialistas diseñan textos persuasivos, optimizan estrategias de oferta e implementan métodos de segmentación avanzados para garantizar el máximo ROI y la generación constante de prospectos.",
    "services.smm.title": "Optimización de Presencia Social",
    "services.smm.desc": "Eleve la huella digital de su marca con estrategias de redes sociales a medida. Analizamos las tendencias del mercado y el comportamiento de la audiencia para crear campañas atractivas que generen lealtad, mejoren la visibilidad y fomenten interacciones significativas.",
    "services.content.title": "Redacción Estratégica",
    "services.content.desc": "Entregue su mensaje con autoridad y claridad. Nuestros escritores expertos producen contenido de alta calidad y optimizado para SEO que resuena con su audiencia y se alinea con los estándares de la industria, asegurando que su marca comunique su valor de manera profesional.",
    "contact.title": "Póngase en Contacto",
    "contact.real_address": "456 Corporate Avenue, Suite 100, Business District, NY, USA",
    "contact.real_email": "grupoceballosp@gmail.com",
    "contact.real_phone": "+1 800 555 0199",
    "contact.name": "Nombre *",
    "contact.name_placeholder": "Su nombre completo",
    "contact.email": "Correo Electrónico *",
    "contact.email_placeholder": "Su correo corporativo",
    "contact.phone": "Teléfono",
    "contact.phone_placeholder": "Su número de teléfono",
    "contact.address": "Dirección",
    "contact.address_placeholder": "Su dirección",
    "contact.subject": "Asunto",
    "contact.subject_placeholder": "Asunto de la consulta",
    "contact.message": "Mensaje *",
    "contact.message_placeholder": "Escriba su mensaje aquí...",
    "contact.btn": "Enviar Mensaje",
    "contact.success": "Mensaje recibido. Nuestro equipo se pondrá en contacto a la brevedad.",
    "footer.entity": "© 2026 Grupo Ceballos P. Todos los derechos reservados.",
    "privacy.title": "POLÍTICA DE PRIVACIDAD CORPORATIVA",
    "privacy.intro": "Al contratar nuestros servicios, usted nos confía datos corporativos confidenciales. Revise este documento cuidadosamente para comprender nuestros estrictos protocolos de recopilación, uso y seguridad de datos.",
    "privacy.q1": "¿Qué datos recopilamos de nuestros clientes corporativos?",
    "privacy.a1": "Registramos de forma segura las direcciones IP, la duración de la sesión, las consultas enviadas y los historiales de transacciones relevantes para su cuenta.",
    "privacy.q2": "¿Cuándo se recopila esta información?",
    "privacy.a2": "Los datos se recopilan sin problemas durante su navegación activa e interacción con nuestra plataforma.",
    "privacy.q3": "¿Cómo aplicamos sus datos?",
    "privacy.a3": "Analizamos estos datos exclusivamente para entregar informes de rendimiento completos y optimizar las soluciones digitales que brindamos a su organización.",
    "privacy.q4": "¿Cómo puede iniciar una eliminación completa de datos?",
    "privacy.a4": "Las cuentas inactivas durante 90 días se purgan automáticamente de nuestros servidores activos. Si necesita la eliminación inmediata de los datos, envíe una solicitud formal a nuestro equipo administrativo.",
    "privacy.q5": "¿Cómo elimina los datos del servicio local de sus sistemas?",
    "privacy.a5": "La desinstalación estándar o el borrado de la memoria caché del navegador local eliminarán efectivamente la huella de nuestro servicio de sus dispositivos.",
    "privacy.q6": "¿Cuál es nuestra política sobre las \"cookies\"?",
    "privacy.a6": "Implementamos cookies de sesión seguras —pequeños archivos encriptados en su disco local— para agilizar su experiencia de navegación y generar información agregada sobre el tráfico.",
    "privacy.a6_2": "Estas cookies están dedicadas a preservar sus preferencias para sesiones futuras. Restringimos absolutamente el uso de cookies de seguimiento para la creación de perfiles personales no autorizados.",
    "privacy.a6_3": "Usted conserva el control total para configurar alertas de navegador para la colocación de cookies o para deshabilitarlas por completo. Tenga en cuenta que la restricción absoluta puede limitar la funcionalidad de ciertas características de la plataforma.",
    "privacy.q7": "Protocolo de Divulgación a Terceros",
    "privacy.a7": "Operamos bajo un estricto marco de confidencialidad. Sus datos corporativos nunca se venden, intercambian ni comparten con terceros no autorizados. Nuestra infraestructura mantiene un historial de cero brechas de seguridad."
  }
};

let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  
  // Update texts
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update button active states
  const btnEn = document.getElementById('lang-en');
  const btnEs = document.getElementById('lang-es');
  if (btnEn) btnEn.classList.toggle('active', lang === 'en');
  if (btnEs) btnEs.classList.toggle('active', lang === 'es');
}

// Event Listeners for Lang Switcher
document.getElementById('lang-en')?.addEventListener('click', () => setLanguage('en'));
document.getElementById('lang-es')?.addEventListener('click', () => setLanguage('es'));

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const successMsg = document.getElementById('form-success');
    successMsg.classList.remove('hidden');
    contactForm.reset();
    setTimeout(() => {
      successMsg.classList.add('hidden');
    }, 5000);
  });
}

// Initial setup
setLanguage(currentLang);

// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

function setTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeToggleBtn) themeToggleBtn.textContent = '🌙';
  }
  localStorage.setItem('theme', theme);
}

// Apply initial theme
setTheme(currentTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.hasAttribute('data-theme');
    setTheme(isDark ? 'light' : 'dark');
  });
}
