---
type: tree
created: "2026-12-23"
updated: "2026-12-24"
tags: [genealogia, arbol, ugarte, alvarez, estructura]
---

# Árbol Familiar — Eduardo Ugarte Álvarez

Vista estructural y narrativa del árbol familiar (`P001`–`P031`, `FAM001`–`FAM009`, 5 generaciones), sincronizada con [datos/arbol.yaml](../datos/arbol.yaml) y respaldada por las fuentes `F001`–`F018` (historia oral, boletines oficiales y esquelas/prensa).

> **Política de búsqueda y datos**: `privacidad_personas_vivas: false` — sin restricciones de búsqueda (web o archivo) ni de registro de fechas para personas vivas (`living`), sin confirmar (`unknown`) ni fallecidas (`deceased`). Constan 18 personas `deceased`, 9 `living` (`P001`, `P002`, `P003`, `P004`, `P008`, `P010`, `P011`, `P012`, `P013`) y 4 `unknown` (`P023`, `P024`, `P027`, `P031`).

## Manifiesto de fragmentos

Mientras el árbol sea compacto, todas las personas permanecen en este archivo principal. Esta tabla es leída por `scripts/manifiesto_fragmentos.py` y verificada por `scripts/localizador_arbol.py --boveda boveda --check`.

| Archivo | Región | Contenido |
| --- | --- | --- |
| [[Arbol_Familiar]] | Principal | Árbol familiar completo (P001–P031) |

## Esquema ASCII (5 generaciones, 31 personas, 9 familias)

```text
Generación -4 (Tatarabuelos)
└── [P022] Samuel Rodríguez [COMPLETAR] (deceased, moderate_signal) — Molino de Sorriba del Esla
          │ (FAM009)
          ▼
Generación -3 (Bisabuelos)
├── Rama paterna - Ugarte/Martínez (FAM006 -> P005, P030):
│   ├── [P014] José Ugarte Ruiz (deceased, moderate_signal)
│   └── [P015] Alicia Martínez Céspedes (deceased, moderate_signal)
├── Rama paterna - Núñez-Polo/Pellón (FAM007 -> P006, P020, P021, P031):
│   ├── [P016] Jesús Núñez-Polo Gómez de Zamora (deceased, strong_signal) — Prisiones, 1901
│   └── [P029] Pilar Pellón García (deceased, moderate_signal) — San Pantaleón de Aras
├── Rama materna - Álvarez/Vidal (FAM004 -> P007, P023–P028):
│   ├── [P017] Salustiano Álvarez Pérez (deceased, strong_signal) — La Mata del Páramo
│   └── [P009] Leonisa Vidal Vidal (deceased, strong_signal) — 1916–2019, La Mata del Páramo
└── Rama materna - Rodríguez/Tagarro (FAM008 -> P008 + Teodoro, Emilio):
    ├── [P018] Teodoro Rodríguez Andrés (deceased, strong_signal) — Molino de Teodoro, Sorriba
    └── [P019] Elvia Tagarro Martínez (deceased, moderate_signal) — Molino de Teodoro, Sorriba

Generación -2 (Abuelos y tíos abuelos)
├── Rama paterna (FAM002 -> P003):
│   ├── [P005] Eduardo Ugarte Martínez (deceased, strong_signal) — Veterinario, Cantabria
│   ├── [P030] María Alicia Ugarte Martínez (deceased, strong_signal) — †2014-11-16 Ampuero
│   └── [P006] Pilar Núñez-Polo Pellón (deceased, strong_signal) — †2024 Laredo/Ampuero
├── Hermanos de P006 (FAM007):
│   ├── [P020] María Dolores Núñez-Polo Pellón «Loli» (deceased, strong_signal) — †2023 Santander/Voto
│   ├── [P021] Alfonso Núñez-Polo Pellón (deceased, strong_signal) — Madrid, †antes de 2023
│   └── [P031] María Núñez-Polo Pellón «Mari» (unknown, strong_signal) — Madrid (juventud)
└── Rama materna (FAM003 -> P004, P010):
    ├── [P007] Cilinio Álvarez Vidal (deceased, strong_signal) — 1936–2021, La Mata / Santander
    ├── [P023–P028] Eloina, Carmina y Merinda (unknown); Antonio, Hortensia y Ángel († antes de 2019, deceased)
    └── [P008] Emma Rodríguez Tagarro (living, strong_signal) — n. 1943-07-05, Sorriba del Esla / Prof. Santander

Generación -1 (Progenitores y rama colateral materna)
├── [P003] Eduardo Ugarte Núñez-Polo (living, strong_signal) — n. 1965-07-26 [F002: cuatro apellidos, D003]
├── [P004] Yolanda Álvarez Rodríguez (living, strong_signal) — n. 1970-09-28
│         │ (FAM001 -> P001, P002)
│         ▼
│   Generación 0 (Titular y hermano)
│   ├── [P001] Eduardo Ugarte Álvarez (living, strong_signal) — raíz, n. 2003-10-22; Cantabria / Madrid
│   └── [P002] Juan Ugarte Álvarez (living, strong_signal) — n. 2005-10-02
│
└── Rama colateral materna (FAM005 -> P012, P013):
    ├── [P010] María Emma Álvarez Rodríguez (living, strong_signal) — n. 1968-10-26, Santander
    └── [P011] Ramón Arteaga Ranero (living, strong_signal) — Abogado, Santander
              │
              ▼
        Generación 0 (Primos maternos)
        ├── [P012] Pablo Arteaga Álvarez (living, moderate_signal) — n. 2000-04-11
        └── [P013] Miguel Arteaga Álvarez (living, moderate_signal) — n. 2002-12-30
```

## Diagrama Mermaid (`P001`–`P031` y `FAM001`–`FAM009`)

```mermaid
flowchart TD
    subgraph G4["Generación -4 (Tatarabuelos)"]
        P022["P022: Samuel Rodríguez (deceased)"]
    end

    subgraph G3["Generación -3 (Bisabuelos)"]
        P014["P014: José Ugarte Ruiz (deceased)"]
        P015["P015: Alicia Martínez Céspedes (deceased)"]
        P016["P016: Jesús Núñez-Polo Gómez de Zamora (deceased)"]
        P029["P029: Pilar Pellón García (deceased)"]
        P017["P017: Salustiano Álvarez Pérez (deceased)"]
        P009["P009: Leonisa Vidal Vidal (deceased)"]
        P018["P018: Teodoro Rodríguez Andrés (deceased)"]
        P019["P019: Elvia Tagarro Martínez (deceased)"]
    end

    subgraph G2["Generación -2 (Abuelos y tíos abuelos)"]
        P005["P005: Eduardo Ugarte Martínez (deceased)"]
        P030["P030: María Alicia Ugarte Martínez (deceased)"]
        P006["P006: Pilar Núñez-Polo Pellón (deceased)"]
        P020["P020: María Dolores «Loli» Núñez-Polo Pellón (deceased)"]
        P021["P021: Alfonso Núñez-Polo Pellón (deceased)"]
        P031["P031: María «Mari» Núñez-Polo Pellón (unknown)"]
        P007["P007: Cilinio Álvarez Vidal (deceased)"]
        P023["P023: Eloina Álvarez Vidal (unknown)"]
        P024["P024: Carmina Álvarez Vidal (unknown)"]
        P025["P025: Antonio Álvarez Vidal (deceased)"]
        P026["P026: Hortensia Álvarez Vidal (deceased)"]
        P027["P027: Merinda Álvarez Vidal (unknown)"]
        P028["P028: Ángel Álvarez Vidal (deceased)"]
        P008["P008: Emma Rodríguez Tagarro (living)"]
    end

    subgraph G1["Generación -1 (Progenitores y rama colateral)"]
        P003["P003: Eduardo Ugarte Núñez-Polo (living)"]
        P004["P004: Yolanda Álvarez Rodríguez (living)"]
        P010["P010: María Emma Álvarez Rodríguez (living)"]
        P011["P011: Ramón Arteaga Ranero (living)"]
    end

    subgraph G0["Generación 0 (Titular, hermano y primos)"]
        P001["P001: Eduardo Ugarte Álvarez (living · RAÍZ)"]
        P002["P002: Juan Ugarte Álvarez (living)"]
        P012["P012: Pablo Arteaga Álvarez (living)"]
        P013["P013: Miguel Arteaga Álvarez (living)"]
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
    FAM006 --> P030

    P016 --> FAM007
    P029 --> FAM007
    FAM007 --> P006
    FAM007 --> P020
    FAM007 --> P021
    FAM007 --> P031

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

- **Samuel Rodríguez `[COMPLETAR]`** (`P022`, `deceased`, `moderate_signal`, `stub`; propietario anterior del molino de Sorriba del Esla, padre de `P018`) — [Samuel_Rodriguez.md](personas/Samuel_Rodriguez.md)

### Generación -3 (Bisabuelos)

- **José Ugarte Ruiz** (`P014`, `deceased`, `moderate_signal`, `stub`; padre de `P005` y `P030`) — [José_Ugarte.md](personas/José_Ugarte.md)
- **Alicia Martínez Céspedes** (`P015`, `deceased`, `moderate_signal`, `stub`; madre de `P005` y `P030`) — [Alicia_Martínez.md](personas/Alicia_Martínez.md)
- **Jesús Núñez-Polo Gómez de Zamora** (`P016`, `deceased`, `strong_signal`, `partial`; n. 1901-03-14, f. después de 1960, funcionario de Prisiones en Alcalá y El Dueso/Santoña; depósito en Matacán 1960; `D001` resuelta) — [Jesús_Núñez-Polo.md](personas/Jesús_Núñez-Polo.md)
- **Pilar Pellón García** (`P029`, `deceased`, `moderate_signal`, `partial`; San Pantaleón de Aras, Voto, Cantabria; esposa de `P016`) — [Pilar_Pellon_Garcia.md](personas/Pilar_Pellon_Garcia.md)
- **Salustiano Álvarez Pérez** (`P017`, `deceased`, `strong_signal`, `partial`; fallecido antes de 2019, esposo de `P009`, La Mata del Páramo) — [Salustiano_Álvarez.md](personas/Salustiano_Álvarez.md)
- **Leonisa Vidal Vidal** (`P009`, `deceased`, `strong_signal`, `partial`; 1916-03-07 a 2019-09-21, 103 años, La Mata del Páramo) — [Leonisa_Bisabuela_Materna.md](personas/Leonisa_Bisabuela_Materna.md)
- **Teodoro Rodríguez Andrés** (`P018`, `deceased`, `strong_signal`, `partial`; titular del Molino de Teodoro en Sorriba del Esla, BOE enero 1993, `D002`) — [Teodoro_Rodríguez.md](personas/Teodoro_Rodríguez.md)
- **Elvia Tagarro Martínez** (`P019`, `deceased`, `moderate_signal`, `partial`; copropietaria del Molino de Teodoro en Sorriba del Esla) — [Elvia_Tagarro.md](personas/Elvia_Tagarro.md)

### Generación -2 (Abuelos y tíos abuelos paternos)

- **Eduardo Ugarte Martínez** (`P005`, `deceased`, `strong_signal`, `partial`; fallecido antes de julio de 2024; veterinario en Cantabria, BOE 1962 y 1978) — [Eduardo_Abuelo_Paterno.md](personas/Eduardo_Abuelo_Paterno.md)
- **María Alicia Ugarte Martínez** (`P030`, `deceased`, `strong_signal`, `partial`; n. est. 1923–1924, f. 2014-11-16 en Ampuero, hermana de `P005`) — [Maria_Alicia_Ugarte_Martinez.md](personas/Maria_Alicia_Ugarte_Martinez.md)
- **Pilar Núñez-Polo Pellón** (`P006`, `deceased`, `strong_signal`, `partial`; fallecida 2024-07-12 en Laredo, funeral e inhumación en Ampuero) — [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md)
- **María Dolores Núñez-Polo Pellón («Loli»)** (`P020`, `deceased`, `strong_signal`, `partial`; n. entre 1928 y 1929, fallecida 2023-01-18 en Santander, funeral en San Pantaleón de Aras) — [Maria_Dolores_Nunez-Polo_Pellon.md](personas/Maria_Dolores_Nunez-Polo_Pellon.md)
- **Alfonso Núñez-Polo Pellón** (`P021`, `deceased`, `strong_signal`, `stub`; fallecido antes de enero de 2023; documentado en Madrid, *Productos S. Arango, S.L.* 1957 y OEPM 1975) — [Alfonso_Nunez-Polo_Pellon.md](personas/Alfonso_Nunez-Polo_Pellon.md)
- **María Núñez-Polo Pellón («Mari»)** (`P031`, `unknown`, `strong_signal`, `stub`; hermana de `P006`, `P020` y `P021`) — [Maria_Nunez-Polo_Pellon.md](personas/Maria_Nunez-Polo_Pellon.md)
- **Cilinio Álvarez Vidal** (`P007`, `deceased`, `strong_signal`, `partial`; 1936-09-16 a 2021-11-05, La Mata del Páramo / Santander; Ingeniero Técnico de Minas, COITMinas n.º 1059) — [Cilinio_Abuelo_Materno.md](personas/Cilinio_Abuelo_Materno.md)
- **Eloina Álvarez Vidal** (`P023`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Eloina_Alvarez_Vidal.md](personas/Eloina_Alvarez_Vidal.md)
- **Carmina Álvarez Vidal** (`P024`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Carmina_Alvarez_Vidal.md](personas/Carmina_Alvarez_Vidal.md)
- **Antonio Álvarez Vidal** (`P025`, `deceased`, `moderate_signal`, `stub`; fallecido antes de septiembre de 2019, hermano de `P007`, `F010`) — [Antonio_Alvarez_Vidal.md](personas/Antonio_Alvarez_Vidal.md)
- **Hortensia Álvarez Vidal** (`P026`, `deceased`, `moderate_signal`, `stub`; fallecida antes de septiembre de 2019, hermana de `P007`, `F010`) — [Hortensia_Alvarez_Vidal.md](personas/Hortensia_Alvarez_Vidal.md)
- **Merinda Álvarez Vidal** (`P027`, `unknown`, `moderate_signal`, `stub`; hermana de `P007`, `F010`) — [Merinda_Alvarez_Vidal.md](personas/Merinda_Alvarez_Vidal.md)
- **Ángel Álvarez Vidal** (`P028`, `deceased`, `moderate_signal`, `stub`; fallecido antes de septiembre de 2019, hermano de `P007`, `F010`) — [Ángel_Alvarez_Vidal.md](personas/Ángel_Alvarez_Vidal.md)
- **Emma Rodríguez Tagarro** (`P008`, `living`, `strong_signal`, `partial`; n. 1943-07-05, Sorriba del Esla; profesora en Santander de mayor) — [Emma_Abuela_Materna.md](personas/Emma_Abuela_Materna.md)

### Generación -1 (Progenitores y rama colateral materna)

- **Eduardo Ugarte Núñez-Polo** (`P003`, `living`, `strong_signal`, `partial`; n. 1965-07-26; cuatro apellidos familiares en `F002`, `D003`; infancia en Ampuero y Laredo, colegio de Limpias; MAPFRE) — [Padre_Ugarte.md](personas/Padre_Ugarte.md)
- **Yolanda Álvarez Rodríguez** (`P004`, `living`, `strong_signal`, `partial`; n. 1970-09-28; «Rodríguez Vidal» en `F002`; colegio de las Mercedarias de Santander; Banco Santander) — [Madre_Alvarez.md](personas/Madre_Alvarez.md)
- **María Emma Álvarez Rodríguez** (`P010`, `living`, `strong_signal`, `partial`; n. 1968-10-26; Santander, Quinta Porrúa; colegio de las Mercedarias de Santander) — [Emma_Tia_Materna.md](personas/Emma_Tia_Materna.md)
- **Ramón Arteaga Ranero** (`P011`, `living`, `strong_signal`, `partial`; abogado en Santander; confirmado en `F009`) — [Ramon_Arteaga.md](personas/Ramon_Arteaga.md)

### Generación 0 (Titular, hermano y primos)

- **Eduardo Ugarte Álvarez** (`P001`, `living`, `strong_signal`, `partial`; n. 2003-10-22; persona raíz del árbol) — [Eduardo_Ugarte_Alvarez.md](personas/Eduardo_Ugarte_Alvarez.md)
- **Juan Ugarte Álvarez** (`P002`, `living`, `strong_signal`, `partial`; n. 2005-10-02; hermano de `P001`) — [Hermano_Ugarte_Alvarez.md](personas/Hermano_Ugarte_Alvarez.md)
- **Pablo Arteaga Álvarez** (`P012`, `living`, `moderate_signal`, `partial`; n. 2000-04-11; primo materno) — [Pablo_Primo_Materno.md](personas/Pablo_Primo_Materno.md)
- **Miguel Arteaga Álvarez** (`P013`, `living`, `moderate_signal`, `partial`; n. 2002-12-30; primo materno) — [Miguel_Primo_Materno.md](personas/Miguel_Primo_Materno.md)

## Resumen de familias (`FAM001`–`FAM009`)

| Familia | Tipo | Progenitores | Hijos | Nivel de evidencia | Estado de confirmación |
| --- | --- | --- | --- | --- | --- |
| `FAM001` | `parental` | `P003`, `P004` | `P001`, `P002` | `strong_signal` | Confirmada por `F005` y `F009`; pendiente Libro de Familia (`Q001`, `D003`) |
| `FAM002` | `parental` | `P005`, `P006` | `P003` | `strong_signal` | Confirmada por `F005`; pendiente nacimiento/matrimonio Nivel 1 (`Q002`) |
| `FAM003` | `parental` | `P007`, `P008` | `P004`, `P010` | `strong_signal` | Confirmada por `F009`; pendiente nacimiento/matrimonio Nivel 1 (`Q003`) |
| `FAM004` | `parental` | `P017`, `P009` | `P007`, `P023`–`P028` | `strong_signal` | Confirmada por `F010` en La Mata del Páramo |
| `FAM005` | `parental` | `P010`, `P011` | `P012`, `P013` | `strong_signal` | Confirmada por `F009`; apellidos oficiales de `P012`/`P013` pendientes (`Q005`) |
| `FAM006` | `parental` | `P014`, `P015` | `P005`, `P030` | `moderate_signal` | Confirmada por la familia (`F002`); pendiente Nivel 1 (`Q009`) |
| `FAM007` | `parental` | `P016`, `P029` | `P006`, `P020`, `P021`, `P031` | `moderate_signal` | Confirmada por la familia (`F002`); pendiente Nivel 1 en Voto (`Q008`) |
| `FAM008` | `parental` | `P018`, `P019` | `P008` | `moderate_signal` | Molino de Sorriba del Esla; también Teodoro y Emilio Rodríguez Tagarro (`Q009`) |
| `FAM009` | `parental` | `P022` | `P018` | `moderate_signal` | Falta madre Andrés y cotejo de *MOLINUM* n.º 43 (`Q009`) |

## Personas mencionadas sin ficha propia

Ver [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) (hermanos de `P008` y madre de `P018`).

## Navegación rápida

- [Índice maestro](./_Indice.md) · [Línea temporal](./Linea_Temporal.md) · [Preguntas abiertas](./Preguntas_Abiertas.md) · [Estrategia de investigación](./Estrategia_Investigacion.md)
- Regiones: [Cantabria (Santander)](regiones/Cantabria_Santander.md) · [Castilla y León](regiones/Castilla_y_Leon.md) · [Madrid](regiones/Madrid.md)
- Apellidos: [Ugarte](apellidos/Ugarte.md) · [Álvarez](apellidos/Alvarez.md)
