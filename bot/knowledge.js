/*
 * ============================================================
 *  BASE DE CONOCIMIENTO DEL BOT
 * ============================================================
 *  Proyectos, habilidades y contactos se leen AUTOMÁTICAMENTE de
 *  database/projects.json, skills.json y contacts.json de tu
 *  portafolio (ver "sources"). Los datos de abajo son la copia de
 *  respaldo por si esos archivos no se pueden cargar.
 *
 *  Para enseñarle algo nuevo, agrega un objeto a "intents":
 *      patterns  -> frases de ejemplo que un visitante escribiría
 *      answer    -> respuesta (texto, o lista de textos al azar)
 *      quick     -> botones de respuesta rápida (opcional)
 *  Formato: **negrita**, [texto](url), saltos de línea.
 *  {name}, {email}, etc. se reemplazan con los datos de "profile".
 * ============================================================
 */
window.BOT_KNOWLEDGE = {
  /* Archivos JSON de tu portafolio (rutas relativas a index.html). Pon null para desactivar. */
  sources: {
    projects: "database/projects.json",
    skills: "database/skills.json",
    contacts: "database/contacts.json",
  },

  profile: {
    name: "Fabian",
    fullName: "Fabian Roberto Montes Rodriguez",
    role: "Desarrollador Web Frontend y Desarrollador de IA y Bots",
    email: "fabianrobertomontesrodriguez6@gmail.com",
    whatsapp: "5352483821", // código de país + número, sin "+"
    linkedin: "https://www.linkedin.com/in/fabian-roberto-montes-rodriguez-a89241452",
    github: "https://github.com/fabianrobertomontesrodriguez6-netizen",
    available: true,
  },

  bot: {
    name: "Asistente de Fabian",
    avatar: "🤖",
    greeting:
      "¡Hola! 👋 Soy el asistente virtual de **{name}**.\nPuedo contarte sobre sus servicios, proyectos y tecnologías, o ayudarte a **cotizar tu proyecto**. ¿Qué te gustaría saber?",
    quick: ["Servicios", "Proyectos", "Tecnologías", "Cotizar proyecto"],
    fallback: [
      "Mmm, no estoy seguro de haber entendido 🤔. Puedo hablarte de **servicios**, **proyectos**, **tecnologías** o ayudarte a **cotizar**.",
      "No tengo una respuesta para eso todavía. ¿Quieres dejarle tu mensaje a {name} directamente?",
    ],
    fallbackQuick: ["Servicios", "Proyectos", "Contactar"],
    madeBy:
      "Me construyó **{name}** 🛠️: soy open source, corro 100% en tu navegador y no uso APIs de pago. Entiendo español con un motor de lenguaje propio, y puedo activar una IA open source que corre en tu propio dispositivo.\n\n¿Quieres un asistente así para tu negocio?",
  },

  /* Respaldo de database/projects.json (mismo formato). */
  projects: [
    {
      title: "AutoPlaza - Concesionario",
      description:
        "Concesionario de autos hecho con Symfony 7.4: catálogo de más de 140 autos con búsqueda y filtros, ficha de cada auto con galería y datos del motor, formulario de consultas, registro e inicio de sesión, y panel de administración con roles. Disponible en español, inglés y portugués, con modo claro y oscuro.",
      tech: ["PHP", "Symfony", "Doctrine", "Twig", "Tailwind CSS", "Stimulus", "SQLite"],
      demo: "https://autoplaza.onrender.com/autos",
      repo: "https://github.com/fabianrobertomontesrodriguez6-netizen/Sistema",
    },
    {
      title: "Tienda E-commerce",
      description:
        "Tienda online con estética urbana moderna, solo frontend. Con productos, carrito y checkout. Construida 100% con HTML, CSS y JavaScript vanilla.",
      tech: ["HTML", "CSS", "JS"],
      demo: "https://fabianrobertomontesrodriguez6-netizen.github.io/Tienda-Ecommerce/",
      repo: "https://github.com/fabianrobertomontesrodriguez6-netizen/Tienda-Ecommerce",
    },
    {
      title: "Dashboard del Clima",
      description: "Aplicación web para consultar el clima, desarrollada con TypeScript.",
      tech: ["TS", "CSS", "JS"],
      demo: "https://fabianrobertomontesrodriguez6-netizen.github.io/Dashboard-del-Clima/",
      repo: "https://github.com/fabianrobertomontesrodriguez6-netizen/Dashboard-del-Clima",
    },
    {
      title: "CarTur - Concesionario",
      description:
        "Concesionario virtual desarrollado con Laravel 11 y PHP 8.2 que permite explorar un catálogo de autos de lujo (Ford, Lamborghini, BMW, Ferrari, Aorus, Mercedes-Benz y Audi) con un diseño minimalista en blanco y negro.",
      tech: ["PHP", "Laravel", "Blade", "CSS", "JS", "SQLite"],
      demo: "",
      repo: "https://github.com/fabianrobertomontesrodriguez6-netizen/cartur-paginawebPHP",
    },
    {
      title: "Proyecto con API de Películas de UCM",
      description:
        "Proyecto en PHP que muestra la siguiente película del UCM (Universo Cinematográfico de Marvel) usando una API pública.",
      tech: ["PHP", "API"],
      demo: "",
      repo: "https://github.com/fabianrobertomontesrodriguez6-netizen/Curso-PHP-project",
    },
  ],

  /* Respaldo de database/skills.json (grupos). */
  skills: {
    "Lenguajes": ["JavaScript", "TypeScript", "Python", "C++", "HTML5", "CSS3", "SQL", "PHP"],
    "Frameworks y librerías": ["React", "Node.js", "Express", "Tailwind CSS", "Laravel", "Symfony"],
    "Herramientas": ["Git", "GitHub", "GitLab", "Vite", "Figma", "Docker"],
    "IA": ["OpenAI / IA", "Chatbots", "Automatización"],
  },

  services: [
    ["Desarrollo Web Full Stack", "frontend y backend a medida"],
    ["E-commerce y Landing Pages", "tiendas online y páginas de aterrizaje"],
    ["Agentes de IA y Automatización", "flujos de trabajo inteligentes"],
    ["Bots personalizados", "asistentes virtuales a tu medida"],
    ["Bots para negocios", "atención al cliente y ventas automatizadas"],
    ["Integración de APIs y Bases de Datos", "conectamos tus servicios y almacenamiento"],
    ["Optimización de Rendimiento y UX/UI", "velocidad y experiencia de usuario superior"],
    ["Soluciones Digitales Integrales", "ecosistemas completos para tu negocio"],
  ],

  intents: [
    {
      id: "saludo",
      patterns: ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "hey", "que tal", "saludos", "hi", "hello"],
      answer: ["¡Hola! 😊 ¿En qué te puedo ayudar?", "¡Hey! Bienvenido al portafolio de {name}. ¿Qué te interesa conocer?"],
      quick: ["Servicios", "Proyectos", "Cotizar proyecto"],
    },
    {
      id: "quien",
      patterns: ["quien es fabian", "quien eres", "sobre ti", "acerca de fabian", "cuentame de fabian", "a que te dedicas", "presentate", "perfil", "experiencia", "de donde eres"],
      answer:
        "**{fullName}** es {role}.\nConstruye interfaces rápidas, accesibles y con buen diseño, además de soluciones de IA y bots para automatizar tareas. Trabaja con JavaScript, React, Python, PHP y C++.",
      quick: ["Proyectos", "Tecnologías", "Contactar"],
    },
    {
      id: "servicios",
      patterns: ["servicios", "que haces", "que ofreces", "en que me puedes ayudar", "que tipo de trabajos haces", "soluciones", "que desarrollas"],
      answer: "@services",
      quick: ["Cotizar proyecto", "Bots para negocios", "Proyectos"],
    },
    {
      id: "proyectos",
      patterns: ["proyectos", "portafolio", "trabajos anteriores", "ejemplos de tu trabajo", "que has hecho", "muestrame proyectos", "casos de exito", "demos", "otros proyectos", "mas proyectos"],
      answer: "@projects",
      quick: ["AutoPlaza", "Tienda E-commerce", "Tecnologías"],
    },
    {
      id: "tecnologias",
      patterns: ["tecnologias", "habilidades", "skills", "stack", "lenguajes", "que lenguajes usas", "lenguajes de programacion", "frameworks", "herramientas"],
      answer: "@skills",
      quick: ["Proyectos", "Servicios"],
    },
    {
      id: "bots",
      patterns: ["bots para negocios", "chatbot para mi negocio", "quiero un bot", "necesito un chatbot", "chatbot de whatsapp", "bot para whatsapp", "bot para telegram", "chatbot", "bot", "atencion al cliente automatica", "ventas automaticas", "asistente virtual", "agente de ia", "automatizar"],
      answer:
        "¡Es una de las especialidades de {name}! 🤖\nDesarrolla **bots y agentes de IA** para:\n• Atención al cliente 24/7\n• Ventas y captación de clientes automáticas\n• Automatizar tareas repetitivas\n\nDe hecho, **este mismo chat** es un ejemplo de su trabajo. ¿Cotizamos el tuyo?",
      quick: ["Cotizar proyecto", "¿Cómo funcionas?"],
    },
    {
      id: "web",
      patterns: ["pagina web", "sitio web", "landing page", "tienda online", "quiero una web", "diseño web", "aplicacion web", "necesito una pagina"],
      answer:
        "{name} desarrolla **sitios web, landing pages y tiendas online** a medida: rápidos, responsive y pensados para convertir visitas en clientes 🚀.\nPor ejemplo, mira su [Tienda E-commerce](https://fabianrobertomontesrodriguez6-netizen.github.io/Tienda-Ecommerce/) o el concesionario [AutoPlaza](https://autoplaza.onrender.com/autos).",
      quick: ["Cotizar proyecto", "Proyectos"],
    },
    {
      id: "precio",
      patterns: ["precio", "cuanto cuesta", "cuanto cobras", "tarifa", "presupuesto", "costo", "es caro", "valor"],
      answer:
        "El precio depende del alcance de cada proyecto 💬. Cuéntame qué necesitas y {name} te envía una **cotización sin compromiso**.",
      quick: ["Cotizar proyecto"],
    },
    {
      id: "tiempo",
      patterns: ["cuanto tiempo tarda", "plazo de entrega", "en cuantos dias", "tiempo de desarrollo", "cuando estaria listo", "rapido"],
      answer: "Depende de la complejidad: una landing page puede estar en pocos días; un sistema o bot a medida, en algunas semanas. Cuéntame tu idea y te damos un estimado.",
      quick: ["Cotizar proyecto"],
    },
    {
      id: "disponible",
      patterns: ["estas disponible", "disponibilidad", "aceptas proyectos", "puedes trabajar conmigo", "freelance", "contratar", "contratarte", "trabajo remoto", "busca empleo"],
      answer: "✅ ¡Sí! {name} está **disponible para nuevos proyectos**, freelance o en remoto.",
      quick: ["Cotizar proyecto", "Contactar"],
    },
    {
      id: "contacto",
      patterns: ["contacto", "contactar", "email", "correo", "como te contacto", "telefono", "whatsapp", "linkedin", "github", "redes sociales", "hablar con fabian"],
      answer: "@contact",
      quick: ["Cotizar proyecto"],
    },
    {
      id: "cotizar",
      patterns: ["cotizar proyecto", "cotizacion", "quiero contratarte", "tengo un proyecto", "necesito un proyecto", "quiero cotizar", "empezar un proyecto", "dejar mensaje"],
      answer: "@lead",
    },
    {
      id: "como_funciona",
      patterns: ["como funcionas", "eres una ia", "eres un robot", "que eres", "como fuiste hecho", "usas chatgpt", "codigo fuente", "open source"],
      answer: "@madeBy",
      quick: ["Cotizar proyecto", "Bots para negocios"],
    },
    {
      id: "gracias",
      patterns: ["gracias", "muchas gracias", "genial", "perfecto", "excelente", "ok", "vale", "buenisimo"],
      answer: ["¡Con gusto! 🙌 ¿Algo más en lo que pueda ayudarte?", "¡A ti! Si quieres, puedo ayudarte a cotizar tu proyecto."],
      quick: ["Cotizar proyecto", "Proyectos"],
    },
    {
      id: "despedida",
      patterns: ["adios", "chao", "hasta luego", "nos vemos", "bye"],
      answer: "¡Hasta pronto! 👋 Gracias por visitar el portafolio de {name}.",
    },
  ],

  /* Flujo de captación de clientes ("Cotizar proyecto"). */
  lead: {
    steps: [
      { key: "nombre", ask: "¡Genial! 🚀 Para empezar, ¿cuál es tu **nombre**?" },
      {
        key: "tipo",
        ask: "Encantado, {nombre}. ¿Qué tipo de proyecto necesitas?",
        quick: ["Página web", "Tienda online", "Bot / IA", "Automatización", "Otro"],
      },
      { key: "detalle", ask: "Cuéntame brevemente tu idea o qué problema quieres resolver 📝" },
      { key: "plazo", ask: "¿Para cuándo lo necesitas?", quick: ["Lo antes posible", "1 mes", "2-3 meses", "Sin prisa"] },
    ],
    done: "¡Listo, {nombre}! ✅ Aquí está el resumen. Elige cómo enviárselo a {name_profile}:",
  },
};
