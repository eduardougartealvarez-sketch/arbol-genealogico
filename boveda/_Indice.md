---
type: index
created: "2026-12-23"
updated: "2026-12-24"
tags: [genealogia, indice, boveda, ugarte, alvarez]
---

# Índice Maestro de la Bóveda — Eduardo Ugarte Álvarez

Bóveda de investigación genealógica de **Eduardo Ugarte Álvarez**, sincronizada con la fuente de verdad estructurada en [datos/arbol.yaml](../datos/arbol.yaml) y las notas dictadas de historia oral en [datos-eduardo.md](../datos-eduardo.md).

> **Aviso de privacidad**: Las 4 personas `living` (`P001`, `P002`, `P010`, `P011`) y las 9 personas `unknown` (`P003`, `P004`, `P008`, `P012`, `P013`, `P023`, `P024`, `P027`, `P031`) tienen prohibidas las fechas exactas de nacimiento/defunción, domicilios, teléfonos, correos electrónicos y búsquedas web nominales. Solo las 18 personas confirmadas como `deceased` (`P005`, `P006`, `P007`, `P009`, `P014`, `P015`, `P016`, `P017`, `P018`, `P019`, `P020`, `P021`, `P022`, `P025`, `P026`, `P028`, `P029`, `P030`) admiten fechas históricas verificadas y consulta en línea. Consulta [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md) y [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md).

## Estadísticas actuales del árbol

| Indicador | Valor actual | Detalle |
| --- | ---: | --- |
| Generaciones | 5 | De Generación `-4` (tatarabuelos) a Generación `0` (titular, hermano y primos) |
| Personas registradas | 31 | `P001`–`P031` (4 `living`, 18 `deceased`, 9 `unknown`) |
| Familias registradas | 9 | `FAM001`–`FAM009` (todas de tipo `parental`) |
| Fuentes registradas | 16 | `F001`–`F016` (6 Nivel 1, 7 Nivel 2, 3 Nivel 3) |
| Discrepancias formales | 3 | `D001`–`D003` (todas `abierta`) |
| Preguntas abiertas | 8 | `Q001`–`Q006`, `Q008`–`Q009` (`Q007` resuelta el 24/12/2026) |
| Calidad de evidencia (`evidence_tier`) | 18 / 13 / 0 | 18 `strong_signal`, 13 `moderate_signal`, 0 `speculative` |
| Completitud (`profile_status`) | 0 / 18 / 13 | 0 `complete`, 18 `partial`, 13 `stub` |

*Nota sobre independencia de fuentes*: `F001` (`ORAL-F001`) y `F002` (`ORAL-F002`) comparten el mismo informante principal (`P001`), pero en la sesión del `2026-12-24` se han incorporado fuentes independientes de Nivel 1 y Nivel 2 (`F003`–`F012`).

## Modelo desacoplado de evaluación (`evidence_tier` y `profile_status`)

En este repositorio nunca se mezcla la solidez de la prueba con la cantidad de datos rellenos, y **nunca se usa la clave prohibida `confidence:`**. Se mantienen dos ejes independientes junto con una equivalencia orientativa del estándar GPS (*Genealogical Proof Standard*):

- **`evidence_tier` (`nivel_evidencia` en YAML)** — calidad de la evidencia:
  - `strong_signal`: fuente primaria Nivel 1 decisiva o dos o más fuentes independientes concordantes sin contradicción.
  - `moderate_signal`: evidencia creíble pero incompleta, indirecta o de historia oral directa del titular con ambigüedad menor.
  - `speculative`: fuente única terciaria, inferencia por apellido, ortografía aproximada o vínculo/contradicción sin resolver.
- **`profile_status` (`estado_perfil` en YAML)** — grado de completitud de la ficha:
  - `complete`: mayoría de hechos vitales y relaciones clave documentados.
  - `partial`: algunos hechos registrados, pero faltan datos esenciales.
  - `stub`: únicamente nombre o marcador `[COMPLETAR]` y pista mínima.

## Los 9 archivos núcleo de la bóveda

| Archivo | Función principal |
| --- | --- |
| [_Indice.md](./_Indice.md) | Este índice maestro de navegación y métricas actuales |
| [Arbol_Familiar.md](./Arbol_Familiar.md) | Árbol ASCII, diagrama Mermaid, manifiesto de fragmentos e índice narrativo `P001`–`P031` |
| [Registro_Investigacion.md](./Registro_Investigacion.md) | Diario cronológico de búsquedas positivas, hipótesis descartadas y negativos verificados |
| [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) | Registro priorizado de las 9 preguntas abiertas (`Q001`–`Q009`) |
| [Inventario_Datos.md](./Inventario_Datos.md) | Catálogo de fuentes `F001`–`F013` y documentos físicos pendientes |
| [Linea_Temporal.md](./Linea_Temporal.md) | Cronología por etapas vitales e hitos documentados de personas `deceased` |
| [Red_Testigos.md](./Red_Testigos.md) | Padrinos, testigos, informantes y personas clave del entorno documental |
| [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) | Menciones sin identificar o hipótesis sin ficha propia (Mari, Pilar Pellón García, María Alicia Ugarte, etc.) |
| [Estrategia_Investigacion.md](./Estrategia_Investigacion.md) | Plan de investigación por fases para Cantabria, Castilla y León y Madrid |

## Fichas de personas (`boveda/personas/`)

| ID | Gen. | Persona | Estado vital | `evidence_tier` | `profile_status` | Ficha |
| --- | ---: | --- | --- | --- | --- | --- |
| `P022` | -4 | Samuel Rodríguez `[COMPLETAR]` (Tatarabuelo materno) | `deceased` | `moderate_signal` | `stub` | [Samuel_Rodriguez.md](personas/Samuel_Rodriguez.md) |
| `P014` | -3 | José Ugarte Ruiz (Bisabuelo paterno) | `deceased` | `moderate_signal` | `stub` | [José_Ugarte.md](personas/José_Ugarte.md) |
| `P015` | -3 | Alicia Martínez Céspedes (Bisabuela paterna) | `deceased` | `moderate_signal` | `stub` | [Alicia_Martínez.md](personas/Alicia_Martínez.md) |
| `P016` | -3 | Jesús Núñez-Polo Gómez de Zamora (Bisabuelo paterno) | `deceased` | `strong_signal` | `partial` | [Jesús_Núñez-Polo.md](personas/Jesús_Núñez-Polo.md) |
| `P029` | -3 | Pilar Pellón García (Bisabuela paterna) | `deceased` | `moderate_signal` | `partial` | [Pilar_Pellon_Garcia.md](personas/Pilar_Pellon_Garcia.md) |
| `P017` | -3 | Salustiano Álvarez Pérez (Bisabuelo materno) | `deceased` | `strong_signal` | `partial` | [Salustiano_Álvarez.md](personas/Salustiano_Álvarez.md) |
| `P009` | -3 | Leonisa Vidal Vidal (Bisabuela materna) | `deceased` | `strong_signal` | `partial` | [Leonisa_Bisabuela_Materna.md](personas/Leonisa_Bisabuela_Materna.md) |
| `P018` | -3 | Teodoro Rodríguez Andrés (Bisabuelo materno) | `deceased` | `strong_signal` | `partial` | [Teodoro_Rodríguez.md](personas/Teodoro_Rodríguez.md) |
| `P019` | -3 | Elvia Tagarro Martínez (Bisabuela materna) | `deceased` | `moderate_signal` | `partial` | [Elvia_Tagarro.md](personas/Elvia_Tagarro.md) |
| `P005` | -2 | Eduardo Ugarte Martínez (Abuelo paterno) | `deceased` | `strong_signal` | `partial` | [Eduardo_Abuelo_Paterno.md](personas/Eduardo_Abuelo_Paterno.md) |
| `P030` | -2 | María Alicia Ugarte Martínez (Tía abuela paterna) | `deceased` | `strong_signal` | `partial` | [Maria_Alicia_Ugarte_Martinez.md](personas/Maria_Alicia_Ugarte_Martinez.md) |
| `P006` | -2 | Pilar Núñez-Polo Pellón (Abuela paterna) | `deceased` | `strong_signal` | `partial` | [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md) |
| `P020` | -2 | María Dolores Núñez-Polo Pellón («Loli», tía abuela paterna) | `deceased` | `strong_signal` | `partial` | [Maria_Dolores_Nunez-Polo_Pellon.md](personas/Maria_Dolores_Nunez-Polo_Pellon.md) |
| `P021` | -2 | Alfonso Núñez-Polo Pellón (Tío abuelo paterno) | `deceased` | `strong_signal` | `stub` | [Alfonso_Nunez-Polo_Pellon.md](personas/Alfonso_Nunez-Polo_Pellon.md) |
| `P031` | -2 | María Núñez-Polo Pellón («Mari», tía abuela paterna) | `unknown` | `strong_signal` | `stub` | [Maria_Nunez-Polo_Pellon.md](personas/Maria_Nunez-Polo_Pellon.md) |
| `P007` | -2 | Cilinio Álvarez Vidal (Abuelo materno) | `deceased` | `strong_signal` | `partial` | [Cilinio_Abuelo_Materno.md](personas/Cilinio_Abuelo_Materno.md) |
| `P023` | -2 | Eloina Álvarez Vidal (Tía abuela materna) | `unknown` | `moderate_signal` | `stub` | [Eloina_Alvarez_Vidal.md](personas/Eloina_Alvarez_Vidal.md) |
| `P024` | -2 | Carmina Álvarez Vidal (Tía abuela materna) | `unknown` | `moderate_signal` | `stub` | [Carmina_Alvarez_Vidal.md](personas/Carmina_Alvarez_Vidal.md) |
| `P025` | -2 | Antonio Álvarez Vidal (Tío abuelo materno) | `deceased` | `moderate_signal` | `stub` | [Antonio_Alvarez_Vidal.md](personas/Antonio_Alvarez_Vidal.md) |
| `P026` | -2 | Hortensia Álvarez Vidal (Tía abuela materna) | `deceased` | `moderate_signal` | `stub` | [Hortensia_Alvarez_Vidal.md](personas/Hortensia_Alvarez_Vidal.md) |
| `P027` | -2 | Merinda Álvarez Vidal (Tía abuela materna) | `unknown` | `moderate_signal` | `stub` | [Merinda_Alvarez_Vidal.md](personas/Merinda_Alvarez_Vidal.md) |
| `P028` | -2 | Ángel Álvarez Vidal (Tío abuelo materno) | `deceased` | `moderate_signal` | `stub` | [Ángel_Alvarez_Vidal.md](personas/Ángel_Alvarez_Vidal.md) |
| `P008` | -2 | Emma Rodríguez Tagarro (Abuela materna) | `unknown` | `strong_signal` | `partial` | [Emma_Abuela_Materna.md](personas/Emma_Abuela_Materna.md) |
| `P003` | -1 | Eduardo Ugarte Núñez-Polo (Padre) | `unknown` | `strong_signal` | `partial` | [Padre_Ugarte.md](personas/Padre_Ugarte.md) |
| `P004` | -1 | Yolanda Álvarez Rodríguez (Madre) | `unknown` | `strong_signal` | `partial` | [Madre_Alvarez.md](personas/Madre_Alvarez.md) |
| `P010` | -1 | María Emma Álvarez Rodríguez (Tía materna) | `living` | `strong_signal` | `partial` | [Emma_Tia_Materna.md](personas/Emma_Tia_Materna.md) |
| `P011` | -1 | Ramón Arteaga Ranero (Tío político) | `living` | `strong_signal` | `partial` | [Ramon_Arteaga.md](personas/Ramon_Arteaga.md) |
| `P001` | 0 | Eduardo Ugarte Álvarez (raíz) | `living` | `strong_signal` | `partial` | [Eduardo_Ugarte_Alvarez.md](personas/Eduardo_Ugarte_Alvarez.md) |
| `P002` | 0 | Juan Ugarte Álvarez (hermano) | `living` | `strong_signal` | `partial` | [Hermano_Ugarte_Alvarez.md](personas/Hermano_Ugarte_Alvarez.md) |
| `P012` | 0 | Pablo Arteaga Álvarez (primo materno) | `unknown` | `moderate_signal` | `stub` | [Pablo_Primo_Materno.md](personas/Pablo_Primo_Materno.md) |
| `P013` | 0 | Miguel Arteaga Álvarez (primo materno) | `unknown` | `moderate_signal` | `stub` | [Miguel_Primo_Materno.md](personas/Miguel_Primo_Materno.md) |

## Regiones documentadas (`boveda/regiones/`)

- [Cantabria_Santander.md](regiones/Cantabria_Santander.md) — Santander (parroquia de Santiago), Ampuero (Santa María), Laredo, Limpias, San Pantaleón de Aras (Voto) y Santoña (El Dueso).
- [Castilla_y_Leon.md](regiones/Castilla_y_Leon.md) — La Mata del Páramo (San Pedro Bercianos, León), Sorriba del Esla (Cistierna, León — Molino de Teodoro) y Zamora (`D001`).
- [Madrid.md](regiones/Madrid.md) — Residencia actual de `P001`, etapa juvenil de `P006`/`P020`/Mari, registros de `P021` (1965) y referencia de `P016` en Prisiones.

## Apellidos estudiados (`boveda/apellidos/`)

- [Ugarte.md](apellidos/Ugarte.md) — Línea paterna (`P001`, `P002`, `P003`, `P005`, `P014`).
- [Alvarez.md](apellidos/Alvarez.md) — Línea materna (`P001`, `P002`, `P004`, `P010`, `P007`, `P017`).

## Plantillas reutilizables (`boveda/plantillas/`)

- [persona.md](plantillas/persona.md) · [certificado.md](plantillas/certificado.md) · [transcripcion.md](plantillas/transcripcion.md) · [entrevista_oral.md](plantillas/entrevista_oral.md) · [hipotesis.md](plantillas/hipotesis.md) · [carta_borrador.md](plantillas/carta_borrador.md) · [region.md](plantillas/region.md) · [apellido.md](plantillas/apellido.md)

## Recursos y guías en la raíz del repositorio

- **Entrada y reglas**: [EMPEZAR_AQUI.md](../EMPEZAR_AQUI.md) · [README.md](../README.md) · [CLAUDE.md](../CLAUDE.md)
- **Datos y vistas**: [datos/arbol.yaml](../datos/arbol.yaml) · [datos/schema.json](../datos/schema.json) · [datos/arbol.json](../datos/arbol.json) · [datos/arbol.ged](../datos/arbol.ged) · [datos-eduardo.md](../datos-eduardo.md) · [visualizacion/index.html](../visualizacion/index.html)
- **Guías metodológicas**: [como-investigar-y-anadir-personas.md](../guias/como-investigar-y-anadir-personas.md) · [archivos-espana-cantabria.md](../guias/archivos-espana-cantabria.md) · [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md) · [formato-datos-y-gedcom.md](../guias/formato-datos-y-gedcom.md)
- **Listas de verificación**: [antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md) · [entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md) · [verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md) · [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md)
- **Ciclos con IA y revisión humana**: [prompts/README.md](../prompts/README.md) · [tarjetas_revision/README.md](../tarjetas_revision/README.md)
