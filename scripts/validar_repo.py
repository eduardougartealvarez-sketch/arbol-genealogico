#!/usr/bin/env python3
"""
validar_repo.py — Validador integral del repositorio genealógico.

Adapta a Python 3 (stdlib + PyYAML) las comprobaciones de ``validate-repo``,
``validate-genealogy-vault.rb`` y ``privacy-audit-repo``:

  1. YAML y esquema (``datos/arbol.yaml`` y ``datos/schema.json``, IDs, enums,
     integridad referencial y existencia de ``ficha_boveda``).
  2. Sincronización de vistas generadas (``datos/arbol.json``, ``datos/arbol.ged``,
     ``visualizacion/datos_arbol.js``) usando la misma lógica de ``generar_vistas.py --check``.
  3. Bóveda (``boveda/``): 9 archivos núcleo, frontmatter YAML válido, claves
     obligatorias de persona y rechazo de la clave heredada ``confidence:``.
  4. Auditoría de privacidad (opcional / denylist): solo aplica bloqueo de
     fechas si ``meta.privacidad_personas_vivas`` es ``true``; si es ``false``,
     únicamente escanea contra ``.private/denylist.txt`` cuando existe.
  5. Prompts y tarjetas de revisión: orden de secciones, 7 campos obligatorios y
     emparejamiento 1:1 con las 5 secciones exigidas en ``tarjetas_revision/``.
  6. Enlaces Markdown internos: verifica que los enlaces relativos apunten a
     archivos existentes (excluyendo bloques de código y marcadores de plantilla).
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import subprocess
import sys
import urllib.parse
from pathlib import Path
from typing import Any

import yaml

DIR_SCRIPT = Path(__file__).resolve().parent
if str(DIR_SCRIPT) not in sys.path:
    sys.path.insert(0, str(DIR_SCRIPT))

import generar_vistas  # noqa: E402

RAIZ_POR_DEFECTO = DIR_SCRIPT.parent

CLAVES_RAIZ_YAML = (
    "meta",
    "personas",
    "familias",
    "fuentes",
    "discrepancias",
    "preguntas_abiertas",
)

ID_PERSONA_RE = re.compile(r"^P[0-9]{3,}$")
ID_FAMILIA_RE = re.compile(r"^FAM[0-9]{3,}$")
ID_FUENTE_RE = re.compile(r"^F[0-9]{3,}$")
ID_PREGUNTA_RE = re.compile(r"^Q[0-9]{3,}$")

ESTADOS_VITALES_VALIDOS = {"living", "deceased", "unknown"}
NIVELES_EVIDENCIA_VALIDOS = {"strong_signal", "moderate_signal", "speculative"}
ESTADOS_PERFIL_VALIDOS = {"complete", "partial", "stub"}
SEXOS_VALIDOS = {"M", "F", "U", "[COMPLETAR]"}
NIVELES_FUENTE_VALIDOS = {1, 2, 3}

ARCHIVOS_NUCLEO_BOVEDA = (
    "_Indice.md",
    "Arbol_Familiar.md",
    "Registro_Investigacion.md",
    "Preguntas_Abiertas.md",
    "Inventario_Datos.md",
    "Linea_Temporal.md",
    "Red_Testigos.md",
    "Personas_Sin_Resolver.md",
    "Estrategia_Investigacion.md",
)

CLAVES_FRONTMATTER_COMUNES = ("type", "created", "tags")
CLAVES_FRONTMATTER_PERSONA = (
    "id",
    "type",
    "name",
    "born",
    "died",
    "life_status",
    "family",
    "evidence_tier",
    "profile_status",
    "sources",
    "created",
    "tags",
)

CAMPOS_PROMPT_OBLIGATORIOS = (
    "Objetivo",
    "Métrica",
    "Dirección",
    "Verificación",
    "Salvaguarda",
    "Iteraciones",
    "Protocolo",
)

ENCABEZADOS_TARJETA_REVISION = (
    "## Buen resultado",
    "## Señales de alerta",
    "## Verificar manualmente",
    "## Rechazar el resultado cuando",
    "## Siguiente prompt",
)

# Patrones de privacidad para personas vivas o de estado vital desconocido
FECHA_ISO_RE = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")
FECHA_BARRAS_RE = re.compile(r"\b\d{1,2}/\d{1,2}/\d{4}\b")
FECHA_TEXTO_DMY_RE = re.compile(
    r"\b\d{1,2}\s+(?:de\s+)?"
    r"(?:ene|feb|mar|abr|may|jun|jul|ago|sep|sept|oct|nov|dic|jan|apr|aug|dec)"
    r"[a-z]*\.?\s+(?:de\s+)?\d{4}\b",
    re.IGNORECASE,
)
FECHA_TEXTO_MDY_RE = re.compile(
    r"\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dic|dec)"
    r"[a-z]*\.?\s+\d{1,2},\s+\d{4}\b",
    re.IGNORECASE,
)
EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
TELEFONO_RE = re.compile(
    r"(?<!\w)(?:"
    r"\+\d{1,3}[\s.-]?(?:\(\d{1,4}\)[\s.-]?)?\d{2,4}(?:[\s.-]?\d{2,4}){2,3}"
    r"|\(\d{2,4}\)[\s.-]?\d{3,4}[\s.-]\d{3,4}"
    r"|\d{3}[\s.-]\d{3}[\s.-]\d{3,4}"
    r"|(?:6|7|8|9)\d{2}[\s.-]\d{2}[\s.-]\d{2}[\s.-]\d{2}"
    r")(?!\w)"
)

BLOQUE_CERCADO_RE = re.compile(
    r"^(?P<fence>`{3,}|~{3,})[^\n]*\n.*?^(?P=fence)[ \t]*$",
    re.MULTILINE | re.DOTALL,
)
CODIGO_EN_LINEA_RE = re.compile(r"`[^`\n]+`")
ENLACE_MD_RE = re.compile(r"\[[^\]\n]+\]\(([^)\n]+)\)")
CLAVE_CONFIDENCE_RE = re.compile(r"^\s*confidence\s*:", re.MULTILINE)

DIRECTORIOS_IGNORADOS = {
    ".git",
    ".private",
    "__pycache__",
    "node_modules",
    ".obsidian",
    "auditorias-privacidad",
}


def _rel(ruta: Path, raiz: Path) -> str:
    try:
        return ruta.relative_to(raiz).as_posix()
    except ValueError:
        return ruta.as_posix()


def _es_entero_estricto(valor: Any) -> bool:
    return isinstance(valor, int) and not isinstance(valor, bool)


def _extraer_frontmatter_y_cuerpo(
    ruta: Path, raiz: Path, errores: list[str]
) -> tuple[dict[str, Any] | None, str, str]:
    """Separa frontmatter YAML y cuerpo Markdown. Devuelve ``(datos, yaml_bruto, cuerpo)``."""
    texto = ruta.read_text(encoding="utf-8")
    if not texto.startswith("---\n") and not texto.startswith("---\r\n"):
        errores.append(f"{_rel(ruta, raiz)}: falta el frontmatter YAML inicial ('---')")
        return None, "", texto

    partes = re.split(r"^---\s*$", texto, maxsplit=2, flags=re.MULTILINE)
    if len(partes) < 3:
        errores.append(f"{_rel(ruta, raiz)}: frontmatter YAML sin cierre ('---')")
        return None, "", texto

    yaml_bruto = partes[1]
    cuerpo = partes[2]
    try:
        datos = yaml.safe_load(yaml_bruto)
    except yaml.YAMLError as exc:
        errores.append(f"{_rel(ruta, raiz)}: frontmatter YAML inválido: {exc}")
        return None, yaml_bruto, cuerpo

    if datos is None:
        datos = {}
    if not isinstance(datos, dict):
        errores.append(f"{_rel(ruta, raiz)}: el frontmatter YAML debe ser un mapeo clave-valor")
        return None, yaml_bruto, cuerpo

    return datos, yaml_bruto, cuerpo


def _detectar_patrones_privados(valor: Any) -> list[str]:
    """Devuelve descripciones de patrones sensibles detectados en un valor o texto."""
    hallazgos: list[str] = []
    if isinstance(valor, (dt.date, dt.datetime)):
        return ["fecha exacta (objeto Date en YAML)"]
    if valor is None:
        return hallazgos

    texto = str(valor)
    if FECHA_ISO_RE.search(texto):
        hallazgos.append("fecha exacta formato YYYY-MM-DD")
    if FECHA_BARRAS_RE.search(texto):
        hallazgos.append("fecha exacta formato DD/MM/YYYY")
    if FECHA_TEXTO_DMY_RE.search(texto) or FECHA_TEXTO_MDY_RE.search(texto):
        hallazgos.append("fecha exacta con día, mes y año")
    if EMAIL_RE.search(texto):
        hallazgos.append("dirección de correo electrónico")
    if TELEFONO_RE.search(texto):
        hallazgos.append("patrón de número de teléfono")
    return hallazgos


def _huella_termino(termino: str) -> str:
    digest = hashlib.sha256(termino.encode("utf-8")).hexdigest()[:12]
    return f"sha256:{digest} len:{len(termino)}"


# ---------------------------------------------------------------------------
# 1. YAML y esquema
# ---------------------------------------------------------------------------
def comprobar_yaml_y_esquema(raiz: Path) -> tuple[list[str], dict[str, Any] | None]:
    errores: list[str] = []
    ruta_yaml = raiz / "datos" / "arbol.yaml"
    ruta_schema = raiz / "datos" / "schema.json"

    if not ruta_schema.is_file():
        errores.append("datos/schema.json: archivo faltante")
    else:
        try:
            esquema = json.loads(ruta_schema.read_text(encoding="utf-8"))
            if not isinstance(esquema, dict):
                errores.append("datos/schema.json: debe contener un objeto JSON")
        except json.JSONDecodeError as exc:
            errores.append(f"datos/schema.json: JSON inválido: {exc}")

    if not ruta_yaml.is_file():
        errores.append("datos/arbol.yaml: archivo faltante")
        return errores, None

    try:
        datos = yaml.safe_load(ruta_yaml.read_text(encoding="utf-8"))
    except yaml.YAMLError as exc:
        errores.append(f"datos/arbol.yaml: YAML inválido: {exc}")
        return errores, None

    if not isinstance(datos, dict):
        errores.append("datos/arbol.yaml: el documento raíz debe ser un mapeo YAML")
        return errores, None

    for clave in CLAVES_RAIZ_YAML:
        if clave not in datos:
            errores.append(f"datos/arbol.yaml: falta la clave de nivel superior '{clave}'")

    meta = datos.get("meta")
    if not isinstance(meta, dict):
        errores.append("datos/arbol.yaml: 'meta' debe ser un objeto")
        meta = {}

    personas = datos.get("personas")
    if not isinstance(personas, list):
        errores.append("datos/arbol.yaml: 'personas' debe ser una lista")
        personas = []

    familias = datos.get("familias")
    if not isinstance(familias, list):
        errores.append("datos/arbol.yaml: 'familias' debe ser una lista")
        familias = []

    fuentes = datos.get("fuentes")
    if not isinstance(fuentes, list):
        errores.append("datos/arbol.yaml: 'fuentes' debe ser una lista")
        fuentes = []

    discrepancias = datos.get("discrepancias")
    if discrepancias is not None and not isinstance(discrepancias, list):
        errores.append("datos/arbol.yaml: 'discrepancias' debe ser una lista")
        discrepancias = []

    preguntas = datos.get("preguntas_abiertas")
    if not isinstance(preguntas, list):
        errores.append("datos/arbol.yaml: 'preguntas_abiertas' debe ser una lista")
        preguntas = []

    # Validar fuentes
    ids_fuentes: set[str] = set()
    for idx, fuente in enumerate(fuentes):
        if not isinstance(fuente, dict):
            errores.append(f"datos/arbol.yaml: fuentes[{idx}] debe ser un objeto")
            continue
        fid = fuente.get("id")
        if not isinstance(fid, str) or not ID_FUENTE_RE.match(fid):
            errores.append(f"datos/arbol.yaml: fuentes[{idx}].id '{fid}' no cumple ^F[0-9]{{3,}}$")
        elif fid in ids_fuentes:
            errores.append(f"datos/arbol.yaml: ID de fuente duplicado '{fid}'")
        else:
            ids_fuentes.add(fid)

        nivel = fuente.get("nivel")
        if not _es_entero_estricto(nivel) or nivel not in NIVELES_FUENTE_VALIDOS:
            errores.append(
                f"datos/arbol.yaml: fuentes[{idx}] ({fid}): 'nivel' debe ser 1, 2 o 3 (actual: {nivel!r})"
            )

    # Validar personas
    ids_personas: set[str] = set()
    for idx, persona in enumerate(personas):
        if not isinstance(persona, dict):
            errores.append(f"datos/arbol.yaml: personas[{idx}] debe ser un objeto")
            continue
        pid = persona.get("id")
        if not isinstance(pid, str) or not ID_PERSONA_RE.match(pid):
            errores.append(f"datos/arbol.yaml: personas[{idx}].id '{pid}' no cumple ^P[0-9]{{3,}}$")
        elif pid in ids_personas:
            errores.append(f"datos/arbol.yaml: ID de persona duplicado '{pid}'")
        else:
            ids_personas.add(pid)

        etiqueta = f"personas[{idx}] ({pid})"

        sexo = persona.get("sexo")
        if sexo not in SEXOS_VALIDOS:
            errores.append(
                f"datos/arbol.yaml: {etiqueta}: 'sexo' inválido ({sexo!r}); permitidos: {sorted(SEXOS_VALIDOS)}"
            )

        estado_vital = persona.get("estado_vital")
        if estado_vital not in ESTADOS_VITALES_VALIDOS:
            errores.append(
                f"datos/arbol.yaml: {etiqueta}: 'estado_vital' inválido ({estado_vital!r})"
            )

        nivel_ev = persona.get("nivel_evidencia")
        if nivel_ev not in NIVELES_EVIDENCIA_VALIDOS:
            errores.append(
                f"datos/arbol.yaml: {etiqueta}: 'nivel_evidencia' inválido ({nivel_ev!r})"
            )

        estado_perf = persona.get("estado_perfil")
        if estado_perf not in ESTADOS_PERFIL_VALIDOS:
            errores.append(
                f"datos/arbol.yaml: {etiqueta}: 'estado_perfil' inválido ({estado_perf!r})"
            )

        if "generacion" in persona and not _es_entero_estricto(persona["generacion"]):
            errores.append(f"datos/arbol.yaml: {etiqueta}: 'generacion' debe ser un número entero")

        # Referencias de fuentes
        pfuentes = persona.get("fuentes")
        if not isinstance(pfuentes, list):
            errores.append(f"datos/arbol.yaml: {etiqueta}: 'fuentes' debe ser una lista")
        else:
            for sfid in pfuentes:
                if sfid not in ids_fuentes:
                    errores.append(
                        f"datos/arbol.yaml: {etiqueta}: fuente inexistente '{sfid}'"
                    )

        # Existencia de ficha_boveda
        ficha = persona.get("ficha_boveda")
        if not isinstance(ficha, str) or not ficha.strip():
            errores.append(f"datos/arbol.yaml: {etiqueta}: falta 'ficha_boveda'")
        else:
            ruta_ficha = raiz / ficha
            if not ruta_ficha.is_file():
                errores.append(
                    f"datos/arbol.yaml: {etiqueta}: ficha_boveda no existe en disco ('{ficha}')"
                )

    # Validar meta.persona_raiz
    persona_raiz = meta.get("persona_raiz")
    if not isinstance(persona_raiz, str) or persona_raiz not in ids_personas:
        errores.append(
            f"datos/arbol.yaml: meta.persona_raiz '{persona_raiz}' no referencia una persona válida"
        )

    # Validar familias
    ids_familias: set[str] = set()
    for idx, fam in enumerate(familias):
        if not isinstance(fam, dict):
            errores.append(f"datos/arbol.yaml: familias[{idx}] debe ser un objeto")
            continue
        fid = fam.get("id")
        if not isinstance(fid, str) or not ID_FAMILIA_RE.match(fid):
            errores.append(f"datos/arbol.yaml: familias[{idx}].id '{fid}' no cumple ^FAM[0-9]{{3,}}$")
        elif fid in ids_familias:
            errores.append(f"datos/arbol.yaml: ID de familia duplicado '{fid}'")
        else:
            ids_familias.add(fid)

        etiqueta = f"familias[{idx}] ({fid})"

        nivel_ev = fam.get("nivel_evidencia")
        if nivel_ev is not None and nivel_ev not in NIVELES_EVIDENCIA_VALIDOS:
            errores.append(
                f"datos/arbol.yaml: {etiqueta}: 'nivel_evidencia' inválido ({nivel_ev!r})"
            )

        progenitores = fam.get("progenitores")
        hijos = fam.get("hijos")
        if not isinstance(progenitores, list):
            errores.append(f"datos/arbol.yaml: {etiqueta}: 'progenitores' debe ser una lista")
            progenitores = []
        if not isinstance(hijos, list):
            errores.append(f"datos/arbol.yaml: {etiqueta}: 'hijos' debe ser una lista")
            hijos = []

        for pid in progenitores:
            if pid not in ids_personas:
                errores.append(f"datos/arbol.yaml: {etiqueta}: progenitor inexistente '{pid}'")
        for pid in hijos:
            if pid not in ids_personas:
                errores.append(f"datos/arbol.yaml: {etiqueta}: hijo/a inexistente '{pid}'")

        solapados = set(progenitores) & set(hijos)
        if solapados:
            errores.append(
                f"datos/arbol.yaml: {etiqueta}: persona(s) figuran como progenitor e hijo a la vez: {sorted(solapados)}"
            )

        ffuentes = fam.get("fuentes")
        if not isinstance(ffuentes, list):
            errores.append(f"datos/arbol.yaml: {etiqueta}: 'fuentes' debe ser una lista")
        else:
            for sfid in ffuentes:
                if sfid not in ids_fuentes:
                    errores.append(f"datos/arbol.yaml: {etiqueta}: fuente inexistente '{sfid}'")

    # Validar preguntas abiertas
    ids_preguntas: set[str] = set()
    for idx, preg in enumerate(preguntas):
        if not isinstance(preg, dict):
            errores.append(f"datos/arbol.yaml: preguntas_abiertas[{idx}] debe ser un objeto")
            continue
        qid = preg.get("id")
        if not isinstance(qid, str) or not ID_PREGUNTA_RE.match(qid):
            errores.append(
                f"datos/arbol.yaml: preguntas_abiertas[{idx}].id '{qid}' no cumple ^Q[0-9]{{3,}}$"
            )
        elif qid in ids_preguntas:
            errores.append(f"datos/arbol.yaml: ID de pregunta duplicado '{qid}'")
        else:
            ids_preguntas.add(qid)

        pids = preg.get("persona_ids")
        if not isinstance(pids, list):
            errores.append(
                f"datos/arbol.yaml: preguntas_abiertas[{idx}] ({qid}): 'persona_ids' debe ser una lista"
            )
        else:
            for pid in pids:
                if pid not in ids_personas:
                    errores.append(
                        f"datos/arbol.yaml: preguntas_abiertas[{idx}] ({qid}): persona_id inexistente '{pid}'"
                    )

    # Validar referencias opcionales en discrepancias
    for idx, disc in enumerate(discrepancias or []):
        if not isinstance(disc, dict):
            errores.append(f"datos/arbol.yaml: discrepancias[{idx}] debe ser un objeto")
            continue
        for pid in disc.get("persona_ids") or []:
            if pid not in ids_personas:
                errores.append(f"datos/arbol.yaml: discrepancias[{idx}]: persona_id inexistente '{pid}'")
        if disc.get("persona_id") and disc["persona_id"] not in ids_personas:
            errores.append(
                f"datos/arbol.yaml: discrepancias[{idx}]: persona_id inexistente '{disc['persona_id']}'"
            )
        for sfid in disc.get("fuentes") or []:
            if sfid not in ids_fuentes:
                errores.append(f"datos/arbol.yaml: discrepancias[{idx}]: fuente inexistente '{sfid}'")

    return errores, datos


# ---------------------------------------------------------------------------
# 2. Sincronización de vistas generadas
# ---------------------------------------------------------------------------
def comprobar_vistas_generadas(raiz: Path) -> list[str]:
    try:
        return generar_vistas.comprobar_vistas(raiz)
    except Exception as exc:
        return [f"No se pudieron comprobar las vistas generadas: {exc}"]


# ---------------------------------------------------------------------------
# 3. Bóveda (boveda/)
# ---------------------------------------------------------------------------
def comprobar_boveda(raiz: Path) -> list[str]:
    errores: list[str] = []
    dir_boveda = raiz / "boveda"
    if not dir_boveda.is_dir():
        return ["boveda/: directorio faltante"]

    # 9 archivos núcleo
    entradas_raiz = {p.name for p in dir_boveda.iterdir()}
    for archivo in ARCHIVOS_NUCLEO_BOVEDA:
        if not (dir_boveda / archivo).is_file():
            errores.append(f"boveda/{archivo}: archivo núcleo faltante")
        minuscula = archivo.lower()
        if minuscula != archivo and minuscula in entradas_raiz:
            errores.append(
                f"boveda/{minuscula}: duplicado en minúsculas del archivo núcleo {archivo}"
            )

    dir_plantillas = dir_boveda / "plantillas"
    dir_personas = dir_boveda / "personas"

    for ruta in sorted(dir_boveda.rglob("*.md")):
        # Rechazo de clave heredada confidence: en cualquier archivo de la bóveda
        texto = ruta.read_text(encoding="utf-8")
        if texto.startswith("---\n") or texto.startswith("---\r\n"):
            partes = re.split(r"^---\s*$", texto, maxsplit=2, flags=re.MULTILINE)
            if len(partes) >= 2 and CLAVE_CONFIDENCE_RE.search(partes[1]):
                errores.append(
                    f"{_rel(ruta, raiz)}: clave heredada 'confidence:' prohibida (usar evidence_tier y profile_status)"
                )

        # Omitir validación estricta de frontmatter para plantillas
        if dir_plantillas in ruta.parents:
            continue

        datos, _, _ = _extraer_frontmatter_y_cuerpo(ruta, raiz, errores)
        if datos is None:
            continue

        if "confidence" in datos:
            errores.append(
                f"{_rel(ruta, raiz)}: clave heredada 'confidence' prohibida en frontmatter"
            )

        for clave in CLAVES_FRONTMATTER_COMUNES:
            if clave not in datos:
                errores.append(f"{_rel(ruta, raiz)}: falta la clave de frontmatter '{clave}'")

        # Reglas específicas para fichas de personas
        if ruta.parent == dir_personas:
            for clave in CLAVES_FRONTMATTER_PERSONA:
                if clave not in datos:
                    errores.append(
                        f"{_rel(ruta, raiz)}: ficha de persona sin clave obligatoria '{clave}'"
                    )
            if datos.get("type") != "person":
                errores.append(
                    f"{_rel(ruta, raiz)}: la ficha de persona debe tener type: person"
                )
            if datos.get("life_status") not in ESTADOS_VITALES_VALIDOS:
                errores.append(
                    f"{_rel(ruta, raiz)}: 'life_status' inválido ({datos.get('life_status')!r})"
                )
            if datos.get("evidence_tier") not in NIVELES_EVIDENCIA_VALIDOS:
                errores.append(
                    f"{_rel(ruta, raiz)}: 'evidence_tier' inválido ({datos.get('evidence_tier')!r})"
                )
            if datos.get("profile_status") not in ESTADOS_PERFIL_VALIDOS:
                errores.append(
                    f"{_rel(ruta, raiz)}: 'profile_status' inválido ({datos.get('profile_status')!r})"
                )

    return errores


# ---------------------------------------------------------------------------
# 4. Auditoría de privacidad (opcional / denylist)
# ---------------------------------------------------------------------------
def _archivos_texto_repo(raiz: Path) -> list[Path]:
    """Obtiene los archivos de texto rastreados por git o, si no hay git, los del árbol."""
    if (raiz / ".git").exists():
        proc = subprocess.run(
            ["git", "-C", str(raiz), "ls-files"],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode == 0:
            rutas: list[Path] = []
            for linea in proc.stdout.splitlines():
                rel = linea.strip()
                if not rel:
                    continue
                ruta = raiz / rel
                if ruta.is_file() and _es_texto(ruta):
                    rutas.append(ruta)
            return rutas

    rutas = []
    for actual, dirs, archivos in os.walk(raiz):
        dirs[:] = sorted(d for d in dirs if d not in DIRECTORIOS_IGNORADOS)
        for nombre in sorted(archivos):
            ruta = Path(actual) / nombre
            if _es_texto(ruta):
                rutas.append(ruta)
    return rutas


def _es_texto(ruta: Path) -> bool:
    try:
        muestra = ruta.read_bytes()[:1024]
    except OSError:
        return False
    return b"\x00" not in muestra


def comprobar_privacidad(raiz: Path, datos_yaml: dict[str, Any] | None) -> list[str]:
    errores: list[str] = []
    meta = datos_yaml.get("meta") if isinstance(datos_yaml, dict) and isinstance(datos_yaml.get("meta"), dict) else {}
    privacidad_activa = bool(meta.get("privacidad_personas_vivas", True))

    # 4a. Revisión de personas vivas / estado desconocido en datos/arbol.yaml
    if privacidad_activa and isinstance(datos_yaml, dict):
        personas = datos_yaml.get("personas")
        if isinstance(personas, list):
            for idx, persona in enumerate(personas):
                if not isinstance(persona, dict):
                    continue
                estado = str(persona.get("estado_vital") or "").strip().lower()
                if estado not in ("living", "unknown"):
                    continue
                pid = persona.get("id", f"idx:{idx}")
                nac = persona.get("nacimiento") if isinstance(persona.get("nacimiento"), dict) else {}
                defn = persona.get("defuncion") if isinstance(persona.get("defuncion"), dict) else {}

                campos_a_revisar = {
                    "nacimiento.fecha": nac.get("fecha"),
                    "nacimiento.lugar": nac.get("lugar"),
                    "defuncion.fecha": defn.get("fecha"),
                    "defuncion.lugar": defn.get("lugar"),
                    "origen": persona.get("origen"),
                    "residencia_actual": persona.get("residencia_actual"),
                    "ocupacion": persona.get("ocupacion"),
                    "notas": persona.get("notas"),
                }
                for campo, valor in campos_a_revisar.items():
                    for motivo in _detectar_patrones_privados(valor):
                        errores.append(
                            f"datos/arbol.yaml: persona {pid} ({estado}) expone {motivo} en '{campo}'"
                        )

    # 4b. Revisión de personas vivas / estado desconocido en boveda/personas/*.md
    dir_personas = raiz / "boveda" / "personas"
    if privacidad_activa and dir_personas.is_dir():
        for ruta in sorted(dir_personas.glob("*.md")):
            errores_fm: list[str] = []
            datos_fm, _, cuerpo = _extraer_frontmatter_y_cuerpo(ruta, raiz, errores_fm)
            if datos_fm is None:
                continue
            estado = str(datos_fm.get("life_status") or "").strip().lower()
            if estado not in ("living", "unknown"):
                continue

            for campo in ("born", "died"):
                for motivo in _detectar_patrones_privados(datos_fm.get(campo)):
                    errores.append(
                        f"{_rel(ruta, raiz)}: persona ({estado}) expone {motivo} en frontmatter '{campo}'"
                    )

            for motivo in _detectar_patrones_privados(cuerpo):
                errores.append(
                    f"{_rel(ruta, raiz)}: persona ({estado}) expone {motivo} en el cuerpo Markdown"
                )

    # 4c. Lista opcional de términos bloqueados (.private/denylist.txt)
    for nombre_denylist in (".private/denylist.txt", ".private/anonymization-denylist.txt"):
        ruta_denylist = raiz / nombre_denylist
        if not ruta_denylist.is_file():
            continue
        terminos = [
            linea.strip()
            for linea in ruta_denylist.read_text(encoding="utf-8").splitlines()
            if linea.strip() and not linea.strip().startswith("#")
        ]
        if not terminos:
            continue

        for ruta_archivo in _archivos_texto_repo(raiz):
            if ruta_archivo.name == "LICENSE":
                continue
            try:
                contenido = ruta_archivo.read_text(encoding="utf-8", errors="replace")
            except OSError:
                continue
            for termino in terminos:
                if termino in contenido:
                    errores.append(
                        f"{_rel(ruta_archivo, raiz)}: contiene término bloqueado de {nombre_denylist} "
                        f"({_huella_termino(termino)})"
                    )

    return errores


# ---------------------------------------------------------------------------
# 5. Prompts y tarjetas de revisión
# ---------------------------------------------------------------------------
def comprobar_prompts_y_tarjetas(raiz: Path) -> list[str]:
    errores: list[str] = []
    dir_prompts = raiz / "prompts"
    dir_tarjetas = raiz / "tarjetas_revision"

    if not dir_prompts.is_dir():
        return ["prompts/: directorio faltante"]

    prompts = sorted(dir_prompts.glob("0*.md"))
    if not prompts:
        errores.append("prompts/: no se encontraron prompts numerados (prompts/0*.md)")

    nombres_prompts = {p.name for p in prompts}

    for ruta in prompts:
        texto = ruta.read_text(encoding="utf-8")
        rel = _rel(ruta, raiz)

        pos_datos = texto.find("## Datos a completar")
        pos_config = texto.find("## Configuración Autoresearch")
        if pos_datos == -1:
            errores.append(f"{rel}: falta el encabezado '## Datos a completar'")
        if pos_config == -1:
            errores.append(f"{rel}: falta el encabezado '## Configuración Autoresearch'")
        if pos_datos != -1 and pos_config != -1 and pos_datos > pos_config:
            errores.append(
                f"{rel}: '## Datos a completar' debe aparecer ANTES de '## Configuración Autoresearch'"
            )

        for campo in CAMPOS_PROMPT_OBLIGATORIOS:
            patron = re.compile(rf"^\*\*{re.escape(campo)}(?::\*\*|\*\*\s*:)", re.MULTILINE)
            if not patron.search(texto):
                errores.append(f"{rel}: falta el campo obligatorio '**{campo}**'")

        ruta_tarjeta = dir_tarjetas / ruta.name
        if not ruta_tarjeta.is_file():
            errores.append(
                f"tarjetas_revision/{ruta.name}: falta la tarjeta de revisión correspondiente a {rel}"
            )

    if not dir_tarjetas.is_dir():
        errores.append("tarjetas_revision/: directorio faltante")
    else:
        tarjetas = sorted(dir_tarjetas.glob("0*.md"))
        for tarjeta in tarjetas:
            if tarjeta.name not in nombres_prompts:
                errores.append(
                    f"{_rel(tarjeta, raiz)}: tarjeta huérfana sin prompt correspondiente en prompts/"
                )
            texto_t = tarjeta.read_text(encoding="utf-8")
            for encabezado in ENCABEZADOS_TARJETA_REVISION:
                if encabezado not in texto_t:
                    errores.append(
                        f"{_rel(tarjeta, raiz)}: falta el encabezado obligatorio '{encabezado}'"
                    )

    return errores


# ---------------------------------------------------------------------------
# 6. Enlaces Markdown internos
# ---------------------------------------------------------------------------
def comprobar_enlaces_markdown(raiz: Path) -> list[str]:
    errores: list[str] = []
    dir_plantillas = raiz / "boveda" / "plantillas"

    for actual, dirs, archivos in os.walk(raiz):
        dirs[:] = sorted(d for d in dirs if d not in DIRECTORIOS_IGNORADOS)
        for nombre in sorted(archivos):
            if not nombre.endswith(".md"):
                continue
            ruta = Path(actual) / nombre
            en_plantilla = dir_plantillas in ruta.parents or ruta.parent == dir_plantillas
            texto = ruta.read_text(encoding="utf-8")
            sin_bloques = BLOQUE_CERCADO_RE.sub("", texto)
            sin_codigo = CODIGO_EN_LINEA_RE.sub("", sin_bloques)

            for enlace_raw in ENLACE_MD_RE.findall(sin_codigo):
                enlace = enlace_raw.strip()
                # Eliminar título opcional: [texto](ruta.md "titulo")
                if " " in enlace and not enlace.startswith("<"):
                    enlace = enlace.split(" ", 1)[0].strip()

                if re.match(r"^(?:https?:|mailto:|tel:|file:|#)", enlace, re.IGNORECASE):
                    continue

                if en_plantilla and (
                    "[COMPLETAR]" in enlace or "<" in enlace or ">" in enlace
                ):
                    continue

                if enlace.startswith("<") and enlace.endswith(">"):
                    enlace = enlace[1:-1].strip()
                    if en_plantilla:
                        continue

                destino = enlace.split("#", 1)[0].split("?", 1)[0].strip()
                if not destino:
                    continue

                destino_decodificado = urllib.parse.unquote(destino)
                resuelto = (ruta.parent / destino_decodificado).resolve()
                if not resuelto.exists():
                    errores.append(f"{_rel(ruta, raiz)}: enlace Markdown roto '{enlace_raw}'")

    return errores


# ---------------------------------------------------------------------------
# Orquestación
# ---------------------------------------------------------------------------
def ejecutar_validacion(raiz: Path) -> int:
    errores_yaml, datos_yaml = comprobar_yaml_y_esquema(raiz)
    categorias: list[tuple[str, list[str]]] = [
        ("1. YAML y esquema", errores_yaml),
        ("2. Sincronización de vistas generadas", comprobar_vistas_generadas(raiz)),
        ("3. Bóveda (boveda/)", comprobar_boveda(raiz)),
        ("4. Auditoría de privacidad (opcional / denylist)", comprobar_privacidad(raiz, datos_yaml)),
        ("5. Prompts y tarjetas de revisión", comprobar_prompts_y_tarjetas(raiz)),
        ("6. Enlaces Markdown internos", comprobar_enlaces_markdown(raiz)),
    ]

    total_errores = 0
    for titulo, errores in categorias:
        if not errores:
            print(f"[OK]   {titulo}")
        else:
            total_errores += len(errores)
            print(f"[FAIL] {titulo} ({len(errores)} error(es))")
            for msg in errores:
                print(f"       - {msg}")

    print()
    if total_errores == 0:
        print("validar_repo: OK (0 errores)")
        return 0

    print(f"validar_repo: FALLO ({total_errores} error(es) en total)", file=sys.stderr)
    return 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Valida el repositorio genealógico (esquema, vistas, bóveda, denylist opcional, prompts y enlaces)."
    )
    parser.add_argument(
        "--raiz",
        default=str(RAIZ_POR_DEFECTO),
        help="Ruta raíz del repositorio (por defecto: detectada automáticamente).",
    )
    args = parser.parse_args(argv)
    return ejecutar_validacion(Path(args.raiz).resolve())


if __name__ == "__main__":
    sys.exit(main())
