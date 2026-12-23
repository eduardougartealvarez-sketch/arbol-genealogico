---
type: witness_network
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, testigos, informantes, fan-club, privacidad]
---

# Red de testigos e informantes (enfoque FAN)

Seguimiento sistemático de informantes orales, posibles entrevistados familiares, menciones colaterales y futuros testigos, padrinos, declarantes, vecinos o colegas documentados en fuentes de Nivel 1 (enfoque *FAN club*: familiares, asociados y vecinos, adaptado de `sliday/genealogy-research`).

> **Regla de roles y privacidad**: En todo registro histórico hay que separar explícitamente cuatro papeles distintos: **escribiente**, **declarante/informante**, **firmante (o firma a ruego)** y **sujeto**. Para personas `living` o `unknown` queda prohibido registrar fechas exactas de nacimiento/defunción, domicilios, teléfonos o correos, y quedan bloqueadas para búsqueda web autónoma. En copias externas, sustituye también a los informantes vivos ajenos al árbol por códigos opacos (`Informante 1`, etc.).

## 1. Informante oral actual

| ID | Persona | Estado vital | Fuentes / `independence_group` | Calidad de la información por ámbito | Alcance aportado | Notas |
|---|---|---|---|---|---|---|
| `P001` | [Eduardo Ugarte Álvarez](personas/Eduardo_Ugarte_Alvarez.md) | `living` | `F001` (`ORAL-F001`) y `F002` (`ORAL-F002`) | `primary` únicamente sobre su autoidentificación y situación actual; `secondary` / `lead-only` para hechos previos o de terceros | Persona raíz (`FAM001`), hermano (`P002`, solo en `F001`), padres (`P003`, `P004`), abuelos (`P005`–`P008`), bisabuela (`P009`), rama colateral (`P010`–`P013`), Loli y Mari (solo en `F002`). | **Una sola cadena testimonial:** `ORAL-F001` y `ORAL-F002` provienen del mismo informante (`P001`) y no constituyen dos pruebas independientes. Ver [Registro_Investigacion.md](./Registro_Investigacion.md). |

## 2. Posibles informantes familiares a entrevistar

Preparar cada entrevista con [entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md) y registrar las respuestas literales con [entrevista_oral.md](plantillas/entrevista_oral.md), manteniendo las hipótesis fuera de las preguntas iniciales (sin inducir respuestas) y asignando a cada nuevo informante un `independence_group` propio (`ORAL-F003`, `ORAL-F004`, etc.).

| ID | Persona | Estado vital | Vínculo con `P001` | Qué podría confirmar (por `Q###`) | Reglas de privacidad aplicables | Estado entrevista |
|---|---|---|---|---|---|---|
| `P002` | [Hermano de Eduardo Ugarte Álvarez [COMPLETAR]](personas/Hermano_Ugarte_Alvarez.md) | `living` | Hermano (`FAM001`) | `Q001`: datos propios y recuerdo de apellidos de `P003` y `P004`; `Q006`: si conserva copias de Libro de Familia, fotos o cartas. | `living`: no incluir fechas exactas, domicilios ni contactos; consentimiento para registrar sus datos propios. | pendiente `[COMPLETAR]` |
| `P003` | [Eduardo Ugarte Núñezpolo Martínez Pellón [ortografía por confirmar]](personas/Padre_Ugarte.md) | `unknown` | Padre (`FAM001`) | `Q001`: ortografía exacta de sus apellidos; `Q002`: apellidos/lugares de `P005` y `P006`, si es hijo único y nombres de **Loli** y **Mari**; `Q003`: aclarar si el molino cerca de Cistierna corresponde a rama paterna o materna; `Q004`: etapas en Ampuero, Laredo y Limpias; `Q006`: documentos/título de veterinaria de `P005`. | `unknown`: mismas restricciones estrictas que `living` hasta confirmar estado vital y documentar. | pendiente `[COMPLETAR]` |
| `P004` | [Yolanda Álvarez Rodríguez Vidal](personas/Madre_Alvarez.md) | `unknown` | Madre (`FAM001`) | `Q001`: composición oficial de `Rodríguez Vidal`; `Q003`: ortografía de `Cilinio [?]` (`P007`) y `Leonisa [?]` (`P009`), apellidos de `P008`, qué localidad «La Mata» corresponde, identidad del bisabuelo materno desconocido (`FAM004`) y molino cerca de Cistierna; `Q005`: rama `P010`–`P013`; `Q006`: documentos/título de magisterio de `P008`; `Q007`: colegio de las Mercedarias (localidad exacta). | `unknown`: mismas restricciones estrictas que `living` hasta confirmar estado vital y documentar. | pendiente `[COMPLETAR]` |
| `P010` | [Emma [COMPLETAR] (Tía materna)](personas/Emma_Tia_Materna.md) | `living` | Tía materna (`FAM003`, `FAM005`) | `Q003`: apellidos y origen de `P007`, `P008`, `P009`, bisabuelo desconocido, «La Mata» y molino cerca de Cistierna; `Q005`: apellidos propios, vínculo con `P011` y filiación de `P012` y `P013`; `Q006`: fotos/título de magisterio de `P008`; `Q007`: colegio de las Mercedarias (localidad exacta). | `living`: no incluir fechas exactas, domicilios ni contactos; revisar mención al centro de trabajo actual antes de compartir externamente. | pendiente `[COMPLETAR]` |

## 3. Menciones colaterales y entorno asociado conocido (`F002`)

Personas mencionadas de forma colateral en [datos-eduardo.md](../datos-eduardo.md), sin entrevistas planificadas ni datos asumidos por inferencia.

| Persona / referencia | ID / ficha | Estado vital | Relación declarada en `F002` | Observaciones y límites probatorios |
|---|---|---|---|---|
| **Ramón Arteaga `[COMPLETAR]`** | `P011` · [Ramon_Arteaga.md](personas/Ramon_Arteaga.md) | `living` | Pareja de Emma (`P010`), abogado en [Santander](regiones/Cantabria_Santander.md) | Vínculo de pareja, segundo apellido y filiación de `P012` y `P013` marcados **por confirmar**. Aviso de privacidad: revisar/generalizar ocupación y ciudad actual antes de compartir externamente. |
| **Pablo `[COMPLETAR]`** y **Miguel `[COMPLETAR]`** | `P012` · [Pablo_Primo_Materno.md](personas/Pablo_Primo_Materno.md) / `P013` · [Miguel_Primo_Materno.md](personas/Miguel_Primo_Materno.md) | `unknown` | Primos maternos (hijos de `P010` y `P011` según `F002`) | Filiación, apellidos y estado vital pendientes de confirmar (`Q005`). |
| **Loli** y **Mari** | Sin ID `P###` · [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) | `unknown` *(sin confirmar)* | Hermanas de `P006` (Pilar); vivieron con ella de joven en [Madrid](regiones/Madrid.md) | Nombres completos, apellidos y estado vital pendientes de confirmar (`Q002`). No asignar `P014+` ni asumir apellidos compartidos antes de verificar. |
| **Entorno institucional mencionado** *(sin personas nombradas)* | — | — | Colegio de Veterinarios / colegas de `P005` en Cantabria; entorno docente de `P008` en Santander; compañeros/docentes de `P003` (instituto de Laredo, colegio de curas de Limpias) y de `P004`/`P010` (colegio de las Mercedarias, localidad `[COMPLETAR]`). | Posibles vías contextuales de búsqueda histórica o de testigos/colegas solo cuando se verifique jurisdicción y se respete la privacidad de personas `living`/`unknown`. |

## 4. Tablas estructuradas para futuros testigos y actores de Nivel 1

### A. Actas del Registro Civil y libros parroquiales (separación de 4 roles)

Al transcribir cualquier acta futura (`F003+`), anotar por separado cada papel. Un escribiente o funcionario puede redactar datos correctos o cometer errores de ortografía; un declarante puede haber presenciado el hecho (`primary`) o saberlo de oídas (`secondary`); quien firma a ruego acredita incapacidad o desconocimiento de firma del declarante.

| Fuente (`F###` / `independence_group`) | Fecha del asiento / localidad | Tipo de acta | **Sujeto** (`P###` o nombre literal) | **Declarante / informante** (nombre, relación y cómo lo supo) | **Escribiente** (oficial, secretario o párroco) | **Firmante (o firma a ruego)** | Testigos / padrinos (literal) | Notas / `Q###` |
|---|---|---|---|---|---|---|---|---|
| `[COMPLETAR]` | `[COMPLETAR]` | `[nacimiento / matrimonio / defunción / bautismo]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR: indicar si firma a ruego]` | `[COMPLETAR]` | `[COMPLETAR]` |

### B. Vecinos, colegas, asociados y padrinos (red FAN)

| Nombre literal (o código opaco si `living`/`unknown`) | Rol (vecino, colega, testigo, padrino, fiador, condiscípulo) | Vinculado a (`P###`) | Fuente (`F###` / `independence_group`) | Localidad y periodo aproximado | Estado vital (`living` / `deceased` / `unknown`) | Relevancia / hipótesis (`Q###`) |
|---|---|---|---|---|---|---|
| `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |

### C. Frecuencia de aparición en múltiples actas

Sirve para detectar patrones del entorno (por ejemplo, un mismo testigo repetido en varias actas que pueda ser pariente o vecino cercano) sin asumir consanguinidad sin prueba documental:

| Persona asociada (literal) | Actas en las que aparece (`F###`) | Papel desempeñado | Municipio / parroquia | Hipótesis a comprobar (sin asumir parentesco) |
|---|---|---|---|---|
| `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |

## Enlaces relacionados

- Personas sin resolver (Loli, Mari, bisabuelo desconocido, ambigüedad molino): [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md)
- Registro cronológico de investigación: [Registro_Investigacion.md](./Registro_Investigacion.md)
- Inventario de fuentes y documentos: [Inventario_Datos.md](./Inventario_Datos.md)
- Preguntas abiertas (`Q001`–`Q007`): [Preguntas_Abiertas.md](./Preguntas_Abiertas.md)
- Lista para entrevistar a un familiar: [entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md)
- Plantillas: [entrevista_oral.md](plantillas/entrevista_oral.md) · [certificado.md](plantillas/certificado.md)
