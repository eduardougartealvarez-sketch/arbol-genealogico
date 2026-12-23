# Privacidad, jerarquía de fuentes y niveles de evidencia

Esta guía reúne las tres reglas metodológicas que garantizan que el árbol genealógico de **Eduardo Ugarte Álvarez** sea **seguro para las personas vivas** y **fiable desde el punto de vista histórico**.

## 1. Modo Privacidad (personas `living` y `unknown`)

La genealogía combina historia pública de antepasados fallecidos con datos personales sensibles de familiares vivos. En este repositorio la privacidad se aplica por defecto y se comprueba automáticamente con `python3 scripts/validar_repo.py`.

### Estados vitales permitidos

Toda persona debe declarar explícitamente su `estado_vital` (en `datos/arbol.yaml`) y `life_status` (en `boveda/personas/*.md`):

- `living`: persona viva confirmada.
- `unknown`: persona cuyo fallecimiento no está confirmado. **Se protege con las mismas restricciones estrictas que `living`.**
- `deceased`: persona cuyo fallecimiento consta con certeza. Solo estas personas son aptas para búsquedas web autónomas y exportación completa.

### Qué NO guardar ni pegar nunca para `living` o `unknown`

- Fechas exactas de nacimiento (`AAAA-MM-DD`, `DD/MM/AAAA` ni `DD mes AAAA`) en `datos/arbol.yaml`, en fichas `boveda/personas/*.md` ni en prompts enviados a IA. Usa `[COMPLETAR]`.
- Domicilios concretos, teléfonos, correos electrónicos, perfiles sociales, centros de estudio o puestos de trabajo actuales.
- Escaneos de DNI, pasaportes, tarjetas sanitarias o páginas del Libro de Familia donde aparezcan personas vivas.
- Información médica, legal, financiera, de adopción o conflictos familiares sin consentimiento explícito.

### Reglas de privacidad para IA y exportaciones

- **Búsquedas autónomas:** todo prompt en [prompts/](../prompts/README.md) prohíbe expresamente buscar en internet a personas `living` o `unknown`.
- **Exportación GEDCOM:** `scripts/generar_vistas.py` omite fechas exactas de nacimiento y añade una nota de protección para personas `living` y `unknown`. Antes de compartir cualquier archivo fuera de tu equipo, revisa [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md).
- **Lista local de términos prohibidos (`.private/denylist.txt`):** puedes crear un archivo local (ignorado por `.gitignore`) en `.private/denylist.txt` con un término sensible por línea (por ejemplo un domicilio, teléfono o correo que nunca deba aparecer). Cuando existe, `python3 scripts/validar_repo.py` escanea el repositorio para detectar cualquier fuga accidental. **Nunca subas `.private/` a Git.**

```text
# Ejemplo local (NO subir a Git): .private/denylist.txt
calle-ejemplo-privada
correo-privado@ejemplo.test
```

## 2. Jerarquía de fuentes (niveles 1 a 3)

Cuando dos fuentes no coinciden, esta jerarquía determina qué documento tiene mayor peso probatorio. Adaptando el estándar GPS (*Genealogical Proof Standard*) recogido en `sliday/genealogy-research`, evalúa siempre **un documento concreto para una afirmación concreta**, no la «reputación general» de una web o archivo (por ejemplo, una partida de defunción aporta información primaria sobre el fallecimiento, pero puede ser secundaria o inexacta respecto al lugar de nacimiento).

### Nivel 1: Fuentes primarias (creadas cerca del hecho por una autoridad o testigo directo)

- Certificados literales del Registro Civil español (nacimiento, matrimonio, defunción, desde 1871).
- Libro de Familia oficial.
- Libros sacramentales / parroquiales (bautismo, matrimonio, defunción) en su imagen o transcripción literal verificada.
- Padrones municipales y censos originales.
- Protocolos notariales (testamentos, escrituras, particiones de herencia), expedientes judiciales y militares.

**Matiz importante:** incluso una fuente primaria puede tener errores (por ejemplo, una edad aproximada en una defunción declarada por un vecino). Comprueba siempre quién fue el informante y cuánto tiempo pasó entre el hecho y el registro.

### Nivel 2: Fuentes secundarias (compiladas a partir de fuentes primarias)

- Esquelas, anuncios de boda y crónicas en prensa histórica (Hemeroteca Digital BNE, prensa cántabra).
- Índices compilados y transcripciones de bases de datos (como índices de FamilySearch sin haber visto la imagen original).
- Historias locales, diccionarios biográficos y estudios genealógicos publicados con citas.

**Matiz importante:** son muy útiles para orientar la búsqueda y corroborar datos, pero siempre conviene localizar el registro primario subyacente.

### Nivel 3: Fuentes terciarias (compiladas de memoria o a partir de otras compilaciones)

- Historia oral y entrevistas familiares.
- Árboles creados por usuarios en plataformas públicas (Geni, Ancestry, MyHeritage, WikiTree, árbol colaborativo de FamilySearch).
- Anotaciones manuscritas en el reverso de fotografías, álbumes o recuerdos familiares sin documento adjunto.

**Matiz importante:** la historia oral es el motor inicial de toda investigación, pero nunca constituye prueba genealógica definitiva por sí sola. Trátala como pista de alta prioridad para localizar fuentes de Nivel 1 o 2.

### Estándar de confirmación (regla de las dos fuentes independientes)

Un dato o parentesco se considera sólidamente confirmado cuando cuenta con:

- **Una fuente primaria (Nivel 1) clara y sin contradicciones**, o
- **Al menos dos fuentes independientes** que concuerden (dos árboles de internet copiados entre sí NO son independientes; cuentan como una sola fuente terciaria).

### Grupos de independencia (`independence_group`)

Para evitar inflar artificialmente la evidencia, agrupa todas las copias, transcripciones, índices, recortes y relatos que nacen de un mismo registro o informante bajo un único identificador **`independence_group`**:

- **Un mismo documento visto en dos sitios = 1 cadena:** un índice en FamilySearch, la imagen microfilmada de la que procede y un árbol de usuario que copia ese índice comparten un solo `independence_group`.
- **Varias lecturas de la misma imagen = 1 cadena:** leer un manuscrito con OCR y luego a ojo humano mejora la precisión de la transcripción, pero no crea una segunda prueba independiente.
- **Varios relatos del mismo informante = 1 cadena:** por ejemplo, los datos dictados por `P001` en `F001` (`ORAL-F001`) y `F002` (`ORAL-F002`) reflejan la memoria de una misma persona y no se corroboran mutuamente como dos fuentes independientes.
- **Documentos de origen mixto:** una partida de matrimonio puede ser *dependiente* respecto a la fecha de nacimiento copiada de un certificado adjunto, pero *independiente* respecto al hecho mismo del matrimonio. Evalúa la independencia por cada afirmación.

### Separar fuente, información y evidencia

Antes de subir el `nivel_evidencia` de una ficha, distingue tres dimensiones por separado:

| Dimensión | Valores | Qué pregunta responde |
|---|---|---|
| **Originalidad de la fuente** | `original`, `image-of-original`, `official-extract`, `index`, `transcription`, `derivative`, `unknown` | ¿Estamos viendo el registro original, una copia oficial, un índice o un relato derivado? |
| **Calidad de la información** | `primary` (testigo/autoridad coetánea), `secondary` (de oídas o posterior), `indeterminable` (sin informante identificado) | ¿Quién aportó este dato y cómo pudo saberlo? Distingue siempre entre **escribiente**, **declarante/informante**, **firmante** (o firma a ruego) y **sujeto**. |
| **Tipo de evidencia** | `direct` (declara el hecho), `indirect` (requiere combinar pistas), `negative` (ausencia solo con cobertura verificada), `lead-only` (solo pista de búsqueda) | ¿Demuestra la afirmación de forma directa o solo sugiere dónde buscar? |

Un campo en blanco en un registro (por ejemplo, padre sin rellenar) **no equivale** a «padre desconocido» ni a negación explícita: registra literalmente si está vacío o cuál fue la declaración exacta.

## 3. Niveles de evidencia vs. estado del perfil

En este repositorio se mantienen **dos campos separados** para no confundir "cuánta evidencia tenemos" con "cuántos campos hemos rellenado". Nunca uses una clave única ambigua como `confidence`.

### `nivel_evidencia` (`evidence_tier` en la bóveda)

| Valor | Significado | Equivalencia orientativa GPS | Cuándo asignarlo |
|---|---|---|---|
| `strong_signal` | Señal fuerte | `Proven` / `Probable` (con respaldo sólido) | Fuente primaria decisiva sin contradicciones, o dos o más `independence_group` concordantes. |
| `moderate_signal` | Señal moderada | `Probable` / `Possible` | Evidencia creíble pero incompleta, indirecta, declaración directa del titular o coincidencia de fuentes secundarias con ambigüedad menor. |
| `speculative` | Especulativo | `Possible` / `Unresolved` | Fuente única terciaria, inferencia (por ejemplo, suponer el apellido del padre a partir del hijo) o contradicción sin resolver. |

El estado `Disproven` (refutado) de GPS se documenta explícitamente en la sección `## Discrepancias de datos` y en `discrepancias:` de `datos/arbol.yaml`, conservando siempre el registro que refuta la hipótesis para no repetir la búsqueda. **Nunca uses porcentajes inventados de certeza** (como «85 % seguro»).

### `estado_perfil` (`profile_status` en la bóveda)

| Valor | Significado | Cuándo asignarlo |
|---|---|---|
| `complete` | Completo | La mayoría de los datos vitales (respetando privacidad) y las relaciones clave están documentados. |
| `partial` | Parcial | Existen varios datos documentados, pero faltan piezas relevantes. |
| `stub` | Borrador | Solo existe un nombre, un hueco `[COMPLETAR]` o una pista mínima. |

Una ficha puede tener `evidence_tier: strong_signal` y `profile_status: stub` (por ejemplo, un antepasado del que solo conocemos un certificado de bautismo indudable pero aún ningún otro dato), o `evidence_tier: speculative` y `profile_status: partial` (muchos datos recogidos de memoria oral todavía sin contrastar con documentos).

## 4. Estimación de fechas, alertas cronológicas y corrección de lecturas

### Estimar años sin inventar ni promediar

Cuando una fuente histórica indique solo una edad (por ejemplo, «30 años» en mayo de 1900), conserva literal la edad y la fecha del documento, y anota el **intervalo calculado** en notas (para años cumplidos: `año − edad − 1` a `año − edad`, ampliando a `año − edad − 3` / `+2` por redondeos). **Nunca promedies dos edades contradictorias** ni las conviertas en una fecha exacta en `datos/arbol.yaml`.

### Alertas de plausibilidad cronológica (revisión obligatoria)

Estas alertas no prueban un error por sí solas, pero obligan a releer el original y comprobar posibles homónimos o necrónimos (reutilización del nombre de un hijo fallecido):

- Defunción anterior al nacimiento.
- Hijo nacido después de la muerte de la madre (cualquier margen) o más de 1 año después de la del padre.
- Progenitor menor de 14 años, madre mayor de 55 o padre mayor de 75 al nacer el hijo.
- Matrimonio antes de los 15 años o vida registrada superior a 105 años.
- Posible duplicado: mismos tokens de nombre y años de nacimiento separados por 2 años o menos.

### Lectura revisada vs. enmienda del documento

- **Lectura revisada:** si relees una imagen y corriges una transcripción previa (por ejemplo, de `Cilinio [?]` a otra grafía visible), conserva ambas lecturas, indica quién leyó cada una y qué trazos sustentan el cambio, y revisa búsquedas anteriores que usaran la grafía errónea.
- **Enmienda marginal en el registro:** una rectificación escrita por el propio oficial o párroco años después debe citarse por separado (texto antiguo, texto corregido, fecha y autoridad de la enmienda), sin confundir la fecha de la corrección con la fecha del hecho original.

## 5. Resultados negativos obligatorios

Una búsqueda que no devuelve resultados es información valiosa, **pero solo prueba ausencia dentro de la cobertura realmente verificada**:

- Distingue siempre entre `negativo verificado` (cobertura de libro/años/parroquia confirmada), `parcial` (faltan folios, páginas ilegibles o no se vio la imagen original) y `bloqueado` (sin acceso, login, CAPTCHA o solo presencial).
- Evita repetir búsquedas costosas con los mismos filtros si el resultado ya fue un negativo verificado.
- Ayuda a replantear hipótesis (por ejemplo, descubrir que la familia no estaba inscrita en Santander capital sino en un municipio vecino).
- Debe anotarse siempre en [boveda/Registro_Investigacion.md](../boveda/Registro_Investigacion.md) indicando exactamente qué se buscó, en qué archivo, qué cobertura tenía y con qué resultado.

## 6. Barrido de fugas y privacidad en informes compartibles

Antes de compartir cualquier copia, nota o exportación GEDCOM:

- Sustituye también a **informantes y corresponsales vivos** ajenos al árbol por iniciales o códigos opacos (`Informante 1`, etc.), y neutraliza títulos de archivo reveladores (evita nombres como `Entrevista_Tia_X_2026.wav` en copias externas).
- Revisa líneas largas y continuaciones (`CONC`/`CONT` en GEDCOM), notas libres, pies de foto y nombres de adjuntos.
- No uses reconocimiento facial ni búsquedas inversas de imagen con fotografías de personas vivas.
- Mantén presente la **trampa de las fechas de exportación**: la fecha de un archivo reenviado por mensajería refleja cuándo se compartió, nunca cuándo se tomó la fotografía histórica.

## Enlaces relacionados

- Lista para verificar hallazgos de IA: [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md)
- Lista para compartir con seguridad: [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md)
- Manual paso a paso: [como-investigar-y-anadir-personas.md](como-investigar-y-anadir-personas.md)
