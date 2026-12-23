/* Utilidades compartidas por app.ts (comportamiento) y fondos.ts (la prensa). */

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  r.querySelector(s) as T | null;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll(s)) as T[];
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------------- Idioma ---------------- */

/** El texto espanol original de cada elemento, capturado antes de tocarlo. */
const ES = new WeakMap<Element, string>();

export const enIngles = () => document.documentElement.lang === "en";

export const esText = (el: Element) => {
  let v = ES.get(el);
  if (v === undefined) {
    v = el.textContent ?? "";
    ES.set(el, v);
  }
  return v;
};

/** Para textos que genera el JS: registra el espanol y pinta el idioma activo. */
export function setBilingual(el: Element, es: string, en: string) {
  ES.set(el, es);
  el.setAttribute("data-en", en);
  el.textContent = enIngles() ? en : es;
}

/* ---------------- Máquina de escribir y sello ---------------- */

/** Escribe un texto letra a letra, con cursor de máquina. */
export function typeInto(el: HTMLElement, text: string, speed = 34): Promise<void> {
  return new Promise((done) => {
    if (reduced) {
      el.textContent = text;
      done();
      return;
    }
    el.textContent = "";
    el.classList.add("typing");
    let i = 0;
    const tick = () => {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, speed + Math.random() * 46 - 18);
      else {
        el.classList.remove("typing");
        done();
      }
    };
    setTimeout(tick, speed);
  });
}

/** Estampa un sello y sacude el papel sobre el que cae. */
export function slam(stamp: Element | null, paper?: Element | null) {
  if (!stamp || stamp.classList.contains("slam")) return;
  stamp.classList.add("slam");
  if (paper && !reduced) {
    paper.classList.remove("shook");
    void (paper as HTMLElement).offsetWidth; // reinicia la animación
    paper.classList.add("shook");
  }
}
