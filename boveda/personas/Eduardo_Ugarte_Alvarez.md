---
id: "P001"
type: person
name: "Eduardo Ugarte Álvarez"
born: "[COMPLETAR]"
died: null
life_status: "living"
family: "Ugarte Álvarez"
evidence_tier: "moderate_signal"
profile_status: "partial"
sources:
  - "F001"
  - "F002"
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, persona, ugarte, alvarez, cantabria, madrid]
---

# Eduardo Ugarte Álvarez

> **Privacidad activa (`living`)**: Persona viva y raíz del árbol (`P001`). No introducir fecha exacta de nacimiento, dirección postal, teléfono ni correo electrónico en esta ficha ni en `datos/arbol.yaml`.

## Información vital

| Campo | Valor | Fuente |
|---|---|---|
| ID en `datos/arbol.yaml` | `P001` | `F001` |
| Nombre completo | Eduardo Ugarte Álvarez | `F001`, `F002` |
| Sexo | M | `F001` |
| Estado vital | `living` (persona viva) | `F001` |
| Nacimiento (fecha) | `[COMPLETAR]` *(no incluir fecha exacta por privacidad)* | — |
| Nacimiento (lugar) | `[COMPLETAR]` | — |
| Origen familiar | [Cantabria (Santander), España](../regiones/Cantabria_Santander.md) | `F001` |
| Residencia actual | [Madrid, España](../regiones/Madrid.md) | `F001` |
| Ocupación | `[COMPLETAR]` | — |
| Padre | [Eduardo Ugarte Núñezpolo Martínez Pellón [ortografía por confirmar]](./Padre_Ugarte.md) (`P003`) | `F001`, `F002` |
| Madre | [Yolanda Álvarez Rodríguez Vidal](./Madre_Alvarez.md) (`P004`) | `F001`, `F002` |
| Hermano | [Hermano de Eduardo Ugarte Álvarez [COMPLETAR]](./Hermano_Ugarte_Alvarez.md) (`P002`) | `F001` |
| Apellidos | [Ugarte](../apellidos/Ugarte.md) · [Álvarez](../apellidos/Alvarez.md) | `F001` |

## Biografía

Eduardo Ugarte Álvarez es la persona raíz (`generacion: 0`) de este proyecto genealógico. Su nombre completo figura en `F001` y `F002`; el origen declarado en Cantabria (Santander), la residencia actual en Madrid y la existencia de un hermano (`P002`, datos pendientes de completar) proceden exclusivamente de `F001` (no constan en [datos-eduardo.md](../../datos-eduardo.md)).

`[COMPLETAR]`: Añade aquí únicamente notas biográficas generales que desees conservar (sin fechas exactas ni datos sensibles de contacto).

## Evaluación de evidencia (GPS orientativo)

- **Equivalencia orientativa** *(no sustituye `evidence_tier: moderate_signal` ni `profile_status: partial`)*: `Unresolved` (solo fuentes de historia oral Nivel 3; ninguna relación está `Proven` sin documentación Nivel 1).
- **Verificación arista por arista**: los vínculos `P001 -> P003`, `P001 -> P004` y `P001 <-> P002` deben comprobarse por separado con el Libro de Familia o certificados literales; un campo en blanco equivale a desconocido, no a negación.
- **Independencia de fuentes**: `F001` y `F002` comparten el mismo informante principal (`P001`), por lo que `ORAL-F001` y `ORAL-F002` no se suman como dos pruebas independientes.
- **Criterio de refutación**: un certificado literal de nacimiento con otra filiación o localidad refutaría los datos de partida.

## Fuentes documentales

| ID | Documento | Nivel (1–3) | Informante | Grupo de independencia | Ubicación |
|---|---|---|---|---|---|
| `F001` | Declaración inicial de datos conocidos | 3 (historia oral) | Eduardo Ugarte Álvarez (`P001`) | `ORAL-F001` | [Registro_Investigacion.md](../Registro_Investigacion.md) |
| `F002` | Notas dictadas por Eduardo Ugarte Álvarez | 3 (historia oral) | Eduardo Ugarte Álvarez (`P001`) | `ORAL-F002` *(mismo informante que `ORAL-F001`)* | [datos-eduardo.md](../../datos-eduardo.md) |

## Discrepancias de datos

| Campo | Fuente A | Fuente B | Resolución |
|---|---|---|---|
| — | Ninguna discrepancia registrada por el momento | — | — |

## Qué completar en esta ficha

1. Confirmar localidad de nacimiento (solo ciudad/provincia si deseas registrarla, nunca fecha exacta mientras `life_status: living`).
2. Opcionalmente añadir ocupación general o contexto familiar en `datos/arbol.yaml` y en esta ficha.
3. Si deseas documentar tus padres y abuelos con fuentes Nivel 1, consultar el Libro de Familia familiar y registrar cada acta en [Inventario_Datos.md](../Inventario_Datos.md) (manteniendo los escaneos originales fuera del repositorio).
