---
type: unresolved-persons
created: "2026-12-23"
updated: "2026-12-23"
tags: [genealogia, personas-sin-resolver, desambiguacion, pendientes]
---

# Personas sin resolver y ambigüedades sin vincular

Este archivo recoge a las personas mencionadas de forma incompleta o implícita en la historia oral (`F002`, [datos-eduardo.md](../datos-eduardo.md)) y en [datos/arbol.yaml](../datos/arbol.yaml) que **todavía no tienen ID correlativo asignado (`P014+`)** ni ficha propia en `boveda/personas/`, además de la ambigüedad de atribución del episodio del «molino cerca de Cistierna».

> **Reglas estrictas aplicadas**:
> - No se inventan IDs (`P014` o siguientes), apellidos, nombres completos, fechas ni lugares.
> - Todas las personas listadas aquí se tratan por defecto con protección de **`unknown`**: **prohibido** realizar búsquedas web nominales sobre ellas y **prohibido** almacenar fechas exactas de nacimiento, domicilios o contactos.
> - Un nombre hipocorístico o diminutivo recogido de oídas (como «Loli» o «Mari») no se expande a ningún nombre legal supuesto hasta confirmarlo con fuente.

## Registro de personas sin resolver

| Nombre / referencia | Relación declarada o implícita | ID provisional | Estado vital supuesto | Datos conocidos (`F002`) | Datos pendientes `[COMPLETAR]` | Pregunta y región |
|---|---|---|---|---|---|---|
| **Loli** | Hermana de [Pilar (`P006`)](personas/Pilar_Abuela_Paterna.md) | Sin ID asignado | `unknown` (bloqueada para web) | Vivió de joven con `P006` y con Mari en Madrid (`F002`) | Nombre legal completo, ambos apellidos, padres (no asumir que sean idénticos a los de `P006`), estado vital, década y zona de Madrid | `Q002` · [Madrid.md](regiones/Madrid.md) |
| **Mari** | Hermana de [Pilar (`P006`)](personas/Pilar_Abuela_Paterna.md) | Sin ID asignado | `unknown` (bloqueada para web) | Vivió de joven con `P006` y con Loli en Madrid (`F002`) | Nombre legal completo, ambos apellidos, padres (no asumir que sean idénticos a los de `P006`), estado vital, década y zona de Madrid | `Q002` · [Madrid.md](regiones/Madrid.md) |
| **Bisabuelo materno desconocido** | Cónyuge de [Leonisa `[?]` (`P009`)](personas/Leonisa_Bisabuela_Materna.md) y padre de [Cilinio `[?]` (`P007`)](personas/Cilinio_Abuelo_Materno.md) en `FAM004` | Sin ID asignado | `unknown` (bloqueado para web) | Progenitor paterno faltante en `FAM004` ([datos/arbol.yaml](../datos/arbol.yaml)) | Nombre de pila, ambos apellidos (no asumir `Álvarez` sin documento), estado vital, origen (comprobar «La Mata» en Castilla y León), matrimonio/unión con `P009` | `Q003` · [Castilla_y_Leon.md](regiones/Castilla_y_Leon.md) |

### Detalle de cada entrada

#### 1. Loli (hermana de `P006` Pilar)

- **Fuente**: `F002` ([datos-eduardo.md](../datos-eduardo.md): «Pilar vivió en Madrid con sus hermanas Loli y Mari»), Nivel 3 (`ORAL-F002`).
- **Vínculo actual**: solo mencionada en las notas de [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md) (`P006`) y en `Q002` de [Preguntas_Abiertas.md](./Preguntas_Abiertas.md).
- **Cautelas**: no asumir que «Loli» corresponda a una forma legal concreta sin confirmación; no asignar padres compartidos ni apellidos de `P006` hasta verificar si eran hermanas de padre y madre o medio hermanas; no fusionar con homónimas de padrones históricos de Madrid sin comprobación multi-atributo.
- **Vía de resolución**: entrevista familiar (`offline`, `Q002`) y, una vez confirmados apellidos completos, década aproximada y estado vital `deceased`, consulta del padrón histórico del Archivo de Villa de Madrid o partidas civiles (`hybrid`).

#### 2. Mari (hermana de `P006` Pilar)

- **Fuente**: `F002` ([datos-eduardo.md](../datos-eduardo.md): «Pilar vivió en Madrid con sus hermanas Loli y Mari»), Nivel 3 (`ORAL-F002`).
- **Vínculo actual**: solo mencionada en las notas de [Pilar_Abuela_Paterna.md](personas/Pilar_Abuela_Paterna.md) (`P006`) y en `Q002` de [Preguntas_Abiertas.md](./Preguntas_Abiertas.md).
- **Cautelas**: no asumir que «Mari» corresponda a una forma legal concreta sin confirmación; no asignar padres compartidos ni apellidos de `P006` sin evidencia; mantener completamente separada de cualquier homónima madrileña mientras falten los dos apellidos y datos de filiación.
- **Vía de resolución**: entrevista familiar (`offline`, `Q002`) y posterior contraste en el Archivo de Villa de Madrid o Registro Civil Único de Madrid (`hybrid`).

#### 3. Bisabuelo materno desconocido (cónyuge de `P009` Leonisa `[?]` y padre de `P007` Cilinio `[?]`)

- **Fuente**: registro estructural de `FAM004` en [datos/arbol.yaml](../datos/arbol.yaml) derivado de `F002` (que solo nombra a la madre de `P007`, «Leonisa o algo así», `P009`).
- **Vínculo actual**: `FAM004` figura hoy con un único progenitor registrado (`P009`) y como hijo `P007`; no existe ficha ni ID `P014` creado para este antepasado.
- **Cautelas**: no inferir automáticamente el apellido `Álvarez` a partir del apellido de `P004` (`Yolanda Álvarez Rodríguez Vidal`) ni dar por hecho un matrimonio formal entre `P009` y este progenitor hasta que un acta literal lo declare. Un campo en blanco en un futuro registro tampoco equivaldrá por sí solo a «padre desconocido» ni a negación explícita: debe transcribirse literalmente.
- **Vía de resolución**: entrevista familiar (`offline`, `Q003`) para identificar nombres y la localidad exacta de «La Mata», seguida de certificado literal de nacimiento o matrimonio de `P007` en el Registro Civil correspondiente o partida sacramental en el Archivo Histórico Diocesano de León (`hybrid`).

---

## Ambigüedad sin resolver: «molino cerca de Cistierna» (`P008` frente a `P006`)

En `F002` ([datos-eduardo.md](../datos-eduardo.md)) consta literalmente:

> «Abuela (¿materna?) vivió en un molino de Castilla y León cerca de Cistierna (cree)»

- **Candidatas actuales en el árbol**:
  - [Emma (`P008`, Abuela materna)](personas/Emma_Abuela_Materna.md) — atribución **tentativa** actual en [datos/arbol.yaml](../datos/arbol.yaml) y [Castilla_y_Leon.md](regiones/Castilla_y_Leon.md), sugerida únicamente por la proximidad geográfica respecto a la pista de «La Mata» en la rama materna (`P007`).
  - [Pilar (`P006`, Abuela paterna)](personas/Pilar_Abuela_Paterna.md) — **hipótesis no descartada** en [datos/arbol.yaml](../datos/arbol.yaml), dado que el propio informante dejó la atribución interrogativa («¿materna?»).
- **Otras posibilidades abiertas**: que el recuerdo corresponda a una generación anterior (bisabuela) o a otra localidad de Castilla y León cercana a Cistierna cuya vinculación familiar aún no está documentada.
- **Regla de no resolución prematura**: no eliminar la advertencia de `P006` ni elevar la nota de `P008` por encima de `speculative` hasta obtener un nuevo `independence_group` (entrevista directa a `P004`/`P010` o documento de propiedad/padrón/Catastro que vincule a una de las dos abuelas con el molino concreto). Seguimiento en `Q003` de [Preguntas_Abiertas.md](./Preguntas_Abiertas.md).

---

## Criterios de desambiguación y promoción (adaptados de `sliday/genealogy-research`)

### 1. Evidencia requerida antes de asignar un ID nuevo (`P014+`)

Antes de promover cualquiera de estas entradas a [datos/arbol.yaml](../datos/arbol.yaml) con el siguiente ID correlativo libre (`P014`, `P015`, ...), deben cumplirse todos los controles de [antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md):

1. **Fuente identificada y revisada**: entrevista oral anotada (con plantilla [entrevista_oral.md](plantillas/entrevista_oral.md)) o documento primario/secundario leído directamente (no un resumen sin verificar ni un árbol de usuarios en internet).
2. **Nombre o identificador suficiente**: nombre legal confirmado o, si aún falta algún apellido, marca explícita `[COMPLETAR]` respaldada por la fuente concreta.
3. **Arista de parentesco evaluada por separado**:
   - No asumir nunca padres compartidos sin verificar: en el caso de **Loli** y **Mari**, comprobar si comparten padre, madre o ambos con `P006`.
   - En el caso del **bisabuelo materno desconocido**, comprobar por separado su paternidad respecto a `P007` y su unión/matrimonio respecto a `P009`.
   - La convivencia en el mismo domicilio (p. ej. un padrón de Madrid) o la coincidencia de un apellido no prueban filiación ni matrimonio por sí solas.
4. **Coherencia cronológica y geográfica**: comprobar que la generación estimada y los lugares encajan sin alertas (progenitor menor de 14 años, madre mayor de 55, padre mayor de 75 o hijo nacido tras el fallecimiento materno).
5. **Privacidad comprobada**: asignar `estado_vital: unknown` por defecto si no existe confirmación explícita de fallecimiento (`deceased`), sin fechas exactas de nacimiento, domicilios ni contactos.

### 2. Criterios antes de fusionar posibles homónimos

Nunca fusiones una entrada sin resolver (ni un candidato localizado en un padrón, registro civil o archivo diocesano) con una persona existente del árbol basándote únicamente en un nombre parecido, un apellido común (`Álvarez`, `Ugarte`, `Martínez`, `Rodríguez`) o una misma provincia. Construye primero una comparación multi-atributo:

| Atributo de contraste | Persona / entrada A | Candidato B | ¿Coincide, difiere o falta? |
|---|---|---|---|
| Nombre y dos apellidos (literal) | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Edad / rango de año de nacimiento | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Municipio y parroquia exactos | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Progenitores (padre y madre) | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Cónyuge / pareja | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Ocupación / oficio | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Testigos, padrinos o convivientes | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |
| Fuente e `independence_group` | `[COMPLETAR]` | `[COMPLETAR]` | `[COMPLETAR]` |

Si persiste cualquier duda o conflicto sin fuente Nivel 1 decisiva, mantén a ambos registros **separados** y documenta la hipótesis en [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) o en `discrepancias:` de [datos/arbol.yaml](../datos/arbol.yaml).

### 3. Pasos de promoción una vez verificada

1. Registrar la nueva fuente (`F003`, ...) en `fuentes:` de [datos/arbol.yaml](../datos/arbol.yaml) indicando `nivel` (1–3) y su `independence_group` en la documentación.
2. Añadir la persona con el siguiente ID correlativo (`P014`, ...) y enlazarla en la familia correspondiente (`FAM004`, nueva `FAM006`, etc.) con `nivel_evidencia` y `estado_perfil` desacoplados.
3. Crear su ficha en `boveda/personas/<Archivo>.md` usando [persona.md](plantillas/persona.md) (sin espacios ni tildes).
4. Actualizar [Arbol_Familiar.md](./Arbol_Familiar.md) y retirar o marcar como promovida la entrada en este documento conservando la traza del ID asignado.
5. Ejecutar la validación completa:
   ```bash
   python3 scripts/generar_vistas.py
   python3 scripts/validar_repo.py
   python3 scripts/localizador_arbol.py --boveda boveda --check
   ```

## Enlaces relacionados

- Fuente canónica estructurada: [datos/arbol.yaml](../datos/arbol.yaml)
- Notas dictadas originales: [datos-eduardo.md](../datos-eduardo.md)
- Preguntas abiertas (`Q002`, `Q003`): [Preguntas_Abiertas.md](./Preguntas_Abiertas.md)
- Lista antes de añadir una persona: [antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md)
- Guía de privacidad y niveles de evidencia: [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md)
- Estrategia general de investigación: [Estrategia_Investigacion.md](./Estrategia_Investigacion.md)
