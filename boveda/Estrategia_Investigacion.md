---
type: research-strategy
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, estrategia, metodologia, privacidad, fases]
---

# Estrategia de investigación por fases

Plan maestro de investigación genealógica para el árbol de **Eduardo Ugarte Álvarez**. Integra el ciclo verificable de **`autoresearch-genealogy`** (verificar antes de expandir, fuente única en [datos/arbol.yaml](../datos/arbol.yaml), métricas y salvaguardas) con el rigor documental adaptado de **`sliday/genealogy-research`** (estándar GPS orientativo, grupos de independencia `independence_group`, separación fuente/información/evidencia, acceso `offline`/`hybrid`/`online`, cobertura previa antes de registrar negativos y comprobación arista por arista).

## Punto de partida real del repositorio

Según [datos/arbol.yaml](../datos/arbol.yaml):

- **Personas registradas**: 13 (`P001`–`P013`), repartidas en 5 familias (`FAM001`–`FAM005`).
- **Estado vital actual**:
  - `living`: 4 personas (`P001`, `P002`, `P010`, `P011`).
  - `unknown`: 9 personas (`P003`, `P004`, `P005`, `P006`, `P007`, `P008`, `P009`, `P012`, `P013`).
  - `deceased` confirmados: **0 personas**.
- **Fuentes existentes**: `F001` (`ORAL-F001`) y `F002` (`ORAL-F002`, [datos-eduardo.md](../datos-eduardo.md)), ambas de Nivel 3 (historia oral) y procedentes del mismo informante (`P001`), por lo que no son independientes entre sí.
- **Pendientes estructurados**: 7 preguntas abiertas (`Q001`–`Q007`) en [Preguntas_Abiertas.md](./Preguntas_Abiertas.md), 3 personas sin resolver más la ambigüedad del molino cerca de Cistierna en [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md), y 0 discrepancias formales registradas.

## Mapa general de fases

```mermaid
flowchart TD
    F0["Fase 0: Privacidad y bloqueo web (P001-P013 bloqueadas)"] --> F1["Fase 1: Entrevistas familiares y documentos en casa (Q001-Q007)"]
    F1 --> F2["Fase 2: Verificación Nivel 1 offline/hybrid por eje geográfico"]
    F2 --> DEC{"Confirmación explícita de deceased?"}
    DEC -->|"No (living o unknown)"| F1
    DEC -->|"Sí (deceased confirmado)"| F3["Fase 3: Expansión controlada (prompts 01-05 y tarjetas)"]
    F3 --> VAL["Validación obligatoria: generar_vistas, validar_repo, localizador_arbol"]
    F2 --> VAL
    F1 --> VAL
```

---

## Fase 0 — Privacidad y bloqueo estricto de búsqueda web

**Objetivo**: garantizar que ningún dato de personas vivas o de estado vital desconocido se exponga ni se busque en internet.

- **Bloqueo total vigente**: hoy **las 13 personas registradas (`P001`–`P013`)** tienen `estado_vital` igual a `living` o `unknown`, al igual que las personas sin resolver (**Loli**, **Mari** y el **bisabuelo materno desconocido**). Todas están **bloqueadas para búsqueda web autónoma**.
- **Datos prohibidos para `living`/`unknown`**: fechas exactas de nacimiento o defunción (`AAAA-MM-DD`, `DD/MM/AAAA`, `DD mes AAAA`), domicilios exactos, teléfonos, correos electrónicos, escaneos de documentos de identidad o páginas del Libro de Familia con datos de vivos, y datos médicos/legales sensibles.
- **Revisión de ocupación y residencia actual**: las notas de `P010` y `P011` en [datos/arbol.yaml](../datos/arbol.yaml) advierten que conviene revisar o generalizar centro de trabajo, profesión y ciudad actual antes de compartir externamente este repositorio o `datos/arbol.ged`.
- **Control local y de Git**:
  - Usar `.private/denylist.txt` (ignorado por Git) para bloquear términos sensibles locales en el escaneo de `validar_repo.py`.
  - No ejecutar `git commit` ni `git push` de datos personales sin instrucción explícita y auditoría previa con [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md).
- **Criterio de paso por persona hacia búsquedas `online`**: solo cuando conste confirmación explícita de fallecimiento (`deceased`) con respaldo documental o familiar fiable, podrá cambiarse `estado_vital` en [datos/arbol.yaml](../datos/arbol.yaml) y habilitarse la búsqueda web para **esa persona concreta**.

---

## Fase 1 — Entrevistas familiares guiadas y recopilación documental doméstica (`Q001`–`Q007`)

**Vía de acceso**: exclusivamente `offline`.
**Objetivo**: resolver ortografías, desambiguar topónimos, confirmar el estado vital de `P003`–`P009` y `P012`–`P013`, inventariar documentos físicos ya existentes en la familia y crear nuevos `independence_group` distintos de `ORAL-F001`/`ORAL-F002`.

1. **Preparación metodológica**: revisar [entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md) y registrar cada conversación literal con [entrevista_oral.md](plantillas/entrevista_oral.md). Formular preguntas abiertas y no sugestivas antes de mencionar hipótesis propias (como nombres de «La Mata» candidatas o atribuciones del molino).
2. **Orden de ataque recomendado**:
   - **Bloque A (`Q001`, alta)**: confirmar nombre y datos básicos del hermano `P002`, ortografía exacta de `Núñezpolo Martínez Pellón` (`P003`) y composición de `Rodríguez Vidal` (`P004`).
   - **Bloque B (`Q002`, alta)**: recopilar apellidos, municipios y estado vital de `P005` y `P006`, confirmar si `P003` es hijo único y obtener los nombres completos y apellidos de **Loli** y **Mari**.
   - **Bloque C (`Q003`, alta)**: entrevistar a familiares de la rama materna (por ejemplo `P004` o `P010`) para aclarar «Cilinio `[?]`» (`P007`), «Leonisa `[?]`» (`P009`), el bisabuelo materno desconocido (`FAM004`), la localidad exacta de «La Mata» y resolver si el molino cerca de Cistierna correspondió a `P008` o a `P006`.
   - **Bloque D (`Q006`, media)**: inventariar Libros de Familia, certificados antiguos, recordatorios, cartas, títulos de veterinaria (`P005`) o magisterio (`P008`) y fotografías con reverso escrito en [Inventario_Datos.md](./Inventario_Datos.md), transcribiéndolos con [transcripcion.md](plantillas/transcripcion.md) o [certificado.md](plantillas/certificado.md).
   - **Bloque E (`Q005` y `Q007`, media)**: confirmar en conversación privada apellidos y vínculos de `P010`–`P013`, y comprobar si `P004` y `P010` estudiaron en el colegio de las Mercedarias y en qué localidad exacta.
3. **Control de independencia**: volver a preguntar al mismo informante (`P001`) no crea una fuente independiente; entrevistar a otro familiar (`P004`, `P010`, etc.) o hallar un documento físico doméstico sí aporta un nuevo `independence_group`.

---

## Fase 2 — Verificación Nivel 1 `offline`/`hybrid` por eje geográfico

**Vía de acceso**: `offline` (presencial o correspondencia) e `hybrid` (solicitud en línea con entrega por correo o recogida presencial, previa legitimación y con datos mínimos exactos). Nunca inventar nombres en formularios para «tantear» hijos desconocidos. Para detalles completos de cada archivo, consultar [archivos-espana-cantabria.md](../guias/archivos-espana-cantabria.md) y redactar solicitudes con [carta_borrador.md](plantillas/carta_borrador.md).

### Eje 1: Cantabria (Santander, Ampuero, Laredo y Limpias)

Ficha regional: [Cantabria_Santander.md](regiones/Cantabria_Santander.md).

- **Registros Civiles y Juzgados de Paz (desde 1871)**: solicitar **certificados literales** (no extractos) en el Registro Civil Único de **Santander**, el Registro Civil de **Laredo** y los Juzgados de Paz de **Ampuero** y **Limpias**. Recordar que hasta 1982 «Santander» designaba tanto la capital como toda la provincia.
- **Archivo Histórico Diocesano de Santander (Santillana del Mar)**: libros sacramentales (bautismos, matrimonios y defunciones) anteriores a 1871 de la Diócesis de Santander, una vez fijada la parroquia exacta (`Q004`).
- **Archivo Histórico Provincial de Cantabria (AHPC)**: protocolos notariales, Catastro de Ensenada y fondos censales o judiciales.
- **Archivos municipales e instituciones profesionales/educativas**: padrones municipales y quintas en Santander, Laredo, Ampuero y Limpias; **Colegio Oficial de Veterinarios de Cantabria** / BOP (para `P005`); instituto de Laredo y colegio de Limpias (`P003`); y fondos de magisterio en Santander (`P008`).

### Eje 2: Castilla y León (desambiguar «La Mata» y Cistierna/León)

Ficha regional: [Castilla_y_Leon.md](regiones/Castilla_y_Leon.md).

- **Desambiguación previa obligatoria**: antes de solicitar certificados a ciegas, determinar con `Q003` qué municipio exacto corresponde a «La Mata» (candidatas solo como hipótesis de búsqueda en el entorno de León: **La Mata de Monteagudo** / Valderrueda, **La Mata de la Riba** / Vegaquemada, **La Mata de Curueño** / Santa Colomba de Curueño, u otras provincias de Castilla y León).
- **Registros Civiles y Juzgados de Paz (desde 1871)**: partido judicial de **Cistierna** y municipios limítrofes (Valderrueda, Sabero, Prado de la Guzpeña, Vegaquemada, etc.). Priorizar el nacimiento o matrimonio literal de `P004` / `P007` para fijar `P009` y al bisabuelo materno desconocido.
- **Archivo Histórico Diocesano de León (AHDL)**: libros parroquiales anteriores a 1871 para rastrear variantes ortográficas de `Cilinio [?]` y `Leonisa [?]`.
- **Archivo Histórico Provincial de León (AHPL)**: protocolos notariales, padrones y Catastro de Ensenada (incluidos **molinos harineros** en la montaña oriental leonesa).
- **Portales regionales / estatales** (solo para `deceased` confirmados): Portal de Archivos de Castilla y León y Real Chancillería de Valladolid en PARES.

### Eje 3: Madrid (Registro Civil Único y Archivo de Villa)

Ficha regional: [Madrid.md](regiones/Madrid.md).

- **Registro Civil Único de Madrid** (calle Pradillo, 66 / Sede Electrónica del Ministerio de Justicia): certificados literales desde 1871 una vez fijados los apellidos completos de `P006` Pilar y su estado vital o legitimación.
- **Archivo de Villa (Ayuntamiento de Madrid)**: padrones históricos municipales (siglo XIX y primera mitad del XX) para confirmar la convivencia juvenil de `P006` Pilar con sus hermanas **Loli** y **Mari**, obteniendo sus nombres legales completos y apellidos (`Q002`).
- **Fondos complementarios**: Archivo Histórico de Protocolos de Madrid y Archivo Diocesano de Madrid cuando se acoten distrito, parroquia o década.

---

## Fase 3 — Expansión controlada solo sobre `deceased` confirmados

Una vez que existan antepasados confirmados explícitamente como `deceased` y auditados en Nivel 1, se habilita la investigación iterativa asistida por IA siguiendo el orden de [prompts/README.md](../prompts/README.md) y usando obligatoriamente la tarjeta de revisión 1:1 de [tarjetas_revision/README.md](../tarjetas_revision/README.md):

| Orden | Prompt | Propósito | Tarjeta de revisión obligatoria |
|---|---|---|---|
| 1 | [02-auditoria-cruzada.md](../prompts/02-auditoria-cruzada.md) | Detectar discrepancias entre `datos/arbol.yaml`, `Arbol_Familiar.md` y fichas/transcripciones antes de buscar | [02-auditoria-cruzada.md](../tarjetas_revision/02-auditoria-cruzada.md) |
| 2 | [03-auditoria-fuentes.md](../prompts/03-auditoria-fuentes.md) | Verificar independencia de fuentes (`independence_group`) y coherencia de `nivel_evidencia` | [03-auditoria-fuentes.md](../tarjetas_revision/03-auditoria-fuentes.md) |
| 3 | [04-resolucion-preguntas.md](../prompts/04-resolucion-preguntas.md) | Atacar sistemáticamente las preguntas abiertas priorizadas (`Q001`–`Q007`) solo sobre personas `deceased` | [04-resolucion-preguntas.md](../tarjetas_revision/04-resolucion-preguntas.md) |
| 4 | [01-expansion-arbol.md](../prompts/01-expansion-arbol.md) | Buscar pistas documentadas de padres, hermanos o generaciones previas solo para `deceased` confirmados | [01-expansion-arbol.md](../tarjetas_revision/01-expansion-arbol.md) |
| 5 | [05-completitud-gedcom.md](../prompts/05-completitud-gedcom.md) | Auditar completitud y privacidad de `datos/arbol.ged` antes de exportar o compartir | [05-completitud-gedcom.md](../tarjetas_revision/05-completitud-gedcom.md) |

- **Control de hallazgos de IA**: aplicar siempre [verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md) antes de aceptar cualquier dato y [antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md) antes de crear `P014+`.
- **Fuentes en línea permitidas únicamente para `deceased`**: Gazeta de Madrid / BOE histórico (nombramientos de veterinarios y maestros), Hemeroteca Digital BNE y Biblioteca Virtual de Prensa Histórica, PARES y FamilySearch (distinguiendo siempre **imagen original** Nivel 1, **índice compilado** Nivel 2 y **árbol colaborativo** Nivel 3).
- **Líneas estancadas y decodificación de grafías/topónimos**: si una rama se bloquea, seguir el protocolo escalonado y los 7 pasos de decodificación descritos en [como-investigar-y-anadir-personas.md](../guias/como-investigar-y-anadir-personas.md) (entorno FAN club, parroquias vecinas, padrones, protocolos, preservación literal).

---

## Cobertura previa de archivos antes de registrar negativos

Un resultado vacío solo tiene valor probatorio dentro de la cobertura realmente comprobada. Antes de anotar cualquier búsqueda sin resultado en [Registro_Investigacion.md](./Registro_Investigacion.md):

1. **Comprobar jurisdicción histórica** (municipio, partido judicial, parroquia y diócesis en el año exacto del hecho).
2. **Verificar supervivencia y lagunas** en la tabla de cobertura de la ficha regional ([Cantabria_Santander.md](regiones/Cantabria_Santander.md), [Castilla_y_Leon.md](regiones/Castilla_y_Leon.md) o [Madrid.md](regiones/Madrid.md)): distinguir pérdidas documentadas (incendios, guerras) frente a simples huecos de digitalización o de índice.
3. **Aplicar las 9 comprobaciones contra falsos negativos** de [como-investigar-y-anadir-personas.md](../guias/como-investigar-y-anadir-personas.md) (aplicabilidad de la consulta, semántica del campo, carga JS completa, filtros aplicados, control positivo y codificación `ñ`/tildes, límites de tasa, paginación, unidad de coincidencia en OCR, y campos bloqueados).
4. **Etiquetar el resultado con rigor**:
   - `negativo verificado`: cobertura confirmada para esos años, localidad y tipo de asiento.
   - `parcial`: faltan folios, hay páginas ilegibles o solo se consultó índice sin imagen original.
   - `bloqueado`: acceso restringido, login, CAPTCHA o trámite exclusivamente presencial.
5. **Redactar citas por capas** (`registro; consulta efectuada; citando: signatura original`) para permitir auditorías futuras sin repetir trabajo.

---

## Flujo obligatorio de validación tras cada cambio

`datos/arbol.yaml` es la única fuente de verdad estructurada; nunca edites a mano `datos/arbol.json`, `datos/arbol.ged` ni `visualizacion/datos_arbol.js`. Tras cualquier edición en `datos/arbol.yaml`, fichas de `boveda/personas/` o archivos centrales de `boveda/`, ejecuta en este orden y comprueba que los tres comandos terminan con código de salida `0`:

```bash
python3 scripts/generar_vistas.py
python3 scripts/validar_repo.py
python3 scripts/localizador_arbol.py --boveda boveda --check
```

## Enlaces relacionados

- Fuente canónica estructurada: [datos/arbol.yaml](../datos/arbol.yaml)
- Preguntas abiertas: [Preguntas_Abiertas.md](./Preguntas_Abiertas.md)
- Personas sin resolver: [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md)
- Registro de investigación: [Registro_Investigacion.md](./Registro_Investigacion.md)
- Guía de archivos en España: [archivos-espana-cantabria.md](../guias/archivos-espana-cantabria.md)
- Guía de privacidad y jerarquía de fuentes: [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md)
- Manual paso a paso: [como-investigar-y-anadir-personas.md](../guias/como-investigar-y-anadir-personas.md)
