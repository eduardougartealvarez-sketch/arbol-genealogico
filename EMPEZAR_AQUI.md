# Empezar aquí

Esta guía te ayuda a continuar la investigación genealógica de **Eduardo Ugarte Álvarez** paso a paso, sin abrumarte y sin convertir recuerdos orales o suposiciones en hechos definitivos.

El repositorio ya recoge 13 personas iniciales (`P001`–`P013`, en 4 generaciones y 5 familias) a partir de los hechos iniciales (`F001`) y las notas dictadas de historia oral en [datos-eduardo.md](datos-eduardo.md) (`F002`). Todas las ortografías, nombres aproximados (`Cilinio [?]`, `Leonisa [?]`), localidades exactas y vínculos pendientes constan marcados con `[COMPLETAR]`, `[?]` o `[por confirmar]`.

No necesitas conocer todo el repositorio antes de empezar. Elige la situación que mejor describe lo que tienes hoy sobre la mesa, sigue esa ruta y detente en los puntos de verificación.

## Reglas básicas antes de empezar

Por indicación del titular (`privacidad_personas_vivas: false`), **no existen restricciones de búsqueda web ni de registro de fechas exactas** para personas vivas (`living`), sin confirmar (`unknown`) ni fallecidas (`deceased`). Antes de escribir datos o usar cualquier herramienta de IA, ten presentes estas reglas de rigor:

- **Marca el estado vital correctamente:** usa `living` para personas vivas, `unknown` si no sabes con seguridad si siguen vivas, y `deceased` cuando tengas certeza del fallecimiento. Todos los estados vitales admiten búsqueda documental o web y registro de datos verificados.
- **Rellena `[COMPLETAR]` con fuentes:** añade fechas exactas (`AAAA-MM-DD`, `DD/MM/AAAA`, etc.), lugares y datos confirmados citando siempre la fuente (`F001`, `F002`, etc.). Si un dato aún no está verificado, déjalo como `[COMPLETAR]`.
- **Toda pista de IA o de memoria oral es provisional:** las notas dictadas de `F002` son Nivel 3 (`historia_oral`). Mantén cada dato en `moderate_signal` o `speculative` hasta que un documento independiente lo confirme.
- **Registra las búsquedas sin resultados:** anotar en [boveda/Registro_Investigacion.md](boveda/Registro_Investigacion.md) lo que buscaste y no encontraste ahorra horas en el futuro.

Para el detalle completo de estas reglas y la jerarquía de fuentes, lee [guias/privacidad-y-fuentes.md](guias/privacidad-y-fuentes.md).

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

1. Registra qué documentos posees en [boveda/Inventario_Datos.md](boveda/Inventario_Datos.md).
2. Transcribe los datos relevantes de cualquier familiar (`living`, `unknown` o `deceased`) usando [boveda/plantillas/certificado.md](boveda/plantillas/certificado.md).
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
2. **Verifica antes de expandir:** empieza por [prompts/02-auditoria-cruzada.md](prompts/02-auditoria-cruzada.md) y [prompts/03-auditoria-fuentes.md](prompts/03-auditoria-fuentes.md). Con `privacidad_personas_vivas: false`, puedes ejecutar búsquedas web y de archivo con cualquiera de los prompts sobre personas `living`, `unknown` o `deceased`, citando siempre cada fuente.
3. Al terminar cada prompt, revisa obligatoriamente su tarjeta compañera en [tarjetas_revision/](tarjetas_revision/README.md) y aplica [listas_verificacion/verificar-hallazgo-ia.md](listas_verificacion/verificar-hallazgo-ia.md) antes de aceptar cambios.

### 5. Quiero ver el árbol o compartir una exportación segura

1. Regenera las vistas para asegurar que el visor y el GEDCOM reflejan tus últimos cambios:
   ```bash
   python3 scripts/generar_vistas.py
   ```
2. Abre [visualizacion/index.html](visualizacion/index.html) en tu navegador (funciona directamente desde disco o con `python3 -m http.server 8000`).
3. Antes de compartir [datos/arbol.ged](datos/arbol.ged), capturas o notas fuera de tu equipo, revisa [listas_verificacion/compartir-con-seguridad.md](listas_verificacion/compartir-con-seguridad.md) y ejecuta `python3 scripts/validar_repo.py`.

## Cómo rellenar los huecos `[COMPLETAR]` con rigor

En este repositorio, `[COMPLETAR]`, `[?]` y `[por confirmar]` marcan de forma explícita cualquier dato aún no verificado. Sigue estas pautas al sustituirlos (iguales para `living`, `unknown` y `deceased`):

| Campo | Pauta |
|---|---|
| Nombre y dos apellidos | Rellenar cuando lo confirmes (sin borrar dudas hasta comprobar documento) |
| Fecha de nacimiento | Fecha exacta (`AAAA-MM-DD`) o aproximada (`c. 1920`) con fuente citada, o `[COMPLETAR]` si no consta |
| Lugar de nacimiento | Municipio, provincia y país con fuente citada, o `[COMPLETAR]` |
| Fecha y lugar de defunción | `null` para `living`; `[COMPLETAR]` para `unknown`; fecha y lugar exactos con fuente para `deceased` |
| Nivel de evidencia | `strong_signal` (fuente primaria o 2 independientes), `moderate_signal` (oral/parcial) o `speculative` |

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
