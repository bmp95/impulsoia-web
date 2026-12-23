/**
 * TODO EL TEXTO DE LA WEB, EN UN SOLO SITIO.
 *
 * Cada cadena tiene versión española e inglesa: { es: "...", en: "..." }.
 * Para cambiar un texto de la web, cámbialo aquí y vuelve a compilar
 * (`npm run build`). No hace falta tocar ningún otro archivo.
 */

export type S = { es: string; en: string };

export const BRAND = {
  name: "Impulso IA",
  phone: "34629453168",
  phonePretty: "+34 629 453 168",
  /** Solo para los textos legales: el aviso legal tiene que dar un correo (art. 10 LSSI).
      El contacto que se ofrece en la web es únicamente WhatsApp. */
  email: "contacto@impulsoia.io",
  site: "https://impulsoia.io/",
};

export const meta = {
  title: "Impulso IA · No te enseñamos a usar IA. Te la dejamos funcionando",
  description:
    "Instalamos IA en negocios que ya funcionan: un asistente que contesta tu WhatsApp a cualquier hora, tu web y herramientas a medida. Desde 1.490 € más IVA.",
  ogTitle: "Impulso IA · No te enseñamos a usar IA. Te la dejamos funcionando",
  ogDescription:
    "Un asistente que contesta tu WhatsApp a cualquier hora, tu web y herramientas a medida. Empieza por la Radiografía Digital, que es gratis.",
  keywords:
    "inteligencia artificial para negocios, automatización WhatsApp, asistente IA, páginas web comerciales, automatizaciones para pymes, IA para clínicas, IA para restaurantes, captación de clientes con IA, España",
};

export const nav: { href: string; label: S }[] = [
  { href: "#servicios", label: { es: "Servicios", en: "Services" } },
  { href: "#inteligencia", label: { es: "Cómo funciona", en: "How it works" } },
  { href: "#cercania", label: { es: "Por qué nosotros", en: "Why us" } },
  { href: "#casos", label: { es: "Ejemplos", en: "Examples" } },
  { href: "#planes", label: { es: "Planes", en: "Plans" } },
  { href: "#faq", label: { es: "FAQ", en: "FAQ" } },
];

export const hero = {
  eyebrow: {
    es: "IA instalada y funcionando",
    en: "AI installed and running",
  },
  // Frase de posicionamiento oficial (01-ESTRATEGIA). No es un eslogan cualquiera:
  // marca la diferencia entre esto y una consultora que da charlas.
  titleA: { es: "No te enseñamos a usar IA.", en: "We don't teach you to use AI." },
  titleB: {
    es: "Te la dejamos funcionando.",
    en: "We leave it running for you.",
  },
  body: {
    es: "Instalamos inteligencia artificial en negocios que ya funcionan, para que quien te escribe tenga respuesta aunque tú tengas las manos ocupadas. La montamos, la probamos contigo y sigue sola cuando nos vamos.",
    en: "We install AI inside businesses that already work, so whoever messages you gets an answer even when your hands are full. We build it, test it with you, and it keeps going after we leave.",
  },
  ctaPrimary: { es: "Quiero mi Radiografía Digital", en: "Get my Digital X-Ray" },
  ctaSecondary: { es: "Ver servicios", en: "See services" },
  waMsg: { es: "Hola, quiero mi Radiografía Digital gratuita", en: "Hi, I'd like my free Digital X-Ray" },
  trust: [
    { es: "Respuesta el mismo día", en: "Same-day reply" },
    { es: "Sin permanencia", en: "No lock-in" },
    { es: "Hablas con quien lo monta", en: "You talk to who builds it" },
  ] as S[],
  marqueeLabel: { es: "Para negocios como", en: "For businesses like" },
  marquee: [
    { es: "Clínicas", en: "Clinics" },
    { es: "Restaurantes", en: "Restaurants" },
    { es: "Inmobiliarias", en: "Real estate" },
    { es: "Talleres", en: "Garages" },
    { es: "Peluquerías", en: "Salons" },
    { es: "Asesorías", en: "Tax advisers" },
    { es: "Comercios", en: "Retail" },
    { es: "Gimnasios", en: "Gyms" },
  ] as S[],
};

export const services = {
  eyebrow: { es: "01 — Servicios", en: "01 — Services" },
  title: {
    es: "Ocho formas de quitarte trabajo de encima.",
    en: "Eight ways to take work off your hands.",
  },
  body: {
    es: "No hace falta contratarlas todas. Empiezas por una, y la Radiografía te dice cuál. Precios sin IVA.",
    en: "You don't need all of them. You start with one, and the X-Ray tells you which. Prices exclude VAT.",
  },
  // Nombres COMERCIALES, nunca el nombre interno del kit (regla de marca).
  // Precios de arranque para pyme; son suelos, no techos.
  items: [
    {
      icon: "scan",
      title: { es: "Radiografía Digital", en: "Digital X-Ray" },
      price: { es: "Gratis", en: "Free" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 0,
      body: {
        es: "Miramos tu negocio desde fuera y te preguntamos por lo de dentro. Te decimos por dónde se te va el dinero, sin suavizar nada y sin pedirte nada a cambio.",
        en: "We look at your business from the outside and ask you about the inside. Then we tell you where the money is leaking, unvarnished and with nothing asked in return.",
      },
    },
    {
      icon: "headset",
      title: { es: "Recepcionista IA 24/7", en: "24/7 AI Receptionist" },
      price: { es: "desde 1.200 € + 180 €/mes", en: "from €1,200 + €180/mo" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 1200,
      body: {
        es: "Contesta tu WhatsApp a cualquier hora, resuelve lo de siempre, apunta a quien va en serio y le pasa tu enlace para reservar.",
        en: "Answers your WhatsApp at any hour, handles the usual questions, notes down the serious ones and sends them your booking link.",
      },
    },
    {
      icon: "layout",
      title: { es: "Rediseño Cinematográfico", en: "Cinematic Redesign" },
      price: { es: "desde 900 €", en: "from €900" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 900,
      body: {
        es: "Tu web, contada como una película: quien baja por ella va entrando en tu negocio. Con tus fotos, tus precios y el botón de escribirte siempre a mano.",
        en: "Your website, told like a film: as people scroll, they walk into your business. With your photos, your prices and the button to message you always at hand.",
      },
    },
    {
      icon: "play",
      title: { es: "Motor de Canal", en: "Channel Engine" },
      price: { es: "desde 490 € + 400 €/mes", en: "from €490 + €400/mo" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 490,
      body: {
        es: "Para canales de YouTube. Te decimos en qué segundo se te va la gente y te dejamos planificados los diez vídeos siguientes.",
        en: "For YouTube channels. We tell you the exact second people leave and hand you the next ten videos, already planned.",
      },
    },
    {
      icon: "clapper",
      title: { es: "Fábrica de Contenido", en: "Content Factory" },
      price: { es: "desde 290 € + 690 €/mes", en: "from €290 + €690/mo" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 290,
      body: {
        es: "Grabas una vez al mes y te devolvemos doce vídeos verticales, con subtítulos y sin silencios, listos para publicar.",
        en: "You record once a month and we hand back twelve vertical videos, subtitled, dead air removed, ready to post.",
      },
    },
    {
      icon: "fingerprint",
      title: { es: "Diagnóstico de Marca", en: "Brand Diagnosis" },
      price: { es: "desde 390 € + 350 €/mes", en: "from €390 + €350/mo" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 390,
      body: {
        es: "Para quien vende con su propio nombre. Te decimos si el problema es que no te encuentran, no te entienden, no te creen o no te contratan.",
        en: "For people who sell under their own name. We tell you whether they can't find you, don't get you, don't believe you or don't hire you.",
      },
    },
    {
      icon: "bag",
      title: { es: "Rescate de Ecommerce", en: "Ecommerce Rescue" },
      price: { es: "desde 690 € + 400 €/mes", en: "from €690 + €400/mo" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 690,
      body: {
        es: "Para tiendas online con visitas y pocas ventas. Te señalamos los cinco puntos donde se cae la gente y te reescribimos la ficha del producto estrella.",
        en: "For online shops with visits and few sales. We point out the five places where people drop off and rewrite your star product page.",
      },
    },
    {
      icon: "wrench",
      title: { es: "Herramienta a Medida", en: "Custom Tool" },
      price: { es: "desde 2.500 €", en: "from €2,500" },
      /** Precio de arranque en euros, para el schema. 0 = gratis. */
      priceFrom: 2500,
      body: {
        es: "Recordatorios de cita, reseñas, avisos de ITV, listas de espera. Si a tu negocio le falta algo que no está en esta lista, se lo construimos.",
        en: "Appointment reminders, reviews, MOT notices, waiting lists. If your business is missing something that isn't on this list, we build it.",
      },
    },
  ],
  ctaTitle: {
    es: "¿No sabes por dónde empezar? Para eso está la Radiografía.",
    en: "Not sure where to start? That is what the X-Ray is for.",
  },
  ctaBody: {
    es: "Analizamos tu negocio y te enseñamos el informe antes de que decidas nada. Si no te sirve, no hay segunda conversación.",
    en: "We analyse your business and show you the report before you decide anything. If it's not useful, there's no second conversation.",
  },
  ctaLink: { es: "Pedir la mía", en: "Request mine" },
  ctaWaMsg: { es: "Hola, quiero mi Radiografía Digital gratuita", en: "Hi, I'd like my free Digital X-Ray" },
};

export const intelligence = {
  eyebrow: { es: "02 — IA aplicada", en: "02 — Applied AI" },
  titleA: { es: "Esto es lo que pasa", en: "This is what happens" },
  titleB: { es: "el día que la encendemos.", en: "the day we switch it on." },
  body: {
    es: "Le damos tus precios, tus horarios y las preguntas que te hacen siempre. La pruebas tú antes que nadie. Desde ese día contesta tu WhatsApp, de día y de noche.",
    en: "We give it your prices, your hours and the questions you always get. You try it before anyone else does. From that day on it answers your WhatsApp, day and night.",
  },
  scrollHint: { es: "Desliza para encenderla", en: "Scroll to power it on" },
  idle: { es: "En reposo", en: "Idle" },
  steps: [
    // Cortas a propósito: en el móvil van de dos en dos
    { at: 0.12, label: { es: "Aprende tus precios", en: "Learns your prices" } },
    { at: 0.4, label: { es: "Habla como tú", en: "Talks like you" } },
    { at: 0.65, label: { es: "La pruebas tú", en: "You try it first" } },
    { at: 0.9, label: { es: "Contesta sola", en: "Answers alone" } },
  ],
};

export const process = {
  eyebrow: { es: "03 — Cómo funciona", en: "03 — How it works" },
  title: {
    es: "De la primera charla a tenerlo en marcha, entre dos y cuatro semanas.",
    en: "From the first chat to up and running, two to four weeks.",
  },
  steps: [
    {
      n: "01",
      title: { es: "Diagnóstico", en: "Diagnosis" },
      body: {
        es: "Miramos tu negocio por dentro: por dónde entran los clientes, dónde se atascan y qué te está robando las horas.",
        en: "We look inside your business: how customers come in, where they get stuck, and what is eating your hours.",
      },
    },
    {
      n: "02",
      title: { es: "Montaje", en: "Build" },
      body: {
        es: "Lo montamos nosotros entero. Tú nos das los accesos una vez, y lo siguiente que haces es aprender a usarlo.",
        en: "We build all of it. You hand over access once, and the next thing you do is learn to use it.",
      },
    },
    {
      n: "03",
      title: { es: "Mantenimiento", en: "Upkeep" },
      body: {
        es: "Cada mes lo ajustamos, te contamos qué ha cambiado y lo renovamos cuando sale algo mejor. Eso es lo que paga la mensualidad.",
        en: "Every month we tune it, tell you what changed and upgrade it when something better comes out. That's what the monthly fee pays for.",
      },
    },
  ],
};

/**
 * La diferenciación real: cercanía y solución a medida.
 *
 * Deliberadamente NO se escribe con adjetivos ("cercanos", "trato humano"), que los
 * pone cualquiera. Cada punto es una regla operativa que ya está documentada en
 * WIKI/impulso-ia-operativa.md, así que es verificable y se puede cumplir.
 */
export const closeness = {
  eyebrow: { es: "04 — Por qué nosotros", en: "04 — Why us" },
  titleA: { es: "Antes de tocar nada,", en: "Before touching anything," },
  titleB: { es: "nos sentamos en tu silla.", en: "we sit in your chair." },
  body: {
    es: "Queremos saber cómo entra un cliente en tu negocio, quién mira el WhatsApp y qué se te cae los viernes por la tarde. Lo que montamos sale de ahí.",
    en: "We want to know how a customer reaches your business, who checks the WhatsApp and what falls apart on a Friday afternoon. What we build comes from that.",
  },
  pillars: [
    {
      icon: "scan",
      title: { es: "Trabajamos antes de cobrarte", en: "We work before charging you" },
      body: {
        es: "Analizamos tu negocio y te enseñamos el informe sin pedirte nada. Si lo que ves no te sirve, ahí acaba la historia.",
        en: "We analyse your business and show you the report without asking for anything. If what you see isn't useful, that's the end of the story.",
      },
    },
    {
      icon: "users",
      title: { es: "Hablas siempre con la misma persona", en: "Always the same person" },
      body: {
        es: "Sin cuentas gestionadas por becarios ni tickets que nadie lee. La persona que analiza tu negocio es la que lo monta y la que te llama.",
        en: "No junior-run accounts, no tickets nobody reads. The person who analyses your business is the one who builds it and the one who calls you.",
      },
    },
    {
      icon: "wrench",
      title: { es: "Aprende a hablar como tú", en: "It learns to talk like you" },
      body: {
        es: "Tus horarios, tus precios, tus expresiones y hasta lo que prefieres no contestar por escrito. Y si te hace falta algo que no tenemos, te lo construimos.",
        en: "Your hours, your prices, your turns of phrase, even what you'd rather not answer in writing. And if you need something we don't have, we build it.",
      },
    },
  ],
  promisesTitle: {
    es: "Lo que nos comprometemos a hacer, por escrito",
    en: "What we commit to, in writing",
  },
  promises: [
    {
      es: "Un mensaje de avance cada 3 días, aunque no haya novedades.",
      en: "A progress message every 3 days, even when there's no news.",
    },
    {
      es: "Medimos cómo está tu negocio antes de tocar nada. Sin «antes» no hay forma de saber si esto sirve.",
      en: "We measure where your business stands before touching anything. Without a “before”, there's no way to know if this works.",
    },
    {
      es: "Dos rondas de cambios incluidas, dicho en la propuesta y no al final.",
      en: "Two rounds of changes included, stated in the proposal and not at the end.",
    },
    {
      es: "Con la mensualidad, un informe cada mes sin que tengas que pedirlo: qué ha pasado y qué proponemos.",
      en: "With the monthly fee, a report every month without you having to ask: what happened and what we propose.",
    },
    {
      es: "Formación grabada al entregar, para que la vuelvas a ver cuando la necesites.",
      en: "Recorded training on handover, so you can rewatch it whenever you need.",
    },
    {
      es: "Sin permanencia. Si algo no aporta, se ajusta o se retira.",
      en: "No lock-in. If something isn't adding value, we adjust it or remove it.",
    },
  ],
};

export const flow = {
  eyebrow: {
    es: "05 — Un mensaje cualquiera",
    en: "05 — An ordinary message",
  },
  title: {
    es: "De un mensaje a una cita, sin soltar lo que estás haciendo.",
    en: "From a message to a booking, without dropping what you're doing.",
  },
  nodes: [
    {
      n: "01",
      title: { es: "Un cliente escribe", en: "A customer messages you" },
      body: {
        es: "Por WhatsApp o desde el botón de tu web. Un martes a las once de la noche, por ejemplo.",
        en: "On WhatsApp or from the button on your site. On a Tuesday at eleven at night, say.",
      },
    },
    {
      n: "02",
      title: { es: "Le contesta en segundos", en: "It answers in seconds" },
      body: {
        es: "Saluda como el asistente virtual de tu negocio y resuelve lo de siempre: precios, horarios, dudas.",
        en: "It says hello as your business's virtual assistant and handles the usual: prices, hours, questions.",
      },
    },
    {
      n: "03",
      title: { es: "Le abre la agenda", en: "It opens your calendar" },
      body: {
        es: "Le pasa tu enlace para reservar y te deja apuntado quién es y qué quiere.",
        en: "It sends your booking link and notes down who they are and what they want.",
      },
    },
    {
      n: "04",
      title: { es: "Te enteras por la mañana", en: "You find out in the morning" },
      body: {
        es: "Abres el panel y lees la conversación entera. Si quieres seguirla tú, la sigues tú.",
        en: "You open the panel and read the whole conversation. If you want to take over, you take over.",
      },
    },
  ],
  stats: [
    {
      big: { es: "24/7", en: "24/7" },
      title: { es: "No cierras nunca", en: "You never close" },
      body: {
        es: "El cliente que escribe un domingo a las once no se queda esperando al lunes.",
        en: "The customer who writes at eleven on a Sunday is not left waiting until Monday.",
      },
    },
    {
      big: { es: "segundos", en: "seconds" },
      italic: true,
      title: { es: "Respuesta inmediata", en: "Instant reply" },
      body: {
        es: "Quien pregunta en tres sitios suele quedarse con el primero que le contesta.",
        en: "Whoever asks in three places usually goes with the first one to answer.",
      },
    },
    {
      big: { es: "1", en: "1" },
      title: { es: "Un solo sitio", en: "One place" },
      body: {
        es: "Todas las conversaciones en la misma pantalla, con un botón para contestar tú cuando quieras.",
        en: "Every conversation on one screen, with a button to step in whenever you like.",
      },
    },
  ],
};

/**
 * SIMULACIONES, no clientes.
 *
 * Se quedan mientras no haya casos de verdad, con tres condiciones:
 *   - cada tarjeta lleva «simulación», discreta pero legible, y `note` al pie;
 *   - ni nombres de personas ni cifras de resultado: el número grande es la hora
 *     a la que llega el mensaje;
 *   - lo que hace el asistente en cada escena lo hace hoy el que se instala: contestar a
 *     cualquier hora, entender audios y fotos, dar los precios aprobados, pasar
 *     el enlace de reserva y decir que no sabe algo.
 * Cuando haya clientes que quieran contarlo, este sitio es suyo.
 */
export const cases = {
  eyebrow: { es: "06 — Ejemplos", en: "06 — Examples" },
  title: {
    es: "Nueve ratos en los que nadie puede contestar.",
    en: "Nine moments when nobody can answer.",
  },
  tag: { es: "simulación", en: "simulation" },
  note: {
    es: "Escenas simuladas. Lo que hace el asistente en ellas es lo que hace hoy.",
    en: "Simulated scenes. What the assistant does in them is what it does today.",
  },
  items: [
    {
      hora: "22:40",
      asunto: { es: "un empaste roto en plena cena", en: "a broken filling over dinner" },
      quote: {
        es: "«Se le partió un empaste cenando y escribió sin esperar nada. El asistente le dijo a qué hora abrimos y le pasó el enlace para coger hueco. Yo me enteré desayunando.»",
        en: "“A filling broke over dinner and they wrote, not expecting an answer. The assistant told them when we open and sent the booking link. I found out over breakfast.”",
      },
      who: { es: "Recepción", en: "Front desk" },
      role: { es: "Clínica dental · Granada", en: "Dental clinic · Granada" },
    },
    {
      hora: "14:20",
      asunto: { es: "mesa para cuatro, con la sala llena", en: "a table for four, full house" },
      quote: {
        es: "«A esa hora aquí no mira el móvil ni el cocinero. Preguntaron por una mesa para cuatro y por algo sin gluten. Les contestó y les pasó el enlace de reservas mientras yo llevaba tres platos.»",
        en: "“At that hour not even the chef looks at a phone. They asked for a table for four and something gluten-free. It answered and sent the booking link while I was carrying three plates.”",
      },
      who: { es: "Sala", en: "Dining room" },
      role: { es: "Restaurante · Málaga", en: "Restaurant · Málaga" },
    },
    {
      hora: "19:05",
      asunto: { es: "un piso con ascensor", en: "a flat with a lift" },
      quote: {
        es: "«Antes de pasarme a nadie pregunta zona, presupuesto y para cuándo. Cuando llamo yo, ya sé qué piso enseñar y cuál ni mencionar.»",
        en: "“Before passing anyone on, it asks area, budget and when. By the time I call, I know which flat to show and which one not to mention.”",
      },
      who: { es: "Oficina", en: "Agency desk" },
      role: { es: "Inmobiliaria · Córdoba", en: "Real estate · Córdoba" },
    },
    {
      hora: "9:15",
      asunto: { es: "un audio de dos minutos", en: "a two-minute voice note" },
      quote: {
        es: "«Me mandan audios de dos minutos para contarme un ruido. El asistente se los escucha enteros, que ya es más de lo que hago yo, y me deja apuntado qué coche es, qué le pasa y desde cuándo.»",
        en: "“People send me two-minute voice notes about a noise. The assistant listens to the whole thing, which is more than I do, and leaves me the car, the problem and since when.”",
      },
      who: { es: "Foso", en: "Inspection pit" },
      role: { es: "Taller mecánico · Jaén", en: "Garage · Jaén" },
    },
    {
      hora: "17:30",
      asunto: { es: "cuánto cuestan unas mechas", en: "how much are highlights" },
      quote: {
        es: "«Con un tinte entre manos no se toca el móvil. Preguntan cuánto cuestan unas mechas, les da el precio que yo le puse y el enlace para pedir hora. Yo sigo con el pincel.»",
        en: "“You don't touch a phone with dye on your hands. They ask what highlights cost, it gives them the price I set and the link to book. I carry on with the brush.”",
      },
      who: { es: "Tocador", en: "Styling chair" },
      role: { es: "Peluquería · Córdoba", en: "Hair salon · Córdoba" },
    },
    {
      hora: "8:05",
      asunto: { es: "qué papeles hay que llevar", en: "which papers to bring" },
      quote: {
        es: "«En plena campaña de la renta nos preguntan veinte veces al día qué papeles hay que traer. Le dimos la lista una vez. Ahora la repite el asistente, y no resopla.»",
        en: "“In tax season we get asked twenty times a day which papers to bring. We gave it the list once. Now the assistant repeats it, and it never sighs.”",
      },
      who: { es: "Despacho", en: "Office" },
      role: { es: "Asesoría · Granada", en: "Tax advisers · Granada" },
    },
    {
      hora: "23:10",
      asunto: { es: "algo que no le habíamos enseñado", en: "something we hadn't taught it" },
      quote: {
        es: "«Le preguntaron por un tratamiento del que no le habíamos hablado. No se lo inventó. Dijo que no lo sabía, ofreció lo que sí, y por la mañana lo leí y llamé yo.»",
        en: "“They asked about a treatment we'd never mentioned to it. It didn't make anything up. It said it didn't know, offered what it did, and in the morning I read it and called them myself.”",
      },
      who: { es: "Cabina", en: "Treatment room" },
      role: { es: "Centro de estética · Málaga", en: "Beauty clinic · Málaga" },
    },
    {
      hora: "13:45",
      asunto: { es: "la foto de un baño", en: "a photo of a bathroom" },
      quote: {
        es: "«Mandan la foto del baño y poco más. El asistente pregunta medidas, zona y para cuándo. Cuando voy a la visita ya llevo el presupuesto medio pensado.»",
        en: "“They send a photo of the bathroom and not much else. The assistant asks for measurements, area and when. By the time I visit, the quote is half worked out.”",
      },
      who: { es: "Obra", en: "On site" },
      role: { es: "Reformas · Jaén", en: "Home renovations · Jaén" },
    },
    {
      hora: "21:50",
      asunto: { es: "las tarifas, un domingo", en: "prices, on a Sunday" },
      quote: {
        es: "«Los domingos por la noche todo el mundo decide ponerse en forma. Les da tarifas y horarios en el momento, antes de que llegue el lunes y se les pase.»",
        en: "“On Sunday nights everyone decides to get in shape. It sends prices and timetables on the spot, before Monday comes and the feeling passes.”",
      },
      who: { es: "Mostrador", en: "Counter" },
      role: { es: "Gimnasio · Jaén", en: "Gym · Jaén" },
    },
  ] as { hora: string; asunto: S; quote: S; who: S; role: S }[],
};

export const plans = {
  eyebrow: { es: "07 — Planes", en: "07 — Plans" },
  title: {
    es: "Elige por dónde empezar. Se amplía cuando lo anterior ya se paga solo.",
    en: "Pick where to start. You expand once the previous step already pays for itself.",
  },
  body: {
    es: "La mitad al empezar y el resto cuando esté funcionando. La mensualidad es el mantenimiento. Si un día la dejas, la IA sigue contestando, solo que ya no se actualiza. Precios sin IVA.",
    en: "Half upfront, the rest once it's running. The monthly fee is maintenance. If you ever drop it, the AI keeps answering, it just stops being updated. Prices exclude VAT.",
  },
  featuredLabel: { es: "El que recomendamos", en: "Our pick" },
  cta: { es: "Empezar por aquí", en: "Start here" },
  note: {
    es: "Precios de arranque para pyme, sin IVA y sin permanencia. Las comparaciones son con la mensualidad, sin contar el arranque. La persona contratada es a jornada completa y con el salario mínimo, que a una empresa le cuesta más de 22.500 € al año.",
    en: "Starting prices for small businesses, excluding VAT, no lock-in. Comparisons use the monthly fee, not the setup. The hire is full-time on minimum wage, which costs a company over €22,500 a year.",
  },
  items: [
    {
      name: { es: "Despegue", en: "Take-off" },
      setup: "1.490 €",
      /** Valores numericos para el schema (Offer). */
      setupNum: 1490,
      monthlyNum: 149,
      monthly: { es: "+ 149 €/mes", en: "+ €149/mo" },
      anchor: {
        es: "La mensualidad sale a menos de 5 € al día. Un menú del día cuesta más del doble.",
        en: "The monthly fee comes to under €5 a day. A set lunch costs more than twice that.",
      },
      tagline: {
        es: "Para el negocio local que arranca de cero en digital.",
        en: "For the local business starting digital from scratch.",
      },
      featured: false,
      waMsg: { es: "Hola, me interesa el paquete Despegue", en: "Hi, I'm interested in the Take-off plan" },
      features: [
        { es: "Radiografía Digital completa", en: "Full Digital X-Ray" },
        { es: "Web de una página, publicada y funcionando", en: "One-page website, live and working" },
        { es: "Tu ficha de Google, puesta al día", en: "Your Google profile, brought up to date" },
        { es: "Mantenimiento e informe mensual", en: "Maintenance and monthly report" },
      ],
    },
    {
      name: { es: "Motor", en: "Engine" },
      setup: "3.900 €",
      /** Valores numericos para el schema (Offer). */
      setupNum: 3900,
      monthlyNum: 390,
      monthly: { es: "+ 390 €/mes", en: "+ €390/mo" },
      anchor: {
        es: "La mensualidad es, más o menos, la quinta parte de lo que cuesta contratar a una persona a jornada completa.",
        en: "The monthly fee is roughly a fifth of what a full-time hire costs you.",
      },
      tagline: {
        es: "El sistema completo: web, asistente y medición.",
        en: "The complete system: site, assistant and measurement.",
      },
      featured: true,
      waMsg: { es: "Hola, me interesa el paquete Motor", en: "Hi, I'm interested in the Engine plan" },
      features: [
        { es: "Todo lo del paquete Despegue", en: "Everything in Take-off" },
        { es: "Web completa, con varias secciones", en: "Full website with several sections" },
        { es: "Recepcionista IA 24/7 afinada a tu negocio", en: "24/7 AI Receptionist tuned to your business" },
        { es: "Medición y panel de resultados", en: "Measurement and results dashboard" },
      ],
    },
    {
      name: { es: "Socio IA", en: "AI Partner" },
      setup: "8.900 €",
      /** Valores numericos para el schema (Offer). */
      setupNum: 8900,
      monthlyNum: 1200,
      monthly: { es: "+ 1.200 €/mes", en: "+ €1,200/mo" },
      anchor: {
        es: "Una sola persona con el salario mínimo le cuesta a tu empresa cerca de 1.900 € al mes.",
        en: "A single minimum-wage hire costs your company close to €1,900 a month.",
      },
      tagline: {
        es: "Tu departamento de IA, sin contratar a nadie.",
        en: "Your AI department, without hiring anyone.",
      },
      featured: false,
      waMsg: { es: "Hola, me interesa el paquete Socio IA", en: "Hi, I'm interested in the AI Partner plan" },
      features: [
        { es: "Todo lo del paquete Motor", en: "Everything in Engine" },
        { es: "Fábrica de Contenido: 12 vídeos al mes", en: "Content Factory: 12 videos a month" },
        { es: "Una Herramienta a Medida cada trimestre", en: "One Custom Tool every quarter" },
        { es: "Una reunión al mes para decidir lo siguiente", en: "A monthly meeting to decide what comes next" },
      ],
    },
  ],
};

export const faq = {
  eyebrow: { es: "08 — Preguntas frecuentes", en: "08 — FAQ" },
  title: { es: "Lo que conviene preguntar antes de firmar.", en: "What's worth asking before you sign." },
  items: [
    {
      q: { es: "¿Tengo que saber de informática?", en: "Do I need to be technical?" },
      a: {
        es: "No. Si sabes usar WhatsApp, ya sabes usar esto. Lo montamos nosotros y te enseñamos a manejarlo en una sesión que queda grabada, por si luego se te olvida.",
        en: "No. If you can use WhatsApp, you can use this. We build it and show you how to run it in a session we record, in case you forget later.",
      },
    },
    {
      q: { es: "¿Cuánto tarda en estar listo?", en: "How long does it take?" },
      a: {
        es: "Entre dos y cuatro semanas, según lo que haya que montar. Cada tres días te escribimos para contarte por dónde vamos, aunque no haya novedades.",
        en: "Two to four weeks, depending on what there is to build. Every three days we message you to say where things stand, even when there's no news.",
      },
    },
    {
      q: { es: "¿Usa mi WhatsApp de siempre?", en: "Does it use my usual WhatsApp?" },
      a: {
        es: "Usa el del negocio, nunca el tuyo personal. Si hoy lo llevas todo en el mismo, te ayudamos a sacar un número aparte. Entiende mensajes, notas de voz y fotos.",
        en: "It uses the business one, never your personal number. If everything runs on the same number today, we help you set up a separate one. It understands messages, voice notes and photos.",
      },
    },
    {
      q: { es: "¿También coge el teléfono?", en: "Does it pick up the phone too?" },
      a: {
        es: "No, solo contesta por escrito. Lo que sí puedes hacer es dar tu WhatsApp en el contestador y en tu ficha de Google, para que quien no te pille te escriba.",
        en: "No, it only answers in writing. What you can do is give your WhatsApp in your voicemail message and on your Google profile, so whoever misses you writes instead.",
      },
    },
    {
      q: { es: "¿Se nota que es una IA?", en: "Can people tell it's an AI?" },
      a: {
        es: "Lo dice al saludar y sigue a lo suyo, sin darle más importancia. Habla como tú le enseñes, y si alguien prefiere una persona, entras tú desde el panel.",
        en: "It says so when it says hello and gets on with it, no fuss. It talks the way you teach it to, and if someone would rather have a person, you step in from the panel.",
      },
    },
    {
      q: { es: "¿Y si le preguntan algo que no sabe?", en: "What if they ask something it doesn't know?" },
      a: {
        es: "Lo dice y ofrece lo que sí sabe. Los precios salen de una lista que apruebas tú, así que no improvisa tarifas ni descuentos.",
        en: "It says so and offers what it does know. Prices come from a list you approve, so it won't improvise rates or discounts.",
      },
    },
    {
      q: { es: "¿Qué paga la mensualidad? ¿Y si la dejo?", en: "What does the monthly fee cover? What if I drop it?" },
      a: {
        es: "Paga el mantenimiento. Lo vigilamos, lo ajustamos, te mandamos un informe al mes y lo renovamos cuando sale algo mejor. No hay permanencia, y si la dejas la IA sigue funcionando en tus cuentas, solo que ya no se actualiza.",
        en: "It covers maintenance. We keep an eye on it, tune it, send you a monthly report and upgrade it when something better comes out. There's no lock-in, and if you drop it the AI keeps running on your accounts, it just stops being updated.",
      },
    },
    {
      q: { es: "¿El precio lo incluye todo?", en: "Does the price cover everything?" },
      a: {
        es: "El trabajo, sí. Aparte van el IVA y lo que consume el asistente, que es un servidor y el saldo de la IA. Son entre 10 y 25 € al mes, a tu nombre y en tu factura, y te lo damos por escrito antes de empezar.",
        en: "The work, yes. VAT and what the assistant uses are separate, which is a server and AI credit. That's roughly €10-25 a month, in your name and on your bill, and you get it in writing before we start.",
      },
    },
    {
      q: { es: "¿Y si ya tengo una web?", en: "What if I already have a website?" },
      a: {
        es: "Se queda. Le ponemos el botón que abre tu WhatsApp y listo. Si creemos que pide una reforma te lo decimos, pero eso lo decides tú.",
        en: "It stays. We add the button that opens your WhatsApp and that's it. If we think it needs a rebuild we'll tell you, but that's your call.",
      },
    },
    {
      q: { es: "¿Qué pasa con los datos de mis clientes?", en: "What about my customers' data?" },
      a: {
        es: "Se quedan en tus cuentas, a tu nombre. Antes de tocar nada firmamos contigo el contrato de tratamiento de datos que pide la ley.",
        en: "It stays in your accounts, in your name. Before touching anything we sign the data-processing agreement the law requires.",
      },
    },
  ],
};

export const contact = {
  title: {
    es: "Cuéntanos qué se te está cayendo.",
    en: "Tell us what is falling through the cracks.",
  },
  body: {
    es: "La llamada que no coges, el presupuesto que tarda dos días, el WhatsApp que nadie ve hasta la noche. Escríbelo aquí y te decimos si tiene arreglo. Respondemos el mismo día.",
    en: "The call you miss, the quote that takes two days, the WhatsApp nobody sees until the evening. Write it here and we'll tell you if it can be fixed. We answer the same day.",
  },
  waMsg: { es: "Hola, quiero información", en: "Hi, I'd like some information" },
  perks: [
    { es: "Respuesta el mismo día", en: "Same-day reply" },
    { es: "Consulta gratuita", en: "Free consultation" },
  ] as S[],
  form: {
    name: { es: "Nombre", en: "Name" },
    namePlaceholder: { es: "¿Cómo te llamamos?", en: "What should we call you?" },
    business: { es: "Negocio", en: "Business" },
    businessPlaceholder: {
      es: "Taller, clínica, peluquería… lo que sea",
      en: "Garage, clinic, salon… whatever it is",
    },
    phone: { es: "Teléfono", en: "Phone" },
    phonePlaceholder: {
      es: "Para llamarte, no para perseguirte",
      en: "To call you, not to chase you",
    },
    need: { es: "¿Qué necesitas?", en: "What do you need?" },
    needPlaceholder: {
      es: "Cuéntalo mal. Ya lo ordenamos nosotros.",
      en: "Say it badly. We sort it out.",
    },
    submitWa: { es: "Enviar por WhatsApp", en: "Send via WhatsApp" },
    hint: {
      es: "Te contestamos por el mismo WhatsApp. Tus datos, solo para eso.",
      en: "We reply on that same WhatsApp. Your details are only used for that.",
    },
    needName: {
      es: "Dinos al menos tu nombre para poder responderte.",
      en: "Tell us your name at least, so we can reply.",
    },
  },
};

export const privacy = {
  title: { es: "Política de privacidad", en: "Privacy policy" },
  updated: { es: "Última actualización: diciembre de 2026.", en: "Last updated: December 2026." },
  blocks: [
    {
      h: { es: "Responsable del tratamiento.", en: "Data controller." },
      p: {
        es: `${BRAND.name} (impulsoia.io). WhatsApp y teléfono: ${BRAND.phonePretty}. Correo: ${BRAND.email}.`,
        en: `${BRAND.name} (impulsoia.io). WhatsApp and phone: ${BRAND.phonePretty}. Email: ${BRAND.email}.`,
      },
    },
    {
      h: { es: "Datos que recogemos.", en: "Data we collect." },
      p: {
        es: "Los que nos das tú al escribirnos: nombre, negocio, teléfono y tu mensaje. El formulario no guarda nada en la web: prepara el mensaje, lo abre en tu WhatsApp y nos llega cuando le das a enviar. Además, para saber cuánta gente entra y qué botones se usan, medimos las visitas con Umami, una herramienta que no pone cookies ni guarda tu dirección IP en sus estadísticas. No hay cookies de rastreo ni publicidad.",
        en: "What you give us when you write to us: name, business, phone and your message. The form stores nothing on the site: it prepares the message, opens it in your WhatsApp, and it reaches us when you hit send. We also measure visits with Umami, to know how many people come in and which buttons get used. It sets no cookies and does not store your IP address in its statistics. There are no tracking cookies and no advertising.",
      },
    },
    {
      h: { es: "Finalidad y base legal.", en: "Purpose and legal basis." },
      p: {
        es: "Usamos tus datos exclusivamente para responder a tu consulta y, si lo solicitas, preparar una propuesta. La base legal es tu consentimiento al enviarnos el mensaje (art. 6.1.a RGPD). Las estadísticas de visitas las usamos por interés legítimo, para saber si la web sirve (art. 6.1.f RGPD).",
        en: "We use your data solely to answer your enquiry and, if you request it, prepare a proposal. The legal basis is your consent when you send us the message (Art. 6.1.a GDPR). We use the visit statistics on the basis of legitimate interest, to know whether the site is useful (Art. 6.1.f GDPR).",
      },
    },
    {
      h: { es: "Destinatarios.", en: "Recipients." },
      p: {
        es: "Tu mensaje nos llega por WhatsApp, así que la conversación se rige además por la política de privacidad de WhatsApp. La web está alojada en Netlify y las estadísticas las guarda Umami. No vendemos ni cedemos tus datos a terceros con fines comerciales.",
        en: "Your message reaches us through WhatsApp, so the conversation is also governed by WhatsApp's privacy policy. The site is hosted by Netlify and the statistics are kept by Umami. We never sell or share your data with third parties for commercial purposes.",
      },
    },
    {
      h: { es: "Conservación.", en: "Retention." },
      p: {
        es: "Conservamos tus datos solo el tiempo necesario para gestionar tu consulta o la relación comercial que derive de ella, y después se eliminan.",
        en: "We keep your data only as long as needed to handle your enquiry or the business relationship arising from it, after which it is deleted.",
      },
    },
    {
      h: { es: "Tus derechos.", en: "Your rights." },
      p: {
        es: `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiéndonos por WhatsApp al ${BRAND.phonePretty} o a ${BRAND.email}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`,
        en: `You may exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to us on WhatsApp at ${BRAND.phonePretty} or at ${BRAND.email}. You may also lodge a complaint with the Spanish Data Protection Agency (aepd.es).`,
      },
    },
  ],
};

export const footer = {
  tagline: {
    es: "Instalamos IA en negocios que ya funcionan.",
    en: "We install AI in businesses that already work.",
  },
  closing: {
    es: "Hecho en Jaén, para negocios que ya funcionan.",
    en: "Made in Jaén, for businesses that already work.",
  },
};

/**
 * Boton flotante. Aparece al pasar el hero y se esconde al llegar al formulario,
 * para no tapar los campos justo cuando se van a rellenar.
 */
export const floatingCta = {
  label: { es: "Pedir mi Radiografía", en: "Get my X-Ray" },
  short: { es: "Radiografía", en: "X-Ray" },
  aria: {
    es: "Ir al formulario y pedir la Radiografía Digital",
    en: "Go to the form and request the Digital X-Ray",
  },
  prefill: { es: "Hola, quiero mi Radiografía Digital gratuita", en: "Hi, I'd like my free Digital X-Ray" },
};

/**
 * AVISO LEGAL — exigido por el art. 10 de la LSSI-CE a todo sitio que ofrezca
 * servicios por internet en España.
 */
export const legal = {
  title: { es: "Aviso legal", en: "Legal notice" },
  updated: {
    es: "Última actualización: diciembre de 2026.",
    en: "Last updated: December 2026.",
  },
  blocks: [
    {
      h: { es: "Titular del sitio web.", en: "Site owner." },
      p: {
        es: "Bernabé Muñoz, con domicilio en Jaén (España), es el titular de este sitio web y el prestador del servicio, conforme al artículo 10 de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico.",
        en: "Bernabé Muñoz, based in Jaén (Spain), owns this website and provides the service, under article 10 of Spanish Law 34/2002 on information society services.",
      },
    },
    {
      h: { es: "Contacto.", en: "Contact." },
      p: {
        es: `WhatsApp y teléfono: ${BRAND.phonePretty}. Es por donde atendemos, y respondemos el mismo día. Correo electrónico: ${BRAND.email}.`,
        en: `WhatsApp and phone: ${BRAND.phonePretty}. That is where we take enquiries, and we reply the same day. Email: ${BRAND.email}.`,
      },
    },
    {
      h: { es: "Actividad.", en: "Activity." },
      p: {
        es: "Instalación de inteligencia artificial y automatización en pequeños negocios: asistentes de atención por WhatsApp, páginas web comerciales, automatización de procesos, producción de contenido y desarrollo de herramientas a medida.",
        en: "Installation of artificial intelligence and automation in small businesses: WhatsApp assistants, commercial websites, process automation, content production and custom tool development.",
      },
    },
    {
      h: { es: "Precios y presupuestos.", en: "Prices and quotes." },
      p: {
        es: "Los precios publicados son precios de arranque orientativos para pequeña empresa, expresados en euros y sin IVA salvo indicación contraria. No constituyen una oferta contractual vinculante: el presupuesto definitivo se acuerda por escrito según el alcance de cada proyecto.",
        en: "Published prices are indicative starting prices for small businesses, in euros and excluding VAT unless stated otherwise. They are not a binding contractual offer: the final quote is agreed in writing according to the scope of each project.",
      },
    },
    {
      h: { es: "Sobre los ejemplos.", en: "About the examples." },
      p: {
        es: "Las escenas de la sección «Ejemplos», los resguardos de muestra y los ejemplos por sector son simulaciones de lo que estos servicios pueden resolver en cada tipo de negocio. No corresponden a clientes reales ni a resultados medidos, y no deben interpretarse como una garantía de resultado.",
        en: "The scenes in the “Examples” section, the sample receipts and the sector examples are simulations of what these services can solve for each type of business. They do not correspond to real clients or measured results, and should not be read as a guarantee of outcome.",
      },
    },
    {
      h: { es: "Propiedad intelectual.", en: "Intellectual property." },
      p: {
        es: "Los textos, el diseño, el código y los elementos gráficos de este sitio son titularidad de Bernabé Muñoz, salvo los recursos de terceros usados bajo su propia licencia. Queda prohibida su reproducción con fines comerciales sin autorización previa por escrito.",
        en: "The texts, design, code and graphic elements of this site belong to Bernabé Muñoz, except third-party resources used under their own licence. Reproduction for commercial purposes without prior written permission is prohibited.",
      },
    },
    {
      h: { es: "Responsabilidad.", en: "Liability." },
      p: {
        es: "Se procura que la información publicada esté actualizada y sea correcta, pero puede contener errores u omisiones. El titular no se responsabiliza del uso que se haga de esta información ni del contenido de sitios de terceros enlazados desde aquí.",
        en: "We aim to keep the published information current and accurate, but it may contain errors or omissions. The owner is not liable for how this information is used, nor for the content of third-party sites linked from here.",
      },
    },
    {
      h: { es: "Legislación aplicable.", en: "Applicable law." },
      p: {
        es: "Esta relación se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio del usuario cuando sea consumidor, conforme a la normativa de consumo vigente.",
        en: "This relationship is governed by Spanish law. For any dispute, the parties submit to the courts of the user's domicile where the user is a consumer, under applicable consumer regulations.",
      },
    },
  ],
};
