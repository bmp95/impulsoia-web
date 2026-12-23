import type { Forma } from "../scripts/formas";

/** Qué herramienta imprime la prensa en la cabecera de cada sector. */
export const FIGURAS: Record<string, Forma> = {
  "ia-para-talleres-mecanicos": "llave",
  "ia-para-clinicas-dentales": "muela",
  "ia-para-peluquerias-y-estetica": "tijeras",
  "ia-para-restaurantes": "campana",
  "ia-para-gimnasios": "mancuerna",
};
