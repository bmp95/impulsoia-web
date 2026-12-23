/**
 * PÁGINAS POR SECTOR.
 *
 * Cada una compite por búsquedas que la home no puede tocar: quien busca
 * "automatizar citas clínica dental" no quiere una agencia genérica, quiere a
 * alguien que hable de su problema.
 *
 * Para añadir un sector nuevo: copia un bloque, cambia el `slug` y el contenido.
 * La página, su schema y su enlace desde la home se generan solos.
 *
 * TRES REGLAS:
 *
 *  1. Nada de cifras de resultado inventadas. Los números que aparecen aquí son
 *     precios propios o cuentas que el lector puede hacer solo.
 *  2. Lo que se promete de serie es lo que hace hoy la Recepcionista IA: contesta
 *     el WhatsApp a cualquier hora, entiende audios y fotos, da los precios que se
 *     le aprueban, apunta a quien escribe, pasa el enlace de reservas y dice que
 *     no sabe algo cuando no lo sabe. NO coge el teléfono y NO escribe en la
 *     agenda por su cuenta.
 *  3. Recordatorios, reseñas, avisos de ITV, listas de espera, recuperación de
 *     clientes e Instagram se ofrecen, pero a medida y con presupuesto aparte
 *     (constante `A_MEDIDA`).
 *
 * Se habla de tú, a una persona.
 */

export type Vertical = {
  slug: string;
  /** Aparece en el índice de la home */
  nombre: string;
  /** El mismo nombre para la home en inglés; la página solo existe en español */
  nombreEn: string;
  titulo: string;
  metaTitulo: string;
  metaDescripcion: string;
  /** Frase de entrada: el dolor, en su lenguaje */
  entradilla: string;
  /** Lo que se está cayendo hoy en ese negocio */
  fugas: { titulo: string; texto: string }[];
  /** Qué se instala, con el nombre comercial del servicio */
  solucion: { servicio: string; precio: string; texto: string }[];
  /** El flujo concreto en ese sector */
  flujo: { paso: string; texto: string }[];
  /** Preguntas reales del sector, para FAQ + schema */
  faq: { q: string; a: string }[];
};

const RECEPCIONISTA = "desde 1.200 € + 180 €/mes";
const A_MEDIDA = "a medida, con presupuesto aparte";

export const verticales: Vertical[] = [
  {
    slug: "ia-para-clinicas-dentales",
    nombre: "Clínicas dentales",
    nombreEn: "Dental clinics",
    titulo: "IA para clínicas dentales",
    metaTitulo: "IA para clínicas dentales: WhatsApp atendido a cualquier hora | Impulso IA",
    metaDescripcion:
      "Un asistente que contesta el WhatsApp de tu clínica, resuelve dudas y pasa tu enlace para pedir cita, también con la clínica cerrada. Desde 1.200 € más IVA.",
    entradilla:
      "A una clínica dental le escriben cuando nadie puede contestar: a las tres de la tarde, en mitad de una endodoncia, o un sábado. Y quien tiene dolor de muelas no espera a que termines. Escribe a la siguiente clínica de la lista.",
    fugas: [
      {
        titulo: "Los mensajes que entran mientras estás en gabinete",
        texto:
          "La persona de recepción no puede estar en dos sitios. Mientras atiende en el mostrador, el WhatsApp se va llenando, y quien pide cita y no recibe respuesta rara vez insiste. Es la fuga más silenciosa de una clínica, porque no deja rastro en ninguna parte.",
      },
      {
        titulo: "Las ausencias a la cita",
        texto:
          "Una hora de sillón vacía ya está pagada, en personal y en local. Muchas ausencias son simples olvidos, y para un olvido basta un recordatorio la víspera, por el canal que la gente sí lee.",
      },
      {
        titulo: "Las revisiones que nadie reclama",
        texto:
          "El paciente que vino hace seis meses y no ha vuelto está ocupado, no enfadado. Si nadie le escribe, la revisión no se pide sola, y el paciente reaparece cuando ya es una urgencia.",
      },
      {
        titulo: "Los presupuestos que se quedan pensando",
        texto:
          "Los tratamientos caros casi nunca se aceptan en la primera visita. Si nadie pregunta después, la decisión se va aplazando sola, y a veces acaba tomándose en otra clínica.",
      },
    ],
    solucion: [
      {
        servicio: "Recepcionista IA 24/7",
        precio: RECEPCIONISTA,
        texto:
          "Contesta el WhatsApp a cualquier hora. Responde lo de siempre (precios orientativos, si tratas a niños, si trabajas con su seguro), pregunta lo justo para saber si corre prisa y pasa tu enlace para pedir cita. Si no sabe algo, lo dice y te lo deja apuntado.",
      },
      {
        servicio: "Recordatorios y revisiones",
        precio: A_MEDIDA,
        texto:
          "El aviso de la víspera y el de la revisión de los seis meses, por WhatsApp. Se conectan al programa donde llevas la agenda, así que primero miramos cuál es. Se montan cuando el asistente ya está en marcha.",
      },
      {
        servicio: "Rediseño Cinematográfico",
        precio: "desde 900 €",
        texto:
          "Si tu web es un folleto con un teléfono, la rehacemos. La nueva enseña la clínica, resuelve las dudas frecuentes y tiene siempre a mano el botón para escribirte.",
      },
    ],
    flujo: [
      {
        paso: "Un paciente escribe a las 22:40",
        texto: "«Hola, se me ha roto un empaste, ¿hay hueco esta semana?»",
      },
      {
        paso: "El asistente contesta en segundos",
        texto:
          "Saluda como el asistente virtual de la clínica, pregunta si hay dolor y, si quiere saber el precio, le da la horquilla que tú le has puesto.",
      },
      {
        paso: "Le pasa tu enlace para pedir cita",
        texto: "El paciente elige el hueco. A ti te quedan apuntados su nombre y el motivo.",
      },
      {
        paso: "Por la mañana lo lees en el panel",
        texto: "La conversación entera, palabra por palabra. Si quedó alguna duda en el aire, la contestas tú.",
      },
    ],
    faq: [
      {
        q: "¿Se conecta con el programa de mi clínica?",
        a: "De serie trabaja con un enlace de citas. Si tu programa tiene reserva por internet, usamos el suyo, y si no, te preparamos una página sencilla para pedir cita. Que el asistente lea los huecos y escriba la cita directamente en tu programa se hace a medida, siempre que el programa lo permita. Te lo decimos en la Radiografía, antes de que contrates nada.",
      },
      {
        q: "¿Puede dar un diagnóstico o un precio cerrado?",
        a: "No, y lo dejamos configurado así. Da las horquillas que tú apruebes y resuelve dudas de horarios, seguros o papeleo. Todo lo clínico lo manda a la consulta. Con la salud no se improvisa.",
      },
      {
        q: "¿Y si el paciente prefiere hablar con una persona?",
        a: "Te lo deja apuntado y entras tú. Desde el panel coges cualquier conversación, y el asistente se calla hasta que se la devuelvas.",
      },
      {
        q: "¿Cuánto tarda en estar funcionando?",
        a: "Entre dos y cuatro semanas desde que nos das los accesos. Lo que más tiempo lleva es afinar las respuestas con tus precios, tus horarios y tu manera de hablar.",
      },
    ],
  },

  {
    slug: "ia-para-restaurantes",
    nombre: "Restaurantes",
    nombreEn: "Restaurants",
    titulo: "IA para restaurantes",
    metaTitulo: "IA para restaurantes: reservas por WhatsApp en pleno servicio | Impulso IA",
    metaDescripcion:
      "Un asistente que contesta el WhatsApp de tu restaurante en pleno servicio, resuelve dudas de carta y alérgenos y pasa tu enlace de reservas. Desde 1.200 €.",
    entradilla:
      "A un restaurante le escriben justo cuando peor viene: a las dos y media, con la sala llena. Quien pregunta por una mesa y no recibe respuesta no insiste. Reserva en otro sitio.",
    fugas: [
      {
        titulo: "Las reservas que entran en pleno servicio",
        texto:
          "En hora punta nadie mira el móvil, y es justo cuando más gente pregunta si hay mesa. El que recibe tu respuesta a las cinco ya ha comido en otro sitio.",
      },
      {
        titulo: "Las preguntas de siempre",
        texto:
          "Si hay menú del día, si tienes opciones sin gluten, si se puede ir con perro, si hay terraza, dónde se aparca. Son las mismas cinco preguntas todos los días, y cada una interrumpe a alguien que está trabajando.",
      },
      {
        titulo: "Las mesas que no se presentan",
        texto:
          "Una mesa de cuatro que no aparece un sábado por la noche ya no se recupera. Con un recordatorio el mismo día, a quien no va a venir le cuesta menos avisar, y esa mesa se la puedes dar a otro.",
      },
      {
        titulo: "Los grupos que se enfrían",
        texto:
          "Las comidas de empresa y las celebraciones se preguntan por mensaje, y quien las organiza quiere condiciones claras ese mismo día. Si tardas dos en contestar, ya ha cerrado con otro.",
      },
    ],
    solucion: [
      {
        servicio: "Recepcionista IA 24/7",
        precio: RECEPCIONISTA,
        texto:
          "Contesta el WhatsApp mientras tú estás en sala. Sabe tus horarios, tu carta y los alérgenos que le des, y pasa tu enlace de reservas. Si preguntan por un grupo, recoge cuántos son, qué día y qué necesitan, y te lo deja a ti.",
      },
      {
        servicio: "Recordatorios de reserva",
        precio: A_MEDIDA,
        texto:
          "Un mensaje el mismo día, con la opción de cancelar. La mesa que se libera con horas de margen todavía se puede dar. Depende del sistema de reservas que uses, así que primero lo miramos.",
      },
      {
        servicio: "Rediseño Cinematográfico",
        precio: "desde 900 €",
        texto:
          "Una web que abre el apetito, con la carta al día y el botón de reservar siempre a mano. Adiós al PDF de hace dos años.",
      },
    ],
    flujo: [
      {
        paso: "Alguien escribe un viernes a las 14:20",
        texto: "«¿Hay mesa para 4 esta noche a las 21:30?»",
      },
      {
        paso: "El asistente contesta en segundos",
        texto: "Le dice a qué hora empiezan las cenas, le pregunta si hay alergias y le pasa tu enlace para reservar.",
      },
      {
        paso: "Reserva él mismo",
        texto: "Elige la hora en tu sistema de reservas, que es el que sabe qué mesas quedan.",
      },
      {
        paso: "Tú sigues en sala",
        texto: "No has soltado la bandeja. Al cerrar, lees en el panel quién ha escrito y qué quería.",
      },
    ],
    faq: [
      {
        q: "¿Funciona con el sistema de reservas que ya uso?",
        a: "Si tiene enlace para reservar, sí: el asistente lo pasa y la mesa la gestiona tu sistema. Si usas libreta, te preparamos una página de reservas sencilla. Que el asistente mire las mesas libres y reserve él mismo se hace a medida.",
      },
      {
        q: "¿Puede informar de alérgenos?",
        a: "Da exactamente la información que tú le cargues, y nada más. Si algo no consta en tu carta, dice que no lo sabe y te lo deja a ti. Con una alergia no se improvisa.",
      },
      {
        q: "¿Y si prefiero llevar yo los grupos grandes?",
        a: "Se configura así. A partir de los comensales que digas, recoge los datos, avisa de que la confirmación la das tú y no cierra nada.",
      },
      {
        q: "¿Sirve si tengo varios locales?",
        a: "Sí. Lo normal es un asistente por local, con su número, su carta y sus horarios, para que nadie acabe reservando en el que no es.",
      },
    ],
  },

  {
    slug: "ia-para-talleres-mecanicos",
    nombre: "Talleres mecánicos",
    nombreEn: "Car repair garages",
    titulo: "IA para talleres mecánicos",
    metaTitulo: "IA para talleres: el WhatsApp contestado sin salir del foso | Impulso IA",
    metaDescripcion:
      "Un asistente que contesta el WhatsApp de tu taller, pide matrícula y avería, da tus precios orientativos y pasa tu enlace de cita. Desde 1.200 € más IVA.",
    entradilla:
      "En un taller, cada mensaje que contestas es un rato que dejas el coche a medias. Y cada mensaje que no contestas es alguien que pregunta en el taller de al lado.",
    fugas: [
      {
        titulo: "El móvil contra las manos ocupadas",
        texto:
          "Nadie puede estar debajo de un coche y con el móvil a la vez. Cada mensaje obliga a parar, limpiarse y perder el hilo. Y el que dejas para luego se queda para mañana.",
      },
      {
        titulo: "Los presupuestos que tardan días",
        texto:
          "Quien pregunta cuánto cuesta cambiar el embrague quiere una orientación hoy, no el jueves. Cuando por fin le llega la cifra, muchas veces ya ha dejado el coche en otro sitio.",
      },
      {
        titulo: "Las revisiones y la ITV que nadie recuerda",
        texto:
          "Tú sabes a quién le toca, porque tienes el historial. El cliente no se acuerda, y si nadie le escribe acaba en la primera cadena que le pilla de camino.",
      },
      {
        titulo: "Los datos que hay que pedir tres veces",
        texto:
          "Matrícula, marca, modelo, año, qué le pasa. Reunir eso a ratos lleva más tiempo que algunas averías, y casi siempre falta algo cuando el coche ya está en la puerta.",
      },
    ],
    solucion: [
      {
        servicio: "Recepcionista IA 24/7",
        precio: RECEPCIONISTA,
        texto:
          "Contesta el WhatsApp mientras tú trabajas. Pregunta matrícula, modelo y qué le pasa al coche, entiende los audios y pasa tu enlace para elegir día. Cuando coges el móvil, lo tienes todo apuntado.",
      },
      {
        servicio: "Orientación de precios",
        precio: "incluida en la Recepcionista IA",
        texto:
          "Para los trabajos que tú digas, como aceite, frenos o distribución, da la horquilla que le has puesto y aclara que el presupuesto en firme llega después de ver el coche.",
      },
      {
        servicio: "Avisos de revisión e ITV",
        precio: A_MEDIDA,
        texto:
          "Un mensaje cuando toca la revisión o caduca la ITV, para que el cliente se acuerde de ti antes que de la multa. Sale de tu historial, así que primero miramos dónde lo tienes.",
      },
    ],
    flujo: [
      {
        paso: "Un cliente escribe un domingo",
        texto: "«Me hace un ruido raro al frenar, ¿cuánto me puede costar?»",
      },
      {
        paso: "El asistente pide lo que hace falta",
        texto:
          "Matrícula, modelo y desde cuándo le pasa. Le da la horquilla de frenos que tú le has puesto y aclara que el precio cerrado sale al ver el coche.",
      },
      {
        paso: "Le pasa tu enlace",
        texto: "El cliente elige qué día te deja el coche, sin esperar a que abras.",
      },
      {
        paso: "El lunes lo tienes todo",
        texto: "Qué coche viene, qué le pasa y cuándo llega. Lo lees en el panel antes de que aparque.",
      },
    ],
    faq: [
      {
        q: "¿Puede dar precios cerrados?",
        a: "No, y no conviene. Da horquillas solo de los trabajos que tú decidas y deja claro que el presupuesto en firme sale después de ver el coche. Así el cliente tiene una referencia y no sigue preguntando por ahí.",
      },
      {
        q: "¿Se lleva bien con el programa de mi taller?",
        a: "De serie te lo deja todo en su propio panel, listo para pasarlo. Que lo escriba directamente en tu programa se hace a medida, si el programa lo permite. Lo miramos en la Radiografía.",
      },
      {
        q: "Tengo pocos clientes al día, ¿me compensa?",
        a: "Depende de lo que te deje un trabajo medio. Si son 300 €, con uno que recuperes al mes ya cubres los 180 € de la mensualidad. Haz la cuenta con tus números ahí arriba.",
      },
      {
        q: "¿Necesito saber de informática?",
        a: "No. Lo montamos nosotros, das los accesos una vez y sigues usando WhatsApp como siempre. La diferencia es que ahora contesta aunque estés debajo de un coche.",
      },
    ],
  },

  {
    slug: "ia-para-peluquerias-y-estetica",
    nombre: "Peluquerías y estética",
    nombreEn: "Hair & beauty salons",
    titulo: "IA para peluquerías y centros de estética",
    metaTitulo: "IA para peluquerías: citas por WhatsApp sin soltar el tinte | Impulso IA",
    metaDescripcion:
      "Un asistente que contesta el WhatsApp de tu salón, dice lo que cuesta y dura cada servicio y pasa tu enlace para pedir hora. Desde 1.200 € más IVA.",
    entradilla:
      "Estás con las manos en un tinte y vibra el móvil. O paras y dejas a la clienta esperando, o lo dejas sonar y pierdes una cita. Las dos cosas cuestan dinero.",
    fugas: [
      {
        titulo: "Las citas que se piden mientras trabajas",
        texto:
          "Las horas en las que más gente escribe para pedir hora son justo las que tienes el salón lleno. No hay manera de atender bien las dos cosas.",
      },
      {
        titulo: "Los huecos que deja quien no aparece",
        texto:
          "Una ausencia sin avisar es una hora que podrías haber dado a otra clienta. Con un recordatorio la víspera, parte de esas ausencias se quedan en un cambio de día.",
      },
      {
        titulo: "Las clientas que espacian sin querer",
        texto:
          "La que venía cada cinco semanas y lleva tres meses sin aparecer casi nunca se ha enfadado. Se le ha pasado, y un mensaje a tiempo se lo recuerda.",
      },
      {
        titulo: "Cuánto cuestan unas mechas",
        texto:
          "Cuánto cuestan, cuánto se tarda y si hay que reservar con mucha antelación. Contestarlo en el momento es la diferencia entre una cita y un «ya te diré».",
      },
    ],
    solucion: [
      {
        servicio: "Recepcionista IA 24/7",
        precio: RECEPCIONISTA,
        texto:
          "Contesta el WhatsApp mientras tú trabajas. Conoce tus servicios, lo que dura cada uno y lo que cuesta, y pasa tu enlace para pedir hora. Si le preguntan algo que no sabe, lo dice y te lo deja apuntado.",
      },
      {
        servicio: "Recordatorios y recuperación",
        precio: A_MEDIDA,
        texto:
          "El aviso de la víspera y un mensaje a quien lleva demasiado sin venir. Se conectan a la agenda que uses, así que primero miramos cuál es.",
      },
      {
        servicio: "Reseñas en el momento justo",
        precio: A_MEDIDA,
        texto:
          "Pide la reseña al salir, cuando la clienta se está mirando en el espejo del ascensor. Una vez, y sin insistir.",
      },
    ],
    flujo: [
      {
        paso: "Una clienta escribe mientras estás con un tinte",
        texto: "«Hola, ¿cuánto cuestan unas mechas? ¿Tienes hueco esta semana?»",
      },
      {
        paso: "El asistente contesta en segundos",
        texto: "Le dice tu precio, que unas mechas son unas dos horas y media, y le pasa el enlace para pedir hora.",
      },
      {
        paso: "Ella elige el hueco",
        texto: "En tu calendario cada servicio ocupa lo que dura de verdad. Nadie te encaja unas mechas en cuarenta minutos.",
      },
      {
        paso: "Tú acabas el tinte",
        texto: "Cuando te quitas los guantes, la cita está puesta y la conversación te espera en el panel.",
      },
    ],
    faq: [
      {
        q: "¿Sabe cuánto dura cada servicio?",
        a: "Sí, es de lo primero que configuramos. Cada servicio lleva su duración, y el enlace de citas solo enseña los huecos donde cabe.",
      },
      {
        q: "Somos varias personas en el salón, ¿lo distingue?",
        a: "Sí. Cada profesional puede tener su enlace y sus servicios, y la clienta puede pedir a quien prefiera.",
      },
      {
        q: "¿Lo de las reseñas no resulta pesado?",
        a: "Se manda una vez, después de la cita, y no se insiste. Es una pieza a medida, así que el mensaje lo escribimos contigo.",
      },
      {
        q: "¿Puedo seguir dando citas yo?",
        a: "Claro. El asistente cubre lo que hoy se te escapa. Tus citas y las suyas van al mismo calendario, así que nadie se lleva la hora de otra.",
      },
    ],
  },

  {
    slug: "ia-para-gimnasios",
    nombre: "Gimnasios",
    nombreEn: "Gyms",
    titulo: "IA para gimnasios y centros deportivos",
    metaTitulo: "IA para gimnasios: tarifas por WhatsApp a cualquier hora | Impulso IA",
    metaDescripcion:
      "Un asistente que contesta el WhatsApp de tu gimnasio, informa de tarifas, clases y matrícula y pasa el enlace para la primera visita. Desde 1.200 € más IVA.",
    entradilla:
      "La gente decide apuntarse al gimnasio un domingo por la noche, desde el sofá. Si escribe y no le contestas hasta el lunes, el lunes ya se le ha pasado. Y el que deja de venir tampoco avisa: sigue pagando un par de meses y un día se da de baja.",
    fugas: [
      {
        titulo: "Las tarifas que se preguntan fuera de horario",
        texto:
          "Quien piensa en apuntarse lo mira de noche o en domingo. Si tu respuesta llega el lunes, le ha dado tiempo a mirar los otros dos gimnasios de la zona.",
      },
      {
        titulo: "El socio que se apaga sin avisar",
        texto:
          "Nadie llama para decir que va a dejar de venir. Deja de aparecer, paga un par de meses por inercia y luego cancela. El momento de escribirle era la tercera semana, no el día de la baja.",
      },
      {
        titulo: "Lista de espera y plazas vacías a la vez",
        texto:
          "Alguien reserva una clase y no aparece. La plaza se queda vacía mientras hay gente en espera que habría ido encantada.",
      },
      {
        titulo: "Los picos de enero y septiembre",
        texto:
          "Son las semanas en las que más gente pregunta y en las que recepción menos da abasto. Un mensaje sin contestar en enero duele más que en marzo.",
      },
    ],
    solucion: [
      {
        servicio: "Recepcionista IA 24/7",
        precio: RECEPCIONISTA,
        texto:
          "Contesta tarifas, horarios de clases, si hay matrícula y qué incluye cada bono. También un domingo a las once de la noche, que es cuando la gente se anima. Pasa el enlace para reservar la primera visita y te deja apuntado quién es.",
      },
      {
        servicio: "Aviso a socios que dejan de venir",
        precio: A_MEDIDA,
        texto:
          "Un mensaje a quien lleva semanas sin pasar, preguntando qué tal y sin vender nada. Hace falta que tu programa de socios deje leer las entradas. Si no deja, te lo decimos antes.",
      },
      {
        servicio: "Reservas y lista de espera",
        precio: A_MEDIDA,
        texto:
          "Reservar una clase por WhatsApp y avisar al primero de la lista cuando alguien cancela. La plaza que se libera con horas de margen todavía se ocupa.",
      },
    ],
    flujo: [
      {
        paso: "Alguien escribe un domingo a las 21:50",
        texto: "«Hola, ¿cuánto cuesta al mes? ¿Hay que pagar matrícula?»",
      },
      {
        paso: "El asistente contesta en segundos",
        texto: "Le da tus tarifas, le dice si hay matrícula y le pregunta qué busca y a qué horas puede.",
      },
      {
        paso: "Le propone pasarse",
        texto: "Le cuenta las clases que le encajan y le pasa el enlace para reservar una visita.",
      },
      {
        paso: "El lunes sabes a quién esperas",
        texto: "Quién es, qué busca y a qué hora viene. Lo lees en el panel antes de subir la persiana.",
      },
    ],
    faq: [
      {
        q: "¿Funciona con mi programa de socios?",
        a: "Para informar y pasar enlaces no le hace falta conectarse a nada. Para avisar a quien deja de venir sí tiene que leer las entradas, y eso depende de tu programa. En la Radiografía miramos cuál usas y te decimos qué se puede hacer.",
      },
      {
        q: "¿Puede dar de alta a un socio o cobrarle?",
        a: "No, y es a propósito. Un alta lleva contrato, datos bancarios y una firma, y eso se hace en recepción o en tu web. El asistente resuelve las dudas y te deja a la persona lista para firmar.",
      },
      {
        q: "Escribir a los que no vienen, ¿no molesta?",
        a: "Depende de cómo lo digas. Preguntar qué tal sienta bien, y un descuento a los tres días sienta a acoso. Se manda una vez, y quien pide que no le escribamos más deja de recibirlo.",
      },
      {
        q: "Tengo un centro pequeño, ¿me sirve?",
        a: "Sí, y a veces más que a uno grande. Si entrenas tú a la gente, nadie mira el móvil durante la sesión. Haz la cuenta con tus tarifas ahí arriba y decide.",
      },
    ],
  },
];
