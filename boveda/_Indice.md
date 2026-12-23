---
type: index
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, indice, boveda, ugarte, alvarez]
---

# Índice Maestro de la Bóveda — Eduardo Ugarte Álvarez

Bóveda de investigación genealógica de **Eduardo Ugarte Álvarez**, sincronizada con la fuente de verdad estructurada en [datos/arbol.yaml](../datos/arbol.yaml) y las notas dictadas de historia oral en [datos-eduardo.md](../datos-eduardo.md).

> **Aviso de privacidad**: Las 13 personas registradas actualmente (`P001`–`P013`) constan como `living` o `unknown`. No busques ninguna de ellas en la web ni registres fechas exactas de nacimiento/defunción, domicilios, teléfonos o correos electrónicos. Consulta [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md) y [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md).

## Estadísticas actuales del árbol

| Indicador | Valor actual | Detalle |
| --- | ---: | --- |
| Generaciones | 4 | De Generación `-3` (bisabuelos) a Generación `0` (titular, hermano y primos) |
| Personas registradas | 13 | `P001`–`P013` (4 `living`, 9 `unknown`, 0 `deceased` confirmados) |
| Familias registradas | 5 | `FAM001`–`FAM005` (4 de tipo `parental`, 1 de tipo `pareja` por confirmar) |
| Fuentes registradas | 2 | `F001` y `F002` (ambas Nivel 3, historia oral; mismo informante principal `P001`) |
| Discrepancias formales | 0 | Sin contradicciones formales entre documentos aún; dudas ortográficas y de atribución abiertas |
| Preguntas abiertas | 7 | `Q001`–`Q007` (3 de prioridad `alta`, 4 de prioridad `media`) |
| Calidad de evidencia (`evidence_tier`) | 0 / 4 / 9 | 0 `strong_signal`, 4 `moderate_signal` (`P001`, `P002`, `P004`, `P010`), 9 `speculative` |
| Completitud (`profile_status`) | 0 / 4 / 9 | 0 `complete`, 4 `partial` (`P001`, `P003`, `P004`, `P010`), 9 `stub` |

*Nota sobre independencia de fuentes*: `F001` (`ORAL-F001`) y `F002` (`ORAL-F002`) comparten el mismo informante principal (`P001`), por lo que no se suman como dos pruebas independientes entre sí.

## Modelo desacoplado de evaluación (`evidence_tier` y `profile_status`)

En este repositorio nunca se mezcla la solidez de la prueba con la cantidad de datos rellenos, y **nunca se usa la clave prohibida `confidence:`**. Se mantienen dos ejes independientes junto con una equivalencia orientativa del estándar GPS (*Genealogical Proof Standard*):

- **`evidence_tier` (`nivel_evidencia` en YAML)** — calidad de la evidencia:
  - `strong_signal`: fuente primaria Nivel 1 decisiva o dos o más fuentes independientes concordantes sin contradicción. *(Orientación GPS: `Proven` solo cuando exista documentación independiente suficiente y razonamiento escrito).*
  - `moderate_signal`: evidencia creíble pero incompleta, indirecta o de historia oral directa del titular con ambigüedad menor. *(Orientación GPS: `Unresolved` / `Probable`, pendiente de contraste Nivel 1).*
  - `speculative`: fuente única terciaria, inferencia por apellido, ortografía aproximada o vínculo/contradicción sin resolver. *(Orientación GPS: `Possible` / `Unresolved`).*
- **`profile_status` (`estado_perfil` en YAML)** — grado de completitud de la ficha:
  - `complete`: mayoría de hechos vitales y relaciones clave documentados.
  - `partial`: algunos hechos registrados, pero faltan datos esenciales.
  - `stub`: únicamente nombre o marcador `[COMPLETAR]` y pista mínima.

## Los 9 archivos núcleo de la bóveda

| Archivo | Función principal |
| --- | --- |
| [_Indice.md](./_Indice.md) | Este índice maestro de navegación y métricas actuales |
| [Arbol_Familiar.md](./Arbol_Familiar.md) | Árbol ASCII, diagrama Mermaid, manifiesto de fragmentos e índice narrativo `P001`–`P013` |
| [Registro_Investigacion.md](./Registro_Investigacion.md) | Diario cronológico de búsquedas positivas y negativas (incluye `F001`) |
| [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) | Registro priorizado de las 7 preguntas abiertas (`Q001`–`Q007`) |
| [Inventario_Datos.md](./Inventario_Datos.md) | Catálogo de documentos físicos, fotografías y fuentes disponibles o pendientes |
| [Linea_Temporal.md](./Linea_Temporal.md) | Cronología por etapas vitales sin fechas inventadas y metodología de estimación por intervalos |
| [Red_Testigos.md](./Red_Testigos.md) | Padrinos, testigos, informantes y personas clave del entorno documental |
| [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) | Menciones sin identificar o sin ficha propia (p. ej., Loli y Mari, hermanas de `P006`; bisabuelo materno desconocido en `FAM004`) |
| [Estrategia_Investigacion.md](./Estrategia_Investigacion.md) | Plan de investigación por fases para Cantabria, Castilla y León y Madrid |

## Fichas de personas (`boveda/personas/`)

| ID | Gen. | Persona | Estado vital | `evidence_tier` | `profile_status` | Ficha |
| --- | ---: | --- | --- | --- | --- | --- |
| `P009` | -3 | Leonisa `[?]` `[COMPLETAR]` (Bisabuela materna) | `unknown` | `speculative` | `stub` | [Leonisa_Bisabuela_Materna.md](personas/Leonisa_Bisabuela_Materna.md) |
| `P005` | -2 | Eduardo `[COMPLETAR]` (Abuelo paterno) | `unknown` | `speculative` | `stub` | [Eduardo_Abuelo_Paterno.md](personas/Eduardo_Abuelo_Paterno.md) |
| `P006` | -2 | Pilar `[COMPLETAR]` (Abuela paterna) | `unknown` | `speculative` | `stub` | [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md) |
| `P007` | -2 | Cilinio `[?]` `[COMPLETAR]` (Abuelo materno) | `unknown` | `speculative` | `stub` | [Cilinio_Abuelo_Materno.md](personas/Cilinio_Abuelo_Materno.md) |
| `P008` | -2 | Emma `[COMPLETAR]` (Abuela materna) | `unknown` | `speculative` | `stub` | [Emma_Abuela_Materna.md](personas/Emma_Abuela_Materna.md) |
| `P003` | -1 | Eduardo Ugarte Núñezpolo Martínez Pellón `[ortografía por confirmar]` | `unknown` | `speculative` | `partial` | [Padre_Ugarte.md](personas/Padre_Ugarte.md) |
| `P004` | -1 | Yolanda Álvarez Rodríguez Vidal | `unknown` | `moderate_signal` | `partial` | [Madre_Alvarez.md](personas/Madre_Alvarez.md) |
| `P010` | -1 | Emma `[COMPLETAR]` (Tía materna) | `living` | `moderate_signal` | `partial` | [Emma_Tia_Materna.md](personas/Emma_Tia_Materna.md) |
| `P011` | -1 | Ramón Arteaga `[COMPLETAR]` | `living` | `speculative` | `stub` | [Ramon_Arteaga.md](personas/Ramon_Arteaga.md) |
| `P001` | 0 | Eduardo Ugarte Álvarez (raíz) | `living` | `moderate_signal` | `partial` | [Eduardo_Ugarte_Alvarez.md](personas/Eduardo_Ugarte_Alvarez.md) |
| `P002` | 0 | Hermano de Eduardo Ugarte Álvarez `[COMPLETAR]` | `living` | `moderate_signal` | `stub` | [Hermano_Ugarte_Alvarez.md](personas/Hermano_Ugarte_Alvarez.md) |
| `P012` | 0 | Pablo `[COMPLETAR]` (Primo materno) | `unknown` | `speculative` | `stub` | [Pablo_Primo_Materno.md](personas/Pablo_Primo_Materno.md) |
| `P013` | 0 | Miguel `[COMPLETAR]` (Primo materno) | `unknown` | `speculative` | `stub` | [Miguel_Primo_Materno.md](personas/Miguel_Primo_Materno.md) |

## Regiones documentadas (`boveda/regiones/`)

- [Cantabria_Santander.md](regiones/Cantabria_Santander.md) — Santander, Ampuero, Laredo y Limpias (eje principal conocido en `F001` y `F002`).
- [Castilla_y_Leon.md](regiones/Castilla_y_Leon.md) — «La Mata» y entorno de Cistierna (provincia de León; hipótesis `speculative` de la rama materna en `F002`).
- [Madrid.md](regiones/Madrid.md) — Residencia actual de `P001` (`F001`) y etapa juvenil de `P006` con sus hermanas Loli y Mari (`F002`).

## Apellidos estudiados (`boveda/apellidos/`)

- [Ugarte.md](apellidos/Ugarte.md) — Línea paterna (`P001`, `P003`; inferido en `P005`, pendiente de confirmación Nivel 1).
- [Alvarez.md](apellidos/Alvarez.md) — Línea materna (`P001`, `P004`; pendiente de confirmación en `P007` y `P010`).

## Plantillas reutilizables (`boveda/plantillas/`)

- [persona.md](plantillas/persona.md) — Nueva ficha de persona (`P014`, etc.).
- [certificado.md](plantillas/certificado.md) — Vaciado de partidas literales del Registro Civil o sacramentales.
- [transcripcion.md](plantillas/transcripcion.md) — Transcripción literal de documentos históricos.
- [entrevista_oral.md](plantillas/entrevista_oral.md) — Registro estructurado de entrevistas familiares.
- [hipotesis.md](plantillas/hipotesis.md) — Evaluación de hipótesis genealógicas y criterios de refutación.
- [carta_borrador.md](plantillas/carta_borrador.md) — Borradores de solicitud a archivos y registros.
- [region.md](plantillas/region.md) — Nueva ficha geográfica y tabla de cobertura/lagunas.
- [apellido.md](plantillas/apellido.md) — Nueva nota de apellido y variantes ortográficas.

## Recursos y guías en la raíz del repositorio

- **Entrada y reglas**: [EMPEZAR_AQUI.md](../EMPEZAR_AQUI.md) · [README.md](../README.md) · [CLAUDE.md](../CLAUDE.md)
- **Datos y vistas**: [datos/arbol.yaml](../datos/arbol.yaml) · [datos/schema.json](../datos/schema.json) · [datos/arbol.json](../datos/arbol.json) · [datos/arbol.ged](../datos/arbol.ged) · [datos-eduardo.md](../datos-eduardo.md) · [visualizacion/index.html](../visualizacion/index.html)
- **Guías metodológicas**:
  - [como-investigar-y-anadir-personas.md](../guias/como-investigar-y-anadir-personas.md)
  - [archivos-espana-cantabria.md](../guias/archivos-espana-cantabria.md)
  - [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md)
  - [formato-datos-y-gedcom.md](../guias/formato-datos-y-gedcom.md)
- **Listas de verificación**:
  - [antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md)
  - [entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md)
  - [verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md)
  - [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md)
- **Ciclos con IA y revisión humana**:
  - [prompts/README.md](../prompts/README.md)
  - [tarjetas_revision/README.md](../tarjetas_revision/README.md)
