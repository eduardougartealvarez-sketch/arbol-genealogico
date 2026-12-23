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

## Reglas estrictas de privacidad

1. **Prohibido buscar personas vivas o desconocidas en la web:** toda búsqueda autónoma debe omitir a cualquier persona con `estado_vital` / `life_status` igual a `living` o `unknown`. Si una persona no tiene fecha de defunción confirmada ni marca explícita `deceased`, trátala como `unknown` y no la busques en internet.
2. **Prohibido almacenar fechas exactas ni contactos de personas `living` o `unknown`:**
   - No escribas fechas exactas (`AAAA-MM-DD`, `DD/MM/AAAA` ni `DD mes AAAA`) en `nacimiento.fecha`, `born` ni en el cuerpo Markdown de fichas de personas `living` o `unknown` (solo `created`/`updated` del frontmatter pueden llevar la fecha del sistema).
   - No guardes domicilios exactos, teléfonos, correos electrónicos, centros de trabajo/estudio actuales ni datos médicos o legales sensibles.
3. **Privacidad en exportaciones:** `datos/arbol.ged` debe omitir fechas exactas de nacimiento y marcar protección de privacidad para personas `living` y `unknown`.
4. **Control de Git:** no ejecutes `git commit` ni `git push` de datos personales a ningún remoto salvo instrucción explícita y previa auditoría de privacidad. No comprometas `.private/` ni `auditorias-privacidad/`.

## Convenciones españolas de nombres y apellidos

- **Sistema de dos apellidos:** en España, el orden tradicional es `Nombre + Primer apellido (paterno) + Segundo apellido (materno)`. Las mujeres conservan históricamente sus apellidos de nacimiento al casarse.
- **No asumir sin verificar:** inferir el apellido del padre o de la madre a partir de los apellidos del hijo es una hipótesis razonable, pero debe marcarse como `speculative` y `[COMPLETAR]` hasta que un documento o confirmación familiar lo respalde.
- **Nombres de archivo en `boveda/personas/`:** sin espacios ni tildes, usando guiones bajos (`Eduardo_Ugarte_Alvarez.md`).
- **Wikilinks:** usa `[[Nombre_Archivo]]` para enlazar fichas dentro de `boveda/`.

## Convenciones de estructura del repositorio

- `datos/arbol.yaml` y `datos/schema.json`: datos estructurados canónicos y esquema.
- `boveda/`: 9 archivos centrales (`_Indice.md`, `Arbol_Familiar.md`, `Registro_Investigacion.md`, `Preguntas_Abiertas.md`, `Inventario_Datos.md`, `Linea_Temporal.md`, `Red_Testigos.md`, `Personas_Sin_Resolver.md`, `Estrategia_Investigacion.md`), más `personas/`, `regiones/`, `apellidos/` y `plantillas/`.
- `prompts/`: todo prompt numerado (`01` a `05`) debe incluir `## Datos a completar` ANTES de `## Configuración Autoresearch`, y los 7 campos en negrita (`**Objetivo**`, `**Métrica**`, `**Dirección**`, `**Verificación**`, `**Salvaguarda**`, `**Iteraciones**`, `**Protocolo**`), más la regla explícita de omitir `living` y `unknown`.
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
