import { BRAND, type S } from "../data/content";

/**
 * Marca un elemento como traducible. Solo emite `data-en`: el texto espanol es
 * el propio contenido del elemento, asi que duplicarlo en un `data-es` era
 * escribir cada cadena dos veces en el HTML.
 * Uso:  <span {...ta(texto)}>{texto.es}</span>
 */
export const ta = (v: S) => ({ "data-en": v.en });

/**
 * Igual que ta(), pero para el placeholder de un campo. Hace falta aparte
 * porque un placeholder es un atributo, no el contenido del elemento: los que
 * habia antes se quedaban en espanol con la pagina puesta en ingles.
 */
export const tp = (v: S) => ({ placeholder: v.es, "data-ph-en": v.en });

/** Etiqueta para lectores de pantalla, en los dos idiomas. */
export const aria = (v: S) => ({ "aria-label": v.es, "data-aria-en": v.en });

/** Mensaje con el que un botón deja escrito el formulario (initPrefill, app.ts). */
export const pre = (v: S) => ({ "data-prefill": v.es, "data-prefill-en": v.en });

/** Enlace de WhatsApp con mensaje ya redactado (funciona aunque falle el JS). */
const enlaceWa = (msg: string) => `https://wa.me/${BRAND.phone}?text=${encodeURIComponent(msg)}`;
export const wa = (v: S) => ({ href: enlaceWa(v.es), "data-href-en": enlaceWa(v.en) });
