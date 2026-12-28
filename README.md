# Árbol Genealógico — Eduardo Ugarte Álvarez

Espacio de investigación genealógica privada para documentar la historia familiar de **Eduardo Ugarte Álvarez**, adaptado al español a partir de la metodología de investigación rigurosa y verificable de [`mattprusak/autoresearch-genealogy`](https://github.com/mattprusak/autoresearch-genealogy).

Combina una fuente de datos estructurada y editable ([datos/arbol.yaml](datos/arbol.yaml)), una bóveda de notas en Markdown compatible con Obsidian o cualquier editor ([boveda/_Indice.md](boveda/_Indice.md)), exportación automática a JSON y GEDCOM 5.5.1, un visor interactivo sin servidor ([visualizacion/index.html](visualizacion/index.html)) y prompts autónomos con tarjetas de revisión humana.

> **Política de búsqueda y datos**: `privacidad_personas_vivas: false` (actualizado por indicación del titular el `2026-12-24`). No existen restricciones de búsqueda (web ni archivo) ni de publicación de fechas o datos verificados para personas vivas (`living`), sin confirmar (`unknown`) ni fallecidas (`deceased`).

## Por dónde empezar

- Si es tu primera vez en este proyecto, abre [EMPEZAR_AQUI.md](EMPEZAR_AQUI.md) para elegir la ruta según lo que tienes ahora mismo (memoria familiar, notas dictadas, fotos, Libro de Familia o uso de IA).
- Para seguir el paso a paso completo sobre cómo entrevistar familiares, añadir personas y validar el árbol, lee [guias/como-investigar-y-anadir-personas.md](guias/como-investigar-y-anadir-personas.md).
- Para consultar archivos en **Cantabria (Santander, Ampuero, Laredo, Limpias)**, **Castilla y León (León, Cistierna y La Mata)** y **Madrid**, abre [guias/archivos-espana-cantabria.md](guias/archivos-espana-cantabria.md).

## Estado actual del árbol (11 generaciones, 122 personas, 49 familias, 35 fuentes)

El punto de partida combina los hechos iniciales (`F001`), las notas dictadas y confirmaciones familiares recogidas en [datos-eduardo.md](datos-eduardo.md) (`F002`, Nivel 3) y la verificación documental (`F003`–`F012`, Nivel 1 y 2; ver también `F013`); el 25/12/2026 se propagaron a la fuente de verdad las 50 personas `P070`–`P119` extraídas de FamilySearch (`F025` rama Pellón y `F026` rama Tagarro, Nivel 3, pendientes de verificación documental) y la fratría `P120`–`P122`/`P014` (`FAM049`, `F028`–`F030`), y el 28/12/2026 se añadieron `F031`–`F035`, `D005` y `Q010` (sin nuevas personas; pistas no probadas preservadas como preguntas). Ningún dato ha sido inventado; toda información pendiente de confirmar lleva `[COMPLETAR]`:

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
├── [P003] Eduardo Ugarte Núñez-Polo (living, strong_signal) — n. 1965-07-26 [D003]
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

## Estructura del repositorio

```text
arbol-genealogico/
├── .gitignore                          # Excluye .obsidian/, .private/, auditorias-privacidad/, caché Python y logs
├── README.md                           # Este documento: visión general, comandos y política de investigación
├── EMPEZAR_AQUI.md                     # Guía de entrada rápida según tu punto de partida
├── CLAUDE.md                           # Reglas estrictas para asistentes de IA (cero invenciones y política abierta)
├── datos-eduardo.md                    # Notas dictadas originales de historia oral (fuente F002)
├── datos/
│   ├── arbol.yaml                      # Fuente de verdad editable (P001–P122, FAM001–FAM049, F001–F035, Q001–Q010)
│   ├── schema.json                     # Esquema JSON (draft 2020-12) del modelo de datos
│   ├── arbol.json                      # Espejo JSON generado automáticamente desde datos/arbol.yaml
│   └── arbol.ged                       # Exportación GEDCOM 5.5.1 completa generada automáticamente
├── boveda/                             # Bóveda Markdown (compatible con Obsidian o editor de texto)
│   ├── _Indice.md                      # Índice maestro de la bóveda
│   ├── Arbol_Familiar.md               # Árbol ASCII, diagrama Mermaid, índice de fragmentos y narrativa
│   ├── Registro_Investigacion.md       # Diario cronológico de búsquedas positivas y negativas
│   ├── Preguntas_Abiertas.md           # Preguntas de investigación priorizadas (Q001–Q010)
│   ├── Inventario_Datos.md             # Inventario de documentos, fotos y certificados
│   ├── Linea_Temporal.md               # Línea cronológica verificada
│   ├── Red_Testigos.md                 # Padrinos, testigos e informantes
│   ├── Personas_Sin_Resolver.md        # Personas mencionadas en relatos/documentos aún sin resolver (p. ej. Mari)
│   ├── Estrategia_Investigacion.md     # Plan por fases para Cantabria, Castilla y León y Madrid
│   ├── personas/                       # 122 fichas individuales (P001–P122)
│   ├── regiones/                       # Guías locales (Cantabria_Santander.md, Castilla_y_Leon.md, Madrid.md)
│   ├── apellidos/                      # Notas por apellido (Ugarte.md, Alvarez.md)
│   └── plantillas/                     # 8 plantillas reutilizables (persona, certificado, entrevista, etc.)
├── guias/                              # Guías prácticas y de metodología en español
│   ├── como-investigar-y-anadir-personas.md
│   ├── archivos-espana-cantabria.md    # Archivos de España, Cantabria, Castilla y León (León/Cistierna) y Madrid
│   ├── privacidad-y-fuentes.md
│   └── formato-datos-y-gedcom.md
├── prompts/                            # Prompts autoresearch (01 a 05) + guía de uso
├── tarjetas_revision/                  # Tarjetas de revisión humana 1:1 para cada prompt (01 a 05)
├── listas_verificacion/                # 4 listas prácticas para trabajar sin errores
├── scripts/                            # Herramientas Python 3 (stdlib + PyYAML)
│   ├── generar_vistas.py               # Sincroniza YAML -> arbol.json, arbol.ged y datos_arbol.js
│   ├── validar_repo.py                 # Valida esquema, sincronización, enlaces, prompts y denylist opcional
│   ├── manifiesto_fragmentos.py        # Lee la tabla de fragmentos de boveda/Arbol_Familiar.md
│   └── localizador_arbol.py            # Indexa y verifica personas listadas en boveda/Arbol_Familiar*.md
└── visualizacion/                      # Visor interactivo del árbol en navegador (sin dependencias externas)
    ├── index.html
    ├── styles.css
    ├── app.js
    └── datos_arbol.js                  # Generado automáticamente desde datos/arbol.yaml
```

## Inicio rápido y comandos habituales

El flujo diario consiste en editar la fuente de verdad y la bóveda, regenerar las vistas derivadas y validar que no haya errores de esquema, sincronización ni enlaces.

1. **Editar los datos del árbol y las fichas:**
   - Modifica [datos/arbol.yaml](datos/arbol.yaml) para completar campos `[COMPLETAR]`, confirmar ortografías o añadir nuevas personas (`P014`, etc.).
   - Actualiza o crea la ficha correspondiente en `boveda/personas/` (por ejemplo [boveda/personas/Eduardo_Ugarte_Alvarez.md](boveda/personas/Eduardo_Ugarte_Alvarez.md)) y sincroniza [boveda/Arbol_Familiar.md](boveda/Arbol_Familiar.md).
2. **Regenerar las vistas sincronizadas** (`datos/arbol.json`, `datos/arbol.ged` y `visualizacion/datos_arbol.js`):

```bash
python3 scripts/generar_vistas.py
```

3. **Validar todo el repositorio** (esquema YAML/JSON, integridad referencial, sincronización, frontmatter, prompts, tarjetas, enlaces internos y denylist opcional):

```bash
python3 scripts/validar_repo.py
```

4. **Comprobar el índice del árbol en la bóveda:**

```bash
python3 scripts/localizador_arbol.py --boveda boveda --check
```

5. **Abrir el visor interactivo del árbol:**
   - **Directamente en el navegador (`file://`):** abre [visualizacion/index.html](visualizacion/index.html) con doble clic o desde tu navegador; funciona sin conexión gracias a `visualizacion/datos_arbol.js`.
   - **Con servidor local opcional:**

```bash
python3 -m http.server 8000
```

   y visita `http://localhost:8000/visualizacion/`.

## Principios de trabajo

- **Verificar antes de expandir:** confirma fuentes y corrige discrepancias antes de añadir nuevas generaciones.
- **Cero invenciones:** ningún dato se da por cierto sin respaldo. Todo dato pendiente se marca como `[COMPLETAR]`, `[?]` o `[por confirmar]`.
- **Fuentes jerarquizadas:** los documentos primarios (Nivel 1) prevalecen sobre los secundarios (Nivel 2) y estos sobre la memoria oral o árboles de terceros (Nivel 3).
- **Resultados negativos obligatorios:** registrar dónde buscaste y no encontraste nada evita repetir esfuerzos.
- **Confianza separada de completitud:** una ficha puede ser un borrador (`profile_status: stub`) con evidencia sólida (`evidence_tier: strong_signal`), o viceversa.
- **Revisión humana en cada ciclo con IA:** ningún prompt en [prompts/](prompts/README.md) se acepta sin pasar por su tarjeta en [tarjetas_revision/](tarjetas_revision/README.md).

## Enlaces clave

- Entrada guiada: [EMPEZAR_AQUI.md](EMPEZAR_AQUI.md)
- Manual práctico paso a paso: [guias/como-investigar-y-anadir-personas.md](guias/como-investigar-y-anadir-personas.md)
- Archivos en España, Cantabria, Castilla y León y Madrid: [guias/archivos-espana-cantabria.md](guias/archivos-espana-cantabria.md)
- Política de búsqueda abierta, fuentes y niveles de evidencia: [guias/privacidad-y-fuentes.md](guias/privacidad-y-fuentes.md)
- Formato YAML, JSON, bóveda y GEDCOM 5.5.1: [guias/formato-datos-y-gedcom.md](guias/formato-datos-y-gedcom.md)
- Reglas para asistentes de IA: [CLAUDE.md](CLAUDE.md)
- Bóveda de investigación: [boveda/_Indice.md](boveda/_Indice.md)
- Regiones documentadas: [Cantabria y Santander](boveda/regiones/Cantabria_Santander.md), [Castilla y León](boveda/regiones/Castilla_y_Leon.md) y [Madrid](boveda/regiones/Madrid.md)
