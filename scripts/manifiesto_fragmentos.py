#!/usr/bin/env python3
"""
Cargador del manifiesto de fragmentos para bóvedas genealógicas divididas.

Cuando ``Arbol_Familiar.md`` crece demasiado, las ramas suelen dividirse en
archivos por región o linaje (``Arbol_Familiar_<Region>.md``). Este módulo lee
una tabla Markdown OPCIONAL dentro de ``Arbol_Familiar.md`` (o ``Family_Tree.md``)
con columnas ``Archivo`` y ``Región`` (también admite ``File`` y ``Region``).

Ejemplo en ``boveda/Arbol_Familiar.md``::

    | Archivo | Región | Contenido |
    | --- | --- | --- |
    | [[Arbol_Familiar]] | Principal | Núcleo familiar inicial |
    | [[Arbol_Familiar_Cantabria]] | Cantabria | Rama cántabra |

Comportamiento:
- Si no existe ``Arbol_Familiar.md`` ni la tabla de manifiesto, devuelve ``{}``.
- ``region_para`` busca el prefijo más largo que coincida en el manifiesto y
  recurre a una etiqueta genérica cuando no hay coincidencia.
"""

from __future__ import annotations

import os
import re
import unicodedata

REGION_PRINCIPAL = "Arbol_Familiar (principal)"
OTRA_REGION = "Otra"
PREFIJO_ARBOL = "Arbol_Familiar"
PREFIJOS_ARBOL = ("Arbol_Familiar", "Family_Tree")

# Alias de compatibilidad con la versión original en inglés
MAIN_REGION = REGION_PRINCIPAL
OTHER_REGION = OTRA_REGION
TREE_PREFIX = PREFIJO_ARBOL

_SEPARADOR_RE = re.compile(r"^\s*\|?[\s:\-|]+\|?\s*$")
_MARCADOR_VACIO_RE = re.compile(r"^[\s\-—–_()/·.]+$")


def _normalizar_cabecera(texto: str) -> str:
    """Convierte una cabecera de tabla a minúsculas sin tildes."""
    descompuesto = unicodedata.normalize("NFKD", texto.strip().lower())
    return "".join(c for c in descompuesto if not unicodedata.combining(c))


def _celdas(linea: str) -> list[str]:
    """Divide una fila de tabla Markdown en celdas recortadas."""
    return [c.strip() for c in linea.strip().strip("|").split("|")]


def _es_marcador_pendiente(texto: str) -> bool:
    """Devuelve True si la celda es un marcador vacío o pendiente de completar."""
    limpio = texto.strip()
    if not limpio:
        return True
    upper = limpio.upper()
    if "[COMPLETAR]" in upper or "<" in limpio or ">" in limpio:
        return True
    if _MARCADOR_VACIO_RE.match(limpio):
        return True
    if limpio.startswith("_(") or limpio.startswith("("):
        return True
    if upper in {"N/A", "NINGUNO", "NINGUNA", "PENDIENTE", "NONE"}:
        return True
    return False


def _normalizar_archivo(celda: str) -> str:
    """Reduce la celda de la columna Archivo a un nombre base sin extensión.

    Admite ``[[Arbol_Familiar_X]]``, ``[[Arbol_Familiar_X|Alias]]``,
    ``Arbol_Familiar_X.md``, nombres entre acentos graves y enlaces Markdown
    ``[etiqueta](ruta)``.
    """
    s = celda.strip()
    if _es_marcador_pendiente(s):
        return ""

    # Enlace Markdown [texto](destino): prioriza el destino si apunta a .md
    m = re.match(r"^\[([^\]]+)\]\(([^)]*)\)$", s)
    if m:
        etiqueta, destino = m.group(1).strip(), m.group(2).strip()
        destino = destino.split("#", 1)[0].strip()
        s = destino if destino.endswith(".md") else etiqueta

    s = s.strip("`").strip()
    # Wikienlace [[destino|alias]] -> destino
    if "[[" in s and "]]" in s:
        s = s.replace("[[", "").replace("]]", "")
        if "|" in s:
            s = s.split("|", 1)[0]

    s = re.sub(r"\.md\b", "", s, flags=re.IGNORECASE)
    s = s.rsplit("/", 1)[-1].strip()

    if _es_marcador_pendiente(s):
        return ""
    return s


def _ruta_arbol_principal(dir_boveda: str) -> str | None:
    """Localiza ``Arbol_Familiar.md`` o ``Family_Tree.md`` dentro de la bóveda."""
    for nombre in ("Arbol_Familiar.md", "Family_Tree.md"):
        candidato = os.path.join(dir_boveda, nombre)
        if os.path.isfile(candidato):
            return candidato
    return None


def cargar_manifiesto_fragmentos(dir_boveda: str) -> dict[str, str]:
    """Analiza ``<boveda>/Arbol_Familiar.md`` buscando la tabla Archivo/Región.

    Devuelve ``{nombre_base_fragmento: region}`` o ``{}`` si no existe tabla.
    """
    ruta = _ruta_arbol_principal(dir_boveda)
    if ruta is None:
        return {}

    with open(ruta, encoding="utf-8") as fh:
        lineas = fh.readlines()

    manifiesto: dict[str, str] = {}
    i = 0
    while i < len(lineas):
        linea = lineas[i]
        if "|" in linea:
            cabeceras = [_normalizar_cabecera(c) for c in _celdas(linea)]
            idx_archivo = None
            idx_region = None
            for idx, col in enumerate(cabeceras):
                if col in ("archivo", "file") and idx_archivo is None:
                    idx_archivo = idx
                elif col == "region" and idx_region is None:
                    idx_region = idx

            if idx_archivo is not None and idx_region is not None:
                i += 1
                if i < len(lineas) and _SEPARADOR_RE.match(lineas[i]):
                    i += 1
                while i < len(lineas) and lineas[i].lstrip().startswith("|"):
                    celdas = _celdas(lineas[i])
                    if len(celdas) > max(idx_archivo, idx_region):
                        archivo = _normalizar_archivo(celdas[idx_archivo])
                        region = celdas[idx_region].strip()
                        if archivo and region and not _es_marcador_pendiente(region):
                            manifiesto[archivo] = region
                    i += 1
                break
        i += 1
    return manifiesto


def region_para(nombre_base: str, manifiesto: dict[str, str]) -> str:
    """Clasifica el nombre base de un fragmento en una región del manifiesto.

    Usa la coincidencia de prefijo más larga; en caso contrario devuelve una
    etiqueta genérica.
    """
    nombre_base = nombre_base.strip()
    mejor_clave: str | None = None
    for clave in manifiesto:
        if nombre_base == clave or nombre_base.startswith(clave + "_"):
            if mejor_clave is None or len(clave) > len(mejor_clave):
                mejor_clave = clave
    if mejor_clave is not None:
        return manifiesto[mejor_clave]
    if any(nombre_base.startswith(prefijo) for prefijo in PREFIJOS_ARBOL):
        return REGION_PRINCIPAL
    return OTRA_REGION


# Alias en inglés por compatibilidad
load_shard_manifest = cargar_manifiesto_fragmentos
region_for = region_para
