# Empezar aquí

Esta guía te ayuda a continuar la investigación genealógica de **Eduardo Ugarte Álvarez** paso a paso, sin abrumarte y sin convertir recuerdos orales o suposiciones en hechos definitivos.

El repositorio ya recoge 13 personas iniciales (`P001`–`P013`, en 4 generaciones y 5 familias) a partir de los hechos iniciales (`F001`) y las notas dictadas de historia oral en [datos-eduardo.md](datos-eduardo.md) (`F002`). Todas las ortografías, nombres aproximados (`Cilinio [?]`, `Leonisa [?]`), localidades exactas y vínculos pendientes constan marcados con `[COMPLETAR]`, `[?]` o `[por confirmar]`.

No necesitas conocer todo el repositorio antes de empezar. Elige la situación que mejor describe lo que tienes hoy sobre la mesa, sigue esa ruta y detente en los puntos de verificación.

## Reglas de privacidad antes de empezar

Antes de escribir datos o usar cualquier herramienta de IA, ten presentes estas cinco reglas:

- **No pegues datos privados de personas vivas en herramientas de IA públicas:** nunca introduzcas fechas exactas de nacimiento, domicilios, teléfonos, correos electrónicos ni documentos escaneados de personas vivas o cuyo fallecimiento no esté confirmado.
- **Marca el estado vital correctamente:** usa `living` para personas vivas, `unknown` si no sabes con seguridad si siguen vivas, y `deceased` únicamente cuando tengas certeza del fallecimiento.
- **Rellena `[COMPLETAR]` con seguridad:** para personas `living` o `unknown`, deja la fecha de nacimiento como `[COMPLETAR]` (nunca una fecha exacta `AAAA-MM-DD`, `DD/MM/AAAA` ni `DD mes AAAA`). En el cuerpo de las fichas `boveda/personas/*.md` de personas `living` o `unknown` evita también escribir fechas exactas de entrevistas; refiere simplemente a `F002` o al mes/año.
- **Toda pista de IA o de memoria oral es provisional:** las notas dictadas de `F002` son Nivel 3 (`historia_oral`). Mantén cada dato en `moderate_signal` o `speculative` hasta que un documento independiente lo confirme.
- **Registra las búsquedas sin resultados:** anotar en [boveda/Registro_Investigacion.md](boveda/Registro_Investigacion.md) lo que buscaste y no encontraste ahorra horas en el futuro.

Para el detalle completo de estas reglas, lee [guias/privacidad-y-fuentes.md](guias/privacidad-y-fuentes.md).

## Elige tu punto de partida

### 1. Solo tengo memoria familiar y conversaciones con parientes

Es el camino más rápido para despejar las seis preguntas prioritarias (`Q001`–`Q006`) que ya están abiertas en [boveda/Preguntas_Abiertas.md](boveda/Preguntas_Abiertas.md):

1. Revisa la lista [listas_verificacion/entrevistar-familiar.md](listas_verificacion/entrevistar-familiar.md) antes de hablar con tus padres, tu hermano (`P002`), tu tía Emma (`P010`) u otros familiares.
2. Usa el cuestionario en [guias/como-investigar-y-anadir-personas.md](guias/como-investigar-y-anadir-personas.md) para confirmar:
   - Nombre de `P002`, ortografía exacta de `Núñezpolo Martínez Pellón` (`P003`) y apellidos completos de `P004`–`P013`.
   - Nombres reales de `Cilinio [?]` (`P007`) y `Leonisa [?]` (`P009`), qué localidad `La Mata` en Castilla y León corresponde a `P007` y si `P008` vivió en un molino cerca de Cistierna.
   - Si `P003` es hijo único, datos completos de las hermanas de `P006` (Loli y Mari, en [boveda/Personas_Sin_Resolver.md](boveda/Personas_Sin_Resolver.md)) y vínculos exactos de `FAM005` (`P010`–`P013`).
3. Crea una nota de entrevista usando [boveda/plantillas/entrevista_oral.md](boveda/plantillas/entrevista_oral.md).
4. Actualiza [datos/arbol.yaml](datos/arbol.yaml) y las fichas correspondientes en `boveda/personas/` (empezando por [Hermano_Ugarte_Alvarez.md](boveda/personas/Hermano_Ugarte_Alvarez.md), [Padre_Ugarte.md](boveda/personas/Padre_Ugarte.md) y [Madre_Alvarez.md](boveda/personas/Madre_Alvarez.md)).

### 2. Tengo el Libro de Familia o certificados oficiales

El Libro de Familia español y las partidas literales del Registro Civil son fuentes primarias (Nivel 1) que resuelven ortografías de apellidos, fechas y municipios de golpe.

1. Registra qué documentos posees en [boveda/Inventario_Datos.md](boveda/Inventario_Datos.md) (sin subir escaneos de personas vivas a repositorios ni a IA pública).
2. Transcribe los datos relevantes de familiares **fallecidos (`deceased`)** usando [boveda/plantillas/certificado.md](boveda/plantillas/certificado.md). Para familiares **vivos (`living`)** o `unknown`, anota solo nombres y parentescos necesarios, omitiendo fechas exactas de nacimiento y domicilios.
3. Añade las fuentes en el bloque `fuentes` de [datos/arbol.yaml](datos/arbol.yaml) con `nivel: 1` (`F003`, `F004`, ...).
4. Si encuentras un dato que contradice lo dictado en `F002`, no sobrescribas en silencio: registra ambas versiones en `discrepancias` y en la sección `Discrepancias de datos` de la ficha.
5. Para solicitar partidas literales en **Cantabria** (Santander, Ampuero, Laredo, Limpias), **Castilla y León** (Cistierna, La Mata / León) o **Madrid**, sigue [guias/archivos-espana-cantabria.md](guias/archivos-espana-cantabria.md) y las fichas regionales ([Cantabria_Santander.md](boveda/regiones/Cantabria_Santander.md), [Castilla_y_Leon.md](boveda/regiones/Castilla_y_Leon.md), [Madrid.md](boveda/regiones/Madrid.md)).

### 3. Tengo fotos antiguas, cartas, títulos o recortes de prensa

1. Inventaría cada foto, título (por ejemplo veterinaria o magisterio) o documento en [boveda/Inventario_Datos.md](boveda/Inventario_Datos.md) indicando quién lo conserva y qué anotaciones tiene.
2. Si aparece alguna persona cuyo parentesco exacto no conoces (como Loli y Mari, hermanas de Pilar), regístrala en [boveda/Personas_Sin_Resolver.md](boveda/Personas_Sin_Resolver.md) hasta confirmarla.
3. Si aparece un padrino, testigo o firmante, apúntalo en [boveda/Red_Testigos.md](boveda/Red_Testigos.md).
4. Recuerda que los pies de foto escritos a mano son fuentes de Nivel 3 (pistas valiosas, pero requieren contraste documental).

### 4. Quiero usar IA con los prompts autoresearch

Los prompts de [prompts/](prompts/README.md) permiten trabajar con Claude Code u otro asistente de IA en ciclos controlados y verificables.

1. Comprueba primero que `datos/arbol.yaml` y `boveda/` pasan las comprobaciones locales:
   ```bash
   python3 scripts/generar_vistas.py
   python3 scripts/validar_repo.py
   ```
2. **Verifica antes de expandir:** empieza por [prompts/02-auditoria-cruzada.md](prompts/02-auditoria-cruzada.md) y [prompts/03-auditoria-fuentes.md](prompts/03-auditoria-fuentes.md). Hoy todas las personas `P001`–`P013` están marcadas como `living` o `unknown`, así que **ningún prompt puede buscarlas en internet** todavía; solo ejecuta búsquedas web de expansión ([prompts/01-expansion-arbol.md](prompts/01-expansion-arbol.md)) sobre antepasados que ya hayas confirmado como `deceased`.
3. Al terminar cada prompt, revisa obligatoriamente su tarjeta compañera en [tarjetas_revision/](tarjetas_revision/README.md) y aplica [listas_verificacion/verificar-hallazgo-ia.md](listas_verificacion/verificar-hallazgo-ia.md) antes de aceptar cambios.

### 5. Quiero ver el árbol o compartir una exportación segura

1. Regenera las vistas para asegurar que el visor y el GEDCOM reflejan tus últimos cambios:
   ```bash
   python3 scripts/generar_vistas.py
   ```
2. Abre [visualizacion/index.html](visualizacion/index.html) en tu navegador (funciona directamente desde disco o con `python3 -m http.server 8000`).
3. Antes de compartir [datos/arbol.ged](datos/arbol.ged), capturas o notas fuera de tu equipo, revisa [listas_verificacion/compartir-con-seguridad.md](listas_verificacion/compartir-con-seguridad.md) y ejecuta `python3 scripts/validar_repo.py`.

## Cómo rellenar los huecos `[COMPLETAR]` con seguridad

En este repositorio, `[COMPLETAR]`, `[?]` y `[por confirmar]` marcan de forma explícita cualquier dato aún no verificado. Sigue estas pautas al sustituirlos:

| Campo | Si la persona es `living` o `unknown` | Si la persona es `deceased` |
|---|---|---|
| Nombre y dos apellidos | Rellenar cuando lo confirmes (sin borrar dudas hasta comprobar documento) | Rellenar nombre y dos apellidos exactos según documento |
| Fecha de nacimiento | **Mantener `[COMPLETAR]`** (nunca fecha exacta `AAAA-MM-DD` ni `DD/MM/AAAA`) | Fecha exacta o aproximada (`c. 1920`) con fuente citada |
| Lugar de nacimiento | Solo provincia/municipio general si procede o `[COMPLETAR]` | Municipio, provincia y país exactos con fuente citada |
| Fecha y lugar de defunción | `null` para `living`; `[COMPLETAR]` para `unknown` | Fecha y lugar exactos con certificado o partida |
| Nivel de evidencia | `moderate_signal` (dato directo conocido) o `speculative` (dictado con duda o inferido) | `strong_signal` si hay fuente primaria o 2 fuentes independientes |

Después de cualquier edición en `datos/arbol.yaml` o `boveda/`, ejecuta siempre:

```bash
python3 scripts/generar_vistas.py
python3 scripts/validar_repo.py
python3 scripts/localizador_arbol.py --boveda boveda --check
```

## El ciclo básico de trabajo

Cada sesión de investigación sigue los mismos seis pasos:

1. Reúne los datos nuevos (entrevista, documento o archivo).
2. Evalúa el nivel de la fuente (Nivel 1, 2 o 3).
3. Actualiza [datos/arbol.yaml](datos/arbol.yaml) y las fichas en `boveda/`.
4. Registra lo encontrado (y lo buscado sin éxito) en [boveda/Registro_Investigacion.md](boveda/Registro_Investigacion.md).
5. Regenera y valida con `generar_vistas.py` y `validar_repo.py`.
6. Abre [visualizacion/index.html](visualizacion/index.html) para inspeccionar el estado actualizado del árbol.

## Siguiente lectura recomendada

Continúa con [guias/como-investigar-y-anadir-personas.md](guias/como-investigar-y-anadir-personas.md) para ver ejemplos concretos paso a paso.
