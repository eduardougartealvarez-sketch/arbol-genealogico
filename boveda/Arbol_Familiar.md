---
type: tree
created: "2026-12-23"
updated: "2026-12-24"
tags: [genealogia, arbol, ugarte, alvarez, estructura]
---

# Árbol Familiar — Eduardo Ugarte Álvarez

Vista estructural y narrativa del árbol familiar (`P001`–`P028`, `FAM001`–`FAM009`, 5 generaciones), sincronizada con [datos/arbol.yaml](../datos/arbol.yaml) y respaldada por las fuentes `F001`–`F013` (historia oral, boletines oficiales y esquelas/prensa).

> **Nota de veracidad y privacidad**: 8 personas constan confirmadas como `deceased` (`P005`, `P006`, `P007`, `P009`, `P016`, `P017`, `P020`, `P021`), 4 como `living` (`P001`, `P002`, `P010`, `P011`) y 16 como `unknown`. No se incluyen fechas exactas de nacimiento ni datos de contacto de personas `living` o `unknown`.

## Manifiesto de fragmentos

Mientras el árbol sea compacto, todas las personas permanecen en este archivo principal. Esta tabla es leída por `scripts/manifiesto_fragmentos.py` y verificada por `scripts/localizador_arbol.py --boveda boveda --check`.

| Archivo | Región | Contenido |
| --- | --- | --- |
| [[Arbol_Familiar]] | Principal | Árbol familiar completo (P001–P028) |

## Esquema ASCII (5 generaciones, 28 personas, 9 familias)

```text
Generación -4 (Tatarabuelos)
└── [P022] Samuel Rodríguez [COMPLETAR] (unknown, moderate_signal) — Molino de Sorriba del Esla
          │ (FAM009)
          ▼
Generación -3 (Bisabuelos)
├── Rama paterna - Ugarte/Martínez (FAM006 -> P005):
│   ├── [P014] José Ugarte Ruiz (unknown, moderate_signal)
│   └── [P015] Alicia Martínez Céspedes (unknown, moderate_signal)
├── Rama paterna - Núñez-Polo/Pellón (FAM007 -> P006, P020, P021 + Mari):
│   └── [P016] Jesús Núñez-Polo Gómez de Zamora (deceased, strong_signal) — Prisiones, 1901
├── Rama materna - Álvarez/Vidal (FAM004 -> P007, P023–P028):
│   ├── [P017] Salustiano Álvarez Pérez (deceased, strong_signal) — La Mata del Páramo
│   └── [P009] Leonisa Vidal Vidal (deceased, strong_signal) — 1916–2019, La Mata del Páramo
└── Rama materna - Rodríguez/Tagarro (FAM008 -> P008 + Teodoro, Emilio):
    ├── [P018] Teodoro Rodríguez Andrés (unknown, strong_signal) — Molino de Teodoro, Sorriba
    └── [P019] Elvia Tagarro Martínez (unknown, moderate_signal) — Molino de Teodoro, Sorriba

Generación -2 (Abuelos y tíos abuelos paternos)
├── Rama paterna (FAM002 -> P003):
│   ├── [P005] Eduardo Ugarte Martínez (deceased, strong_signal) — Veterinario, Cantabria
│   └── [P006] Pilar Núñez-Polo Pellón (deceased, strong_signal) — †2024 Laredo/Ampuero
├── Hermanos de P006 (FAM007):
│   ├── [P020] María Dolores Núñez-Polo Pellón «Loli» (deceased, strong_signal) — †2023 Santander/Voto
│   └── [P021] Alfonso Núñez-Polo Pellón (deceased, strong_signal) — Madrid, †antes de 2024
└── Rama materna (FAM003 -> P004, P010):
    ├── [P007] Cilinio Álvarez Vidal (deceased, strong_signal) — La Mata del Páramo / †2021 Santander
    ├── [P023–P028] Eloina, Carmina, Antonio, Hortensia, Merinda y Ángel Álvarez Vidal (unknown, moderate_signal)
    └── [P008] Emma Rodríguez Tagarro (unknown, strong_signal) — Sorriba del Esla / Prof. Santander

Generación -1 (Progenitores y rama colateral materna)
├── [P003] Eduardo Ugarte Núñez-Polo (unknown, strong_signal) — [F002: cuatro apellidos, D003]
├── [P004] Yolanda Álvarez Rodríguez (unknown, strong_signal)
│         │ (FAM001 -> P001, P002)
│         ▼
│   Generación 0 (Titular y hermano)
│   ├── [P001] Eduardo Ugarte Álvarez (living, strong_signal) — raíz; Cantabria / Madrid
│   └── [P002] Juan Ugarte Álvarez (living, strong_signal)
│
└── Rama colateral materna (FAM005 -> P012, P013):
    ├── [P010] María Emma Álvarez Rodríguez (living, strong_signal) — Santander
    └── [P011] Ramón Arteaga Ranero (living, strong_signal) — Abogado, Santander
              │
              ▼
        Generación 0 (Primos maternos)
        ├── [P012] Pablo Arteaga Álvarez (unknown, moderate_signal)
        └── [P013] Miguel Arteaga Álvarez (unknown, moderate_signal)
```

## Diagrama Mermaid (`P001`–`P028` y `FAM001`–`FAM009`)

```mermaid
flowchart TD
    subgraph G4["Generación -4 (Tatarabuelos)"]
        P022["P022: Samuel Rodríguez (unknown)"]
    end

    subgraph G3["Generación -3 (Bisabuelos)"]
        P014["P014: José Ugarte Ruiz (unknown)"]
        P015["P015: Alicia Martínez Céspedes (unknown)"]
        P016["P016: Jesús Núñez-Polo Gómez de Zamora (deceased)"]
        P017["P017: Salustiano Álvarez Pérez (deceased)"]
        P009["P009: Leonisa Vidal Vidal (deceased)"]
        P018["P018: Teodoro Rodríguez Andrés (unknown)"]
        P019["P019: Elvia Tagarro Martínez (unknown)"]
    end

    subgraph G2["Generación -2 (Abuelos y tíos abuelos)"]
        P005["P005: Eduardo Ugarte Martínez (deceased)"]
        P006["P006: Pilar Núñez-Polo Pellón (deceased)"]
        P020["P020: María Dolores «Loli» Núñez-Polo Pellón (deceased)"]
        P021["P021: Alfonso Núñez-Polo Pellón (deceased)"]
        P007["P007: Cilinio Álvarez Vidal (deceased)"]
        P023["P023: Eloina Álvarez Vidal (unknown)"]
        P024["P024: Carmina Álvarez Vidal (unknown)"]
        P025["P025: Antonio Álvarez Vidal (unknown)"]
        P026["P026: Hortensia Álvarez Vidal (unknown)"]
        P027["P027: Merinda Álvarez Vidal (unknown)"]
        P028["P028: Ángel Álvarez Vidal (unknown)"]
        P008["P008: Emma Rodríguez Tagarro (unknown)"]
    end

    subgraph G1["Generación -1 (Progenitores y rama colateral)"]
        P003["P003: Eduardo Ugarte Núñez-Polo (unknown)"]
        P004["P004: Yolanda Álvarez Rodríguez (unknown)"]
        P010["P010: María Emma Álvarez Rodríguez (living)"]
        P011["P011: Ramón Arteaga Ranero (living)"]
    end

    subgraph G0["Generación 0 (Titular, hermano y primos)"]
        P001["P001: Eduardo Ugarte Álvarez (living · RAÍZ)"]
        P002["P002: Juan Ugarte Álvarez (living)"]
        P012["P012: Pablo Arteaga Álvarez (unknown)"]
        P013["P013: Miguel Arteaga Álvarez (unknown)"]
    end

    FAM009(("FAM009"))
    FAM006(("FAM006"))
    FAM007(("FAM007"))
    FAM004(("FAM004"))
    FAM008(("FAM008"))
    FAM002(("FAM002"))
    FAM003(("FAM003"))
    FAM001(("FAM001"))
    FAM005(("FAM005"))

    P022 --> FAM009 --> P018
    P014 --> FAM006
    P015 --> FAM006
    FAM006 --> P005

    P016 --> FAM007
    FAM007 --> P006
    FAM007 --> P020
    FAM007 --> P021

    P017 --> FAM004
    P009 --> FAM004
    FAM004 --> P007
    FAM004 --> P023
    FAM004 --> P024
    FAM004 --> P025
    FAM004 --> P026
    FAM004 --> P027
    FAM004 --> P028

    P018 --> FAM008
    P019 --> FAM008
    FAM008 --> P008

    P005 --> FAM002
    P006 --> FAM002
    FAM002 --> P003

    P007 --> FAM003
    P008 --> FAM003
    FAM003 --> P004
    FAM003 --> P010

    P003 --> FAM001
    P004 --> FAM001
    FAM001 --> P001
    FAM001 --> P002

    P010 --> FAM005
    P011 --> FAM005
    FAM005 --> P012
    FAM005 --> P013
```

## Índice narrativo por generación

### Generación -4 (Tatarabuelos)

- **Samuel Rodríguez `[COMPLETAR]`** (`P022`, `unknown`, `moderate_signal`, `stub`; propietario anterior del molino de Sorriba del Esla, padre de `P018`) — [Samuel_Rodriguez.md](personas/Samuel_Rodriguez.md)

### Generación -3 (Bisabuelos)

- **José Ugarte Ruiz** (`P014`, `unknown`, `moderate_signal`, `stub`; padre de `P005`) — [José_Ugarte.md](personas/José_Ugarte.md)
- **Alicia Martínez Céspedes** (`P015`, `unknown`, `moderate_signal`, `stub`; madre de `P005`) — [Alicia_Martínez.md](personas/Alicia_Martínez.md)
- **Jesús Núñez-Polo Gómez de Zamora** (`P016`, `deceased`, `strong_signal`, `partial`; n. 1901-03-14, funcionario de Prisiones en El Dueso/Santoña y Madrid, `D001`) — [Jesús_Núñez-Polo.md](personas/Jesús_Núñez-Polo.md)
- **Salustiano Álvarez Pérez** (`P017`, `deceased`, `strong_signal`, `partial`; fallecido antes de 2019, esposo de `P009`, La Mata del Páramo) — [Salustiano_Álvarez.md](personas/Salustiano_Álvarez.md)
- **Leonisa Vidal Vidal** (`P009`, `deceased`, `strong_signal`, `partial`; 1916-03-07 a 2019-09-21, 103 años, La Mata del Páramo) — [Leonisa_Bisabuela_Materna.md](personas/Leonisa_Bisabuela_Materna.md)
- **Teodoro Rodríguez Andrés** (`P018`, `unknown`, `strong_signal`, `partial`; titular del Molino de Teodoro en Sorriba del Esla, BOE enero 1993, `D002`) — [Teodoro_Rodríguez.md](personas/Teodoro_Rodríguez.md)
- **Elvia Tagarro Martínez** (`P019`, `unknown`, `moderate_signal`, `partial`; copropietaria del Molino de Teodoro en Sorriba del Esla) — [Elvia_Tagarro.md](personas/Elvia_Tagarro.md)

### Generación -2 (Abuelos y tíos abuelos paternos)

- **Eduardo Ugarte Martínez** (`P005`, `deceased`, `strong_signal`, `partial`; fallecido antes de julio de 2024; veterinario en Cantabria, BOE 1962 y 1978) — [Eduardo_Abuelo_Paterno.md](personas/Eduardo_Abuelo_Paterno.md)
- **Pilar Núñez-Polo Pellón** (`P006`, `deceased`, `strong_signal`, `partial`; fallecida 2024-07-12 en Laredo, funeral e inhumación en Ampuero) — [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md)
- **María Dolores Núñez-Polo Pellón («Loli»)** (`P020`, `deceased`, `strong_signal`, `partial`; n. entre 1928 y 1929, fallecida 2023-01-18 en Santander, funeral en San Pantaleón de Aras) — [Maria_Dolores_Nunez-Polo_Pellon.md](personas/Maria_Dolores_Nunez-Polo_Pellon.md)
- **Alfonso Núñez-Polo Pellón** (`P021`, `deceased`, `strong_signal`, `stub`; fallecido antes de julio de 2024; documentado en Madrid, OEPM 1965 y BOE) — [Alfonso_Nunez-Polo_Pellon.md](personas/Alfonso_Nunez-Polo_Pellon.md)
- **Cilinio Álvarez Vidal** (`P007`, `deceased`, `strong_signal`, `partial`; n. entre 1935 y 1936 en La Mata del Páramo, fallecido 2021-11-05 en Santander) — [Cilinio_Abuelo_Materno.md](personas/Cilinio_Abuelo_Materno.md)
- **Eloina Álvarez Vidal** (`P023`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Eloina_Alvarez_Vidal.md](personas/Eloina_Alvarez_Vidal.md)
- **Carmina Álvarez Vidal** (`P024`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Carmina_Alvarez_Vidal.md](personas/Carmina_Alvarez_Vidal.md)
- **Antonio Álvarez Vidal** (`P025`, `unknown`, `moderate_signal`, `stub`; hermano de `P007`, `F010`) — [Antonio_Alvarez_Vidal.md](personas/Antonio_Alvarez_Vidal.md)
- **Hortensia Álvarez Vidal** (`P026`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Hortensia_Alvarez_Vidal.md](personas/Hortensia_Alvarez_Vidal.md)
- **Merinda Álvarez Vidal** (`P027`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Merinda_Alvarez_Vidal.md](personas/Merinda_Alvarez_Vidal.md)
- **Ángel Álvarez Vidal** (`P028`, `unknown`, `moderate_signal`, `stub`; hermano de `P007`, `F010`) — [Ángel_Alvarez_Vidal.md](personas/Ángel_Alvarez_Vidal.md)
- **Emma Rodríguez Tagarro** (`P008`, `unknown`, `strong_signal`, `partial`; Sorriba del Esla; profesora en Santander de mayor) — [Emma_Abuela_Materna.md](personas/Emma_Abuela_Materna.md)

### Generación -1 (Progenitores y rama colateral materna)

- **Eduardo Ugarte Núñez-Polo** (`P003`, `unknown`, `strong_signal`, `partial`; cuatro apellidos familiares en `F002`, `D003`; infancia en Ampuero y Laredo, colegio de Limpias) — [Padre_Ugarte.md](personas/Padre_Ugarte.md)
- **Yolanda Álvarez Rodríguez** (`P004`, `unknown`, `strong_signal`, `partial`; «Rodríguez Vidal» en `F002`; colegio de las Mercedarias `Q007`) — [Madre_Alvarez.md](personas/Madre_Alvarez.md)
- **María Emma Álvarez Rodríguez** (`P010`, `living`, `strong_signal`, `partial`; Santander, Quinta Porrúa; colegio de las Mercedarias `Q007`) — [Emma_Tia_Materna.md](personas/Emma_Tia_Materna.md)
- **Ramón Arteaga Ranero** (`P011`, `living`, `strong_signal`, `partial`; abogado en Santander; confirmado en `F009`) — [Ramon_Arteaga.md](personas/Ramon_Arteaga.md)

### Generación 0 (Titular, hermano y primos)

- **Eduardo Ugarte Álvarez** (`P001`, `living`, `strong_signal`, `partial`; persona raíz del árbol) — [Eduardo_Ugarte_Alvarez.md](personas/Eduardo_Ugarte_Alvarez.md)
- **Juan Ugarte Álvarez** (`P002`, `living`, `strong_signal`, `partial`; hermano de `P001`) — [Hermano_Ugarte_Alvarez.md](personas/Hermano_Ugarte_Alvarez.md)
- **Pablo Arteaga Álvarez** (`P012`, `unknown`, `moderate_signal`, `stub`; primo materno, confirmado como nieto «Pablo» en `F009`) — [Pablo_Primo_Materno.md](personas/Pablo_Primo_Materno.md)
- **Miguel Arteaga Álvarez** (`P013`, `unknown`, `moderate_signal`, `stub`; primo materno, confirmado como nieto «Miguel» en `F009`) — [Miguel_Primo_Materno.md](personas/Miguel_Primo_Materno.md)

## Resumen de familias (`FAM001`–`FAM009`)

| Familia | Tipo | Progenitores | Hijos | Nivel de evidencia | Estado de confirmación |
| --- | --- | --- | --- | --- | --- |
| `FAM001` | `parental` | `P003`, `P004` | `P001`, `P002` | `strong_signal` | Confirmada por `F005` y `F009`; pendiente Libro de Familia (`Q001`, `D003`) |
| `FAM002` | `parental` | `P005`, `P006` | `P003` | `strong_signal` | Confirmada por `F005`; pendiente nacimiento/matrimonio Nivel 1 (`Q002`) |
| `FAM003` | `parental` | `P007`, `P008` | `P004`, `P010` | `strong_signal` | Confirmada por `F009`; pendiente nacimiento/matrimonio Nivel 1 (`Q003`) |
| `FAM004` | `parental` | `P017`, `P009` | `P007`, `P023`–`P028` | `strong_signal` | Confirmada por `F010` en La Mata del Páramo |
| `FAM005` | `parental` | `P010`, `P011` | `P012`, `P013` | `strong_signal` | Confirmada por `F009`; apellidos oficiales de `P012`/`P013` pendientes (`Q005`) |
| `FAM006` | `parental` | `P014`, `P015` | `P005` | `moderate_signal` | Oral `F002`; pendiente partida literal de `P005` (`Q009`) |
| `FAM007` | `parental` | `P016` | `P006`, `P020`, `P021` | `moderate_signal` | Falta madre Pellón (hipótesis `F013`) y hermana Mari (`Q002`, `Q008`) |
| `FAM008` | `parental` | `P018`, `P019` | `P008` | `moderate_signal` | Molino de Sorriba del Esla; también Teodoro y Emilio Rodríguez Tagarro (`Q009`) |
| `FAM009` | `parental` | `P022` | `P018` | `moderate_signal` | Falta madre Andrés y cotejo de *MOLINUM* n.º 43 (`Q009`) |

## Personas mencionadas sin ficha propia

Ver [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) (**Mari Núñez-Polo Pellón**, hipótesis **Pilar Pellón García**, hipótesis **María Alicia Ugarte Martínez**, hermanos de `P008` y madre de `P018`).

## Navegación rápida

- [Índice maestro](./_Indice.md) · [Línea temporal](./Linea_Temporal.md) · [Preguntas abiertas](./Preguntas_Abiertas.md) · [Estrategia de investigación](./Estrategia_Investigacion.md)
- Regiones: [Cantabria (Santander)](regiones/Cantabria_Santander.md) · [Castilla y León](regiones/Castilla_y_Leon.md) · [Madrid](regiones/Madrid.md)
- Apellidos: [Ugarte](apellidos/Ugarte.md) · [Álvarez](apellidos/Alvarez.md)
