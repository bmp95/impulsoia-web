/**
 * LOS FONDOS — qué imprime la prensa en cada sitio de la web
 *
 *   Portada       la IA, sin instalar, y luego dentro de cada oficio. El
 *                 resguardo de al lado se rellena a la vez.
 *   Inteligencia  el visitante la imprime él mismo con el scroll.
 *   Cercanía      «nos sentamos en tu silla»: la IA, sentada en ella.
 *   Contacto      el teléfono que nadie coge. Calla en cuanto escriben.
 *   Sectores      la herramienta de ese oficio.
 *   Todo el papel una filigrana detrás del número de cada sección.
 *
 * El motor está en prensa.ts y las piezas en formas.ts.
 */
import { Prensa, type Corona, type Montaje } from "./prensa";
import type { Forma } from "./formas";
import { $, $$, reduced, enIngles, setBilingual, typeInto, slam } from "./util";

type Par = [es: string, en: string];

/** Encargos de muestra. Cada uno sale de un servicio que ese sector contrata de
 *  verdad (verticales.ts). No son clientes: el impreso dice «de muestra». */
// El encargo, 38 caracteres como mucho en los dos idiomas: es lo que cabe en el
// resguardo en un móvil estrecho y en un portátil de 1024 (prensa.css).
const OFICIOS: { forma: Forma; negocio: Par; encargo: Par }[] = [
  {
    forma: "llave",
    negocio: ["Taller · Jaén", "Garage · Jaén"],
    encargo: ["Contestar WhatsApp sin soltar la llave", "Answering WhatsApp, spanner in hand"],
  },
  {
    forma: "muela",
    negocio: ["Clínica dental · Granada", "Dental clinic · Granada"],
    encargo: ["Contestar en mitad de una endodoncia", "Replying halfway through a root canal"],
  },
  {
    forma: "tijeras",
    negocio: ["Peluquería · Córdoba", "Hair salon · Córdoba"],
    encargo: ["Dar hora con las manos en el tinte", "Booking clients with dye on both hands"],
  },
  {
    forma: "campana",
    negocio: ["Restaurante · Málaga", "Restaurant · Málaga"],
    encargo: ["Reservar mesa con la sala llena", "Taking bookings with a full house"],
  },
  {
    forma: "mancuerna",
    negocio: ["Gimnasio · Jaén", "Gym · Jaén"],
    encargo: ["Dar tarifas un domingo por la noche", "Quoting prices on a Sunday night"],
  },
];

/** El entramado de billete que rodea la pieza */
const BILLETE: Corona[] = [
  { r: 1.74, a: 0.1, n: 28, c: 6, v: 0.16, m: 4, o: 0.34, nar: true },
  { r: 2.12, a: 0.32, n: 11, c: 16, v: -0.1, m: 3, o: 0.2 },
  { r: 2.8, a: 0.2, n: 34, c: 8, v: 0.08, m: 5, o: 0.22, nar: true },
  { r: 3.6, a: 0.62, n: 8, c: 22, v: -0.06, m: 2, o: 0.13 },
  { r: 4.8, a: 0.5, n: 21, c: 14, v: 0.04, m: 3, o: 0.1 },
];

const prensas: Prensa[] = [];
let nucleo: Prensa | null = null;
let parado = false;

/** Abre el lienzo cuando la sección está a una pantalla de distancia, no antes:
 *  al cargar la página solo trabaja la portada. */
const alAcercarse = (sel: string, hazlo: (sec: HTMLElement) => void) => {
  const sec = $(sel);
  if (!sec) return;
  const io = new IntersectionObserver(
    (avisos) => {
      // Con el equipo cargado llegan varios avisos juntos, y el primero es el
      // de «todavía no»: mirando solo ese, la escena no arrancaba nunca
      if (!avisos.some((a) => a.isIntersecting)) return;
      io.disconnect();
      hazlo(sec);
    },
    { rootMargin: "100% 0px" },
  );
  io.observe(sec);
};

/** Apunta una prensa y, con la primera, enseña el botón que las para todas:
 *  lo que se mueve solo tiene que poder detenerse (WCAG 2.2.2). */
const alta = (p: Prensa) => {
  prensas.push(p);
  if (parado) p.detener(true);
  const b = $<HTMLButtonElement>("[data-parar]");
  if (reduced || !b?.hidden) return;
  b.hidden = false;
  b.addEventListener("click", () => {
    parado = !parado;
    b.setAttribute("aria-pressed", String(parado));
    document.documentElement.classList.toggle("parada", parado);
    prensas.forEach((x) => x.detener(parado));
  });
};

/** Cuando el navegador ha pintado el texto y tiene un hueco. Abrir la gráfica
 *  por primera vez cuesta más de 100 ms y no debe retrasar lo que se lee. */
const enCuantoPueda = () =>
  new Promise<void>((r) =>
    "requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout: 700 }) : setTimeout(r, 250),
  );

const relativo = (el: Element, a: Element) => {
  const r = el.getBoundingClientRect(), b = a.getBoundingClientRect();
  return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height };
};

/** Monta una prensa dentro de una sección y le da cursor y encuadre. */
function monta(sec: HTMLElement, lado: number, extra: Omit<Montaje, "cuadro" | "salva">): Prensa | null {
  const lienzo = $<HTMLCanvasElement>("[data-prensa]", sec);
  const hueco = $("[data-escena]", sec);
  if (!lienzo || !hueco) return null;

  const p = new Prensa(
    lienzo,
    {
      cuadro: () => {
        const r = relativo(hueco, lienzo);
        return { x: r.x + r.w / 2, y: r.y + r.h / 2, e: Math.min(r.w, r.h) / lado };
      },
      salva: () =>
        $$("[data-salva]", sec).map((el) => {
          const r = relativo(el, lienzo);
          return [r.x, r.y, r.x + r.w, r.y + r.h];
        }),
      ...extra,
    },
    reduced,
  );
  if (!p.ok) return null;

  alta(p);
  // Si cambia el texto (idioma, tipografía), el hueco se mueve: se vuelve a medir
  const mide = new ResizeObserver(() => p.encuadra());
  [hueco, ...$$("[data-salva]", sec)].forEach((el) => mide.observe(el));
  document.fonts?.ready.then(() => p.encuadra());
  if (!matchMedia("(pointer: coarse)").matches) {
    sec.addEventListener("pointermove", (e) => {
      const b = lienzo.getBoundingClientRect();
      p.apunta(e.clientX - b.left, e.clientY - b.top, true);
    });
    sec.addEventListener("pointerleave", () => p.apunta(-1, -1, false));
  }
  return p;
}

const pausa = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const di = (t: Par) => t[enIngles() ? 1 : 0];

/** Escribe a máquina y, al acabar, deja el texto registrado en los dos idiomas. */
async function escribe(el: HTMLElement, t: Par, v = 26) {
  await typeInto(el, di(t), v);
  setBilingual(el, t[0], t[1]);
}

/* ---------------- Portada ---------------- */

async function portada() {
  const sec = $("[data-portada]");
  if (!sec) return;
  const taco = $("[data-hero-paper]", sec)!;
  const hoja = $("[data-hoja]", sec)!;
  const sello = $("[data-hero-stamp]", sec)!;
  const num = $("[data-muestra]", sec);
  const negocio = $("[data-campo=negocio]", sec)!;
  const encargo = $("[data-campo=encargo]", sec)!;
  const estado = $("[data-campo=estado]", sec)!;
  const ESTADO: Par = ["FUNCIONANDO SIN NOSOTROS", "RUNNING WITHOUT US"];
  const total = OFICIOS.length;
  let p = null as Prensa | null;
  const abre = async () => {
    await enCuantoPueda();
    p = monta(sec, 2.75, { coronas: BILLETE, sombra: "#e3ddcd" });
    if (!p) document.documentElement.classList.add("sin-prensa");
  };

  const cabecera = (i: number) =>
    num && setBilingual(num, `Muestra ${i + 1} de ${total}`, `Sample ${i + 1} of ${total}`);

  if (reduced) {
    slam(sello);
    await abre();
    p?.imprime("red");
    return;
  }

  /** Arranca del taco el resguardo sellado y deja a la vista el siguiente. */
  const arranca = () => {
    const c = hoja.cloneNode(true) as HTMLElement;
    c.setAttribute("aria-hidden", "true");
    c.classList.add("arrancado");
    hoja.parentElement!.append(c);
    c.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: "translate(10px,-16px) rotate(1.4deg)", opacity: 1, offset: 0.3 },
        { transform: "translate(120px,-150px) rotate(11deg)", opacity: 0 },
      ],
      { duration: 620, easing: "cubic-bezier(.5,0,.8,.4)" },
    ).onfinish = () => c.remove();
  };
  const limpia = () => {
    sello.classList.remove("slam");
    [negocio, encargo, estado].forEach((c) => setBilingual(c, "\u00a0", "\u00a0"));
  };

  // Sin gráfica el resguardo sigue rellenándose, a su propio ritmo
  const espera = (ms: number) => (p ? p.espera(ms) : pausa(ms));
  const imprime = (f: Forma, ms: number) => (p ? p.imprime(f, ms) : pausa(400));
  limpia();
  cabecera(0);
  negocio.classList.add("typing");

  // Primero la IA a secas; se deja mirar un momento
  await abre();
  await imprime("red", 1700);
  await espera(1000);

  for (let i = 0; ; i = (i + 1) % total) {
    const o = OFICIOS[i];
    p?.carga(OFICIOS[(i + 1) % total].forma);
    const rellena = async () => {
      await escribe(negocio, o.negocio);
      await escribe(encargo, o.encargo, 20);
    };
    await Promise.all([imprime(o.forma, 2300), rellena()]);
    await escribe(estado, ESTADO, 16);
    await pausa(160);
    slam(sello, taco);
    p?.golpe();
    await espera(3600);

    arranca();
    limpia();
    if (i === total - 1) {
      cabecera(0);
      await imprime("red", 2100);
      await espera(1500);
    } else cabecera(i + 1);
  }
}

/* ---------------- Inteligencia: la imprime el scroll ---------------- */

let recorrido = 0;
let sellada = false;

function inteligencia(sec: HTMLElement) {
  nucleo = monta(sec, 2.75, {
    noche: true,
    sentido: -1,
    fantasma: 0.2,
    coronas: [
      { r: 1.74, a: 0.1, n: 28, c: 6, v: 0.2, m: 4, o: 0.5, nar: true },
      { r: 2.15, a: 0.34, n: 11, c: 16, v: -0.12, m: 3, o: 0.2 },
      { r: 2.95, a: 0.22, n: 34, c: 8, v: 0.09, m: 5, o: 0.3, nar: true },
      { r: 3.9, a: 0.7, n: 8, c: 22, v: -0.07, m: 2, o: 0.13 },
      { r: 5.4, a: 0.6, n: 21, c: 14, v: 0.05, m: 3, o: 0.1 },
    ],
  });
  if (!nucleo) return;
  if (reduced) nucleo.imprime("red");
  else avanceParte(recorrido);
}

/** Lo llama initParteScroll con el recorrido ya suavizado. */
export function avanceParte(v: number) {
  recorrido = v;
  if (!nucleo || reduced) return;
  nucleo.avanza("red", v);
  nucleo.enciende(v >= 0.99 ? 1 : v * 0.42);
  if (v >= 0.99 && !sellada) nucleo.golpe();
  sellada = v >= 0.99 || (sellada && v > 0.6);
}

/* ---------------- Contacto: el teléfono que nadie coge ---------------- */

async function contacto(sec: HTMLElement) {
  const p = monta(sec, 2.6, {
    noche: true,
    coronas: [
      { r: 1.85, a: 0.06, n: 40, c: 4, v: 0.1, m: 4, o: 0.6, nar: true },
      { r: 2.45, a: 0.09, n: 36, c: 4, v: -0.1, m: 5, o: 0.3 },
      { r: 3.2, a: 0.12, n: 30, c: 5, v: 0.08, m: 3, o: 0.42, nar: true },
      { r: 4.1, a: 0.18, n: 26, c: 6, v: -0.06, m: 4, o: 0.2 },
      { r: 5.3, a: 0.26, n: 22, c: 7, v: 0.05, m: 3, o: 0.26, nar: true },
      { r: 6.8, a: 0.34, n: 18, c: 8, v: -0.04, m: 2, o: 0.13 },
    ],
  });
  if (!p) return;
  if (reduced) return void p.imprime("telefono");

  let atendida = false;
  const form = $("[data-contact-form]", sec);
  form?.addEventListener("focusin", () => {
    atendida = true;
    p.enciende(0);
  });

  p.enciende(0);
  await p.imprime("telefono", 1700);
  // Dos timbrazos y silencio, como suena de verdad. En cuanto alguien
  // empieza a escribir, se da por atendida.
  while (!atendida) {
    for (let i = 0; i < 2 && !atendida; i++) {
      p.enciende(1);
      p.golpe();
      await p.espera(620);
      p.enciende(0);
      await p.espera(260);
    }
    await p.espera(1900);
  }
}

/* ---------------- Páginas de sector y ciudad ---------------- */

async function sector() {
  const sec = $("[data-sector]");
  if (!sec) return;
  const forma = sec.getAttribute("data-sector") as Forma;
  await enCuantoPueda();
  const p = monta(sec, 2.75, { coronas: BILLETE, sombra: "#e3ddcd" });
  if (!p) return document.documentElement.classList.add("sin-prensa");
  if (reduced) return void p.imprime(forma);

  p.carga(forma);
  for (;;) {
    await p.imprime("red", 1700);
    await p.espera(1300);
    await p.imprime(forma, 2300);
    p.golpe();
    await p.espera(11000);
  }
}

/* ---------------- Cercanía: la IA se sienta en tu silla ---------------- */

async function silla(sec: HTMLElement) {
  const p = monta(sec, 2.75, { coronas: [], sombra: "#e3ddcd" });
  if (!p) return;
  await p.imprime("silla", 2600);
}

/* ---------------- La filigrana de todo el papel ---------------- */

/** Una roseta detrás del número de cada sección. Gira sola, se acelera con el
 *  scroll y se aparta del cursor. Un solo lienzo fijo para toda la página. */
function filigrana() {
  const lienzo = $<HTMLCanvasElement>("[data-filigrana]");
  if (!lienzo || reduced) return;
  const secs = $$("main section").filter((s) => !s.matches(".band") && !s.querySelector("[data-chip-track]"));
  if (!secs.length) return;

  let sitios: { y: number; h: number }[] = [];
  const mide = () => {
    sitios = secs.map((s) => ({ y: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight }));
  };
  const estrecha = () => innerWidth < 760;

  const p = new Prensa(lienzo, {
    coronas: [
      { r: 1.86, a: 0.09, n: 30, c: 6, v: 0.13, m: 4, o: 0.26, nar: true },
      { r: 2.26, a: 0.3, n: 11, c: 14, v: -0.08, m: 3, o: 0.15 },
      { r: 3.0, a: 0.19, n: 34, c: 7, v: 0.07, m: 5, o: 0.15, nar: true },
      { r: 3.9, a: 0.6, n: 8, c: 18, v: -0.05, m: 2, o: 0.09 },
    ],
    // Sobre la columna de lectura las líneas casi desaparecen
    salva: () => (estrecha() ? [] : [[0, 0, innerWidth * 0.55, innerHeight]]),
    focos: () =>
      sitios.flatMap(({ y, h }) => {
        const arriba = y - scrollY;
        if (arriba > innerHeight || arriba + h < 0) return [];
        // Entra y sale fundiéndose, algo más despacio que el texto
        const dentro = Math.min(innerHeight - arriba, arriba + h) / (innerHeight * 0.45);
        const deriva = ((arriba + h / 2 - innerHeight / 2) / innerHeight) * -70;
        return [
          {
            x: innerWidth - (estrecha() ? 40 : Math.min(250, innerWidth * 0.16)),
            y: arriba + 165 + deriva,
            e: estrecha() ? 74 : Math.min(128, innerWidth * 0.082),
            o: Math.min(1, Math.max(0, dentro)) * (estrecha() ? 0.4 : 1),
          },
        ];
      }),
  });
  if (!p.ok) return;
  alta(p);
  mide();
  new ResizeObserver(mide).observe(document.body);

  let y0 = scrollY;
  addEventListener(
    "scroll",
    () => {
      p.empuja(Math.min(0.12, Math.abs(scrollY - y0) * 0.0022));
      y0 = scrollY;
    },
    { passive: true },
  );
  if (!matchMedia("(pointer: coarse)").matches) {
    addEventListener("pointermove", (e) => p.apunta(e.clientX, e.clientY, true), { passive: true });
  }
}

export function initFondos() {
  portada();
  sector();
  alAcercarse("[data-inteligencia]", inteligencia);
  alAcercarse("[data-silla]", silla);
  alAcercarse("[data-llamada]", contacto);
  // La filigrana empieza con el primer gesto: antes de bajar no se ve
  addEventListener("scroll", filigrana, { once: true, passive: true });
}
