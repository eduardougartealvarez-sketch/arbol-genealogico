---
id: "P018"
type: person
name: "Teodoro Rodríguez Andrés"
born: "[COMPLETAR]"
died: "[COMPLETAR]"
life_status: "deceased"
family: "Rodríguez"
evidence_tier: "strong_signal"
profile_status: "partial"
sources:
  - "F002"
  - "F011"
  - "F012"
created: "2026-12-23"
updated: "2026-12-24"
tags: [genealogia, persona, rodriguez, castilla-y-leon, leon, sorriba-del-esla, molino, bisabuelo-materno]
---

# Teodoro Rodríguez Andrés

> **Estado vital confirmado (`deceased`)**: Fallecimiento confirmado por la familia el 24/12/2026 (habilitado para investigación documental en línea). Pendiente de acta literal de defunción.

## Información vital

| Campo | Valor | Fuente |
|---|---|---|
| ID en `datos/arbol.yaml` | `P018` | `F002`, `F011`, `F012` |
| Nombre completo | Teodoro Rodríguez Andrés | `F002`, `F011` |
| Sexo | M | `F002`, `F011` |
| Estado vital | `deceased` *(confirmado por la familia el 24/12/2026)* | `F002` |
| Nacimiento (fecha) | `[COMPLETAR]` | — |
| Nacimiento (lugar) | `[COMPLETAR]` | — |
| Defunción (fecha) | `[COMPLETAR]` | — |
| Defunción (lugar) | `[COMPLETAR]` | — |
| Origen / residencia conocida | [Sorriba del Esla, Cistierna, León](../regiones/Castilla_y_Leon.md) | `F002`, `F011`, `F012` |
| Ocupación | Molinero y titular del Molino de Teodoro (Sorriba del Esla) | `F002`, `F011`, `F012` |
| Padre | [Samuel Rodríguez](./Samuel_Rodriguez.md) (`P022`) | `F002`, `F012` |
| Madre | `[COMPLETAR]` *(posible primer apellido «Andrés»)* | — |
| Cónyuge | [Elvia Tagarro Martínez](./Elvia_Tagarro.md) (`P019`) | `F002`, `F012` |
| Hijos | [Emma Rodríguez Tagarro](./Emma_Abuela_Materna.md) (`P008`), Teodoro Rodríguez Tagarro y Emilio Rodríguez Tagarro *(hermanos sin ficha propia por privacidad)* | `F002`, `F012` |

## Biografía

Bisabuelo materno de [Eduardo Ugarte Álvarez](./Eduardo_Ugarte_Alvarez.md), hijo de [Samuel Rodríguez](./Samuel_Rodriguez.md) (`P022`), esposo de [Elvia Tagarro Martínez](./Elvia_Tagarro.md) (`P019`) y padre de [Emma Rodríguez Tagarro](./Emma_Abuela_Materna.md) (`P008`).

- **El Molino de Teodoro (Sorriba del Esla, Cistierna, León)**: heredó el molino harinero tradicional a orillas del río Esla (documentado históricamente desde el Catastro de Ensenada) de su padre Samuel Rodríguez (`P022`), y junto con su esposa Elvia Tagarro (`P019`) lo transmitió a sus hijos Emma (`P008`), Teodoro y Emilio Rodríguez Tagarro (`F002`, `F012`).
- **Afección oficial en el BOE (enero de 1993, `F011`, PDF oficial cotejado)**: Resolución de **11 de enero de 1993** de la Confederación Hidrográfica del Duero (ref. `688-E`, *BOE* núm. 25, 29 de enero de 1993) que convoca a **don Teodoro Rodríguez Andrés** en el **Ayuntamiento de Cistierna el día 2 de marzo de 1993 (10:45 h)** para el levantamiento del acta previa a la ocupación del aprovechamiento hidráulico en Sorriba del Esla, inutilizado por el azud de toma del **Canal Alto de los Payuelos** (cota 920,80 m; proyecto aprobado el 29 de abril de 1989).
- **Prensa y defensa patrimonial (`F012`)**: *Diario de León* dedicó un reportaje en 2008 («El molino de Teodoro se muere») a las reclamaciones de reversión de la familia Rodríguez Tagarro frente a la Confederación Hidrográfica del Duero (CHD). En 2016 la CHD derribó el azud del molino.
- **Descendencia e informante prioritaria (`Q009` / `D002`)**: el 24/12/2026 la familia confirmó (`F002`) que **Beatriz Rodríguez Rodríguez** (autora del artículo de *MOLINUM* de noviembre-diciembre de 2011 sobre el molino) es su **nieta** (prima carnal de `P004`, hija de Teodoro o Emilio Rodríguez Tagarro; padre exacto `[COMPLETAR]`). Es la informante familiar prioritaria para resolver `D002`, acceder al texto íntegro de *MOLINUM* n.º 29 e investigar la generación `-4`.

## Evaluación de evidencia (GPS orientativo)

- **Equivalencia orientativa** *(no sustituye `evidence_tier: strong_signal` ni `profile_status: partial`)*: `Proven` en identidad y titularidad del molino (`F011` Nivel 1 + `F012` + `F002`); `Unresolved` en fechas vitales, madre y año exacto de expropiación (`D002`).
- **Nota de resultado negativo**: búsqueda web en prensa digital y servicios funerarios de León sin esquela indexada a nombre de Teodoro Rodríguez Andrés.

## Fuentes documentales

| ID | Documento | Nivel (1–3) | Grupo de independencia | Ubicación |
|---|---|---|---|---|
| `F002` | Notas dictadas y apuntes previos en `datos-eduardo.md` | 3 (historia oral) | `ORAL-F002` | [datos-eduardo.md](../../datos-eduardo.md) |
| `F011` | BOE núm. 25 (29/01/1993), Res. CHD 11/01/1993 (ref. 688-E) | 1 (boletín oficial) | `OFIC-BOE-1993-MOLINO` | [PDF oficial BOE](https://www.boe.es/boe/dias/1993/01/29/pdfs/B01404-01409.pdf) |
| `F012` | *Diario de León* (2008, 2014, 2016), CHD y ref. *MOLINUM* (nov-dic 2011) | 2 (prensa/revista) | `PRENSA-DL-MOLINO` | [Diario de León 2008](https://www.diariodeleon.es/leon/provincia/80302/26824/molino-teodoro-muere.html) · [molinologia.es](https://molinologia.es/s/acem/item/60) |

## Discrepancias de datos

| ID | Campo | Fuente A | Fuente B | Resolución |
|---|---|---|---|---|
| `D002` | `año_expropiacion_molino` | `F002` + `F011`: acta previa `02/03/1993` / expropiación `1994` | `F012`: pleitos de reversión `~2002` y denegación CHD `2008` | **Abierta**: secuencia aclarada; el número de nov-dic 2011 corresponde a *MOLINUM* n.º 29 (enlace erróneo al n.º 30 en `molinosacem.com`; el n.º 43 es de octubre de 2013 y no incluye este artículo). Pendiente obtener el texto vía Beatriz Rodríguez Rodríguez (`Q009`). |

## Qué completar en esta ficha

1. Contactar con su nieta Beatriz Rodríguez Rodríguez para obtener el texto íntegro del artículo de *MOLINUM* n.º 29 (noviembre-diciembre de 2011, ACEM), resolver `D002` (`Q009`) y confirmar si es hija de Teodoro o Emilio Rodríguez Tagarro.
2. Solicitar actas literales en el Registro Civil de Cistierna y el Archivo Histórico Diocesano de León (nacimiento, matrimonio con `P019` y defunción, además del nombre de su madre de apellido Andrés).
