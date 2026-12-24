# CLAUDE.md

Instrucciones obligatorias para cualquier asistente de IA que trabaje en el repositorio de investigación genealógica de **Eduardo Ugarte Álvarez**.

## Metodología del proyecto

Este repositorio adapta la metodología de `autoresearch-genealogy` (investigación guiada por objetivos con verificación mecánica en lugar de conjeturas):

- **Verificar antes de expandir:** prioriza la auditoría cruzada y la verificación de fuentes sobre añadir generaciones nuevas sin respaldo.
- **Fuente única de verdad estructurada:** `datos/arbol.yaml` es el archivo canónico de datos del árbol. Las vistas derivadas (`datos/arbol.json`, `datos/arbol.ged`, `visualizacion/datos_arbol.js`) nunca se editan a mano; siempre se regeneran con `python3 scripts/generar_vistas.py`.
- **Sincronización con la bóveda:** cada persona en `datos/arbol.yaml` debe corresponderse con su ficha Markdown en `boveda/personas/` y figurar en `boveda/Arbol_Familiar.md`.

## Reglas estrictas de veracidad (cero invenciones)

1. **Nunca inventes datos:** no fabriques nombres, segundos apellidos, fechas, lugares de nacimiento, matrimonios, profesiones ni parentescos. Todo dato desconocido debe permanecer como `[COMPLETAR]`.
2. **Cada afirmación requiere fuente:** cita siempre el identificador de fuente (`F001`, etc.) o el documento concreto. Si no hay fuente, márcalo explícitamente como pendiente o especulativo.
3. **Registra los resultados negativos:** si buscas un registro y no aparece, documéntalo en `boveda/Registro_Investigacion.md` (fecha, consulta, fuente, resultado, implicación, siguiente paso).
4. **No sobrescribas discrepancias en silencio:** cuando dos fuentes se contradigan, conserva ambas versiones en `discrepancias` de `datos/arbol.yaml` y en la sección `## Discrepancias de datos` de la ficha de la persona, indicando qué fuente prevalece y por qué.

## Jerarquía de fuentes y niveles de evidencia

### Jerarquía de fuentes (niveles 1 a 3)

- **Nivel 1 (Primaria):** certificados literales del Registro Civil (desde 1871 en España), Libro de Familia, libros sacramentales/parroquiales (bautismo, matrimonio, defunción), padrones y censos originales, protocolos notariales, expedientes militares.
- **Nivel 2 (Secundaria):** esquelas y noticias en prensa histórica (Hemeroteca Digital BNE), índices compilados (FamilySearch sin imagen verificada), historias locales publicadas.
- **Nivel 3 (Terciaria):** árboles de usuarios en línea (Geni, Ancestry, MyHeritage, WikiTree), historia oral, anotaciones en reversos de fotos. Son pistas de búsqueda, nunca prueba definitiva por sí solas.

Estándar de confirmación: al menos dos fuentes independientes o una fuente primaria de Nivel 1 sin contradicciones.

### Campos desacoplados: confianza vs. completitud

Nunca mezcles calidad de evidencia con cantidad de datos rellenos, y nunca uses la clave obsoleta `confidence:`:

- `nivel_evidencia` / `evidence_tier`:
  - `strong_signal`: fuente primaria decisiva o dos o más fuentes independientes concordantes sin contradicción.
  - `moderate_signal`: evidencia creíble pero incompleta, indirecta, de historia oral directa del titular o con ambigüedad menor.
  - `speculative`: fuente única terciaria, inferencia por apellido o contradicción sin resolver.
- `estado_perfil` / `profile_status`:
  - `complete`: la mayoría de hechos vitales y relaciones clave documentados.
  - `partial`: algunos hechos documentados, faltan datos importantes.
  - `stub`: solo existe un nombre, un hueco `[COMPLETAR]` o una pista mínima.

## Política de investigación y búsqueda (sin restricciones por estado vital)

Por decisión explícita del titular (`meta.privacidad_personas_vivas: false` en `datos/arbol.yaml`), este repositorio **no aplica restricciones de búsqueda ni de registro de fechas por estado vital**:

1. **Búsqueda abierta para cualquier estado vital:** está permitida la investigación documental y web tanto para personas fallecidas (`deceased`) como para personas vivas (`living`) o sin fallecimiento confirmado (`unknown`), manteniendo siempre el rigor genealógico (cita de fuentes, verificación de homónimos y respeto a bloqueos técnicos externos como HTTP 403 o CAPTCHAs).
2. **Registro completo de fechas y datos verificados:** se pueden almacenar fechas exactas (`AAAA-MM-DD`, `DD/MM/AAAA`, etc.) y datos confirmados en `datos/arbol.yaml` y en las fichas `boveda/personas/*.md` para `living`, `unknown` y `deceased`. Todo dato no verificado permanece como `[COMPLETAR]`.
3. **Exportación completa:** con `privacidad_personas_vivas: false`, `datos/arbol.ged`, `datos/arbol.json` y `visualizacion/datos_arbol.js` exportan todos los datos y fechas confirmadas sin ocultaciones.
4. **Control de Git:** no comprometas `.private/` ni `auditorias-privacidad/` (ignorados en `.gitignore`). Los términos locales de `.private/denylist.txt` se comprueban únicamente si ese archivo existe en disco.

## Convenciones españolas de nombres y apellidos

- **Sistema de dos apellidos:** en España, el orden tradicional es `Nombre + Primer apellido (paterno) + Segundo apellido (materno)`. Las mujeres conservan históricamente sus apellidos de nacimiento al casarse.
- **No asumir sin verificar:** inferir el apellido del padre o de la madre a partir de los apellidos del hijo es una hipótesis razonable, pero debe marcarse como `speculative` y `[COMPLETAR]` hasta que un documento o confirmación familiar lo respalde.
- **Nombres de archivo en `boveda/personas/`:** sin espacios ni tildes, usando guiones bajos (`Eduardo_Ugarte_Alvarez.md`).
- **Wikilinks:** usa `[[Nombre_Archivo]]` para enlazar fichas dentro de `boveda/`.

## Convenciones de estructura del repositorio

- `datos/arbol.yaml` y `datos/schema.json`: datos estructurados canónicos y esquema.
- `boveda/`: 9 archivos centrales (`_Indice.md`, `Arbol_Familiar.md`, `Registro_Investigacion.md`, `Preguntas_Abiertas.md`, `Inventario_Datos.md`, `Linea_Temporal.md`, `Red_Testigos.md`, `Personas_Sin_Resolver.md`, `Estrategia_Investigacion.md`), más `personas/`, `regiones/`, `apellidos/` y `plantillas/`.
- `prompts/`: todo prompt numerado (`01` a `05`) debe incluir `## Datos a completar` ANTES de `## Configuración Autoresearch`, y los 7 campos en negrita (`**Objetivo**`, `**Métrica**`, `**Dirección**`, `**Verificación**`, `**Salvaguarda**`, `**Iteraciones**`, `**Protocolo**`).
- `tarjetas_revision/`: debe existir una tarjeta 1:1 por cada prompt numerado con las 5 secciones obligatorias (`## Buen resultado`, `## Señales de alerta`, `## Verificar manualmente`, `## Rechazar el resultado cuando`, `## Siguiente prompt`).

## Flujo obligatorio tras cualquier cambio

Siempre que modifiques `datos/arbol.yaml`, fichas en `boveda/` o documentación del repositorio, ejecuta en orden y verifica que todos devuelvan código de salida `0`:

```bash
python3 scripts/generar_vistas.py
python3 scripts/validar_repo.py
python3 scripts/localizador_arbol.py --boveda boveda --check
```

## Estilo de redacción

- Redacta en español claro y natural.
- No uses emojis.
- Mantén enlaces Markdown relativos válidos y apuntando a archivos existentes del repositorio.
