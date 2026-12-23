# Cómo investigar y añadir personas al árbol

Esta es la guía práctica de referencia para **Eduardo Ugarte Álvarez**. Explica paso a paso cómo recoger y confirmar datos en casa (completando los huecos actuales de `P001`–`P013`), cómo añadir nuevas personas (`P014`, etc.) sin romper la sincronización, cómo documentar fuentes y búsquedas sin resultado, cómo gestionar contradicciones y cómo apoyarte en los prompts con seguridad.

## 1. Recoger y confirmar datos en la familia

El repositorio ya incluye 13 personas iniciales (`P001`–`P013`) procedentes de los hechos de partida (`F001`) y las notas dictadas de historia oral en [datos-eduardo.md](../datos-eduardo.md) (`F002`). El primer gran avance consiste en contrastar y completar esos huecos con familiares cercanos y documentos en casa (Libro de Familia, partidas de nacimiento, esquelas, títulos y álbumes de fotos).

Antes de entrevistar a un familiar, repasa [listas_verificacion/entrevistar-familiar.md](../listas_verificacion/entrevistar-familiar.md) y utiliza la plantilla [boveda/plantillas/entrevista_oral.md](../boveda/plantillas/entrevista_oral.md) para tomar notas literales.

### Cuestionario inicial listo para rellenar

Copia esta tabla en una nota de entrevista o rellénala poco a poco. Recuerda: para personas **vivas (`living`)** o sin fallecimiento confirmado (`unknown`), **no pongas fechas exactas de nacimiento ni domicilios** en los archivos del repositorio.

| ID | Familiar actual | Qué confirmar (nombre, 2 apellidos y ortografía) | Estado vital (`living` / `deceased` / `unknown`) | Municipio y provincia exactos | Año aproximado (o fecha exacta solo si `deceased`) | Documentos en casa (Libro de Familia, certificados, fotos) |
|---|---|---|---|---|---|---|
| `P002` | Hermano | `[COMPLETAR]` nombre y apellidos | `living` | `[COMPLETAR]` | `[COMPLETAR]` (no fecha exacta) | `[COMPLETAR]` |
| `P003` | Padre (`Eduardo Ugarte...`) | Confirmar ortografía `Núñezpolo Martínez Pellón` y si es hijo único | `[COMPLETAR]` | Ampuero / Laredo / `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| `P004` | Madre (`Yolanda Álvarez...`) | Confirmar `Rodríguez Vidal` (apellido compuesto o combinados) | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| `P005` | Abuelo paterno (`Eduardo`) | Confirmar dos apellidos completos (`Ugarte [COMPLETAR]`) | `[COMPLETAR]` | Cantabria (`[COMPLETAR]`) | `[COMPLETAR]` | Título veterinaria / `[COMPLETAR]` |
| `P006` | Abuela paterna (`Pilar`) | Confirmar dos apellidos + nombres completos de sus hermanas Loli y Mari | `[COMPLETAR]` | `[COMPLETAR]` / Madrid | `[COMPLETAR]` | `[COMPLETAR]` |
| `P007` | Abuelo materno (`Cilinio [?]`) | Confirmar nombre real y dos apellidos + qué `La Mata` en Castilla y León | `[COMPLETAR]` | `La Mata` (`[COMPLETAR]`) | `[COMPLETAR]` | `[COMPLETAR]` |
| `P008` | Abuela materna (`Emma`) | Confirmar dos apellidos + si vivió en molino cerca de Cistierna | `[COMPLETAR]` | `[COMPLETAR]` / Santander | `[COMPLETAR]` | Título magisterio / `[COMPLETAR]` |
| `P009` | Bisabuela materna (`Leonisa [?]`) | Confirmar nombre real, dos apellidos y nombre de su cónyuge | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| `P010`–`P013` | Rama colateral materna (`Emma`, `Ramón Arteaga`, `Pablo`, `Miguel`) | Confirmar apellidos, vínculo de pareja y filiación | `living` / `[COMPLETAR]` | Santander / `[COMPLETAR]` | `[COMPLETAR]` (no fecha exacta) | `[COMPLETAR]` |

### Preguntas clave que desbloquean generaciones en España

- ¿En qué **municipio y parroquia exacta** nacieron los abuelos y bisabuelos (por ejemplo, qué `La Mata` exacta en León/Castilla y León y qué pueblos concretos en Cantabria)?
- ¿Qué **dos apellidos** tenía cada abuela y bisabuela? En España, cada mujer conserva sus apellidos de soltera, lo que abre dos líneas nuevas por generación.
- ¿Dónde se casaron padres y abuelos? La partida literal de matrimonio del Registro Civil suele enumerar los nombres completos y pueblos de los padres de ambos cónyuges.
- ¿Conserva algún familiar el **Libro de Familia**, recordatorios, títulos (veterinaria o magisterio) o fotos antiguas con nombres en el reverso?

## 2. Paso a paso: añadir una persona nueva (`P014`, etc.)

Antes de añadir un antepasado o familiar nuevo, revisa [listas_verificacion/antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md). Cuando decidas incorporarlo, sigue exactamente estos seis pasos para mantener sincronizados `datos/`, `boveda/` y `visualizacion/`.

### Paso 1: Registrar la fuente en `datos/arbol.yaml`

Abre [datos/arbol.yaml](../datos/arbol.yaml) y, si el dato proviene de una fuente nueva (por ejemplo, una entrevista familiar adicional o un certificado del Registro Civil), añade una entrada al final del bloque `fuentes:` con el siguiente identificador correlativo (`F003`, `F004`, etc.):

```yaml
  - id: "F003"
    titulo: "Entrevista familiar con [COMPLETAR]"
    nivel: 3
    tipo: "historia_oral"
    fecha_registro: "2026-12-23"
    ubicacion: "boveda/Registro_Investigacion.md"
    notas: "Datos preliminares pendientes de confirmar con Registro Civil."
```

Clasifica `nivel` según [privacidad-y-fuentes.md](privacidad-y-fuentes.md): `1` para documento primario (certificado literal, Libro de Familia, partida parroquial), `2` para secundario (prensa, BOE/Gazeta, índice), `3` para terciario (entrevista oral, pie de foto, árbol de terceros).

### Paso 2: Añadir la persona en `datos/arbol.yaml`

En el bloque `personas:` de [datos/arbol.yaml](../datos/arbol.yaml), añade un bloque nuevo usando el siguiente ID correlativo (`P014`, `P015`, etc.) y la generación correcta (`0` = Eduardo, hermano y primos, `-1` = padres y tíos, `-2` = abuelos, `-3` = bisabuelos, `+1` = hijos):

```yaml
  - id: "P014"
    nombre: "[COMPLETAR]"
    primer_apellido: "[COMPLETAR]"
    segundo_apellido: "[COMPLETAR]"
    nombre_completo: "[COMPLETAR]"
    sexo: "M"
    estado_vital: "unknown"
    nivel_evidencia: "speculative"
    estado_perfil: "stub"
    generacion: -3
    nacimiento:
      fecha: "[COMPLETAR]"
      lugar: "[COMPLETAR]"
    defuncion:
      fecha: "[COMPLETAR]"
      lugar: "[COMPLETAR]"
    origen: "[COMPLETAR]"
    residencia_actual: "[COMPLETAR]"
    ocupacion: "[COMPLETAR]"
    ficha_boveda: "boveda/personas/Nombre_Apellidos.md"
    fuentes:
      - "F003"
    notas: "Dato inicial pendiente de verificación documental."
```

Si la persona se conecta con otra ya existente, crea o actualiza el bloque correspondiente dentro de `familias:` (por ejemplo añadiendo el cónyuge a `FAM004` o creando `FAM006`).

**Regla de privacidad obligatoria:** si `estado_vital` es `living` o `unknown`, `nacimiento.fecha` nunca puede contener una fecha exacta (`AAAA-MM-DD`, `DD/MM/AAAA` ni `DD mes AAAA`). Déjalo en `[COMPLETAR]`. Si `estado_vital` es `living`, deja `defuncion.fecha: null` y `defuncion.lugar: null`.

### Paso 3: Crear la ficha en `boveda/personas/`

1. Copia la plantilla [boveda/plantillas/persona.md](../boveda/plantillas/persona.md) a `boveda/personas/` con el nombre exacto que pusiste en `ficha_boveda` (sin espacios ni tildes, usando guiones bajos, por ejemplo `boveda/personas/Nombre_Apellidos.md`).
2. Rellena el frontmatter YAML asegurando que `id`, `name`, `life_status`, `evidence_tier`, `profile_status` y `sources` coinciden con [datos/arbol.yaml](../datos/arbol.yaml).
3. Completa la tabla de información vital, la biografía (dejando `[COMPLETAR]` donde falte información y evitando fechas exactas en el cuerpo si es `living` o `unknown`), la tabla de fuentes documentales y la tabla de discrepancias.
4. Enlaza la ficha desde [boveda/_Indice.md](../boveda/_Indice.md) y usa wikilinks (`[[Padre_Ugarte]]`, `[[Cilinio_Abuelo_Materno]]`) para conectarla con sus familiares.

### Paso 4: Actualizar `boveda/Arbol_Familiar.md`

Abre [boveda/Arbol_Familiar.md](../boveda/Arbol_Familiar.md) y actualiza:

1. El árbol ASCII y el diagrama Mermaid para reflejar el nuevo parentesco.
2. La sección correspondiente de generación (por ejemplo `### Generación -3`) añadiendo una línea con el formato que espera `localizador_arbol.py`:
   - Para persona fallecida: `- **Nombre Completo** (n. [COMPLETAR], f. [COMPLETAR])`
   - Para persona viva: `- **Nombre Completo** (n. [COMPLETAR], vivo)`

### Paso 5: Regenerar las vistas derivadas

Ejecuta el script de sincronización para actualizar automáticamente `datos/arbol.json`, `datos/arbol.ged` y `visualizacion/datos_arbol.js`:

```bash
python3 scripts/generar_vistas.py
```

### Paso 6: Validar todo el repositorio

Ejecuta los validadores y comprueba que no haya errores de esquema, sincronización, enlaces ni privacidad:

```bash
python3 scripts/validar_repo.py
python3 scripts/localizador_arbol.py --boveda boveda --check
```

Por último, abre [visualizacion/index.html](../visualizacion/index.html) en el navegador y recarga la página para ver la nueva persona en el árbol interactivo.

## 3. Cobertura previa, control de falsos negativos y registro en `Registro_Investigacion.md`

### Antes de buscar: comprobar lagunas y pérdidas de archivo

Antes de invertir tiempo en una colección o registro (especialmente antes de 1871), comprueba y anota:

1. Jurisdicción histórica exacta (municipio, partido judicial, parroquia, diócesis) en el año del hecho.
2. Qué años sobreviven y si existen pérdidas documentadas (incendios, guerras) frente a meros huecos de digitalización o de índice.
3. Si existen copias duplicadas (por ejemplo, libros parroquiales frente a duplicados diocesanos o índices anuales).

### Evitar falsos negativos y falsos aciertos (9 comprobaciones)

Antes de dar por bueno un resultado vacío o ruidoso, revisa estos fallos técnicos y metodológicos:

1. **Aplicabilidad de la consulta:** un filtro por apellido del novio no excluye a esa persona como testigo ni como madre.
2. **Semántica real del campo indexado:** «lugar» puede referirse a residencia o reclutamiento, no a lugar de nacimiento.
3. **Tablas JS sin cargar:** una web que muestra encabezados vacíos o `0` antes de terminar de cargar no prueba ausencia (`parcial`/`bloqueado`, nunca `negativo`).
4. **Filtros URL ignorados:** comprueba visualmente que la interfaz aplicó el rango de años y la localidad solicitados.
5. **Control positivo y codificación:** si un método nuevo devuelve 0 resultados, pruébalo con un registro cuya existencia conozcas; revisa que no haya errores de codificación de tildes o caracteres (`ñ`, `á`, `é`).
6. **Respuestas degradadas o límite de tasa:** si aparecen filas ajenas al filtro o el total de la colección, detén la consulta y anota `bloqueado`/`parcial`.
7. **Paginación:** verifica primera y última página y que el recuento único coincida.
8. **Unidad de coincidencia:** en texto completo/OCR, un apellido y un pueblo en la misma página pueden pertenecer a dos actas distintas.
9. **Campos bloqueados o difuminados:** nunca extraigas datos provisionales ocultos tras un muro de pago.

### Cómo registrar cada búsqueda en `Registro_Investigacion.md`

Cada sesión —tanto si encuentras un documento como si no aparece nada— debe quedar anotada en [boveda/Registro_Investigacion.md](../boveda/Registro_Investigacion.md) con:

1. **Fecha** de la búsqueda.
2. **Objetivo** (persona o pregunta `Q001`–`Q###`).
3. **Fuente o archivo consultado** (Registro Civil de Laredo, Archivo Histórico Diocesano de León, PARES, FamilySearch, entrevista familiar).
4. **Consulta exacta** (apellidos y variantes, años, municipio o parroquia, filtros).
5. **Cobertura verificada y lagunas** (qué años/folios/índices están cubiertos y si se inspeccionó la imagen original o solo el índice).
6. **Resultado** (`positivo`, `negativo verificado`, `parcial` o `bloqueado`), `independence_group` asociado e **implicación / siguiente paso**.

Registrar resultados negativos verificados evita que tú o un asistente de IA repitáis la misma consulta sin fruto meses después.

### Citas por capas

Cuando incorpores un hallazgo documental, redacta la cita en tres capas separadas por punto y coma para que cualquiera pueda verificarla:

1. **El registro:** autoridad/parroquia, tipo de libro, año/volumen, folio/página, número de asiento, evento, persona y fecha literal.
2. **Lo que realmente consultaste:** `imagen digital`, `entrada de índice`, `transcripción`, `certificado literal` u `original en archivo`, portal/repositorio, identificador estable o URL, fecha de consulta y número de imagen/fotograma (si solo viste índice, añade *«imagen original no vista»*).
3. **`citando:`** la signatura o referencia exacta que el archivo original asigna al libro o legajo.

### Protocolo para líneas estancadas y decodificación de topónimos/grafías

Cuando una rama se bloquea, avanza de menor a mayor esfuerzo:

1. **Relee lo que ya tienes:** padrinos, testigos, notas marginales, oficios, «hijo de difunto» y relectura del original.
2. **Construye la línea temporal y revisa el entorno (FAN club):** sigue a familiares, asociados, vecinos, testigos repetidos y colaterales (la partida de matrimonio o defunción de un hermano suele aportar padres y pueblo que faltan en la del antepasado).
3. **Amplía geografía, periodo y tipo de registro:** parroquias vecinas (el matrimonio suele inscribirse en la parroquia de la novia), padrones, protocolos notariales, expedientes militares, prensa/Gazeta/BOE y colegios profesionales.
4. **Decodificación en 7 pasos para grafías o topónimos dudosos** (útil para `Cilinio [?]`, `Leonisa [?]`, `Núñezpolo` y qué `La Mata` corresponde): (1) preserva el literal exacto; (2) recoge registros coetáneos de la misma comarca/diócesis; (3) contrasta con nomenclátores y mapas históricos de esa jurisdicción; (4) explica la transformación concreta (fonética, confusión de trazos manuscritos, síncopa), sin inventar cambios arbitrarios; (5) busca grafías convergentes independientes; (6) comprueba independencia (`independence_group`); (7) mantén el topónimo o nombre como `speculative` hasta confirmarlo en el registro local.

## 4. Cómo gestionar discrepancias sin sobrescribir datos

En genealogía es muy frecuente encontrar contradicciones: el dictado oral recuerda una grafía o un pueblo, pero el certificado literal muestra otro.

**Nunca borres el dato antiguo en silencio.** Sigue este procedimiento:

1. Compara la jerarquía de fuentes en [privacidad-y-fuentes.md](privacidad-y-fuentes.md) (Nivel 1 > Nivel 2 > Nivel 3) y comprueba si ambas fuentes son realmente independientes (`independence_group`) o si en realidad describen a dos **homónimos** distintos.
2. Registra el conflicto en el bloque `discrepancias:` de [datos/arbol.yaml](../datos/arbol.yaml) indicando `persona_id`, campo afectado, ambos valores literales, sus fuentes, informantes y qué valor se adopta (o si queda pendiente).
3. Documenta la misma contradicción en la tabla `## Discrepancias de datos` de la ficha en `boveda/personas/`.
4. Formula una **prueba refutadora**: identifica qué registro independiente y qué campo concreto (por ejemplo, padres en la partida literal de matrimonio o lugar de naturaleza) confirmaría una versión y descartaría la otra.
5. Si la contradicción sigue sin resolverse con un documento primario, añade o actualiza una entrada en [boveda/Preguntas_Abiertas.md](../boveda/Preguntas_Abiertas.md) y mantén el `nivel_evidencia` conservador (`moderate_signal` o `speculative`).

## 5. Usar los prompts y tarjetas de revisión con seguridad

Cuando quieras auditar tu bóveda actual o investigar antepasados **fallecidos (`deceased`)** documentados, utiliza los prompts de [prompts/README.md](../prompts/README.md):

1. **Empieza siempre auditando, no expandiendo:** ejecuta [02 Auditoría cruzada](../prompts/02-auditoria-cruzada.md) y [03 Auditoría de fuentes](../prompts/03-auditoria-fuentes.md) antes de [01 Expansión del árbol](../prompts/01-expansion-arbol.md).
2. **Rellena `## Datos a completar`** antes de lanzar el prompt y verifica que ninguna persona `living` ni `unknown` aparezca como objetivo de búsqueda web.
3. **Revisa cada resultado con su tarjeta:** abre la tarjeta correspondiente en [tarjetas_revision/README.md](../tarjetas_revision/README.md) y comprueba los criterios con [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md).
4. **Valida después de aceptar cambios:** vuelve a ejecutar `python3 scripts/generar_vistas.py` y `python3 scripts/validar_repo.py`.

## Siguiente paso recomendado

Para saber exactamente dónde buscar certificados y libros históricos en Cantabria, Castilla y León (León/Cistierna) y Madrid, consulta [archivos-espana-cantabria.md](archivos-espana-cantabria.md). Para entender el esquema técnico de los datos, consulta [formato-datos-y-gedcom.md](formato-datos-y-gedcom.md).
