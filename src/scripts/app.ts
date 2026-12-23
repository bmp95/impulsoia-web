/* Comportamiento de impulsoia.io — sin dependencias externas. */

import { $, $$, clamp, reduced, esText, setBilingual, slam } from "./util";
import { initFondos, avanceParte } from "./fondos";

// Con JS cargado, la hoja de estilos puede ocultar lo que luego se anima (el
// rotulador de los titulares). Sin JS, todo se ve de entrada.
document.documentElement.classList.add("js");

/* ---------------- Idioma ---------------- */

/**
 * Atributos que tambien cambian de idioma. El espanol es el que viene escrito en
 * el HTML y el ingles viaja al lado, en el `data-…-en` (ver lib/i18n.ts).
 */
const ATRIBUTOS = {
  "data-ph-en": "placeholder",
  "data-aria-en": "aria-label",
  "data-href-en": "href",
  "data-prefill-en": "data-prefill",
} as const;
const ES_ATR = new WeakMap<Element, Record<string, string>>();

function traduceAtributos(lang: "es" | "en") {
  Object.entries(ATRIBUTOS).forEach(([enIngles, atributo]) =>
    $$(`[${enIngles}]`).forEach((el) => {
      const originales = ES_ATR.get(el) ?? {};
      originales[atributo] ??= el.getAttribute(atributo) ?? "";
      ES_ATR.set(el, originales);
      el.setAttribute(atributo, lang === "es" ? originales[atributo] : (el.getAttribute(enIngles) ?? ""));
    }),
  );
}

function applyLang(lang: "es" | "en") {
  $$("[data-en]").forEach((el) => {
    const es = esText(el);
    el.textContent = lang === "es" ? es : (el.getAttribute("data-en") ?? es);
  });

  traduceAtributos(lang);

  document.documentElement.lang = lang;

  const es = $("[data-lang-es]");
  const en = $("[data-lang-en]");
  es?.classList.toggle("text-accent", lang === "es");
  es?.classList.toggle("opacity-45", lang !== "es");
  en?.classList.toggle("text-accent", lang === "en");
  en?.classList.toggle("opacity-45", lang !== "en");

  try {
    localStorage.setItem("impulso-lang", lang);
  } catch {}
}

function initLang() {
  // Espanol SIEMPRE por defecto. Solo se cambia si el visitante pulso el boton
  // en una visita anterior.
  //
  // Antes se miraba navigator.language, y eso era un fallo grave de SEO: el
  // Chrome headless con el que Google renderiza usa locale en-US, asi que la
  // pagina se volcaba a ingles ANTES de que Google tomara la instantanea que
  // indexa, incluido el lang del <html>. Un negocio local espanol se arriesgaba
  // a quedar indexado en ingles. La deteccion automatica no compensa ese riesgo.
  //
  // Las paginas de sector y ciudad solo existen en espanol y no llevan boton. Ahi
  // no se toca nada: traducir el menu y dejar el resto en espanol era peor, y
  // guardar «es» borraria el idioma que el visitante eligio en la portada.
  if (!$("[data-lang-toggle]")) return;

  let lang: "es" | "en" = "es";
  try {
    const saved = localStorage.getItem("impulso-lang");
    if (saved === "es" || saved === "en") lang = saved;
  } catch {}

  applyLang(lang);

  $("[data-lang-toggle]")?.addEventListener("click", () => {
    applyLang(document.documentElement.lang === "es" ? "en" : "es");
  });
}

/* ---------------- Menú móvil ---------------- */

function initMenu() {
  const btn = $("[data-menu-toggle]");
  const menu = $("[data-menu]");
  if (!btn || !menu) return;

  const open = $("[data-menu-open]");
  const close = $("[data-menu-close]");

  const set = (isOpen: boolean) => {
    menu.classList.toggle("hidden", !isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
    open?.classList.toggle("hidden", isOpen);
    close?.classList.toggle("hidden", !isOpen);
  };

  btn.addEventListener("click", () => set(menu.classList.contains("hidden")));
  $$("[data-menu-link]", menu).forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
}

/* ---------------- Revelados ---------------- */

function initReveal() {
  const items = $$(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
}

/* ---------------- Spotlight con el cursor ---------------- */

function initSpotlight() {
  if (matchMedia("(pointer: coarse)").matches) return;
  $$(".spot").forEach((card) => {
    card.addEventListener("pointermove", (ev) => {
      const e = ev as PointerEvent;
      const r = card.getBoundingClientRect();
      (card as HTMLElement).style.setProperty("--mx", `${e.clientX - r.left}px`);
      (card as HTMLElement).style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ---------------- Tilt 3D del panel de chat ---------------- */

function initTilt() {
  const el = $("[data-tilt]");
  if (!el || reduced || matchMedia("(pointer: coarse)").matches) return;

  el.addEventListener("pointermove", (ev) => {
    const e = ev as PointerEvent;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${px * 6}deg) translateZ(0)`;
  });
  el.addEventListener("pointerleave", () => {
    el.style.transform = "";
  });
}

/* ---------------- Nav + barra de progreso ---------------- */

function initScrollChrome() {
  const nav = $("[data-nav]");
  const bar = $("[data-progress]");

  const tick = () => {
    const y = scrollY;

    if (nav) {
      // Papel opaco y un filete de tinta. Nada de cristal esmerilado: deja los
      // enlaces ilegibles en cuanto pasa una banda oscura por debajo.
      const solid = y > 40;
      nav.style.background = solid ? "#f2efe8" : "transparent";
      nav.style.borderBottomColor = solid ? "#16140f" : "transparent";
    }

    if (bar) {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }
  };

  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", tick);
  tick();
}

/* ---------------- Cascada de los nodos del flujo ---------------- */

function initFlow() {
  const wrap = $("[data-flow]");
  if (!wrap) return;
  const nodes = $$("[data-flow-node]", wrap);

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      nodes.forEach((n, i) => {
        setTimeout(
          () => {
            const dot = $("[data-dot]", n);
            if (dot) {
              dot.style.background = "var(--color-accent)";
            }
          },
          reduced ? 0 : i * 320,
        );
      });
      io.disconnect();
    },
    { threshold: 0.35 },
  );
  io.observe(wrap);
}

/* ---------------- El parte que se rellena solo, dirigido por el scroll ----------
   El scroll rellena un parte de trabajo: cero bytes que descargar, y lo que se
   ve es lo que entregamos.

   Los atributos `data-chip-*` se conservan para no renombrarlos en cuatro
   plantillas; lo que hay detrás ya no es un vídeo. */

function initParteScroll() {
  const track = $("[data-chip-track]");
  if (!track) return;

  const bar = $("[data-chip-bar]");
  const pct = $("[data-chip-pct]");
  const status = $("[data-chip-status]");
  const steps = $$("[data-chip-step]");
  const rows = $$("[data-parte-row]");

  let progress = 0;
  let shown = 0;
  let raf = 0;

  const readProgress = () => {
    const r = track.getBoundingClientRect();
    const total = track.offsetHeight - innerHeight;
    // Se reserva una cola del 22 % para que aguante al 100 % mientras sigue fijada
    progress = total > 0 ? clamp(-r.top / (total * 0.78)) : 0;
  };

  const paintUi = () => {
    const v = Math.round(shown * 100);
    if (bar) bar.style.width = `${v}%`;
    if (pct) pct.textContent = `${v}%`;

    if (status) {
      const label =
        v < 5
          ? { es: "Sin empezar", en: "Not started" }
          : v < 40
            ? { es: "Aprendiendo…", en: "Learning…" }
            : v < 65
              ? { es: "Cogiendo el tono…", en: "Getting the tone…" }
              : v < 99
                ? { es: "Probando…", en: "Testing…" }
                : { es: "Operativa", en: "Live" };
      setBilingual(status, label.es, label.en);
    }

    steps.forEach((s) => {
      const at = parseFloat(s.getAttribute("data-chip-step") || "0");
      const on = shown >= at;
      s.style.borderColor = on ? "#16140f" : "#d5cebf";
      s.style.color = on ? "#16140f" : "#6b6456";
      s.style.background = on ? "#fbf9f4" : "transparent";
    });

    // Las líneas del parte se van escribiendo, cada una en su punto
    rows.forEach((r) => {
      const at = parseFloat(r.getAttribute("data-parte-row") || "0");
      const on = shown >= at;
      r.style.opacity = on ? "1" : "0.22";
      const mark = r.querySelector("[data-parte-mark]") as HTMLElement | null;
      if (mark) {
        mark.style.background = on ? "#c23a09" : "transparent";
        mark.style.color = on ? "#fff6ee" : "transparent";
        mark.classList.toggle("on", on);
      }
    });

    // El mismo recorrido imprime la red del fondo
    avanceParte(shown);

    // Al llegar al final cae el sello. Si se vuelve hacia arriba, se levanta.
    const stamp = $("[data-chip-stamp]");
    if (stamp) {
      if (v >= 99) slam(stamp, $("[data-chip-paper]"));
      else if (v < 60) stamp.classList.remove("slam");
    }
  };

  const loop = () => {
    shown += (progress - shown) * 0.12;
    if (Math.abs(progress - shown) < 0.0005) shown = progress;
    paintUi();
    raf = requestAnimationFrame(loop);
  };

  // Con movimiento reducido el parte se enseña relleno y quieto. Dejarlo a
  // medias sería peor que no animarlo: habría líneas al 22 % de opacidad que
  // nadie podría leer.
  if (reduced) {
    shown = 1;
    paintUi();
    return;
  }

  readProgress();
  shown = progress;
  paintUi();

  addEventListener("scroll", readProgress, { passive: true });
  addEventListener("resize", readProgress);

  // Sólo animar mientras la sección esté a la vista
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !raf) raf = requestAnimationFrame(loop);
      else if (!e.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
  });
  io.observe(track);
}

/* ---------------- Formulario ---------------- */

function initForm() {
  const form = $<HTMLFormElement>("[data-contact-form]");
  if (!form) return;

  const hint = $("[data-f-hint]");
  const phone = form.dataset.phone || "";
  const lang = () => (document.documentElement.lang === "en" ? "en" : "es");

  const T = {
    whatsapp: {
      es: "Te abrimos WhatsApp con el mensaje escrito. Solo falta darle a enviar.",
      en: "WhatsApp is opening with your message ready. Just hit send.",
    },
    needName: {
      es: "Dinos al menos tu nombre para poder responderte.",
      en: "Tell us your name at least, so we can reply.",
    },
  };

  const say = (m: { es: string; en: string }, color = "") => {
    if (!hint) return;
    setBilingual(hint, m.es, m.en);
    hint.style.color = color || "";
  };

  const read = () => ({
    name: ($("[data-f-name]", form) as HTMLInputElement)?.value.trim() || "",
    business: ($("[data-f-business]", form) as HTMLInputElement)?.value.trim() || "",
    phone: ($("[data-f-phone]", form) as HTMLInputElement)?.value.trim() || "",
    msg: ($("[data-f-msg]", form) as HTMLTextAreaElement)?.value.trim() || "",
  });

  // El mensaje que dejan escrito los botones ya saluda: «Hola, soy Ana. Hola, quiero…»
  const sinSaludo = (m: string) =>
    m.replace(/^(?:hola|hi)[,.!]?\s+(\S)/i, (_, letra: string) => letra.toUpperCase());

  const compose = (d: ReturnType<typeof read>) =>
    lang() === "en"
      ? `Hi, I'm ${d.name}.${d.business ? ` Business: ${d.business}.` : ""}${
          d.phone ? ` Phone: ${d.phone}.` : ""
        }${d.msg ? ` ${sinSaludo(d.msg)}` : ""}`
      : `Hola, soy ${d.name}.${d.business ? ` Negocio: ${d.business}.` : ""}${
          d.phone ? ` Teléfono: ${d.phone}.` : ""
        }${d.msg ? ` ${sinSaludo(d.msg)}` : ""}`;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = read();
    if (!d.name) {
      say(T.needName, "var(--color-warn)");
      return;
    }
    track("form-whatsapp");
    say(T.whatsapp);
    slam($("[data-stamp-sent]", form), form);
    open(`https://wa.me/${phone}?text=${encodeURIComponent(compose(d))}`, "_blank", "noopener");
  });
}

/* ---------------- CTAs que llevan al formulario ya rellenado ----------------
   Los botones de accion (Radiografia, planes) no van directos a wa.me: llevan al
   formulario, para que el mensaje salga con el nombre, el negocio y lo que busca. */

function initPrefill() {
  const msg = $<HTMLTextAreaElement>("[data-f-msg]");
  const name = $<HTMLInputElement>("[data-f-name]");
  if (!msg) return;

  $$("[data-prefill]").forEach((el) =>
    el.addEventListener("click", () => {
      msg.value = el.getAttribute("data-prefill") || "";

      // Destello breve para que se vea que el formulario ya trae contexto
      msg.style.borderColor = "var(--color-accent)";
      msg.style.boxShadow = "0 0 0 3px rgb(194 58 9 / .18)";
      setTimeout(() => {
        msg.style.borderColor = "";
        msg.style.boxShadow = "";
      }, 1600);

      // Se enfoca el nombre, que es lo unico que queda por rellenar
      setTimeout(() => name?.focus({ preventScroll: true }), reduced ? 0 : 800);
    }),
  );
}

/* ---------------- Boton flotante ----------------
   Aparece pasado el hero (que ya tiene su propio CTA) y se esconde cuando el
   formulario entra en pantalla, para no tapar los campos. */

function initFab() {
  const fab = $("[data-fab]");
  if (!fab) return;

  // Se esconde donde ya hay llamadas a la accion propias: en los planes (tres
  // botones) y en el formulario. Si no, en movil tapa el boton de un plan. Y en
  // la escena de la IA, donde tapaba el sello con el que termina.
  const zones = ["#planes", "#contacto", "#inteligencia"].map((s) => $(s)).filter(Boolean) as HTMLElement[];
  const covered = new Set<Element>();
  const hero = $("[data-portada], [data-sector]");

  const sync = () => {
    // Por el final de la portada y no por el scroll: en móvil es más larga que
    // la pantalla y el botón caía encima del resguardo
    const pastHero = hero ? hero.getBoundingClientRect().bottom < innerHeight * 0.45 : scrollY > innerHeight * 0.75;
    fab.classList.toggle("show", pastHero && covered.size === 0);
  };

  if (zones.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
        sync();
      },
      { threshold: 0.15 },
    );
    zones.forEach((z) => io.observe(z));
  }

  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
}

/* ---------------- Medicion ----------------
   Envuelve al proveedor configurado en src/data/analytics.ts. Si no hay ninguno,
   no hace absolutamente nada: ni peticiones, ni errores en consola.
   Sin cookies y sin datos personales, para no romper la promesa de la politica
   de privacidad ni obligar a poner banner de consentimiento. */

type Props = Record<string, string | number>;

function track(event: string, props?: Props) {
  try {
    const w = window as any;
    // Umami
    if (typeof w.umami?.track === "function") {
      props ? w.umami.track(event, props) : w.umami.track(event);
      return;
    }
    // Plausible
    if (typeof w.plausible === "function") {
      w.plausible(event, props ? { props } : undefined);
      return;
    }
  } catch {}
}

function initTracking() {
  // Cualquier elemento con data-track se mide al pulsarlo
  $$("[data-track]").forEach((el) =>
    el.addEventListener("click", () => {
      const name = el.getAttribute("data-track");
      if (!name) return;
      const detail = el.getAttribute("data-track-detail");
      track(name, detail ? { detalle: detail } : undefined);
    }),
  );

  // Llegar hasta los planes es la senal de interes mas fiable que hay
  const planes = $("#planes");
  if (planes) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          track("lee-hasta-planes");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(planes);
  }

  $("[data-lang-toggle]")?.addEventListener("click", () =>
    // initLang escucha antes: aquí el idioma ya ha cambiado
    track("cambio-idioma", { a: document.documentElement.lang }),
  );
}

/* ---------------- Enlace del pie abre la politica ---------------- */

function initPrivacyLink() {
  const abrir = (sel: string, enlace: string) => {
    const d = $<HTMLDetailsElement>(sel);
    $$(enlace).forEach((a) =>
      a.addEventListener("click", () => {
        if (d) d.open = true;
      }),
    );
  };
  abrir("[data-privacy]", "[data-priv-link]");
  abrir("[data-legal]", "[data-legal-link]");
}

/* ---------------- Arranque ---------------- */

/* =====================================================================
   TINTA — los efectos. Misma regla que en el CSS: solo se mueve lo que se
   movería sobre papel. Y con movimiento reducido, todo aparece ya en su
   estado final, sin pasos intermedios.
   ===================================================================== */

/** Rotulador: la frase acentuada de cada titular se descubre al entrar en pantalla.
 *
 *  Dos caminos. En el hero la frase va sola en su linea y se recorta ella misma.
 *  En el resto se recorta el BLOQUE que la contiene (h2, div, enlace), porque
 *  Chrome recorta las frases en linea solo por su primer fragmento y, si saltan
 *  de linea, la segunda desaparece. */
function initInk() {
  const els = $$(".gradtext");
  if (!els.length) return;
  const BLOQUE = "h1,h2,h3,h4,p,div,a,figure,li";

  const inline = els.filter((el) => el.parentElement?.classList.contains("line-in"));
  const bloques = new Set<HTMLElement>();
  els.forEach((el) => {
    if (inline.includes(el)) return;
    const b = (el.matches(BLOQUE) ? el : el.closest(BLOQUE)) as HTMLElement | null;
    if (b) bloques.add(b);
  });

  if (reduced || !("IntersectionObserver" in window)) {
    inline.forEach((el) => el.classList.add("ink-in"));
    bloques.forEach((b) => b.classList.add("ink-block", "ink-in"));
    return;
  }

  const barrer = (b: HTMLElement) => {
    b.classList.add("ink-block");
    void b.offsetWidth; // que el recorte a cero se aplique antes de soltarlo
    b.classList.add("ink-in");
  };

  // Se observa al PADRE, no al elemento recortado: con anchura cero nunca
  // llegaria a "intersecar" y el observador no dispararia jamas.
  const porPadre = new Map<Element, HTMLElement[]>();
  const vigilar = (el: HTMLElement) => {
    const p = el.parentElement ?? el;
    porPadre.set(p, [...(porPadre.get(p) ?? []), el]);
  };
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        porPadre.get(e.target)?.forEach((el) => {
          if (el.classList.contains("gradtext") && !el.classList.contains("ink-block")) el.classList.add("ink-in");
          else barrer(el);
        });
        io.unobserve(e.target);
      }),
    { threshold: 0.2 },
  );

  inline.forEach(vigilar);
  bloques.forEach((b) => {
    if (b.classList.contains("reveal")) {
      // El bloque aparece con .reveal: se barre justo cuando le llega el .in,
      // en el mismo fotograma, asi nunca se ve el texto entero antes de tiempo.
      if (b.classList.contains("in")) return barrer(b);
      const mo = new MutationObserver(() => {
        if (b.classList.contains("in")) {
          mo.disconnect();
          barrer(b);
        }
      });
      mo.observe(b, { attributes: true, attributeFilter: ["class"] });
    } else {
      // Sin .reveal el bloque ya se ve: se recorta desde el principio y se
      // suelta cuando entra en pantalla.
      b.classList.add("ink-block");
      vigilar(b);
    }
  });
  porPadre.forEach((_, p) => io.observe(p));
}

/** El número del parte, enorme y en hueco detrás de cada sección, con algo de paralaje. */
function initSecNums() {
  if (innerWidth < 760) return; // en móvil solo estorbaría
  const nums: { sec: HTMLElement; n: HTMLElement }[] = [];

  $$("section").forEach((sec) => {
    if (sec.querySelector("[data-chip-track]")) return;
    const m = sec.querySelector(".eyebrow")?.textContent?.trim().match(/^(\d\d)/);
    if (!m) return;
    const wrap = document.createElement("div");
    wrap.className = "secnum-wrap";
    wrap.setAttribute("aria-hidden", "true");
    const n = document.createElement("span");
    n.className = "secnum";
    n.textContent = m[1];
    wrap.appendChild(n);
    sec.classList.add("has-secnum");
    sec.prepend(wrap);
    nums.push({ sec, n });
  });
  if (!nums.length || reduced) return;

  let raf = 0;
  const tick = () => {
    raf = 0;
    nums.forEach(({ sec, n }) => {
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      n.style.transform = `translateY(${(p * -110).toFixed(1)}px)`;
    });
  };
  addEventListener(
    "scroll",
    () => {
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: true },
  );
  tick();
}

/** Odómetro: cada cifra gira hasta su número cuando entra en pantalla. */
function initOdometers() {
  const els = $$("[data-odo]");
  if (!els.length || reduced || !("IntersectionObserver" in window)) return;

  const build = (el: HTMLElement) => {
    const text = el.textContent?.trim() ?? "";
    el.textContent = "";
    const sr = document.createElement("span");
    sr.className = "visually-hidden";
    sr.textContent = text;
    el.appendChild(sr);
    [...text].forEach((ch, idx) => {
      const s = document.createElement("span");
      s.setAttribute("aria-hidden", "true");
      if (/\d/.test(ch)) {
        s.className = "odo";
        const strip = document.createElement("span");
        strip.className = "odo-strip";
        strip.style.setProperty("--odo-d", `${idx * 70}ms`);
        strip.dataset.to = ch;
        for (let n = 0; n <= 9; n++) {
          const d = document.createElement("span");
          d.textContent = String(n);
          strip.appendChild(d);
        }
        s.appendChild(strip);
      } else {
        s.textContent = ch;
      }
      el.appendChild(s);
    });
  };
  const roll = (el: HTMLElement) =>
    $$<HTMLElement>(".odo-strip", el).forEach((s) => (s.style.transform = `translateY(-${s.dataset.to}em)`));

  els.forEach(build);
  // Mismo motivo que en initInk: algunas cifras van dentro de una frase
  // recortada por el rotulador, asi que se observa al padre.
  const porPadre = new Map<Element, HTMLElement[]>();
  els.forEach((el) => {
    const p = el.parentElement ?? el;
    porPadre.set(p, [...(porPadre.get(p) ?? []), el]);
  });
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          porPadre.get(e.target)?.forEach(roll);
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.4 },
  );
  porPadre.forEach((_, p) => io.observe(p));
}

/** La cuenta: dos deslizadores y una multiplicación a la vista. Ninguna cifra es nuestra. */
function initCuenta() {
  const root = $("[data-cuenta]")?.closest("section") as HTMLElement | null;
  if (!root) return;
  const llamadas = $<HTMLInputElement>("[data-c-llamadas]", root);
  const ticket = $<HTMLInputElement>("[data-c-ticket]", root);
  if (!llamadas || !ticket) return;

  const outs = (k: string) => $$<HTMLElement>(`[data-c-out-${k}]`, root);
  // Separador de miles siempre, tambien en 1.300: el formato es-ES del navegador
  // lo omite en las cifras de cuatro digitos y en un mismo impreso quedaba raro.
  const fmt = (n: number) =>
    String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, document.documentElement.lang === "en" ? "," : ".");

  // Los importes grandes se acercan al valor nuevo en vez de saltar
  const shown = { mes: 0, anio: 0 };
  const target = { mes: 0, anio: 0 };
  let raf = 0;
  const tween = () => {
    raf = 0;
    let busy = false;
    (["mes", "anio"] as const).forEach((k) => {
      const d = target[k] - shown[k];
      if (Math.abs(d) < 1) shown[k] = target[k];
      else {
        shown[k] += d * 0.22;
        busy = true;
      }
      outs(k).forEach((o) => (o.textContent = `${fmt(Math.round(shown[k]))} €`));
    });
    if (busy) raf = requestAnimationFrame(tween);
  };

  const paint = () => {
    const l = +llamadas.value;
    const t = +ticket.value;
    const clientes = (l * 52) / 12; // mensajes por semana -> clientes al mes
    target.mes = clientes * t;
    target.anio = target.mes * 12;
    outs("llamadas").forEach((o) => (o.textContent = String(l)));
    outs("ticket").forEach((o) => (o.textContent = `${fmt(t)} €`));
    outs("clientes").forEach((o) => (o.textContent = fmt(Math.round(clientes))));
    if (reduced) {
      shown.mes = target.mes;
      shown.anio = target.anio;
      tween();
    } else if (!raf) raf = requestAnimationFrame(tween);
  };

  llamadas.addEventListener("input", paint);
  ticket.addEventListener("input", paint);
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  paint();

  // El sello cae cuando el impreso entra en pantalla
  const stamp = $("[data-c-stamp]", root);
  const paper = $("[data-c-paper]", root);
  if (!stamp) return;
  if (reduced || !("IntersectionObserver" in window)) {
    slam(stamp);
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setTimeout(() => slam(stamp, paper), 500);
          io.disconnect();
        }
      }),
    { threshold: 0.5 },
  );
  io.observe(paper ?? stamp);
}

function boot() {
  initLang();
  initMenu();
  initReveal();
  initSpotlight();
  initTilt();
  initScrollChrome();
  initFlow();
  initFondos();
  initParteScroll();
  initInk();
  initSecNums();
  initOdometers();
  initCuenta();
  initForm();
  initPrefill();
  initFab();
  initTracking();
  initPrivacyLink();
}

if (document.readyState === "loading") {
  addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
