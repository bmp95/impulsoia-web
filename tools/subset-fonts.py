"""
Recorta IBM Plex Mono a los caracteres que la web usa de verdad: nunca muestra
texto escrito por el usuario (va en etiquetas, cifras y resguardos).

Archivo se deja INTACTA a proposito: ademas de los titulares es la fuente de los
campos del formulario (`.field` hereda la familia del body) y tiene que pintar
cualquier cosa que alguien teclee. Recortarla romperia acentos o simbolos raros
en el nombre de un cliente.

    python tools/subset-fonts.py
"""

import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "reference" / "fonts-original"   # originales sin recortar
PUB = ROOT / "public" / "fonts"
DIST = ROOT / "dist"

# ---------------------------------------------------------------- caracteres

# Todo el texto renderizado vive en el HTML compilado (incluye los data-en del
# conmutador de idioma) y en el bundle de JS (resguardos de la portada, avisos
# del formulario). Tomar todos sus caracteres es un superconjunto seguro.
paginas = sorted(DIST.glob("*.html"))
guiones = sorted((DIST / "assets").glob("*.js"))
if not paginas or not guiones:
    sys.exit("Falta el build. Ejecuta `npm run build` antes.")
sources = paginas + guiones

chars = set()
for p in sources:
    chars |= set(p.read_text(encoding="utf-8"))

# Margen de seguridad: alfabeto completo, digitos, puntuacion y todo lo que el
# castellano necesita, aunque hoy no aparezca en ningun texto.
chars |= set(
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    "abcdefghijklmnopqrstuvwxyz"
    "0123456789"
    " .,;:!?¿¡'\"()[]{}<>/\\|-_=+*&%#@~^`"
    "áéíóúüñÁÉÍÓÚÜÑàèìòùâêîôûçÇ"
    "€$£·×÷−–—…«»“”‘’№ºª†‡•"
)
chars = {c for c in chars if c.isprintable() and not c.isspace()} | {" "}

unicodes = ",".join(f"U+{ord(c):04X}" for c in sorted(chars))
print(f"caracteres a conservar: {len(chars)}")

# ------------------------------------------------------------------ recorte

# origen -> destino. El *-ext desaparece: el subconjunto ya lo cubre.
JOBS = [
    ("plexmono-latin.woff2", "plexmono.woff2"),
]

total_before = total_after = 0
for src_name, out_name in JOBS:
    src = SRC / src_name
    out = PUB / out_name
    if not src.exists():
        print(f"  !! falta el original: {src}")
        continue

    subprocess.run(
        [
            sys.executable, "-m", "fontTools.subset", str(src),
            f"--output-file={out}",
            "--flavor=woff2",
            f"--unicodes={unicodes}",
            # Se conservan ligaduras, kerning y cifras: sin esto la tipografia
            # de titular pierde calidad de composicion.
            "--layout-features=*",
            "--no-hinting",
            "--desubroutinize",
            "--name-IDs=",
            "--drop-tables+=DSIG",
        ],
        check=True,
        capture_output=True,
    )

    before, after = src.stat().st_size, out.stat().st_size
    total_before += before
    total_after += after
    print(f"  {src_name:34} {before/1024:6.1f} KB -> {after/1024:5.1f} KB  ({100*after/before:.0f} %)")

print(f"\n  {'TOTAL':34} {total_before/1024:6.1f} KB -> {total_after/1024:5.1f} KB"
      f"  (ahorro {(total_before-total_after)/1024:.1f} KB)")
