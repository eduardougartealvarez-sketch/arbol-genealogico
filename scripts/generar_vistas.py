#!/usr/bin/env python3
"""
generar_vistas.py — Genera de forma determinista las vistas derivadas de ``datos/arbol.yaml``.

Salidas generadas (UTF-8, saltos de línea LF):
  1. ``datos/arbol.json``            — espejo JSON exacto de ``datos/arbol.yaml``
  2. ``datos/arbol.ged``             — exportación GEDCOM 5.5.1 UTF-8 (completa si ``privacidad_personas_vivas: false``)
  3. ``visualizacion/datos_arbol.js`` — ``window.ARBOL_DATA = <json>;`` para uso offline (file://)

Modo de verificación:
  ``python3 scripts/generar_vistas.py --check``
  Compara los bytes generados con los archivos en disco; sale con 0 si los 3
  existen y coinciden byte a byte, o con 1 listando los archivos ausentes o
  desactualizados.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
from pathlib import Path
from typing import Any

import yaml

RAIZ_POR_DEFECTO = Path(__file__).resolve().parent.parent
MARCADOR_PENDIENTE = "[COMPLETAR]"
NOTA_PRIVACIDAD_GEDCOM = (
    "Privacidad: persona viva o estado vital desconocido; datos sensibles protegidos"
)

MESES_GEDCOM = {
    1: "JAN",
    2: "FEB",
    3: "MAR",
    4: "APR",
    5: "MAY",
    6: "JUN",
    7: "JUL",
    8: "AUG",
    9: "SEP",
    10: "OCT",
    11: "NOV",
    12: "DEC",
}

_FECHA_ISO_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})$")
_FECHA_ANIO_MES_RE = re.compile(r"^(\d{4})-(\d{2})$")
_FECHA_ANIO_RE = re.compile(r"^(\d{4})$")
_FECHA_APROX_RE = re.compile(r"^(?:abt\.?|c\.?|ca\.?|~|hacia)\s*(\d{4})$", re.IGNORECASE)
_FECHA_ANTES_RE = re.compile(r"^(?:bef\.?|antes\s+de)\s*(\d{4})$", re.IGNORECASE)
_FECHA_DESPUES_RE = re.compile(r"^(?:aft\.?|despu[eé]s\s+de)\s*(\d{4})$", re.IGNORECASE)
_FECHA_ENTRE_RE = re.compile(
    r"^(?:bet\.?\s*(\d{4})\s+and\s+(\d{4})|entre\s+(\d{4})\s+y\s+(\d{4})|(\d{4})\s*[-–]\s*(\d{4}))$",
    re.IGNORECASE,
)


def _normalizar_para_json(objeto: Any) -> Any:
    """Convierte ``datetime.date``/``datetime.datetime`` de PyYAML a cadenas ISO."""
    if isinstance(objeto, dt.datetime):
        return objeto.date().isoformat()
    if isinstance(objeto, dt.date):
        return objeto.isoformat()
    if isinstance(objeto, dict):
        return {k: _normalizar_para_json(v) for k, v in objeto.items()}
    if isinstance(objeto, list):
        return [_normalizar_para_json(v) for v in objeto]
    return objeto


def cargar_arbol_yaml(raiz: Path) -> dict[str, Any]:
    """Lee y normaliza ``<raiz>/datos/arbol.yaml``."""
    ruta_yaml = raiz / "datos" / "arbol.yaml"
    if not ruta_yaml.is_file():
        raise FileNotFoundError(f"No se encontró el archivo canónico: {ruta_yaml}")
    with ruta_yaml.open("r", encoding="utf-8") as fh:
        datos = yaml.safe_load(fh)
    if not isinstance(datos, dict):
        raise ValueError(f"{ruta_yaml} debe contener un objeto YAML en la raíz.")
    return _normalizar_para_json(datos)


def _es_vacio_o_solo_marcador(valor: Any, marcador: str = MARCADOR_PENDIENTE) -> bool:
    """Devuelve True si el valor es nulo, vacío o únicamente el marcador pendiente."""
    if valor is None:
        return True
    texto = str(valor).strip()
    if not texto:
        return True
    sin_marcador = texto.replace(MARCADOR_PENDIENTE, "")
    if marcador:
        sin_marcador = sin_marcador.replace(marcador, "")
    return not sin_marcador.strip(" \t\r\n.,;:-/")


def _es_placeholder_fecha(valor: Any, marcador: str = MARCADOR_PENDIENTE) -> bool:
    """Devuelve True si una fecha es nula, vacía o contiene el marcador pendiente."""
    if valor is None:
        return True
    texto = str(valor).strip()
    if not texto:
        return True
    if MARCADOR_PENDIENTE in texto or (marcador and marcador in texto):
        return True
    return False


def _limpiar_marcador_en_texto(valor: Any, marcador: str = MARCADOR_PENDIENTE) -> str | None:
    """Elimina tokens sueltos de ``[COMPLETAR]`` si hay texto real; devuelve None si no queda nada."""
    if _es_vacio_o_solo_marcador(valor, marcador):
        return None
    texto = str(valor).strip()
    texto = texto.replace(MARCADOR_PENDIENTE, "")
    if marcador:
        texto = texto.replace(marcador, "")
    texto = re.sub(r"\s{2,}", " ", texto).strip()
    return texto or None


def _formatear_fecha_gedcom(valor: Any, marcador: str = MARCADOR_PENDIENTE) -> str | None:
    """Convierte una fecha a formato GEDCOM 5.5.1 (``DD MMM YYYY`` / ``ABT YYYY``)."""
    if _es_placeholder_fecha(valor, marcador):
        return None
    texto = str(valor).strip()

    m = _FECHA_ISO_RE.match(texto)
    if m:
        anio, mes, dia = int(m.group(1)), int(m.group(2)), int(m.group(3))
        if 1 <= mes <= 12 and 1 <= dia <= 31:
            return f"{dia} {MESES_GEDCOM[mes]} {anio}"

    m = _FECHA_ANIO_MES_RE.match(texto)
    if m:
        anio, mes = int(m.group(1)), int(m.group(2))
        if 1 <= mes <= 12:
            return f"{MESES_GEDCOM[mes]} {anio}"

    m = _FECHA_ANIO_RE.match(texto)
    if m:
        return m.group(1)

    m = _FECHA_APROX_RE.match(texto)
    if m:
        return f"ABT {m.group(1)}"

    m = _FECHA_ANTES_RE.match(texto)
    if m:
        return f"BEF {m.group(1)}"

    m = _FECHA_DESPUES_RE.match(texto)
    if m:
        return f"AFT {m.group(1)}"

    m = _FECHA_ENTRE_RE.match(texto)
    if m:
        pares = [g for g in m.groups() if g is not None]
        if len(pares) == 2:
            return f"BET {pares[0]} AND {pares[1]}"

    return texto


def _agregar_texto_multilinea(lineas: list[str], nivel: int, etiqueta: str, texto: str) -> None:
    """Agrega una etiqueta GEDCOM dividiendo líneas con ``CONT`` si contiene saltos."""
    partes = texto.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    lineas.append(f"{nivel} {etiqueta} {partes[0]}".rstrip())
    for extra in partes[1:]:
        lineas.append(f"{nivel + 1} CONT {extra}".rstrip())


def _construir_nombre_gedcom(persona: dict[str, Any], marcador: str) -> tuple[str, str | None, str | None]:
    """Construye ``(valor_NAME, GIVN, SURN)`` válido en GEDCOM 5.5.1."""
    nombre_raw = str(persona.get("nombre") or "").strip()
    ap1_raw = str(persona.get("primer_apellido") or "").strip()
    ap2_raw = str(persona.get("segundo_apellido") or "").strip()
    completo_raw = str(persona.get("nombre_completo") or "").strip()

    nombre_valido = _limpiar_marcador_en_texto(nombre_raw, marcador)
    apellidos_validos = [
        limpio
        for a in (ap1_raw, ap2_raw)
        if (limpio := _limpiar_marcador_en_texto(a, marcador)) is not None
    ]
    apellidos_str = " ".join(apellidos_validos) if apellidos_validos else None

    if nombre_valido and apellidos_str:
        return f"{nombre_valido} /{apellidos_str}/", nombre_valido, apellidos_str
    if apellidos_str:
        etiqueta_nombre = nombre_raw if nombre_raw else completo_raw or marcador
        if etiqueta_nombre == apellidos_str:
            etiqueta_nombre = marcador
        return f"{etiqueta_nombre} /{apellidos_str}/", None, apellidos_str
    if nombre_valido:
        return f"{nombre_valido} //", nombre_valido, None
    completo_limpio = _limpiar_marcador_en_texto(completo_raw, marcador)
    if completo_limpio:
        return f"{completo_limpio} //", None, None
    return f"{marcador} //", None, None


def _sexo_gedcom(valor: Any) -> str:
    """Mapea ``sexo`` del YAML al dominio GEDCOM 5.5.1 (``M``, ``F``, ``U``)."""
    limpio = str(valor or "").strip().upper()
    if limpio in ("M", "F", "U"):
        return limpio
    return "U"


def generar_json(datos: dict[str, Any]) -> str:
    """Genera el espejo JSON exacto con formato determinista."""
    return json.dumps(datos, ensure_ascii=False, indent=2) + "\n"


def generar_js(datos: dict[str, Any]) -> str:
    """Genera ``visualizacion/datos_arbol.js`` para carga offline sin CORS."""
    cuerpo = json.dumps(datos, ensure_ascii=False, indent=2)
    return (
        "// Archivo generado automáticamente por scripts/generar_vistas.py desde datos/arbol.yaml.\n"
        "// No editar manualmente; modifica datos/arbol.yaml y ejecuta:\n"
        "//   python3 scripts/generar_vistas.py\n"
        f"window.ARBOL_DATA = {cuerpo};\n"
    )


def generar_gedcom(datos: dict[str, Any]) -> str:
    """Genera un archivo GEDCOM 5.5.1 UTF-8 válido (completo cuando privacidad_personas_vivas es false)."""
    meta = datos.get("meta") if isinstance(datos.get("meta"), dict) else {}
    privacidad_activa = bool(meta.get("privacidad_personas_vivas", True))
    marcador = str(meta.get("marcador_pendiente") or MARCADOR_PENDIENTE)
    personas = datos.get("personas") if isinstance(datos.get("personas"), list) else []
    familias = datos.get("familias") if isinstance(datos.get("familias"), list) else []
    fuentes = datos.get("fuentes") if isinstance(datos.get("fuentes"), list) else []

    personas_por_id: dict[str, dict[str, Any]] = {}
    for p in personas:
        if isinstance(p, dict) and p.get("id"):
            personas_por_id[str(p["id"])] = p

    fuentes_validas: set[str] = {
        str(f["id"]) for f in fuentes if isinstance(f, dict) and f.get("id")
    }

    # Relaciones inversas FAMC (como hijo/a) y FAMS (como progenitor/a)
    famc_por_persona: dict[str, list[str]] = {pid: [] for pid in personas_por_id}
    fams_por_persona: dict[str, list[str]] = {pid: [] for pid in personas_por_id}
    for fam in familias:
        if not isinstance(fam, dict) or not fam.get("id"):
            continue
        fid = str(fam["id"])
        for pid in fam.get("progenitores") or []:
            spid = str(pid)
            if spid in fams_por_persona and fid not in fams_por_persona[spid]:
                fams_por_persona[spid].append(fid)
        for pid in fam.get("hijos") or []:
            spid = str(pid)
            if spid in famc_por_persona and fid not in famc_por_persona[spid]:
                famc_por_persona[spid].append(fid)

    lineas: list[str] = [
        "0 HEAD",
        "1 SOUR AUTORESEARCH-GENEALOGIA-ES",
        "2 NAME Autoresearch Genealogia ES",
        f"2 VERS {meta.get('version_esquema', '1.0')}",
        "1 DEST ANY",
    ]

    fecha_act = _formatear_fecha_gedcom(meta.get("actualizado"), marcador)
    if fecha_act:
        lineas.append(f"1 DATE {fecha_act}")

    lineas.extend(
        [
            "1 FILE arbol.ged",
            "1 GEDC",
            "2 VERS 5.5.1",
            "2 FORM LINEAGE-LINKED",
            "1 CHAR UTF-8",
        ]
    )
    if not _es_vacio_o_solo_marcador(meta.get("titulo"), marcador):
        _agregar_texto_multilinea(lineas, 1, "NOTE", str(meta["titulo"]).strip())

    # Registros individuales (INDI)
    for persona in personas:
        if not isinstance(persona, dict) or not persona.get("id"):
            continue
        pid = str(persona["id"])
        estado_vital = str(persona.get("estado_vital") or "unknown").strip().lower()
        protegida = privacidad_activa and estado_vital in ("living", "unknown")

        lineas.append(f"0 @{pid}@ INDI")
        nombre_ged, givn, surn = _construir_nombre_gedcom(persona, marcador)
        lineas.append(f"1 NAME {nombre_ged}")
        if givn:
            lineas.append(f"2 GIVN {givn}")
        if surn:
            lineas.append(f"2 SURN {surn}")
        lineas.append(f"1 SEX {_sexo_gedcom(persona.get('sexo'))}")

        # Nacimiento (omitiendo fecha exacta para personas vivas o de estado desconocido)
        nac = persona.get("nacimiento") if isinstance(persona.get("nacimiento"), dict) else {}
        fecha_nac = None if protegida else _formatear_fecha_gedcom(nac.get("fecha"), marcador)
        lugar_nac = _limpiar_marcador_en_texto(nac.get("lugar"), marcador)
        if fecha_nac or lugar_nac:
            lineas.append("1 BIRT")
            if fecha_nac:
                lineas.append(f"2 DATE {fecha_nac}")
            if lugar_nac:
                lineas.append(f"2 PLAC {lugar_nac}")

        # Defunción (solo para personas fallecidas; se omite para living/unknown)
        if estado_vital == "deceased":
            defn = persona.get("defuncion") if isinstance(persona.get("defuncion"), dict) else {}
            fecha_def = _formatear_fecha_gedcom(defn.get("fecha"), marcador)
            lugar_def = _limpiar_marcador_en_texto(defn.get("lugar"), marcador)
            if fecha_def or lugar_def:
                lineas.append("1 DEAT")
                if fecha_def:
                    lineas.append(f"2 DATE {fecha_def}")
                if lugar_def:
                    lineas.append(f"2 PLAC {lugar_def}")
            else:
                lineas.append("1 DEAT Y")

        # Residencia actual
        residencia = _limpiar_marcador_en_texto(persona.get("residencia_actual"), marcador)
        if residencia:
            lineas.append("1 RESI")
            lineas.append(f"2 PLAC {residencia}")

        # Ocupación
        ocupacion = _limpiar_marcador_en_texto(persona.get("ocupacion"), marcador)
        if ocupacion:
            lineas.append(f"1 OCCU {ocupacion}")

        # Vínculos familiares
        for fid in famc_por_persona.get(pid, []):
            lineas.append(f"1 FAMC @{fid}@")
        for fid in fams_por_persona.get(pid, []):
            lineas.append(f"1 FAMS @{fid}@")

        # Nota obligatoria de privacidad para living / unknown
        if protegida:
            _agregar_texto_multilinea(lineas, 1, "NOTE", NOTA_PRIVACIDAD_GEDCOM)

        origen = _limpiar_marcador_en_texto(persona.get("origen"), marcador)
        if origen:
            _agregar_texto_multilinea(lineas, 1, "NOTE", f"Origen: {origen}")

        notas = persona.get("notas")
        if not _es_vacio_o_solo_marcador(notas, marcador):
            _agregar_texto_multilinea(lineas, 1, "NOTE", str(notas).strip())

        for fid_fuente in persona.get("fuentes") or []:
            sfid = str(fid_fuente)
            if sfid in fuentes_validas:
                lineas.append(f"1 SOUR @{sfid}@")

    # Registros de familia (FAM)
    for fam in familias:
        if not isinstance(fam, dict) or not fam.get("id"):
            continue
        fid = str(fam["id"])
        lineas.append(f"0 @{fid}@ FAM")

        progenitores = [str(p) for p in (fam.get("progenitores") or []) if str(p) in personas_por_id]
        husb: str | None = None
        wife: str | None = None
        restantes: list[str] = []
        for pid in progenitores:
            sexo = _sexo_gedcom(personas_por_id[pid].get("sexo"))
            if sexo == "M" and husb is None:
                husb = pid
            elif sexo == "F" and wife is None:
                wife = pid
            else:
                restantes.append(pid)
        for pid in restantes:
            if husb is None:
                husb = pid
            elif wife is None:
                wife = pid

        if husb:
            lineas.append(f"1 HUSB @{husb}@")
        if wife:
            lineas.append(f"1 WIFE @{wife}@")

        for pid in fam.get("hijos") or []:
            spid = str(pid)
            if spid in personas_por_id:
                lineas.append(f"1 CHIL @{spid}@")

        # Matrimonio: omitir fecha exacta si algún progenitor está protegido por privacidad
        alguno_protegido = privacidad_activa and any(
            str(personas_por_id[pid].get("estado_vital") or "unknown").lower() in ("living", "unknown")
            for pid in progenitores
        )
        mat = fam.get("matrimonio") if isinstance(fam.get("matrimonio"), dict) else {}
        fecha_mat = None if alguno_protegido else _formatear_fecha_gedcom(mat.get("fecha"), marcador)
        lugar_mat = _limpiar_marcador_en_texto(mat.get("lugar"), marcador)
        if fecha_mat or lugar_mat:
            lineas.append("1 MARR")
            if fecha_mat:
                lineas.append(f"2 DATE {fecha_mat}")
            if lugar_mat:
                lineas.append(f"2 PLAC {lugar_mat}")

        notas_fam = fam.get("notas")
        if not _es_vacio_o_solo_marcador(notas_fam, marcador):
            _agregar_texto_multilinea(lineas, 1, "NOTE", str(notas_fam).strip())

        for fid_fuente in fam.get("fuentes") or []:
            sfid = str(fid_fuente)
            if sfid in fuentes_validas:
                lineas.append(f"1 SOUR @{sfid}@")

    # Registros de fuentes (SOUR)
    for fuente in fuentes:
        if not isinstance(fuente, dict) or not fuente.get("id"):
            continue
        sfid = str(fuente["id"])
        lineas.append(f"0 @{sfid}@ SOUR")
        titulo = fuente.get("titulo")
        if not _es_vacio_o_solo_marcador(titulo, marcador):
            _agregar_texto_multilinea(lineas, 1, "TITL", str(titulo).strip())
        detalles = []
        if fuente.get("nivel") is not None:
            detalles.append(f"Nivel {fuente['nivel']}")
        if fuente.get("tipo"):
            detalles.append(f"Tipo: {fuente['tipo']}")
        if not _es_vacio_o_solo_marcador(fuente.get("ubicacion"), marcador):
            detalles.append(f"Ubicación: {fuente['ubicacion']}")
        if detalles:
            _agregar_texto_multilinea(lineas, 1, "NOTE", " | ".join(detalles))
        if not _es_vacio_o_solo_marcador(fuente.get("notas"), marcador):
            _agregar_texto_multilinea(lineas, 1, "NOTE", str(fuente["notas"]).strip())

    lineas.append("0 TRLR")
    return "\n".join(lineas) + "\n"


def generar_contenidos_vistas(raiz: Path) -> dict[Path, bytes]:
    """Devuelve el mapa ``{ruta_salida: bytes_utf8}`` para las 3 vistas derivadas."""
    datos = cargar_arbol_yaml(raiz)
    return {
        raiz / "datos" / "arbol.json": generar_json(datos).encode("utf-8"),
        raiz / "datos" / "arbol.ged": generar_gedcom(datos).encode("utf-8"),
        raiz / "visualizacion" / "datos_arbol.js": generar_js(datos).encode("utf-8"),
    }


def comprobar_vistas(raiz: Path) -> list[str]:
    """Compara las 3 vistas en disco contra lo generado. Devuelve lista de errores."""
    esperados = generar_contenidos_vistas(raiz)
    errores: list[str] = []
    for ruta, contenido_esperado in esperados.items():
        rel = ruta.relative_to(raiz).as_posix()
        if not ruta.is_file():
            errores.append(f"{rel}: archivo faltante (ejecuta python3 scripts/generar_vistas.py)")
            continue
        actual = ruta.read_bytes()
        if actual != contenido_esperado:
            errores.append(f"{rel}: desactualizado respecto a datos/arbol.yaml")
    return errores


def escribir_vistas(raiz: Path) -> list[Path]:
    """Escribe las 3 vistas derivadas en disco y devuelve las rutas escritas."""
    contenidos = generar_contenidos_vistas(raiz)
    escritos: list[Path] = []
    for ruta, contenido in contenidos.items():
        ruta.parent.mkdir(parents=True, exist_ok=True)
        ruta.write_bytes(contenido)
        escritos.append(ruta)
    return escritos


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Genera o comprueba las vistas derivadas de datos/arbol.yaml (JSON, GEDCOM y JS)."
    )
    parser.add_argument(
        "--raiz",
        default=str(RAIZ_POR_DEFECTO),
        help="Ruta raíz del repositorio (por defecto: detectada automáticamente).",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Comprueba byte a byte si las 3 vistas existen y están sincronizadas.",
    )
    args = parser.parse_args(argv)
    raiz = Path(args.raiz).resolve()

    try:
        if args.check:
            errores = comprobar_vistas(raiz)
            if errores:
                print("generar_vistas --check: DESINCRONIZADO", file=sys.stderr)
                for err in errores:
                    print(f"  - {err}", file=sys.stderr)
                return 1
            print("generar_vistas --check: OK (datos/arbol.json, datos/arbol.ged, visualizacion/datos_arbol.js)")
            return 0

        escritos = escribir_vistas(raiz)
        print("generar_vistas: OK — archivos generados:")
        for ruta in escritos:
            print(f"  - {ruta.relative_to(raiz).as_posix()}")
        return 0
    except Exception as exc:
        print(f"generar_vistas: ERROR — {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
