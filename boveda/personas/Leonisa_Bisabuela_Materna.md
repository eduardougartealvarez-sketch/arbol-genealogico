---
id: "P009"
type: person
name: "Leonisa [?] [COMPLETAR] (Bisabuela materna)"
born: "[COMPLETAR]"
died: "[COMPLETAR]"
life_status: "unknown"
family: "Álvarez"
evidence_tier: "speculative"
profile_status: "stub"
sources:
  - "F002"
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, persona, castilla-y-leon, bisabuela-materna]
---

# Leonisa [?] [COMPLETAR] (Bisabuela materna)

> **Privacidad activa (`unknown`)**: Aunque por generación (`-3`) es muy probable que haya fallecido, su estado vital no se cambia a `deceased` hasta contar con confirmación explícita o documento. No introducir fechas inventadas ni exactas sin fuente.
> **Nombre aproximado**: Recogido en `F002` como «Leonisa o algo así»; confirmar ortografía real en fuente Nivel 1.

## Información vital

| Campo | Valor | Fuente |
|---|---|---|
| ID en `datos/arbol.yaml` | `P009` | `F002` |
| Nombre completo | Leonisa `[?]` `[COMPLETAR apellidos]` | `F002` |
| Sexo | F | `F002` |
| Estado vital | `unknown` (`[COMPLETAR]`) | — |
| Nacimiento (fecha) | `[COMPLETAR]` | — |
| Nacimiento (lugar) | `[COMPLETAR]` *(comprobar conexión con La Mata, Castilla y León)* | — |
| Defunción (fecha) | `[COMPLETAR]` | — |
| Defunción (lugar) | `[COMPLETAR]` | — |
| Pareja / Cónyuge | `[COMPLETAR]` | — |
| Hijos | [Cilinio [?] [COMPLETAR] (Abuelo materno)](./Cilinio_Abuelo_Materno.md) (`P007`) | `F002` |

## Biografía

Bisabuela materna de [Eduardo Ugarte Álvarez](./Eduardo_Ugarte_Alvarez.md) (madre del abuelo materno `P007`, Cilinio `[?]`). Es actualmente el antepasado registrado en la generación más antigua del árbol (`generacion: -3`).

Según las notas dictadas (`F002`), se llamaba «Leonisa o algo así». No constan todavía apellidos, fechas, cónyuge ni lugar exacto de nacimiento, aunque su hijo `P007` era originario de «La Mata» en [Castilla y León](../regiones/Castilla_y_Leon.md).

`[COMPLETAR]`: Confirmar nombre exacto (p. ej. Leonisa, Leonisia, Dionisia u otra variante según registro), apellidos, identidad del **bisabuelo materno desconocido** (cónyuge de `P009` y padre de `P007` en `FAM004`) y fechas vitales.

## Evaluación de evidencia (GPS orientativo)

- **Equivalencia orientativa** *(no sustituye `evidence_tier: speculative` ni `profile_status: stub`)*: `Possible` / `Unresolved` (fuente única oral Nivel 3; nombre aproximado «Leonisa o algo así»).
- **Verificación arista por arista**: el vínculo `P009 -> P007` requiere confirmación literal (nacimiento o matrimonio de `P007`); el progenitor paterno de `P007` (cónyuge de `P009`) permanece expresamente vacío (`[COMPLETAR]`) en `FAM004`.
- **Criterio de refutación**: el acta literal de nacimiento de `P007` refutaría la grafía o la identidad si figura otra madre.

## Fuentes documentales

| ID | Documento | Nivel (1–3) | Informante | Grupo de independencia | Ubicación |
|---|---|---|---|---|---|
| `F002` | Notas dictadas por Eduardo Ugarte Álvarez | 3 (historia oral) | Eduardo Ugarte Álvarez (`P001`) | `ORAL-F002` | [datos-eduardo.md](../../datos-eduardo.md) |

## Discrepancias de datos

| Campo | Fuente A | Fuente B | Resolución |
|---|---|---|---|
| — | Ninguna discrepancia formal; pendiente verificar nombre aproximado `Leonisa [?]` | — | Ver `Q003` en [Preguntas_Abiertas.md](../Preguntas_Abiertas.md) |

## Qué completar en esta ficha

1. Obtener el certificado literal de nacimiento o matrimonio de `P007` (una vez confirmada la localidad exacta de «La Mata» en Castilla y León): ese documento indicará el nombre exacto y ambos apellidos de `P009` y de su cónyuge.
2. Registrar al cónyuge de `P009` como nueva persona (`P014` o siguiente ID libre) y completar `FAM004` en `datos/arbol.yaml`.
