---
type: tree
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, arbol, ugarte, alvarez, estructura]
---

# Árbol Familiar — Eduardo Ugarte Álvarez

Vista estructural y narrativa del núcleo familiar inicial (`P001`–`P013`, `FAM001`–`FAM005`, 4 generaciones), sincronizada con [datos/arbol.yaml](../datos/arbol.yaml) y basada exclusivamente en las fuentes orales `F001` y `F002` ([datos-eduardo.md](../datos-eduardo.md)).

> **Nota de veracidad y privacidad**: Todos los integrantes figuran actualmente como `living` o `unknown`. No se incluyen fechas exactas de nacimiento ni datos de contacto. Cualquier apellido inferido, ortografía dudosa o vínculo pendiente se marca explícitamente con `[COMPLETAR]`, `[?]` o `[por confirmar]`.

## Manifiesto de fragmentos

Mientras el árbol sea compacto, todas las personas permanecen en este archivo principal. Esta tabla es leída por `scripts/manifiesto_fragmentos.py` y verificada por `scripts/localizador_arbol.py --boveda boveda --check`.

| Archivo | Región | Contenido |
| --- | --- | --- |
| [[Arbol_Familiar]] | Principal | Núcleo familiar inicial (P001–P013) |

## Esquema ASCII (4 generaciones, 13 personas, 5 familias)

```text
Generación -3 (Bisabuelos)
└── [P009] Leonisa [?] [COMPLETAR] (unknown, speculative) ──(FAM004)── [Bisabuelo materno desconocido]
                                                                       │
Generación -2 (Abuelos)                                                ▼
├── Rama paterna (FAM002):
│   ├── [P005] Eduardo [COMPLETAR] (unknown, speculative) — veterinario en Cantabria
│   └── [P006] Pilar [COMPLETAR] (unknown, speculative) — ayudaba en veterinaria; vivió de joven en Madrid
│         │
│         ▼
└── Rama materna (FAM003):
    ├── [P007] Cilinio [?] [COMPLETAR] (unknown, speculative) — origen: La Mata, CyL [por confirmar]
    └── [P008] Emma [COMPLETAR] (unknown, speculative) — profesora en Santander; hipótesis molino cerca de Cistierna
          │
          ├──(FAM002 -> P003)            (FAM003 -> P004, P010)
          ▼
Generación -1 (Progenitores y rama colateral materna)
├── [P003] Eduardo Ugarte Núñezpolo Martínez Pellón [ortografía por confirmar] (unknown, speculative)
├── [P004] Yolanda Álvarez Rodríguez Vidal (unknown, moderate_signal)
│         │
│         ▼ (FAM001, moderate_signal)
│   Generación 0 (Titular y hermano)
│   ├── [P001] Eduardo Ugarte Álvarez (living, moderate_signal) — raíz; origen Cantabria, reside Madrid
│   └── [P002] Hermano de Eduardo Ugarte Álvarez [COMPLETAR] (living, moderate_signal)
│
└── Rama colateral materna (FAM005, vínculo/filiación por confirmar, speculative):
    ├── [P010] Emma [COMPLETAR] (living, moderate_signal) — Santander, directora de Quinta Porrúa
    └── [P011] Ramón Arteaga [COMPLETAR] (living, speculative) — abogado en Santander
              │
              ▼
        Generación 0 (Primos maternos, filiación por confirmar)
        ├── [P012] Pablo [COMPLETAR] (unknown, speculative)
        └── [P013] Miguel [COMPLETAR] (unknown, speculative)
```

## Diagrama Mermaid (`P001`–`P013` y `FAM001`–`FAM005`)

```mermaid
flowchart TD
    subgraph G3["Generación -3 (Bisabuelos)"]
        P009["P009: Leonisa [?] [COMPLETAR] (unknown · speculative)"]
    end

    subgraph G2["Generación -2 (Abuelos)"]
        P005["P005: Eduardo [COMPLETAR] (Abuelo paterno · unknown · speculative)"]
        P006["P006: Pilar [COMPLETAR] (Abuela paterna · unknown · speculative)"]
        P007["P007: Cilinio [?] [COMPLETAR] (Abuelo materno · unknown · speculative)"]
        P008["P008: Emma [COMPLETAR] (Abuela materna · unknown · speculative)"]
    end

    subgraph G1["Generación -1 (Progenitores y rama colateral)"]
        P003["P003: Eduardo Ugarte Núñezpolo Martínez Pellón [ortografía por confirmar] (unknown · speculative)"]
        P004["P004: Yolanda Álvarez Rodríguez Vidal (unknown · moderate_signal)"]
        P010["P010: Emma [COMPLETAR] (Tía materna · living · moderate_signal)"]
        P011["P011: Ramón Arteaga [COMPLETAR] (Tío político [por confirmar] · living · speculative)"]
    end

    subgraph G0["Generación 0 (Titular, hermano y primos)"]
        P001["P001: Eduardo Ugarte Álvarez (living · moderate_signal · RAÍZ)"]
        P002["P002: Hermano [COMPLETAR] (living · moderate_signal)"]
        P012["P012: Pablo [COMPLETAR] (Primo materno · unknown · speculative)"]
        P013["P013: Miguel [COMPLETAR] (Primo materno · unknown · speculative)"]
    end

    FAM004(("FAM004 · parental · speculative"))
    FAM002(("FAM002 · parental · speculative"))
    FAM003(("FAM003 · parental · speculative"))
    FAM001(("FAM001 · parental · moderate_signal"))
    FAM005(("FAM005 · pareja [?] · speculative"))

    P009 --> FAM004
    FAM004 --> P007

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

    P010 -.-> FAM005
    P011 -.-> FAM005
    FAM005 -.-> P012
    FAM005 -.-> P013
```

## Índice narrativo por generación

### Generación -3

- **Leonisa [?] [COMPLETAR] [Bisabuela materna]** (P009, unknown, speculative; profile_status: stub; madre de P007; dictada como «Leonisa o algo así» en F002; cónyuge desconocido en FAM004) — [Leonisa_Bisabuela_Materna.md](personas/Leonisa_Bisabuela_Materna.md)

### Generación -2

- **Eduardo [COMPLETAR] [Abuelo paterno]** (P005, unknown, speculative; profile_status: stub; padre de P003; veterinario en Cantabria según F002; apellido Ugarte pendiente de confirmación documental) — [Eduardo_Abuelo_Paterno.md](personas/Eduardo_Abuelo_Paterno.md)
- **Pilar [COMPLETAR] [Abuela paterna]** (P006, unknown, speculative; profile_status: stub; madre de P003; ayudaba a P005 en veterinaria y de joven vivió en Madrid con sus hermanas Loli y Mari según F002) — [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md)
- **Cilinio [?] [COMPLETAR] [Abuelo materno]** (P007, unknown, speculative; profile_status: stub; padre de P004 y P010; origen «La Mata», Castilla y León [localidad exacta por confirmar] según F002; apellido Álvarez pendiente de confirmación documental) — [Cilinio_Abuelo_Materno.md](personas/Cilinio_Abuelo_Materno.md)
- **Emma [COMPLETAR] [Abuela materna]** (P008, unknown, speculative; profile_status: stub; madre de P004 y P010; profesora en Santander de mayor según F002; hipótesis por confirmar del molino cerca de Cistierna) — [Emma_Abuela_Materna.md](personas/Emma_Abuela_Materna.md)

### Generación -1

- **Eduardo Ugarte Núñezpolo Martínez Pellón [ortografía por confirmar]** (P003, unknown, speculative; profile_status: partial; padre de P001 y P002; vivió de pequeño en Ampuero y Laredo, estudió en el instituto de Laredo y el colegio de curas de Limpias, jugaba al pasabolo y al frontón según F002) — [Padre_Ugarte.md](personas/Padre_Ugarte.md)
- **Yolanda Álvarez Rodríguez Vidal** (P004, unknown, moderate_signal; profile_status: partial; madre de P001 y P002, hermana de P010; confirmar composición oficial de «Rodríguez Vidal»; dato oral F002 «cree»: colegio de las Mercedarias, localidad [COMPLETAR]) — [Madre_Alvarez.md](personas/Madre_Alvarez.md)
- **Emma [COMPLETAR] [Tía materna]** (P010, living, moderate_signal; profile_status: partial; hermana de P004; reside en Santander y es directora de Quinta Porrúa según F002; dato oral «cree»: colegio de las Mercedarias, localidad [COMPLETAR]; vínculo con P011 y filiación de P012/P013 por confirmar) — [Emma_Tia_Materna.md](personas/Emma_Tia_Materna.md)
- **Ramón Arteaga [COMPLETAR]** (P011, living, speculative; profile_status: stub; tío político, pareja de P010 por confirmar; abogado en Santander según F002; segundo apellido y filiación de P012/P013 por confirmar) — [Ramon_Arteaga.md](personas/Ramon_Arteaga.md)

### Generación 0

- **Eduardo Ugarte Álvarez** (P001, living, moderate_signal; profile_status: partial; persona raíz del árbol; nombre en F001 y F002; origen Cantabria/Santander y residencia actual Madrid según F001) — [Eduardo_Ugarte_Alvarez.md](personas/Eduardo_Ugarte_Alvarez.md)
- **Hermano de Eduardo Ugarte Álvarez [COMPLETAR]** (P002, living, moderate_signal; profile_status: stub; existencia declarada exclusivamente en F001; nombre y datos básicos pendientes) — [Hermano_Ugarte_Alvarez.md](personas/Hermano_Ugarte_Alvarez.md)
- **Pablo [COMPLETAR] [Primo materno]** (P012, unknown, speculative; profile_status: stub; hijo de P010 y P011 por confirmar según F002; apellidos y estado vital pendientes) — [Pablo_Primo_Materno.md](personas/Pablo_Primo_Materno.md)
- **Miguel [COMPLETAR] [Primo materno]** (P013, unknown, speculative; profile_status: stub; hijo de P010 y P011 por confirmar según F002; apellidos y estado vital pendientes) — [Miguel_Primo_Materno.md](personas/Miguel_Primo_Materno.md)

## Resumen de familias (`FAM001`–`FAM005`)

| Familia | Tipo | Progenitores | Hijos | Nivel de evidencia | Estado de confirmación |
| --- | --- | --- | --- | --- | --- |
| `FAM001` | `parental` | `P003`, `P004` | `P001`, `P002` | `moderate_signal` | Matrimonio, nombre de `P002` y ortografía de `P003` pendientes (`Q001`) |
| `FAM002` | `parental` | `P005`, `P006` | `P003` | `speculative` | Apellidos, fechas y si `P003` es hijo único pendientes (`Q002`) |
| `FAM003` | `parental` | `P007`, `P008` | `P004`, `P010` | `speculative` | Apellidos, otros posibles hijos y orígenes pendientes (`Q003`) |
| `FAM004` | `parental` | `P009` | `P007` | `speculative` | Bisabuelo materno desconocido por identificar; ver [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) |
| `FAM005` | `pareja` | `P010`, `P011` | `P012`, `P013` | `speculative` | Vínculo de pareja y filiación constan «por confirmar» en `F002` (`Q005`) |

## Personas mencionadas sin ficha propia

Las hermanas **Loli** y **Mari** de `P006` (vivieron juntas en Madrid según `F002`) y el **bisabuelo materno desconocido** (padre de `P007` y cónyuge de `P009` en `FAM004`) se siguen en [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) hasta confirmar identidad completa.

## Navegación rápida

- [Índice maestro](./_Indice.md) · [Línea temporal](./Linea_Temporal.md) · [Preguntas abiertas](./Preguntas_Abiertas.md) · [Estrategia de investigación](./Estrategia_Investigacion.md)
- Regiones: [Cantabria (Santander)](regiones/Cantabria_Santander.md) · [Castilla y León](regiones/Castilla_y_Leon.md) · [Madrid](regiones/Madrid.md)
- Apellidos: [Ugarte](apellidos/Ugarte.md) · [Álvarez](apellidos/Alvarez.md)
