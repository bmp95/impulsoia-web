/**
 * PÁGINAS SECTOR × CIUDAD.
 *
 * Las páginas de sector compiten a nivel nacional contra agencias con años de
 * autoridad. Estas no: atacan "IA para clínicas dentales en Granada", donde el
 * volumen es menor pero la competencia es casi nula y quien busca ya tiene el
 * problema y la ciudad decididos.
 *
 * Arquitectura de hub y radios: la página de sector es el eje y enlaza a sus
 * ciudades; cada ciudad enlaza de vuelta al eje y a las otras ciudades del mismo
 * sector.
 *
 * REGLA DURA, y es la que hace que esto funcione en vez de que Google lo entierre
 * como contenido pobre: cada cruce sector × ciudad tiene texto propio escrito a
 * mano. Nada de plantillas con la ciudad sustituida. Si en algún momento no hay
 * nada verdadero y distinto que decir de un cruce, ese cruce NO se crea.
 *
 * Y como en el resto del sitio: ninguna cifra de mercado inventada. Lo que se
 * afirma de cada ciudad es carácter conocido (universidad, turismo, temporada),
 * no estadísticas que nadie puede verificar.
 *
 * Lo mismo con lo que se promete: en todos los cruces se
 * empieza por la Recepcionista IA, que contesta por escrito, apunta y pasa el
 * enlace de reservas. Recordatorios, reseñas, listas de espera, aviso a inactivos,
 * historial por matrícula e Instagram van después y a medida. El idioma tampoco es
 * automático: se configura al instalar.
 */

import { verticales } from "./verticales";

export type Ciudad = {
  slug: string;
  nombre: string;
  /** Para el schema y las migas */
  provincia: string;
  /** Cómo es el tejido comercial de la ciudad. Propio de cada una. */
  contexto: string;
  /** Cómo se trabaja allí desde Jaén. Propio de cada una. */
  logistica: string;
  /** Dudas que solo tienen sentido en esa ciudad */
  faq: { q: string; a: string }[];
};

export const ciudades: Ciudad[] = [
  {
    slug: "jaen",
    nombre: "Jaén",
    provincia: "Jaén",
    contexto:
      "Jaén es una ciudad donde casi todo el mundo se conoce, y eso tiene dos caras. La buena es el boca a boca: un cliente contento te trae a tres. La mala es que quien no te encuentra a la primera se va al de siempre y no vuelve a probar. El negocio local de aquí compite con la costumbre, y la costumbre se rompe el día que alguien escribe y no le contesta nadie.",
    logistica:
      "Estamos aquí. Nos pasamos por tu negocio las veces que haga falta, sin cobrar desplazamiento y sin agendarlo con dos semanas de antelación. Es lo bueno de trabajar con alguien de la ciudad en vez de con una agencia que te atiende por videollamada desde Madrid.",
    faq: [
      {
        q: "¿Sois de Jaén de verdad o solo lo ponéis en la web?",
        a: "De Jaén. Si quieres, quedamos y lo hablamos en persona antes de que contrates nada. La Radiografía Digital es gratis y se puede hacer sentados en tu negocio.",
      },
      {
        q: "Mi negocio está en un pueblo de la provincia, ¿también vais?",
        a: "Sí. Toda la provincia entra en las mismas condiciones que la capital, desplazamiento incluido: Linares, Úbeda, Andújar, Martos o donde sea.",
      },
    ],
  },
  {
    slug: "granada",
    nombre: "Granada",
    provincia: "Granada",
    contexto:
      "En Granada conviven dos clientelas que se comportan distinto: la que vive allí todo el año y la que rota cada curso o cada fin de semana. La universidad trae gente nueva cada septiembre, y el turismo llena y vacía el centro por temporadas. Para un negocio local eso significa que mucha gente no te conoce de nada. Te busca en el móvil, compara tres opciones y se queda con la primera que le contesta.",
    logistica:
      "Granada está a poco más de una hora de Jaén por autovía. Las visitas que hagan falta se hacen, sin recargo por desplazamiento. El seguimiento es en remoto, igual que con un cliente de Jaén: con el sistema instalado, no hay nada que obligue a estar delante.",
    faq: [
      {
        q: "¿Venís a Granada o es todo en remoto?",
        a: "Vamos cuando aporta: a la primera visita y a la puesta en marcha. El resto va mejor en remoto para los dos. Si prefieres que vayamos más veces, vamos.",
      },
      {
        q: "Mi clientela es medio internacional, ¿contesta en inglés?",
        a: "Sí. Lo configuramos para que conteste en el idioma en el que le escriben, sin que tengas a nadie de guardia que hable inglés.",
      },
    ],
  },
  {
    slug: "cordoba",
    nombre: "Córdoba",
    provincia: "Córdoba",
    contexto:
      "Córdoba concentra buena parte de su actividad en unas pocas semanas del año. Mayo lo cambia todo: patios, cruces, feria. El verano hace lo contrario, con un calor que vacía la calle a ciertas horas. El problema de un negocio local cordobés son los picos: semanas en las que no da abasto para contestar y semanas en las que hay que exprimir lo poco que entra.",
    logistica:
      "Córdoba está a algo más de una hora de Jaén, y las visitas que hagan falta van incluidas. Allí importa una cosa más que en otros sitios: la puesta en marcha se planifica fuera de temporada alta. Estrenar un sistema en plena feria es garantía de que nadie tenga tiempo de usarlo.",
    faq: [
      {
        q: "En mayo no tengo tiempo ni de respirar. ¿Cuándo lo montamos?",
        a: "Antes o después de esas semanas, para que mayo te pille con el sistema rodado. Lo peor que se puede hacer es instalar algo nuevo cuando no tienes ni un minuto para mirarlo.",
      },
      {
        q: "¿Aguanta los picos de temporada?",
        a: "Sí, porque no se agobia. Contesta igual a veinte conversaciones que a dos, y a las tres de la mañana igual que a mediodía.",
      },
    ],
  },
  {
    slug: "malaga",
    nombre: "Málaga",
    provincia: "Málaga",
    contexto:
      "Málaga vive con un pie fuera. Tiene residentes extranjeros todo el año, turistas por temporadas y un tejido de empresas tecnológicas que ha subido el listón de lo que la gente espera cuando escribe a un negocio. Allí, contestar un WhatsApp al día siguiente suena a que no trabajas.",
    logistica:
      "Málaga está a unas dos horas de Jaén. La primera visita y la entrega se hacen allí si las quieres en persona, y el resto es en remoto. Te lo decimos claro para que decidas: si buscas a alguien que se pase por tu negocio cada semana, en Málaga no somos la mejor opción. Si buscas que el sistema funcione, la distancia da igual.",
    faq: [
      {
        q: "Casi todos mis clientes son extranjeros. ¿Esto me vale?",
        a: "Sí, y es de los sitios donde más falta hace. Lo configuramos para que conteste en el idioma en el que le escriben, así que el cliente inglés o alemán que pregunta un domingo también tiene respuesta.",
      },
      {
        q: "¿No me sale mejor una agencia de Málaga, que hay muchas?",
        a: "Puede ser. Hay buenas agencias en Málaga, y también quien vende cursos en vez de dejarte el sistema montado. Pide la Radiografía Digital, que es gratis, y compárala con lo que te ofrezcan. Si te convence más lo suyo, adelante.",
      },
    ],
  },
];

/**
 * El ángulo propio de cada cruce. Es la parte que hace única a cada página, y
 * está escrita una por una a mano, a propósito.
 */
export type Angulo = {
  titulo: string;
  texto: string;
  /**
   * Por donde se empieza en ESTE cruce. Es texto propio de cada combinacion y
   * existe por dos razones: al lector le dice que se instala primero en su
   * caso, y a la pagina le sube la proporcion de contenido no repetido, que es
   * lo que separa una pagina local util de una plantilla con la ciudad
   * sustituida.
   */
  prioridad: string;
  faq: { q: string; a: string };
};

export const angulos: Record<string, Record<string, Angulo>> = {
  "ia-para-clinicas-dentales": {
    jaen: {
      titulo: "En Jaén, el paciente al que no contestas se va a la clínica de la esquina",
      texto:
        "En Jaén las clínicas están a pocos minutos unas de otras, y el paciente que escribe y no recibe respuesta tiene la siguiente a la vuelta. No hay fidelidad que aguante eso cuando duele una muela un viernes por la tarde. A la vez, es una ciudad donde el paciente contento recomienda de verdad. Cada primera visita que se pierde por un mensaje sin contestar se lleva detrás a la familia que esa persona habría traído.",
      prioridad:
        "Aquí empezamos por la Recepcionista IA. Contesta el WhatsApp mientras estás en gabinete, apunta quién es y qué le pasa, y le da tu enlace para pedir cita. Los recordatorios se montan después, a medida, cuando los mensajes ya se contestan solos.",
      faq: {
        q: "Tengo la clínica llena, ¿para qué quiero esto?",
        a: "Para no perder a los que ya tienes. Una clínica llena suele tardar más en contestar, y quien tiene una urgencia no espera. El asistente le responde en el momento y tú decides a quién haces hueco.",
      },
    },
    granada: {
      titulo: "Pacientes que no son de Granada y te buscan en el móvil",
      texto:
        "El estudiante que llega en septiembre no tiene dentista en Granada. Cuando le duele una muela, busca en el móvil y se queda con la primera clínica que le contesta. Lo mismo le pasa a quien viene por trabajo o está de paso. A esa gente no la manda ningún conocido: te encuentra buscando, y decide por quién responde antes.",
      prioridad:
        "En Granada empezamos por la Recepcionista IA, para que quien te encuentra a las once de la noche tenga respuesta a las once de la noche. Resuelve dudas, da tus precios orientativos y pasa tu enlace para pedir cita. El aviso de revisión se monta después, a medida, para que quien vino una vez vuelva.",
      faq: {
        q: "¿Me compensa si el paciente solo va a estar unos años en la ciudad?",
        a: "Eso lo sabes tú mejor que nadie. Suelen entrar buscando en el móvil, así que se ganan o se pierden en el primer mensaje. Y casi todos tienen compañeros de piso.",
      },
    },
    cordoba: {
      titulo: "La agenda que se descuadra cuando la ciudad se llena",
      texto:
        "En las semanas de mayo, una clínica dental de Córdoba tiene el mismo problema que un restaurante: el equipo desbordado y el WhatsApp sin parar. Y el paciente que tenía revisión a las once tiene ese día otras cosas en la cabeza. Unos escriben para cambiar la cita, otros ni escriben ni vienen, y alguien tiene que estar pendiente de todos.",
      prioridad:
        "Empezamos por la Recepcionista IA, que contesta a quien escribe para pedir cita o para cambiarla mientras tú atiendes. En Córdoba tiene sentido montar justo después el recordatorio de la víspera, a medida, y dejarlo rodado antes de que llegue mayo.",
      faq: {
        q: "¿Los recordatorios se pueden ajustar por temporada?",
        a: "Sí. Son una pieza a medida, así que decides cuándo salen, y puedes reforzarlos en las fechas en las que sabes que la gente se despista más.",
      },
    },
    malaga: {
      titulo: "El paciente que pregunta en inglés y en domingo",
      texto:
        "En Málaga viven muchos extranjeros que necesitan dentista como cualquiera, y hay pacientes que comparan precios antes de venir. Los dos tienen algo en común: escriben en su idioma y fuera del horario español. Si la clínica solo contesta en castellano y de nueve a dos, para cuando lo hace ya han pedido cita en otra.",
      prioridad:
        "Aquí la Recepcionista IA se configura desde el primer día para contestar en el idioma en el que le escriben. Da tus precios orientativos, resuelve dudas y pasa tu enlace para pedir cita, también de noche y en fin de semana. Con eso en marcha, el resto se añade sin prisa.",
      faq: {
        q: "¿Puede dar precios a un paciente extranjero?",
        a: "Da la información que tú decidas, en su idioma. Lo habitual es dar una horquilla y dejar la valoración para la primera visita, que es como se hace bien.",
      },
    },
  },

  "ia-para-restaurantes": {
    jaen: {
      titulo: "Las comidas de grupo se piden en plena comida, con el móvil en la barra",
      texto:
        "En Jaén pesan mucho los grupos: comidas de empresa, familias, celebraciones. Quien las organiza escribe cuando se acuerda, que suele ser a la hora de comer, con tu sala a tope y el móvil en la barra. Si le contestas con prisa, o no le contestas, prueba en el siguiente. Es la mesa que más deja y la que peor se atiende.",
      prioridad:
        "Empezamos por la Recepcionista IA, configurada para los grupos. Pregunta cuántos son, qué día, qué menú y si hay alergias, y te lo deja ordenado para que confirmes tú. Las mesas normales van con tu enlace de reservas. Los recordatorios se montan después, a medida.",
      faq: {
        q: "¿Puede llevar reservas de grupo, no solo mesas de dos?",
        a: "Recoge los datos y te los deja listos: personas, fecha, franja y lo que quieras preguntar de menús o alergias. El sí lo das tú, que para eso es tu sala.",
      },
    },
    granada: {
      titulo: "Gente en la puerta, con el móvil en la mano y en varios idiomas",
      texto:
        "A un restaurante de Granada le escribe gente que está a doscientos metros decidiendo dónde entrar. O le contestas en el momento o come en otro sitio. Y una parte de esos mensajes llega en inglés. En el centro, con tanto ir y venir, eso pasa todos los días.",
      prioridad:
        "Aquí lo primero es contestar rápido y en el idioma de quien pregunta. La Recepcionista IA da horarios, carta y alérgenos, y pasa tu enlace de reservas mientras la persona sigue en la calle. Los recordatorios, a medida, vienen después.",
      faq: {
        q: "¿Sabe si me queda mesa ahora mismo?",
        a: "Lo sabe tu sistema de reservas, y el asistente le pasa el enlace con la persona todavía en la acera. Si las apuntas en una libreta, antes te preparamos una página de reservas sencilla.",
      },
    },
    cordoba: {
      titulo: "Mayo lo llena todo y el resto del año hay que trabajárselo",
      texto:
        "Pocos negocios tienen temporadas tan marcadas como la hostelería cordobesa. En patios y feria no das abasto y se te quedan mensajes sin contestar. En pleno agosto, con la ciudad a cuarenta grados, cada reserva cuenta el doble. Son dos negocios distintos en el mismo local.",
      prioridad:
        "En Córdoba conviene montarlo en temporada baja. Empezamos por la Recepcionista IA, para que en mayo ya conteste sola mientras tú estás en sala. Los recordatorios de reserva se montan después, a medida, para que en los días llenos no se te quede una mesa vacía.",
      faq: {
        q: "¿Y fuera de temporada, cuando hay menos movimiento?",
        a: "Entonces cada mensaje importa más, porque entran menos. Y si quieres escribir a los clientes que te han dado permiso cuando cambias la carta, eso se monta a medida.",
      },
    },
    malaga: {
      titulo: "Clientes que reservan a horas que aquí son de madrugada",
      texto:
        "Málaga recibe reservas de gente que todavía no ha llegado a España y planifica el viaje desde su casa, a su hora. Ese mensaje entra de madrugada, y si la respuesta llega a las once de la mañana ya han reservado en otro sitio. Aparte del idioma, es un problema de horario, y ningún turno de sala lo cubre.",
      prioridad:
        "La prioridad es la franja que hoy no cubre nadie. La Recepcionista IA contesta de madrugada, en el idioma de quien pregunta, y le pasa tu enlace de reservas. Los recordatorios se añaden después, a medida, sobre todo para las reservas hechas con mucha antelación.",
      faq: {
        q: "¿Puede contestar de madrugada sin que haya nadie?",
        a: "Para eso está. Responde en el momento, pasa el enlace de reservas y te deja la conversación en el panel. Tú te enteras al abrir.",
      },
    },
  },

  "ia-para-talleres-mecanicos": {
    jaen: {
      titulo: "En campaña de aceituna, el vehículo parado cuesta más que la reparación",
      texto:
        "En la provincia de Jaén, muchos de los vehículos que entran en un taller son herramienta de trabajo, y en campaña un día parado es dinero. Ese cliente escribe con prisa y quiere saber ya si puedes cogerlo y para cuándo. Si nadie le contesta porque estás debajo de un coche, escribe al siguiente taller.",
      prioridad:
        "En campaña lo primero es que nadie se quede sin respuesta. La Recepcionista IA recoge el recado completo, con vehículo, avería y prisa, y tú decides el orden de entrada. Los avisos de revisión e ITV se montan después, a medida y fuera de temporada.",
      faq: {
        q: "En campaña no tengo tiempo ni de coger el teléfono. ¿Esto lo arregla?",
        a: "El teléfono no lo coge, pero el WhatsApp sí lo contesta. Te deja el recado ordenado: quién es, qué vehículo, qué le pasa y cuánta prisa tiene. Y si das el WhatsApp en el contestador, quien te llame te acaba escribiendo.",
      },
    },
    granada: {
      titulo: "El cliente que quiere saber el precio antes de mover el coche",
      texto:
        "En una ciudad como Granada, llevar el coche al taller ya es un engorro: aparcar, dejarlo, volver. Por eso el cliente pregunta antes por WhatsApp cuánto le va a costar y cuánto vas a tardar, y compara dos o tres talleres sin moverse del sofá. Quien le contesta con una horquilla clara lleva ventaja, aunque no sea el más barato.",
      prioridad:
        "Empezamos por la Recepcionista IA con tu orientación de precios, que va incluida. Da las horquillas que tú le pongas, aclara que el presupuesto en firme sale al ver el coche y pasa tu enlace para traerlo.",
      faq: {
        q: "No quiero dar precios cerrados sin ver el coche.",
        a: "Ni debes. El asistente da horquillas si tú se lo dices, o se limita a ofrecer una revisión sin hablar de precio. Lo que no hace es dejar el mensaje sin contestar.",
      },
    },
    cordoba: {
      titulo: "Flotas y polígono: clientes que solo quieren una fecha",
      texto:
        "En los polígonos de Córdoba hay empresas con vehículos de trabajo, y quien lleva la flota no quiere conversación. Quiere saber cuándo puedes meterlo y cuándo sale. Habla con varios talleres a la vez y se queda con el que le da datos concretos primero. Es un cliente que repite, y se gana en la primera respuesta.",
      prioridad:
        "Empezamos por la Recepcionista IA, que pide matrícula, vehículo y para cuándo hace falta, y te lo deja ordenado para que contestes con una fecha. Si trabajas con varias flotas, el historial por matrícula y los avisos de revisión se montan después, a medida.",
      faq: {
        q: "¿Sirve para varios vehículos de una misma empresa?",
        a: "Sí. De cada mensaje te quedan la matrícula, la avería y la fecha. Un historial completo por vehículo, conectado a tu programa, se hace a medida.",
      },
    },
    malaga: {
      titulo: "Extranjeros, coches de alquiler y averías lejos de casa",
      texto:
        "Un taller de Málaga atiende a gente que no domina el castellano y que además tiene prisa, porque está de paso o de vacaciones. Explicar una avería en un idioma que no es el tuyo, con ruido de taller de fondo, acaba en malentendidos. Por escrito y en su idioma, la cosa cambia.",
      prioridad:
        "Aquí la Recepcionista IA se configura para contestar en el idioma en el que le escriben. Pide matrícula, modelo y qué le pasa al coche, y queda todo por escrito. La orientación de precios va incluida, y los avisos de revisión se añaden a medida.",
      faq: {
        q: "¿Cómo me entiendo con un cliente que no habla español?",
        a: "El asistente habla con él en su idioma y te deja el recado en castellano. Y queda por escrito lo que se dijo, que para un presupuesto siempre viene bien.",
      },
    },
  },

  "ia-para-peluquerias-y-estetica": {
    jaen: {
      titulo: "Ya lo llevas por WhatsApp, pero a mano y a deshora",
      texto:
        "Muchas peluquerías de Jaén ya dan cita por WhatsApp. El problema es que el WhatsApp eres tú: contestas entre clienta y clienta, con las manos ocupadas, y por la noche en el sofá poniendo al día la agenda. Es trabajo que no cobras y que haces todos los días.",
      prioridad:
        "Aquí el canal se queda como está y quien descansa eres tú. La Recepcionista IA contesta en el número del salón, dice lo que cuesta y dura cada servicio, y pasa tu enlace para pedir hora. Las reseñas y los recordatorios se activan después, a medida.",
      faq: {
        q: "Ya contesto yo por WhatsApp, ¿qué gano?",
        a: "Las noches. Las clientas siguen escribiendo al número del salón y reciben respuesta antes que ahora. Si hoy usas tu número personal, te ayudamos a separar los dos.",
      },
    },
    granada: {
      titulo: "Picos de eventos y una clientela que cambia cada curso",
      texto:
        "En Granada se juntan dos cosas: temporadas de eventos que llenan el salón unas semanas concretas y una población que cambia con el calendario de la universidad. Eso obliga a ganar clientas nuevas todo el tiempo. Y la clienta nueva escribe, pregunta si hay hueco esta semana y, si no le contestas pronto, prueba en otro salón.",
      prioridad:
        "Empezamos por el WhatsApp. La Recepcionista IA contesta precios, duración y dudas, y pasa tu enlace para pedir hora. En tu perfil de Instagram ponemos ese mismo WhatsApp, para que quien te descubre allí te escriba aquí. Contestar dentro de Instagram se hace a medida.",
      faq: {
        q: "Me escriben más por Instagram que por WhatsApp.",
        a: "Lo más rápido es poner el enlace de WhatsApp en tu perfil y que el asistente siga desde ahí. Si quieres que conteste también dentro de Instagram, se monta a medida.",
      },
    },
    cordoba: {
      titulo: "Feria, patios y bodas: unas semanas que sostienen el año",
      texto:
        "Un salón de Córdoba se juega buena parte del año en las semanas de eventos. Las clientas reservan con antelación, preguntan por peinados y recogidos, y un hueco perdido ese día no se recupera porque no quedan más horas. Llevar todo eso a mano, entre clienta y clienta, es donde se escapa el dinero.",
      prioridad:
        "Empezamos por la Recepcionista IA, antes de la temporada, para que conteste lo que cuesta un recogido y pase tu enlace mientras peinas. La lista de espera, que avisa a quien se quedó fuera cuando alguien cancela, se monta después, a medida.",
      faq: {
        q: "En feria tengo la agenda cerrada, ¿esto me sirve de algo?",
        a: "Para llenarla antes, y para que nadie se quede sin respuesta cuando ya no quepa ni un alfiler. Si además quieres cubrir las cancelaciones, la lista de espera se monta a medida.",
      },
    },
    malaga: {
      titulo: "Clientas de paso que no siempre escriben en castellano",
      texto:
        "En Málaga entra mucha clienta de paso o residente extranjera, y suele quedarse con el salón que tiene hueco, se lo haya recomendado alguien o no. Pregunta si hay sitio hoy o mañana, a menudo en inglés, y reserva en el primero que le contesta.",
      prioridad:
        "La Recepcionista IA contesta en el idioma en el que le escriben y pasa tu enlace para pedir hora, que solo enseña los huecos que quedan de verdad. Las reseñas se activan después, a medida, porque quien está de paso elige mirando Google.",
      faq: {
        q: "¿Puedo enseñar los huecos sin descuadrar la agenda?",
        a: "Sí. El enlace lee tu calendario y solo ofrece lo que está libre. Las franjas que quieras guardarte no las enseña.",
      },
    },
  },

  "ia-para-gimnasios": {
    jaen: {
      titulo: "El socio que deja de venir en junio y no vuelve en septiembre",
      texto:
        "En Jaén el verano vacía los gimnasios. La gente deja de venir, luego le da apuro volver, y en octubre llega la baja sin que nadie haya intentado nada. Y el que sí quiere volver, o apuntarse, lo decide una noche cualquiera y escribe a la hora que le apetece.",
      prioridad:
        "Empezamos por la Recepcionista IA, que contesta tarifas y horarios cuando la gente se anima, también un domingo por la noche. El aviso a quien lleva semanas sin venir se monta después, a medida, y en Jaén conviene tenerlo listo en primavera.",
      faq: {
        q: "¿Cómo sabe quién ha dejado de venir?",
        a: "Leyendo las entradas de tu programa de socios, si el programa lo permite. Es una pieza a medida: primero miramos cuál usas, y luego decides a los cuántos días se escribe y con qué tono.",
      },
    },
    granada: {
      titulo: "El curso marca las altas, y también las bajas",
      texto:
        "Un gimnasio de Granada vive al ritmo del curso: avalancha de altas en septiembre y octubre, y un bajón en cuanto llegan los exámenes. Son socios que se apuntan con mucha ilusión y desaparecen sin avisar. Lo que no contestes en septiembre no se recupera en noviembre.",
      prioridad:
        "En Granada manda el calendario: se instala en verano, para llegar a septiembre con la Recepcionista IA contestando tarifas y horarios sin cola. El aviso a quien deja de venir se monta después, a medida, pensando en las semanas de exámenes.",
      faq: {
        q: "En septiembre no doy abasto con las consultas.",
        a: "Es justo el mes para esto. El asistente contesta a todos a la vez, informa de tarifas y horarios y pasa el enlace para la visita. A ti te quedan las consultas que de verdad necesitan a una persona.",
      },
    },
    cordoba: {
      titulo: "El verano cordobés se lleva por delante la asistencia",
      texto:
        "Con el calor de Córdoba, en verano el gimnasio paga el mismo local con mucha menos gente entrando. La cuota se sigue cobrando un tiempo, pero el socio que no viene suele ser el que se da de baja en octubre. Y mientras tanto siguen llegando mensajes que alguien tiene que contestar.",
      prioridad:
        "Empezamos por la Recepcionista IA, que contesta horarios de verano, tarifas y clases aunque recepción esté bajo mínimos. El aviso al socio que deja de venir se monta después, a medida, para que salga a las pocas semanas y no en octubre.",
      faq: {
        q: "¿Qué se le puede decir a alguien que no viene por el calor?",
        a: "Lo que tenga sentido en tu gimnasio: las horas más frescas, clases más suaves o un simple «¿qué tal?». El mensaje lo decides tú. Lo que aporta el sistema es que salga a tiempo.",
      },
    },
    malaga: {
      titulo: "Pases cortos, visitantes y preguntas en inglés",
      texto:
        "En Málaga hay demanda de pases cortos, residentes extranjeros y gente que se apunta por temporadas. Preguntan por un bono de un mes, muchas veces en inglés, y esperan respuesta en el momento. Si no llega, el gimnasio de al lado está a cinco minutos.",
      prioridad:
        "Empezamos por la Recepcionista IA con tus tarifas y pases cortos, contestando en el idioma en el que le escriben y a cualquier hora. El aviso a quien deja de venir se monta después, a medida, y distinguiendo a los de temporada, que se van porque se acaban las vacaciones.",
      faq: {
        q: "¿Puede informar de pases cortos en inglés?",
        a: "Sí, con las tarifas que tú le des y en el idioma del mensaje. También de noche y en fin de semana, que es cuando suele preguntar quien está de viaje.",
      },
    },
  },
};

export type Combo = {
  slug: string;
  vertical: (typeof verticales)[number];
  ciudad: Ciudad;
  angulo: Angulo;
  titulo: string;
  metaTitulo: string;
  metaDescripcion: string;
};

/** Solo se genera el cruce si tiene ángulo propio escrito. */
export const combos: Combo[] = verticales.flatMap((v) =>
  ciudades
    .filter((c) => angulos[v.slug]?.[c.slug])
    .map((c) => {
      const angulo = angulos[v.slug][c.slug];
      const titulo = `${v.titulo} en ${c.nombre}`;
      return {
        slug: `${v.slug}-en-${c.slug}`,
        vertical: v,
        ciudad: c,
        angulo,
        titulo,
        metaTitulo: `${titulo} | Impulso IA`,
        metaDescripcion: `${angulo.titulo}. Un asistente contesta tu WhatsApp a cualquier hora. En ${c.nombre}, desde 1.200 € más IVA.`,
      };
    }),
);

/** Las ciudades donde existe página para un sector dado. */
export const ciudadesDe = (slugVertical: string) =>
  combos.filter((c) => c.vertical.slug === slugVertical);
