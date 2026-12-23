#!/usr/bin/env python3
"""
localizador_arbol.py — Localizador de personas por archivo de fragmento del árbol.

Cuando ``boveda/Arbol_Familiar.md`` crece y se divide en fragmentos
(``Arbol_Familiar_<Region>_<Rama>.md``), esta herramienta recorre todos los
archivos ``Arbol_Familiar*.md`` (y ``Family_Tree*.md`` si existen), extrae las
entradas narrativas con nombre en negrita (``- **Nombre** (n. ..., ...)``) y
construye un índice ``nombre -> {archivo, generacion, region}``.

Modos de uso:
  (por defecto)  imprime el localizador completo y el resumen de conteos
  --por-archivo  agrupa por archivo de fragmento
  --por-region   agrupa por región del manifiesto
  --region X     filtra por subcadena de región (insensible a mayúsculas)
  --csv          emite CSV: nombre,archivo,generacion,region
  --check        informe de integridad estructural (sale con 1 si hay fallos):
                   * personas duplicadas en más de un archivo de fragmento
                   * fragmentos en disco no declarados en el manifiesto
                   * entradas del manifiesto sin archivo correspondiente en disco
"""

from __future__ import annotations

import argparse
import csv
import glob
import os
import re
import sys
from collections import defaultdict
from pathlib import Path

DIR_SCRIPT = Path(__file__).resolve().parent
if str(DIR_SCRIPT) not in sys.path:
    sys.path.insert(0, str(DIR_SCRIPT))

import manifiesto_fragmentos  # noqa: E402

BOVEDA_POR_DEFECTO = DIR_SCRIPT.parent / "boveda"

# Bloques cercados de código (ASCII / Mermaid) que deben ignorarse al escanear personas
_BLOQUE_CERCADO_RE = re.compile(
    r"^(?P<fence>`{3,}|~{3,})[^\n]*\n.*?^(?P=fence)[ \t]*$",
    re.MULTILINE | re.DOTALL,
)

# Encabezado de generación: admite enteros negativos, cero y positivos
# Ejemplos: "### Generación -2", "### Generacion 0", "### Generation +1"
GEN_HDR_RE = re.compile(
    r"^#{1,4}\s+(?:Generaci[oó]n|Generation)\s+([+-]?\d+)\b",
    re.MULTILINE | re.IGNORECASE,
)

# Patrón de entradas narrativas con nombre en negrita:
#   "- **Nombre Apellido** (n. ...)"  o  "**Nombre Apellido (n. ...)**"
_TOKEN_CORCHETE = r"\[[^\]\n]{1,40}\]"
_TOKEN_INICIO = rf"(?:[A-ZÁÉÍÓÚÜÑÀ-Ý][a-záéíóúüñà-ÿ][\w.\-'ÁÉÍÓÚÜÑáéíóúüñÀ-ÿ]*|{_TOKEN_CORCHETE})"
_TOKEN_RESTO = rf"(?:[\w.\-'ÁÉÍÓÚÜÑáéíóúüñÀ-ÿ]+|{_TOKEN_CORCHETE})"

HDR_A_RE = re.compile(
    rf"^[\-\*\s]*\*\*({_TOKEN_INICIO}(?:\s+{_TOKEN_RESTO}){{1,12}})\*\*\s*\(([^)]{{0,400}})\)",
    re.MULTILINE,
)
HDR_B_RE = re.compile(
    rf"\*\*({_TOKEN_INICIO}(?:\s+{_TOKEN_RESTO}){{1,12}})\s*\(([^)]{{0,400}})\)\*\*"
)
HDR_CORTO_RE = re.compile(
    rf"^[\-\*]\s+\*\*([A-ZÁÉÍÓÚÜÑÀ-Ý][a-záéíóúüñà-ÿ][\w.\-'ÁÉÍÓÚÜÑáéíóúüñÀ-ÿ]*)\*\*\s*\(([^)]{{0,400}})\)",
    re.MULTILINE,
)

# Señales vitales o genealógicas en el paréntesis de una entrada de persona
SENAL_VITAL_RE = re.compile(
    r"\b\d{3,4}\b"
    r"|\b(?:n|f|b|d|m|c|ca|nac|def|mat|baut)\.\s*"
    r"|\b(?:born|died|bapt|nacido|nacida|fallecido|fallecida|vivo|viva|"
    r"living|deceased|unknown|desconocido|desconocida|hacia|origen|reside)\b"
    r"|\bP\d{3,}\b",
    re.IGNORECASE,
)

SENAL_PERSONA_CORTA_RE = re.compile(
    r"\bP\d{3,}\b|\b(?:n|b)\.\s*",
    re.IGNORECASE,
)

NOMBRE_CON_ANIO_RE = re.compile(r"\d{4}")
ETIQUETAS_NO_PERSONA = {
    "nota", "notas", "fuente", "fuentes", "resumen", "tabla", "ejemplo",
    "aviso", "privacidad", "hipotesis", "hipótesis", "pregunta", "preguntas",
}

CONECTORES_NOMBRE = {
    "de", "del", "la", "las", "los", "el", "y", "e", "i",
    "da", "do", "dos", "das", "di", "della", "delle", "dei",
    "of", "the", "le", "du", "van", "von", "der", "den",
    "d'", "dell'",
}

NOMBRES_PRINCIPALES = {"Arbol_Familiar", "Family_Tree"}


def _enmascarar_bloques_codigo(texto: str) -> str:
    """Sustituye bloques cercados por espacios del mismo tamaño para preservar offsets."""
    return _BLOQUE_CERCADO_RE.sub(lambda m: " " * len(m.group(0)), texto)


def _parece_nombre(nombre: str) -> bool:
    """Comprueba que las palabras del nombre sigan mayúsculas o partículas válidas."""
    sin_corchetes = re.sub(r"\[[^\]\n]*\]", " ", nombre)
    tokens = sin_corchetes.replace("-", " ").split()
    if not tokens:
        return True
    for token in tokens:
        t = token.strip(".'")
        if t and t[0].islower() and t.lower() not in CONECTORES_NOMBRE:
            return False
    return True


def _es_persona(nombre: str, parentesis: str) -> bool:
    """Filtro heurístico para distinguir personas de rótulos en negrita."""
    return (
        not NOMBRE_CON_ANIO_RE.search(nombre)
        and _parece_nombre(nombre)
        and bool(SENAL_VITAL_RE.search(parentesis))
    )


def encontrar_personas(texto: str) -> list[tuple[str, int]]:
    """Devuelve lista ordenada de ``(nombre, offset)`` para cada entrada de persona."""
    limpio = _enmascarar_bloques_codigo(texto)
    hallazgos: list[tuple[int, str]] = []
    for m in HDR_A_RE.finditer(limpio):
        if _es_persona(m.group(1), m.group(2)):
            hallazgos.append((m.start(), m.group(1).strip()))
    for m in HDR_B_RE.finditer(limpio):
        if _es_persona(m.group(1), m.group(2)) and not any(
            abs(m.start() - o) < 10 for o, _ in hallazgos
        ):
            hallazgos.append((m.start(), m.group(1).strip()))
    for m in HDR_CORTO_RE.finditer(limpio):
        nombre = m.group(1).strip()
        if (
            nombre.lower() not in ETIQUETAS_NO_PERSONA
            and SENAL_PERSONA_CORTA_RE.search(m.group(2))
            and not any(abs(m.start() - o) < 10 for o, _ in hallazgos)
        ):
            hallazgos.append((m.start(), nombre))

    hallazgos.sort()
    vistos: set[int] = set()
    resultado: list[tuple[str, int]] = []
    for offset, nombre in hallazgos:
        if offset in vistos:
            continue
        vistos.add(offset)
        resultado.append((nombre, offset))
    return resultado


def _generacion_en(generaciones: list[tuple[int, int]], offset: int) -> int | None:
    """Devuelve la generación del último encabezado anterior a ``offset``."""
    actual: int | None = None
    for pos, gen in generaciones:
        if pos <= offset:
            actual = gen
        else:
            break
    return actual


def construir_indice(
    dir_boveda: str,
) -> tuple[dict[str, list[dict[str, object]]], dict[str, str], list[str]]:
    """Construye ``(indice, manifiesto, archivos_en_disco)`` para la bóveda dada."""
    manifiesto = manifiesto_fragmentos.cargar_manifiesto_fragmentos(dir_boveda)
    indice: dict[str, list[dict[str, object]]] = defaultdict(list)

    rutas_set: set[str] = set()
    for patron in ("Arbol_Familiar*.md", "Family_Tree*.md"):
        rutas_set.update(glob.glob(os.path.join(dir_boveda, patron)))

    archivos_en_disco: list[str] = []
    for ruta in sorted(rutas_set):
        nombre_archivo = os.path.basename(ruta)
        archivos_en_disco.append(nombre_archivo)
        base = re.sub(r"\.md$", "", nombre_archivo)
        region = manifiesto_fragmentos.region_para(base, manifiesto)

        with open(ruta, encoding="utf-8") as fh:
            texto = fh.read()

        limpio = _enmascarar_bloques_codigo(texto)
        generaciones = [(m.start(), int(m.group(1))) for m in GEN_HDR_RE.finditer(limpio)]
        for nombre, offset in encontrar_personas(texto):
            indice[nombre].append(
                {
                    "archivo": nombre_archivo,
                    "generacion": _generacion_en(generaciones, offset),
                    "region": region,
                }
            )

    return indice, manifiesto, archivos_en_disco


def _aplanar(indice: dict[str, list[dict[str, object]]]) -> list[tuple[str, str, int | None, str]]:
    """Devuelve tuplas ordenadas ``(nombre, archivo, generacion, region)``."""
    filas: list[tuple[str, str, int | None, str]] = []
    for nombre, ubicaciones in indice.items():
        for loc in ubicaciones:
            filas.append(
                (
                    nombre,
                    str(loc["archivo"]),
                    loc["generacion"] if isinstance(loc["generacion"], int) else None,
                    str(loc["region"]),
                )
            )
    filas.sort(key=lambda r: (r[3] or "", r[1], r[2] if r[2] is not None else 999, r[0]))
    return filas


def _esta_declarado(base: str, declarados: set[str]) -> bool:
    """Devuelve True si ``base`` coincide por prefijo con alguna clave declarada."""
    return any(base == k or base.startswith(k + "_") for k in declarados)


def ejecutar_comprobacion(
    indice: dict[str, list[dict[str, object]]],
    manifiesto: dict[str, str],
    archivos_en_disco: list[str],
) -> int:
    """Ejecuta el modo ``--check`` e informa de duplicados o desajustes manifiesto/disco."""
    problemas = 0

    # 1. Personas que aparecen en más de un archivo de fragmento
    duplicados = {
        nombre: locs
        for nombre, locs in indice.items()
        if len({str(loc["archivo"]) for loc in locs}) > 1
    }
    print(f"[1] Personas en más de un archivo de fragmento: {len(duplicados)}")
    for nombre in sorted(duplicados)[:40]:
        archivos = ", ".join(sorted({str(loc["archivo"]) for loc in duplicados[nombre]}))
        print(f"    {nombre[:46]:<46} -> {archivos}")
    if len(duplicados) > 40:
        print(f"    ... y {len(duplicados) - 40} más")
    problemas += len(duplicados)

    # 2. Fragmentos en disco no declarados en el manifiesto
    declarados = set(manifiesto.keys())
    no_declarados = [
        f
        for f in archivos_en_disco
        if re.sub(r"\.md$", "", f) not in NOMBRES_PRINCIPALES
        and not _esta_declarado(re.sub(r"\.md$", "", f), declarados)
    ]
    print(f"\n[2] Fragmentos en disco NO declarados en el manifiesto: {len(no_declarados)}")
    for f in no_declarados:
        print(f"    {f}")
    problemas += len(no_declarados)

    # 3. Entradas del manifiesto sin archivo en disco
    bases_en_disco = {re.sub(r"\.md$", "", f) for f in archivos_en_disco}
    obsoletas = [k for k in declarados if k not in bases_en_disco]
    print(f"\n[3] Entradas del manifiesto sin archivo en disco (obsoletas): {len(obsoletas)}")
    for k in sorted(obsoletas):
        print(f"    {k}  (región: {manifiesto[k]})")
    problemas += len(obsoletas)

    print(
        f"\n=== localizador_arbol --check: {problemas} problema(s) estructural(es) "
        f"(duplicados entre fragmentos + desajustes manifiesto/disco) ==="
    )
    return 1 if problemas else 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Localizador de personas por archivo de fragmento del árbol familiar."
    )
    parser.add_argument(
        "--boveda",
        default=str(BOVEDA_POR_DEFECTO),
        help="Ruta al directorio de la bóveda (por defecto: boveda).",
    )
    parser.add_argument(
        "--por-archivo",
        action="store_true",
        help="Agrupa la salida por archivo de fragmento.",
    )
    parser.add_argument(
        "--por-region",
        action="store_true",
        help="Agrupa la salida por región del manifiesto.",
    )
    parser.add_argument(
        "--region",
        help="Filtra la salida por subcadena de región.",
    )
    parser.add_argument(
        "--csv",
        action="store_true",
        help="Emite CSV con columnas: nombre,archivo,generacion,region.",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Comprueba integridad (duplicados entre fragmentos y manifiesto/disco).",
    )
    args = parser.parse_args(argv)

    if not os.path.isdir(args.boveda):
        print(f"Error: no existe el directorio de bóveda '{args.boveda}'.", file=sys.stderr)
        return 1

    indice, manifiesto, archivos_en_disco = construir_indice(args.boveda)

    if args.check:
        return ejecutar_comprobacion(indice, manifiesto, archivos_en_disco)

    filas = _aplanar(indice)
    if args.region:
        filtro = args.region.lower()
        filas = [r for r in filas if r[3] and filtro in r[3].lower()]

    if args.csv:
        escritor = csv.writer(sys.stdout)
        escritor.writerow(["nombre", "archivo", "generacion", "region"])
        for nombre, archivo, gen, region in filas:
            escritor.writerow([nombre, archivo, gen if gen is not None else "", region])
        return 0

    if args.por_region or args.por_archivo:
        idx_clave = 3 if args.por_region else 1
        grupos: dict[str, list[tuple[str, str, int | None, str]]] = defaultdict(list)
        for fila in filas:
            grupos[str(fila[idx_clave])].append(fila)
        for clave in sorted(grupos):
            print(f"\n== {clave} ({len(grupos[clave])}) ==")
            for nombre, archivo, gen, region in grupos[clave]:
                etiqueta_gen = f"Gen {gen}" if gen is not None else "Gen ?"
                extra = archivo if args.por_region else region
                print(f"  {etiqueta_gen:<8} {nombre[:48]:<48} {extra}")
    else:
        for nombre, archivo, gen, region in filas:
            etiqueta_gen = f"Gen {gen}" if gen is not None else "Gen ?"
            print(f"  {etiqueta_gen:<8} {nombre[:48]:<48} {archivo}  [{region}]")

    print(
        f"\n{len(indice)} persona(s) distinta(s) en {len(archivos_en_disco)} archivo(s) de árbol; "
        f"{len(filas)} entrada(s) mostradas."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
