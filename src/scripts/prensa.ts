/**
 * LA PRENSA
 *
 * Dibuja en vivo una escena 3D y la imprime a dos tintas sobre el papel de la
 * página. No hay vídeo ni imagen que descargar: se calcula en la gráfica del
 * visitante y sale a la resolución exacta de su pantalla.
 *
 * Trabaja en dos tiempos, y ahí está el truco para que vaya suave:
 *   1. ESCENA   el volumen con su luz, a media resolución y solo en el cuadro
 *               que ocupa la pieza.
 *   2. TIRADA   buril y trama a resolución completa sobre ese boceto.
 *
 * Reglas de la casa: dos tintas planas, ningún degradado, ningún brillo. Si la
 * sección no se ve, la prensa está parada. Con movimiento reducido imprime una
 * sola copia y se queda quieta.
 */
import { VERT, TIRADA, ROSETA_V, ROSETA_F, escena, type Forma } from "./formas";

type Uniformes = Record<string, WebGLUniformLocation | null>;
interface Programa {
  p: WebGLProgram;
  fs: WebGLShader;
  u: Uniformes | null;
}

/** Una corona de la roseta. Radios en unidades de la pieza. */
export interface Corona {
  r: number; // radio
  a: number; // amplitud del lazo
  n: number; // lóbulos
  c: number; // curvas entrelazadas
  v: number; // velocidad de giro
  m: number; // modulación
  o: number; // opacidad
  nar?: boolean; // en naranja
}

/** Dónde va una roseta suelta: centro, escala y opacidad. */
export interface Foco {
  x: number;
  y: number;
  e: number;
  o: number;
}

export interface Montaje {
  noche?: boolean;
  /** Solo filigrana, sin pieza: una roseta por foco, que pueden moverse */
  focos?: () => Foco[];
  /** Centro de la pieza y escala, en px CSS dentro del lienzo */
  cuadro?: () => { x: number; y: number; e: number };
  /** Zonas de texto donde la roseta baja la voz */
  salva?: () => number[][];
  coronas: Corona[];
  tinta?: string;
  naranja?: string;
  relleno?: string;
  sombra?: string | null;
  tono?: number;
  fantasma?: number;
  /** 1: el cabezal baja. -1: la pieza crece desde abajo */
  sentido?: 1 | -1;
}

/** Cómo se enseña cada pieza: giro continuo, o vaivén si de canto no se reconoce. */
const POSES: Record<Forma, { gira?: number; ay: number; ax: number; az?: number; va?: number }> = {
  red: { gira: 0.26, ay: 0, ax: 0.32 },
  llave: { ay: -0.42, ax: 0.18, va: 0.4 },
  muela: { ay: -0.5, ax: 0.24, va: 0.5 },
  tijeras: { ay: -0.3, ax: 0.14, az: -0.42, va: 0.38 },
  campana: { ay: 0.25, ax: 0.36, va: 0.42 },
  mancuerna: { ay: 0.42, ax: 0.24, va: 0.26 },
  telefono: { ay: -0.3, ax: 0.18, va: 0.28 },
  silla: { ay: 0.62, ax: 0.3, va: 0.34 },
};

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const suave = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const tope = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Matriz mundo -> pieza, ya en el orden de columnas que espera GLSL. */
function giro(ay: number, ax: number, az: number) {
  const [cy, sy, cx, sx, cz, sz] = [ay, ax, az].flatMap((a) => [Math.cos(a), Math.sin(a)]);
  return new Float32Array([
    cz * cy - sz * sx * sy, -sz * cx, cz * sy + sz * sx * cy,
    sz * cy + cz * sx * sy, cz * cx, sz * sy - cz * sx * cy,
    -cx * sy, sx, cx * cy,
  ]);
}

/** Escalones de calidad: escala del boceto, densidad máxima, segmentos de roseta. */
const NIVELES = [
  { k: 0.85, dpr: 2, seg: 620 },
  { k: 0.6, dpr: 1.5, seg: 460 },
  { k: 0.4, dpr: 1, seg: 340 },
];

export class Prensa {
  readonly ok: boolean = false;
  private gl!: WebGL2RenderingContext;
  private par: { COMPLETION_STATUS_KHR: number } | null = null;
  private progs = new Map<Forma, Programa>();
  private tirada!: Programa;
  private roseta!: Programa;
  private tex!: WebGLTexture;
  private fbo!: WebGLFramebuffer;
  private n = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private nivel = 0;
  private caja = { x: 0, y: 0, e: 1 };
  private salvas = new Float32Array(12);

  private actual: Forma | null = null;
  private pase: { f: Forma; ms: number; t: number; fin: () => void } | null = null;
  private fijo: number | null = null;
  private t = 0;
  private nace = 0;
  private golpeT = 9;
  private potencia = 1;
  private pot = 1;
  private raton = { x: -999, y: -999, f: 0, dx: 0, dy: 0 };
  private meta = { x: -999, y: -999, f: 0 };

  private raf = 0;
  private antes = 0;
  private visible = false;
  private hayTinta = false;
  private parada = false;
  private esperas = new Set<{ ms: number; fin: () => void }>();
  private ritmo = { suma: 0, n: 0, previo: 0, calienta: 1, fijado: false };

  constructor(
    private lienzo: HTMLCanvasElement,
    private m: Montaje,
    private quieta = false,
  ) {
    const gl = lienzo.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
      // La filigrana no compensa si hay que calcularla sin gráfica
      failIfMajorPerformanceCaveat: !!m.focos,
    });
    if (!gl) return;
    this.gl = gl;
    this.par = gl.getExtension("KHR_parallel_shader_compile");
    this.tirada = this.compila(TIRADA);
    this.roseta = this.compila(ROSETA_F, ROSETA_V);
    gl.bindVertexArray(gl.createVertexArray());
    this.tex = gl.createTexture()!;
    this.fbo = gl.createFramebuffer()!;
    this.ok = true;
    if (matchMedia("(pointer: coarse)").matches) this.nivel = 1;

    lienzo.addEventListener("webglcontextlost", () => this.averia());
    const mide = new ResizeObserver(() => this.encuadra());
    mide.observe(lienzo);
    this.encuadra();

    new IntersectionObserver((avisos) => {
      this.visible = avisos[avisos.length - 1].isIntersecting; // manda el último
      this.revisa();
    }).observe(lienzo);
  }

  /* ---------- Mandos ---------- */

  /** Prepara una pieza sin enseñarla, para que la pasada no espere. */
  carga(f: Forma) {
    if (this.ok && !this.progs.has(f)) this.progs.set(f, this.compila(escena(f)));
  }

  /** Pasa el cabezal y sustituye la pieza que hay por otra. */
  imprime(f: Forma, ms = 2300): Promise<void> {
    if (!this.ok) return new Promise((fin) => setTimeout(fin, ms));
    this.carga(f);
    return new Promise((fin) => {
      this.pase = { f, ms, t: 0, fin };
      if (this.quieta) this.copia(f);
    });
  }

  /** La pasada la lleva el visitante con el scroll (0 a 1). */
  avanza(f: Forma, p: number) {
    this.carga(f);
    this.actual = f;
    // Con copias fijas no hay bucle: se redibuja a saltos
    if (this.quieta && this.visible && Math.abs(p - (this.fijo ?? -1)) > 0.04) this.encuadra();
    else if (this.quieta) return;
    this.fijo = p;
  }

  /** Cuánta corriente llega al núcleo. */
  enciende(v: number) {
    this.potencia = v;
    if (this.quieta) this.pot = v;
  }

  /** Onda que sale del centro cuando cae un sello. */
  golpe() {
    this.golpeT = 0;
  }

  /** Adelanta el giro: la filigrana gira con el scroll, como un engranaje. */
  empuja(s: number) {
    this.t += s;
  }

  detener(si: boolean) {
    this.parada = si;
    this.revisa();
  }

  /** Espera que solo corre mientras la prensa trabaja a la vista. */
  espera(ms: number): Promise<void> {
    return new Promise((fin) => {
      if (this.ok && !this.quieta) this.esperas.add({ ms, fin });
      else setTimeout(fin, ms);
    });
  }

  apunta(x: number, y: number, dentro: boolean) {
    this.meta = { x, y, f: dentro ? 1 : 0 };
    if (this.raton.x < -900) Object.assign(this.raton, { x, y });
  }

  encuadra() {
    if (!this.ok) return;
    const { clientWidth: w, clientHeight: h } = this.lienzo;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, NIVELES[this.nivel].dpr);
    if (this.m.cuadro) this.caja = this.m.cuadro();
    this.salvas.fill(0);
    this.m.salva?.().slice(0, 3).forEach((r, i) => this.salvas.set(r, i * 4));
    if (w !== this.w || h !== this.h || dpr !== this.dpr) {
      this.w = w;
      this.h = h;
      this.dpr = dpr;
      this.lienzo.width = Math.round(w * dpr);
      this.lienzo.height = Math.round(h * dpr);
    }
    if (!this.raf && this.actual) this.dibuja();
  }

  /* ---------- Taller ---------- */

  /** Si la gráfica falla, la página sigue su curso sin la pieza. */
  private averia() {
    (this as { ok: boolean }).ok = false;
    this.para();
    this.lienzo.style.display = "none";
    if (!this.m.focos) document.documentElement.classList.add("sin-prensa");
    this.pase?.fin();
    this.pase = null;
    this.esperas.forEach((e) => e.fin());
    this.esperas.clear();
  }

  private compila(fs: string, vs = VERT): Programa {
    const gl = this.gl;
    const pieza = (tipo: number, codigo: string) => {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, codigo);
      gl.compileShader(s);
      return s;
    };
    const p = gl.createProgram()!;
    const f = pieza(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, pieza(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, f);
    gl.linkProgram(p);
    return { p, fs: f, u: null };
  }

  /** La gráfica compila en segundo plano: se pregunta, no se espera. */
  private lista(g: Programa | undefined, ya = false): g is Programa {
    if (!g) return false;
    if (g.u) return true;
    const gl = this.gl;
    if (!ya && this.par && !gl.getProgramParameter(g.p, this.par.COMPLETION_STATUS_KHR)) return false;
    if (!gl.getProgramParameter(g.p, gl.LINK_STATUS)) {
      console.warn("prensa:", gl.getShaderInfoLog(g.fs) || gl.getProgramInfoLog(g.p));
      this.averia();
      return false;
    }
    g.u = {};
    const n = gl.getProgramParameter(g.p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const nombre = gl.getActiveUniform(g.p, i)!.name;
      g.u[nombre.replace("[0]", "")] = gl.getUniformLocation(g.p, nombre);
    }
    return true;
  }

  private revisa() {
    const debe = this.ok && this.visible && !this.parada && !this.quieta;
    if (debe && !this.raf) {
      this.antes = performance.now();
      this.raf = requestAnimationFrame(this.paso);
    } else if (!debe) this.para();
  }

  private para() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private paso = (ahora: number) => {
    if (!this.ok) return;
    this.raf = requestAnimationFrame(this.paso);
    const real = ahora - this.antes;
    // En pantallas de 120 a 240 Hz no hace falta dibujar cada refresco
    if (real < 10.5) return;
    this.antes = ahora;
    const dt = Math.min(50, real);
    this.t += dt / 1000;
    this.golpeT += dt / 1000;
    this.nace = Math.min(1, this.nace + dt / 1700);
    this.pot += (this.potencia - this.pot) * 0.08;

    const r = this.raton, q = 1 - Math.exp(-dt / 140);
    r.x += (this.meta.x - r.x) * q;
    r.y += (this.meta.y - r.y) * q;
    r.f += (this.meta.f - r.f) * q;
    const gx = this.meta.f ? tope((this.meta.x - this.caja.x) / this.w, -0.6, 0.6) : 0;
    const gy = this.meta.f ? tope((this.meta.y - this.caja.y) / this.h, -0.6, 0.6) : 0;
    r.dx += (gx - r.dx) * q * 0.6;
    r.dy += (gy - r.dy) * q * 0.6;

    for (const e of [...this.esperas]) {
      if ((e.ms -= dt) > 0) continue;
      this.esperas.delete(e);
      e.fin();
    }
    if (this.pase && this.lista(this.progs.get(this.pase.f))) {
      this.pase.t += dt;
      if (this.pase.t >= this.pase.ms) {
        const { f, fin } = this.pase;
        this.actual = f;
        this.pase = null;
        fin();
      }
    }
    this.dibuja();
    this.afina(real);
  };

  /** Si el equipo no llega a 38 fps baja un escalón; si no mejora, lo deshace.
   *  Y si ni así puede (no hay gráfica de verdad), deja de animar. */
  private afina(real: number) {
    const k = this.ritmo;
    if (k.fijado) return;
    k.suma += Math.min(real, 250);
    k.n++;
    if (k.suma < 900) return;
    const media = k.suma / k.n;
    k.suma = k.n = 0;
    if (k.calienta-- > 0) return; // el arranque incluye la compilación

    const ultimo = this.nivel === NIVELES.length - 1;
    const enVano = k.previo > 0 && media > k.previo * 0.88;
    k.previo = 0;
    if (media > 60 && (ultimo || enVano)) return this.congela();
    if (enVano) {
      this.nivel--;
      k.fijado = true;
      this.encuadra();
    } else if (media > 26 && !ultimo) {
      k.previo = media;
      this.nivel++;
      this.encuadra();
    }
  }

  /** Equipo sin gráfica: de aquí en adelante, copias fijas. La filigrana, que
   *  vive del scroll, se retira. */
  private congela() {
    if (this.m.focos) return this.averia();
    this.quieta = true;
    this.para();
    this.esperas.forEach((e) => setTimeout(e.fin, e.ms));
    this.esperas.clear();
    if (this.pase) this.copia(this.pase.f);
    else if (this.actual) this.dibuja();
  }

  /** Una sola copia, para quien prefiere que nada se mueva. */
  private copia(f: Forma) {
    this.t = 2.4;
    this.nace = 1;
    const todo = [this.progs.get(f), this.tirada, this.roseta];
    if (!todo.every((g) => this.lista(g, true))) return;
    this.pase?.fin();
    this.pase = null;
    this.actual = f;
    this.encuadra();
    this.dibuja();
  }

  private boceto(f: Forma, alto0: number, alto1: number) {
    const g = this.progs.get(f);
    if (alto1 <= alto0 || !this.lista(g)) return;
    const gl = this.gl, u = g.u!, s = POSES[f], r = this.raton;
    gl.useProgram(g.p);
    gl.scissor(0, alto0, this.n, alto1 - alto0);
    gl.uniform1f(u.uLado, this.n);
    gl.uniform1f(u.uEsc, this.n / 3.52);
    gl.uniform1f(u.uT, this.t);
    gl.uniform1f(u.uNoche, this.m.noche ? 1 : 0);
    gl.uniform1f(u.uPot, this.pot);
    const ay = s.ay + (s.gira ?? 0) * this.t + (s.va ?? 0) * Math.sin(this.t * 0.62) + r.dx * (s.gira ? 0.9 : 0.45);
    const ax = s.ax + 0.05 * Math.sin(this.t * 0.47) + r.dy * 0.55;
    gl.uniformMatrix3fv(u.uRot, false, giro(ay, ax, s.az ?? 0));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private dibuja() {
    const gl = this.gl, m = this.m, D = this.dpr, { x, y, e } = this.caja;
    if (!this.w) return;
    const W = this.lienzo.width, H = this.lienzo.height;
    const noche = !!m.noche;
    const tinta = rgb(m.tinta ?? (noche ? "#f2efe8" : "#16140f"));
    const naranja = rgb(m.naranja ?? (noche ? "#ff5a1f" : "#c23a09"));

    // Sin rosetas a la vista no se toca la gráfica
    const focos = m.focos?.() ?? [{ x, y, e, o: 1 }];
    if (!focos.length && !this.hayTinta) return;
    this.hayTinta = focos.length > 0;

    // 1. Escena, a media resolución
    const lado = 3.52 * e;
    const n = Math.round(tope(lado * NIVELES[this.nivel].k, 48, 720));
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    if (n !== this.n) {
      this.n = n;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
    gl.viewport(0, 0, n, n);
    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);

    const dir = m.sentido ?? 1;
    const pase = this.pase && this.pase.t > 0 ? suave(tope(this.pase.t / this.pase.ms, 0, 1)) : null;
    const p = pase ?? this.fijo;
    // Altura del cabezal en unidades de la pieza (hacia arriba)
    const cab = p === null ? 0 : dir * (1.66 - 3.32 * p);
    if (pase !== null) {
      const corte = Math.round(tope((cab / 3.52 + 0.5) * n, 0, n));
      this.boceto(this.pase!.f, corte, n);
      if (this.actual) this.boceto(this.actual, 0, corte);
    } else if (this.actual) this.boceto(this.actual, 0, n);

    // 2. Sobre el papel
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.SCISSOR_TEST);
    gl.viewport(0, 0, W, H);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    if (m.coronas.length && focos.length && this.lista(this.roseta)) {
      const u = this.roseta.u!, c = m.coronas, seg = NIVELES[this.nivel].seg;
      const abre = 1 - (1 - this.nace) ** 3;
      gl.useProgram(this.roseta.p);
      gl.uniform2f(u.uRes, this.w, this.h);
      gl.uniform2f(u.uRaton, this.raton.x, this.raton.y);
      gl.uniform1f(u.uRat, this.raton.f);
      gl.uniform1f(u.uT, this.t);
      gl.uniform1f(u.uDpr, D);
      gl.uniform1f(u.uSeg, seg);
      gl.uniform1f(u.uAncho, 1);
      gl.uniform2f(u.uGolpe, this.golpeT, Math.exp(-2 * this.golpeT));
      gl.uniform1i(u.uNF, c.length);
      gl.uniform4fv(u.uFA, new Float32Array(c.flatMap((k) => [k.r, k.a, k.n, k.c])));
      gl.uniform4fv(u.uSalva, this.salvas);
      gl.uniform3fv(u.uTinta, tinta);
      gl.uniform3fv(u.uNar, naranja);
      for (const f of focos) {
        gl.uniform2f(u.uC, f.x, f.y);
        gl.uniform1f(u.uE, f.e * (0.8 + 0.2 * abre));
        gl.uniform4fv(u.uFB, new Float32Array(c.flatMap((k) => [k.v, k.m, k.o * f.o * abre, k.nar ? 1 : 0])));
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 2 * (seg + 1), c.reduce((s, k) => s + k.c, 0));
      }
    }

    if (!this.lista(this.tirada) || (!this.actual && pase === null)) return;
    const u = this.tirada.u!, px = lado * D;
    const ox = Math.round((x - lado / 2) * D), oy = Math.round(H - (y + lado / 2) * D);
    gl.viewport(ox, oy, Math.round(px), Math.round(px));
    gl.useProgram(this.tirada.p);
    gl.uniform2f(u.uOrig, ox, oy);
    gl.uniform1f(u.uLadoPx, px);
    gl.uniform1f(u.uDpr, D);
    gl.uniform1f(u.uCel, tope(e / 27, 3.8, 7.5));
    gl.uniform1f(u.uDesp, e * 0.7);
    gl.uniform1f(u.uDir, dir);
    gl.uniform1f(u.uCab, p === null ? -1e5 * dir : (cab * e + lado / 2) * D);
    gl.uniform1f(u.uPase, p === null || p <= 0.002 || p >= 0.998 ? 0 : 1);
    gl.uniform1f(u.uFant, m.fantasma ?? 1);
    gl.uniform1f(u.uTono, m.tono ?? 1);
    gl.uniform1f(u.uSombra, m.sombra ? e * 0.075 : 0);
    gl.uniform3fv(u.uTinta, tinta);
    gl.uniform3fv(u.uNar, naranja);
    gl.uniform3fv(u.uPapel, rgb(m.relleno ?? (noche ? "#16140f" : "#fbf9f4")));
    gl.uniform3fv(u.uColSombra, rgb(m.sombra ?? "#e3ddcd"));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
