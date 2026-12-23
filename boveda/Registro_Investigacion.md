---
type: research_log
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, registro, investigacion, fuentes, negativos, citas]
---

# Registro de investigación

Diario cronológico de sesiones, aportes de fuentes y búsquedas (tanto positivas como negativas verificadas) del árbol genealógico de [Eduardo Ugarte Álvarez](personas/Eduardo_Ugarte_Alvarez.md) (`P001`).

> **Privacidad activa (`living` / `unknown`)**: La fecha `2026-12-23` que aparece en este diario corresponde exclusivamente a la sesión de registro de investigación, nunca a fechas de nacimiento o defunción de personas vivas (`living`) o sin fallecimiento confirmado (`unknown`). Actualmente las 13 personas del árbol (`P001`–`P013`) están bloqueadas para búsqueda web autónoma. Consulta [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md).

## 1. Entradas base registradas (sesión `2026-12-23`)

Las dos fuentes iniciales registradas en [arbol.yaml](../datos/arbol.yaml) son de **Nivel 3 (historia oral)** y proceden del mismo informante (`P001`). Por esta razón, `ORAL-F001` y `ORAL-F002` **NO constituyen dos pruebas independientes** y no se suman para elevar el `nivel_evidencia` sin contraste documental de Nivel 1 o Nivel 2.

| Fecha sesión | ID / Grupo | Objetivo (`Q###` / personas) | Fuente / ubicación | Contenido registrado (literal resumido) | Resultado | Implicación y siguiente paso |
|---|---|---|---|---|---|---|
| `2026-12-23` | `F001` / `ORAL-F001` | Base del árbol (`P001`, `P002`, `P003`, `P004`, `FAM001`) | Declaración inicial de datos conocidos (`P001`), registrada en este diario | Nombre de la persona raíz (Eduardo Ugarte Álvarez), origen familiar en [Cantabria (Santander)](regiones/Cantabria_Santander.md), residencia actual en [Madrid](regiones/Madrid.md), existencia de un hermano (`P002`, sin nombre registrado aún) y existencia de padre y madre (`P003`, `P004`). | `positivo` (Nivel 3, pista inicial) | El origen en Santander, la residencia actual en Madrid y la existencia de `P002` constan únicamente en `F001`. Verificar con Libro de Familia y certificados literales (`Q001`, `Q006`). |
| `2026-12-23` | `F002` / `ORAL-F002` | `Q001`–`Q007` (`P001`, `P003`–`P013`, `FAM001`–`FAM005`, sin resolver) | Notas dictadas por `P001` en [datos-eduardo.md](../datos-eduardo.md) | Dictado oral con advertencia explícita de verificar ortografía: padre `Eduardo Ugarte Núñezpolo Martínez Pellón [ortografía por confirmar]` (`P003`), de pequeño en Ampuero y Laredo (instituto en Laredo, colegio de curas en Limpias), jugaba al pasabolo y al frontón, sin primos carnales por rama paterna; madre `Yolanda Álvarez Rodríguez Vidal` (`P004`); abuelos paternos `Pilar` (`P006`, ayudaba en veterinaria, de joven vivió en Madrid con sus hermanas **Loli** y **Mari**) y `Eduardo` (`P005`, veterinario en Cantabria); abuelos maternos `Cilinio [?]` (`P007`, de «La Mata», Castilla y León) y `Emma` (`P008`, profesora en Santander de mayor); duda de qué abuela («¿materna?») vivió en un molino cerca de Cistierna («cree»); bisabuela materna `Leonisa o algo así` (`P009`, madre de `P007`); tía materna `Emma` (`P010`, vive en Santander, directora de Quinta Porrúa); tío `Ramón Arteaga` (`P011`, abogado en Santander, pareja de Emma por confirmar); primos `Pablo` (`P012`) y `Miguel` (`P013`, hijos de Emma y Ramón por confirmar); `Yolanda` y tía `Emma` fueron al colegio de las Mercedarias («cree», localidad sin especificar). | `positivo` (Nivel 3, pista inicial; **mismo informante `P001` que `F001`**) | No corrobora de forma independiente a `F001`. Preservar grafías dudosas (`Núñezpolo Martínez Pellón`, `Cilinio [?]`, `Leonisa [?]`) y ambigüedades (`¿materna?` en el molino, colegio de las Mercedarias). Ejecutar entrevistas familiares guiadas y contraste documental (`Q001`–`Q007`). |

### Resumen de dependencias (`independence_group`)

- `ORAL-F001` (`F001`) y `ORAL-F002` (`F002`) comparten el informante principal [Eduardo Ugarte Álvarez](personas/Eduardo_Ugarte_Alvarez.md) (`P001`). Equivale a **1 sola cadena testimonial** para fines de corroboración.
- `P002` aparece exclusivamente en `F001` (no mencionado en [datos-eduardo.md](../datos-eduardo.md)).
- `P005`–`P013`, Loli, Mari y el bisabuelo materno desconocido aparecen exclusivamente en `F002`.
- Cuando se incorporen nuevas entrevistas (`F003+`) a otros familiares (`P002`, `P003`, `P004`, `P010`) o certificados primarios, cada registro o informante distinto recibirá su propio `independence_group` (por ejemplo, `ORAL-F003` o `RC-LAREDO-YYYY-ACTNN`).

## 2. Estructura del registro negativo (adaptada de `sliday/genealogy-research`)

Toda búsqueda documental o archivística —sobre todo cuando no devuelve resultados— debe quedar registrada con los campos siguientes. Un resultado vacío **solo demuestra ausencia dentro de la cobertura realmente comprobada**:

| Campo | Qué documentar |
|---|---|
| **Fecha** | Fecha de la sesión (`AAAA-MM-DD`). |
| **Objetivo (`Q###`)** | Pregunta abierta en [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) y persona(s) `P###` implicada(s). |
| **Fuente / archivo** | Institución, fondo, libro o portal (p. ej. Registro Civil, Archivo Histórico Diocesano de Santander o León, PARES, FamilySearch, entrevista familiar). |
| **Consulta exacta** | Apellidos y variantes ortográficas probadas, rango de años, municipio/parroquia y filtros exactos aplicados. |
| **Cobertura verificada y lagunas** | Jurisdicción histórica, años/folios/índices realmente consultados, pérdidas conocidas (incendios, guerras, lagunas de digitalización) y si se inspeccionó la **imagen original** o solo un índice. |
| **Resultado** | Clasificación obligatoria: `positivo`, `negativo verificado` (cobertura comprobada), `parcial` (faltan folios, ilegibles o no se vio el original) o `bloqueado` (sin acceso, login, CAPTCHA o solo presencial). |
| **`independence_group`** | Identificador único de la cadena documental o testimonial (dos portales con el mismo libro comparten grupo). |
| **Implicación y siguiente paso** | Qué hipótesis descarta o mantiene, qué laguna queda pendiente y cuál es la siguiente acción (sin repetir la misma consulta estéril). |

### Comprobaciones previas de cobertura de archivo

Antes de buscar en un fondo concreto (especialmente antes de 1871), verificar y anotar:
1. Jurisdicción histórica exacta en el año del hecho (municipio, partido judicial, parroquia, diócesis).
2. Qué años sobreviven y si existen pérdidas documentadas frente a simples huecos de digitalización o índice.
3. Si existen copias duplicadas (libros parroquiales frente a duplicados diocesanos o índices anuales).

## 3. Las 9 comprobaciones contra falsos negativos y falsos aciertos

Antes de anotar un resultado como `negativo verificado` o aceptar un acierto ambiguo, comprobar los nueve puntos definidos en [como-investigar-y-anadir-personas.md](../guias/como-investigar-y-anadir-personas.md):

1. **Aplicabilidad de la consulta:** un filtro por apellido del novio o cabeza de familia no excluye a esa persona como testigo, padrino o madre.
2. **Semántica real del campo indexado:** un campo «lugar» puede reflejar residencia o reclutamiento y no el lugar de nacimiento.
3. **Tablas JavaScript sin cargar:** una página que muestra encabezados vacíos o `0` antes de terminar de cargar se anota como `parcial` o `bloqueado`, nunca como `negativo verificado`.
4. **Filtros URL ignorados:** comprobar visualmente que la interfaz aplicó el rango de años y la localidad solicitados.
5. **Control positivo y codificación:** probar todo método nuevo con un registro cuya existencia se conozca y vigilar errores de codificación en caracteres españoles (`ñ`, `á`, `é`, `í`, `ó`, `ú`, `ü`).
6. **Respuestas degradadas o límite de tasa:** si aparecen filas ajenas al filtro o el recuento total de la colección, detener la consulta y registrar `bloqueado` o `parcial`.
7. **Paginación:** revisar primera y última página y comprobar que el número de resultados únicos coincide con el total mostrado.
8. **Unidad de coincidencia:** en búsquedas de texto completo u OCR, un apellido y una localidad en la misma página pueden pertenecer a dos actas distintas.
9. **Campos bloqueados o difuminados:** nunca inferir ni extraer datos ocultos tras un muro de pago.

## 4. Formato de citas por capas (3 capas)

Para cualquier hallazgo documental futuro (`F003+`), redactar la cita en **tres capas separadas por punto y coma (`;`)**:

1. **El registro:** autoridad o parroquia, tipo de libro, año/volumen, folio/página, número de asiento, evento, persona y fecha literal del hecho.
2. **Lo que realmente consultaste:** tipo de vista (`imagen digital`, `entrada de índice`, `transcripción`, `certificado literal` u `original en archivo`), portal o repositorio, identificador estable o URL, fecha de consulta y número de imagen/fotograma (si solo se vio un índice, añadir *«imagen original no vista»*).
3. **`citando:`** la signatura o referencia exacta que el archivo original asigna al libro o legajo.

Plantilla de referencia (rellenar al incorporar cada documento real; sin inventar valores):

```text
[Autoridad/Parroquia], [Tipo de libro], [Año/Tomo], fol. [N], asiento [N], [Evento] de [Persona], [Fecha literal]; [imagen digital | entrada de índice | transcripción | certificado literal | original en archivo], [Repositorio/Portal], [URL o ID estable], consultado el [AAAA-MM-DD], imagen [N]; citando: [Archivo y signatura original].
```

## 5. Tabla plantilla para futuras búsquedas

Copiar y añadir una fila por cada sesión de entrevista, revisión doméstica o consulta archivística:

| Fecha | Objetivo (`Q###` / `P###`) | Fuente / archivo | Consulta exacta (variantes, años, lugar, filtros) | Cobertura verificada y lagunas | Resultado (`positivo` / `negativo verificado` / `parcial` / `bloqueado`) | `independence_group` | Implicación y siguiente paso |
|---|---|---|---|---|---|---|---|
| `[COMPLETAR]` | `[Q###]` / `[P###]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |

## Enlaces relacionados

- Inventario de fuentes y documentos físicos pendientes: [Inventario_Datos.md](./Inventario_Datos.md)
- Red de testigos e informantes: [Red_Testigos.md](./Red_Testigos.md)
- Preguntas abiertas (`Q001`–`Q007`): [Preguntas_Abiertas.md](./Preguntas_Abiertas.md)
- Personas sin resolver: [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md)
- Estrategia por fases: [Estrategia_Investigacion.md](./Estrategia_Investigacion.md)
- Guía de entrevista familiar: [entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md)
- Plantillas: [entrevista_oral.md](plantillas/entrevista_oral.md) · [certificado.md](plantillas/certificado.md) · [transcripcion.md](plantillas/transcripcion.md)
