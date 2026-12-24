# Formato de datos, bóveda y exportación GEDCOM 5.5.1

Esta guía explica cómo encajan todos los archivos de datos del repositorio para que nunca haya contradicciones entre el árbol estructurado, la bóveda de notas, el visor interactivo y la exportación GEDCOM.

## Arquitectura de fuente única de verdad

En este proyecto existe **una sola fuente de verdad estructurada**: [datos/arbol.yaml](../datos/arbol.yaml). A partir de ella, el script [scripts/generar_vistas.py](../scripts/generar_vistas.py) genera automáticamente tres archivos derivados:

```text
datos/arbol.yaml  (editado a mano; validado contra datos/schema.json)
        │
        ├──▶ python3 scripts/generar_vistas.py
        │        ├──▶ datos/arbol.json              (espejo JSON exacto)
        │        ├──▶ datos/arbol.ged               (exportación GEDCOM 5.5.1 segura)
        │        └──▶ visualizacion/datos_arbol.js  (datos para visualizacion/index.html sin servidor)
        │
        └──▶ sincronizado conceptualmente con boveda/ (fichas Markdown y Arbol_Familiar.md)
```

**Regla de oro:** nunca edites a mano `datos/arbol.json`, `datos/arbol.ged` ni `visualizacion/datos_arbol.js`. Edita siempre `datos/arbol.yaml` y ejecuta `python3 scripts/generar_vistas.py`.

## Estructura de `datos/arbol.yaml` y `datos/schema.json`

El esquema formal está definido en [datos/schema.json](../datos/schema.json) (JSON Schema draft 2020-12) y comprobado por [scripts/validar_repo.py](../scripts/validar_repo.py). Contiene seis bloques principales:

### 1. `meta`
Metadatos globales del proyecto:
- `titulo`: nombre del árbol.
- `persona_raiz`: ID de la persona raíz (`P001`).
- `version_esquema`: versión del modelo (`"1.0"`).
- `actualizado`: fecha de última actualización (`AAAA-MM-DD`).
- `privacidad_personas_vivas`: `false` en este repositorio (modo abierto sin restricciones de búsqueda ni de fechas para personas vivas, desconocidas o fallecidas; cambiar a `true` solo si se desea activar ocultación).
- `marcador_pendiente`: cadena literal `"[COMPLETAR]"`.

### 2. `personas`
Lista de nodos individuales. Campos principales:
- `id`: patrón `^P[0-9]{3,}$` (`P001`, `P002`, `P003`, `P004`, ...).
- `nombre`, `primer_apellido`, `segundo_apellido`, `nombre_completo`.
- `sexo`: `M`, `F`, `U` o `[COMPLETAR]`.
- `estado_vital`: `living`, `deceased` o `unknown`.
- `nivel_evidencia`: `strong_signal`, `moderate_signal` o `speculative`.
- `estado_perfil`: `complete`, `partial` o `stub`.
- `generacion`: entero relativo a la persona raíz (`0` = Eduardo y hermanos, `-1` = padres, `-2` = abuelos, `+1` = hijos).
- `nacimiento`: objeto `{fecha, lugar}`. Puede contener fecha exacta o aproximada con fuente citada, o `[COMPLETAR]`.
- `defuncion`: objeto `{fecha, lugar}`. Para `living` debe ser `null`; para `unknown` suele ser `[COMPLETAR]`.
- `origen`, `residencia_actual`, `ocupacion`.
- `ficha_boveda`: ruta relativa exacta a la ficha en `boveda/personas/...` (el validador comprueba que el archivo exista).
- `fuentes`: lista de IDs de `fuentes` (`["F001"]`).
- `notas`: contexto breve.

### 3. `familias`
Uniones familiares que conectan progenitores e hijos:
- `id`: patrón `^FAM[0-9]{3,}$` (`FAM001`, ...).
- `tipo`: por ejemplo `"parental"`.
- `progenitores`: lista de IDs de `personas` (p. ej. `["P003", "P004"]`).
- `hijos`: lista de IDs de `personas` (p. ej. `["P001", "P002"]`).
- `matrimonio`: objeto `{fecha, lugar}`.
- `nivel_evidencia`, `fuentes`, `notas`.

### 4. `fuentes`
Catálogo centralizado de fuentes citadas:
- `id`: patrón `^F[0-9]{3,}$` (`F001`, ...).
- `titulo`, `nivel` (`1`, `2` o `3`), `tipo` (`historia_oral`, `registro_civil`, `parroquial`, `prensa`, etc.), `fecha_registro`, `ubicacion`, `notas`.

### 5. `discrepancias`
Lista de contradicciones entre fuentes (nunca ocultadas). Cada entrada documenta la persona, el campo afectado, los valores enfrentados, las fuentes y el estado de resolución.

### 6. `preguntas_abiertas`
Preguntas priorizadas de investigación:
- `id`: patrón `^Q[0-9]{3,}$` (`Q001`, ...).
- `prioridad`: `alta`, `media` o `baja`.
- `persona_ids`: lista de IDs relacionados.
- `pregunta`, `siguiente_paso`, `estado` (`abierta`, `parcial`, `resuelta`).

## Cómo se sincroniza con `boveda/`

Mientras `datos/arbol.yaml` ofrece estructura exacta para scripts, GEDCOM y visualización gráfica, `boveda/` aporta narrativa, transcripciones, wikilinks (`[[...]]`) y compatibilidad directa con Obsidian o cualquier editor Markdown:

- Cada persona en `datos/arbol.yaml` apunta a su ficha mediante `ficha_boveda` (por ejemplo [boveda/personas/Eduardo_Ugarte_Alvarez.md](../boveda/personas/Eduardo_Ugarte_Alvarez.md)).
- El frontmatter YAML de cada ficha en `boveda/personas/` incluye `id`, `type: person`, `name`, `born`, `died`, `life_status`, `family`, `evidence_tier`, `profile_status`, `sources`, `created`, `updated` y `tags`.
- [boveda/Arbol_Familiar.md](../boveda/Arbol_Familiar.md) mantiene el árbol ASCII, el diagrama Mermaid, la tabla de fragmentos (`| Archivo | Región | Contenido |`) y las listas por generación (`### Generación 0`, `### Generación -1`, etc.) que analiza [scripts/localizador_arbol.py](../scripts/localizador_arbol.py).
- Cuando el árbol crezca mucho, puedes dividir `Arbol_Familiar.md` en fragmentos por región (`Arbol_Familiar_<Region>_<Rama>.md`) declarándolos en su tabla de fragmentos; [scripts/manifiesto_fragmentos.py](../scripts/manifiesto_fragmentos.py) y `localizador_arbol.py` los indexan automáticamente.

## Exportación GEDCOM 5.5.1 (`datos/arbol.ged`)

**GEDCOM 5.5.1** es el estándar universal para intercambiar árboles genealógicos con programas gratuitos o comerciales como **Gramps**, **RootsMagic**, **MyHeritage** o **FamilySearch**.

### Qué genera `scripts/generar_vistas.py`

El archivo [datos/arbol.ged](../datos/arbol.ged) se genera en UTF-8 con la siguiente estructura estándar:

- Cabecera (`0 HEAD`) con `1 SOUR AUTORESEARCH-GENEALOGIA-ES`, `2 VERS 5.5.1`, `2 FORM LINEAGE-LINKED` y `1 CHAR UTF-8`.
- Un registro `0 @P001@ INDI` por cada persona, con `1 NAME`, `1 SEX`, eventos `1 BIRT` / `1 DEAT` / `1 RESI` / `1 OCCU` (cuando existen datos reales), enlaces `1 FAMC` / `1 FAMS`, `1 NOTE` y `1 SOUR`.
- Un registro `0 @FAM001@ FAM` por cada familia con `1 HUSB`, `1 WIFE`, `1 CHIL` y `1 MARR` (si aplica).
- Registros `0 @F001@ SOUR` para las fuentes.
- Cierre obligatorio `0 TRLR`.

### Exportación de datos y fechas en GEDCOM

- Con `privacidad_personas_vivas: false`, el generador exporta **todas las fechas y datos confirmados** para personas `living`, `unknown` y `deceased`.
- Si alguna vez se cambia `privacidad_personas_vivas: true`, el generador volverá a omitir fechas exactas de nacimiento para `living` y `unknown` e insertará una nota de protección.
- Los marcadores `[COMPLETAR]` se omiten limpiamente de etiquetas `DATE` y `PLAC` para que el archivo GEDCOM sea siempre válido al importarlo.
- Si vas a compartir un `.ged` fuera de tu equipo, ejecuta además el protocolo de revisión de [prompts/05-completitud-gedcom.md](../prompts/05-completitud-gedcom.md) y la lista [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md), incluyendo un barrido manual de líneas `CONC`/`CONT`, notas y títulos de fuentes.

## Visor interactivo (`visualizacion/datos_arbol.js`)

Los navegadores modernos bloquean peticiones `fetch()` a archivos locales cuando abres un HTML mediante `file://`. Por eso `scripts/generar_vistas.py` crea [visualizacion/datos_arbol.js](../visualizacion/datos_arbol.js) definiendo `window.ARBOL_DATA = {...};`. De este modo [visualizacion/index.html](../visualizacion/index.html) funciona al instante sin necesidad de servidor (y usa `datos/arbol.json` como respaldo si se sirve por HTTP).

## Comandos de comprobación

```bash
# Regenerar JSON, GEDCOM y datos del visor
python3 scripts/generar_vistas.py

# Comprobar que las vistas están sincronizadas sin modificar archivos
python3 scripts/generar_vistas.py --check

# Ejecutar la validación integral del repositorio
python3 scripts/validar_repo.py

# Comprobar coherencia del índice de personas en la bóveda
python3 scripts/localizador_arbol.py --boveda boveda --check
```

## Herramientas externas opcionales (`sliday/genealogy-research`)

No se copian scripts externos dentro de este repositorio para mantenerlo limpio y autocontenido. Si dispones de una copia local externa de `sliday/genealogy-research` (por ejemplo, en un directorio temporal fuera del repo), puedes ejecutar estas utilidades en modo local y de solo lectura sobre tus exportaciones o documentos privados:

| Script externo | Requisitos | Uso recomendado en este proyecto |
|---|---|---|
| `gedcom_check.py` | Python stdlib | Auditoría complementaria de `datos/arbol.ged`: reciprocidad `INDI`↔`FAM`, referencias rotas, advertencias cronológicas, eventos sin cita `SOUR`, posibles personas vivas y comparación `--baseline` antes/después de cambios. |
| `hash_artifact.py` | Python stdlib | Calcula el SHA-256 y valida los *magic bytes* de escaneos, PDF o fotos guardados en privado (detecta páginas HTML de error o login guardadas por error como imagen/PDF). |
| `scan_log.py` | Python stdlib | Bitácora por imagen (`--unit`, `--image`, `--status`, `--resume`) para revisar libros parroquiales o padrones sin digitalizar índice a índice. |
| `scan_montage.py` | Python + `Pillow` | Genera tiras de contacto y vistas enfrentadas (`--spread`) para triaje rápido de lotes uniformes de escaneos propios. |
| `evidence_crop.py` | Python + `Pillow` | Recorta entradas marcadas de un escaneo con margen, vista de página marcada y manifiesto JSON con SHA-256. |
| `htr_search.py` | Python stdlib | Búsqueda difusa en transcripciones OCR/HTR locales (PAGE/ALTO/JSON/TXT) respetando tildes y variantes. |

Mantén siempre los escaneos originales, transcripciones crudas y carpetas de trabajo con datos de personas vivas fuera de Git (por ejemplo en `.private/` o en un directorio externo al repositorio).
