---
type: data_inventory
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, inventario, fuentes, documentos, privacidad]
---

# Inventario de datos y fuentes

Control centralizado de las fuentes incorporadas al proyecto y lista de documentación física o familiar pendiente de localizar (vinculada a `Q006` en [Preguntas_Abiertas.md](./Preguntas_Abiertas.md)).

## 1. Fuentes actuales registradas en `datos/arbol.yaml`

Las dos fuentes actuales se evalúan separando las tres dimensiones metodológicas de `sliday/genealogy-research` recogidas en [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md): **originalidad de la fuente**, **calidad de la información** y **tipo de evidencia**.

| ID | Título y ubicación | Nivel | Tipo | Informante / `independence_group` | Originalidad de la fuente | Calidad de la información | Tipo de evidencia | Cobertura / observaciones |
|---|---|---|---|---|---|---|---|---|
| `F001` | Declaración inicial de datos conocidos ([Registro_Investigacion.md](./Registro_Investigacion.md)) | 3 | `historia_oral` | `P001` ([Eduardo Ugarte Álvarez](personas/Eduardo_Ugarte_Alvarez.md)) · `ORAL-F001` | `derivative` *(resumen oral registrado por escrito)* | `primary` para autoidentificación y residencia actual de `P001`; `secondary` para hechos familiares de terceros | `direct` solo sobre hechos propios básicos de `P001`; `lead-only` para el resto | Aporta exclusivamente el origen declarado en Cantabria (Santander), la residencia actual en Madrid y la existencia de un hermano (`P002`, no citado en `F002`). Pendiente de verificación Nivel 1. |
| `F002` | Notas dictadas por Eduardo Ugarte Álvarez ([datos-eduardo.md](../datos-eduardo.md)) | 3 | `historia_oral` | `P001` ([Eduardo Ugarte Álvarez](personas/Eduardo_Ugarte_Alvarez.md)) · `ORAL-F002` *(mismo informante que `ORAL-F001`)* | `transcription` *(dictado oral puesto por escrito con notas de duda)* | `primary` solo para recuerdos directos de `P001`; `secondary` para biografía, nombres y orígenes de padres, abuelos y bisabuela | `lead-only` *(pistas de búsqueda con dudas explícitas)* | Cubre `P001`, `P003`–`P013`, `FAM001`–`FAM005`, Loli, Mari y bisabuelo materno desconocido. Contiene marcas `[ortografía por confirmar]`, `[?]`, «o algo así», «¿materna?» y «cree». **No es independiente de `F001`.** |

### Leyenda de las tres dimensiones evaluadas

| Dimensión | Valores permitidos | Pregunta que responde |
|---|---|---|
| **Originalidad de la fuente** | `original`, `image-of-original`, `official-extract`, `index`, `transcription`, `derivative`, `unknown` | ¿Estamos viendo el registro original, una copia oficial, un índice o un relato derivado? |
| **Calidad de la información** | `primary`, `secondary`, `indeterminable` | ¿Quién aportó el dato y cómo pudo saberlo? (Distinguir escribiente, declarante/informante, firmante y sujeto en [Red_Testigos.md](./Red_Testigos.md)). |
| **Tipo de evidencia** | `direct`, `indirect`, `negative`, `lead-only` | ¿Demuestra el hecho de forma directa, requiere combinar pistas, documenta una ausencia verificada o sirve solo como pista? |

> Un campo en blanco en un documento **no equivale** a «desconocido» ni a una negación explícita: registrar literalmente si está vacío o cuál fue la declaración exacta.

## 2. Documentos físicos y familiares pendientes de localizar (`Q006`)

Lista de materiales en poder de la familia que permitirían contrastar `F001` y `F002` con fuentes de Nivel 1 o Nivel 2. Para cada documento localizado, crear una nota usando las plantillas [certificado.md](plantillas/certificado.md) o [transcripcion.md](plantillas/transcripcion.md) (y [entrevista_oral.md](plantillas/entrevista_oral.md) si un familiar explica el contexto de la foto o recuerdo).

| Categoría | Documento a localizar | Personas / familias objetivo | Preguntas vinculadas | Plantilla recomendada | Estado | Ubicación física / custodio |
|---|---|---|---|---|---|---|
| **Libro de Familia** | Libro de Familia de los padres (`FAM001`) | `P001`, `P002`, `P003`, `P004` | `Q001`, `Q006` | [certificado.md](plantillas/certificado.md) | pendiente `[COMPLETAR]` | `[COMPLETAR: custodio familiar, sin domicilio exacto]` |
| **Libro de Familia** | Libro de Familia de abuelos paternos (`FAM002`) y maternos (`FAM003`), si se conservan | `P003`, `P005`, `P006`, `P007`, `P008`, `P010` | `Q002`, `Q003`, `Q006` | [certificado.md](plantillas/certificado.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Certificados literales** | Partida literal de nacimiento / matrimonio de `P003` y `P004` (para comprobar `Núñezpolo Martínez Pellón` y `Rodríguez Vidal`) | `P003`, `P004` (`FAM001`) | `Q001`, `Q004`, `Q006` | [certificado.md](plantillas/certificado.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Certificados literales** | Partidas literales de nacimiento, matrimonio o defunción de los abuelos y bisabuela (identificar «La Mata», apellidos y cónyuge de `P009`) | `P005`, `P006`, `P007`, `P008`, `P009` | `Q002`, `Q003`, `Q004`, `Q006` | [certificado.md](plantillas/certificado.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Certificados literales** | Certificados o datos confirmados de `P002` y rama colateral materna (`FAM005`), **solo con consentimiento y sin publicar fechas exactas** | `P002`, `P010`, `P011`, `P012`, `P013` | `Q001`, `Q005`, `Q006` | [certificado.md](plantillas/certificado.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Fotografías antiguas** | Álbumes y fotografías con inscripciones al reverso (comprobar personas, lugares de Cantabria/Madrid/Cistierna y hermanas Loli y Mari) | `P003`–`P010`, Loli, Mari | `Q002`, `Q003`, `Q006` | [transcripcion.md](plantillas/transcripcion.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Títulos profesionales** | Título de veterinaria, nombramiento o documentación colegial de `P005` (veterinario en Cantabria) | `P005` ([Eduardo_Abuelo_Paterno.md](personas/Eduardo_Abuelo_Paterno.md)) | `Q002`, `Q006` | [transcripcion.md](plantillas/transcripcion.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Títulos profesionales** | Título de magisterio, oposición o documentación docente de `P008` (profesora en Santander de mayor) | `P008` ([Emma_Abuela_Materna.md](personas/Emma_Abuela_Materna.md)) | `Q003`, `Q004`, `Q006` | [transcripcion.md](plantillas/transcripcion.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Documentación escolar** | Orlas, boletines o recuerdos de instituto de Laredo / colegio de curas de Limpias (`P003`) y colegio de las Mercedarias (`P004`, `P010`; localidad `[COMPLETAR]`) | `P003`, `P004`, `P010` | `Q004`, `Q006`, `Q007` | [transcripcion.md](plantillas/transcripcion.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Cartas y recordatorios** | Cartas, postales, recordatorios de primera comunión o esquelas impresas (útiles para apellidos completos, parroquias y acreditación de `deceased`) | `P003`–`P009`, Loli, Mari | `Q002`, `Q003`, `Q004`, `Q006` | [transcripcion.md](plantillas/transcripcion.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |
| **Otros / propiedad** | Escrituras, contratos, padrones antiguos o cartas que puedan mencionar el molino cerca de Cistierna (Castilla y León) o residencia en «La Mata» | `P006`, `P007`, `P008`, `P009` | `Q003`, `Q006` | [transcripcion.md](plantillas/transcripcion.md) | pendiente `[COMPLETAR]` | `[COMPLETAR]` |

## 3. Reglas explícitas de privacidad para documentos y escaneos

1. **Escaneos de personas vivas fuera del repositorio:** nunca subas ni comites en Git fotografías de DNI, pasaportes, tarjetas sanitarias, nóminas ni páginas del Libro de Familia donde aparezcan personas con `estado_vital: living` o `unknown`. Mantén esos archivos en almacenamiento local privado fuera del repositorio (los directorios `.private/` y `auditorias-privacidad/` están ignorados por Git y tampoco deben subirse).
2. **Fuera de IA pública:** no subas escaneos, PDFs ni transcripciones con fechas exactas, domicilios o datos identificativos de personas `living` o `unknown` a modelos o servicios de IA públicos.
3. **Sin datos sensibles en transcripciones de la bóveda:** en las notas creadas con [transcripcion.md](plantillas/transcripcion.md) o [certificado.md](plantillas/certificado.md), omite fechas exactas de nacimiento, direcciones postales, teléfonos, correos electrónicos y perfiles sociales de cualquier persona `living` o `unknown`. Usa `[COMPLETAR]` o `[omitido por privacidad]`.
4. **Control de integridad local:** si deseas registrar un hash SHA-256 de verificación en el campo `sha256` de la plantilla, calcúlalo únicamente sobre la copia privada local del archivo.
5. **Fotografías y metadatos:** no uses reconocimiento facial ni búsqueda inversa de imágenes con fotos de personas vivas. Ten presente la **trampa de las fechas de exportación**: la fecha de un archivo reenviado por mensajería refleja cuándo se compartió, nunca cuándo se tomó la fotografía histórica.
6. **Copias compartibles:** antes de compartir este inventario o cualquier exportación fuera de tu equipo, revisa [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md) y sustituye los nombres de informantes o custodios vivos por códigos opacos (`Informante 1`, etc.).

## 4. Plantilla para futuros documentos (`F003+`)

| ID | Título / documento | Nivel | Originalidad | Calidad de info | Tipo de evidencia | `independence_group` | Ubicación / nota en bóveda | `sha256` local (si privado) |
|---|---|---|---|---|---|---|---|---|
| `[F003]` | `[COMPLETAR]` | `[1/2/3]` | `[COMPLETAR]` | `[primary/secondary/indeterminable]` | `[direct/indirect/negative/lead-only]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |

## Enlaces relacionados

- Registro cronológico de investigación: [Registro_Investigacion.md](./Registro_Investigacion.md)
- Red de testigos e informantes: [Red_Testigos.md](./Red_Testigos.md)
- Preguntas abiertas (`Q001`–`Q007`): [Preguntas_Abiertas.md](./Preguntas_Abiertas.md)
- Reglas de privacidad y fuentes: [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md)
- Lista para compartir con seguridad: [compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md)
- Plantillas: [transcripcion.md](plantillas/transcripcion.md) · [certificado.md](plantillas/certificado.md) · [entrevista_oral.md](plantillas/entrevista_oral.md)
