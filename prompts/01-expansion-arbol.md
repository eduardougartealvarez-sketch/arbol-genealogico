# 01 — Expansión del árbol respaldada por fuentes

Localiza pistas documentadas de progenitores, hermanos, cónyuges o generaciones anteriores **exclusivamente para antepasados fallecidos (`deceased`)**, sin tratar el simple crecimiento del árbol como prueba.

Tarjeta de revisión obligatoria tras la ejecución: [tarjetas_revision/01-expansion-arbol.md](../tarjetas_revision/01-expansion-arbol.md).

## Datos a completar

- `[RUTA_REPO]`: ruta raíz del repositorio (por ejemplo `/home/hatch/workspace/arbol-genealogico`)
- `[RUTA_BOVEDA]`: ruta a la bóveda Markdown (por ejemplo `boveda`)
- `[NOMBRE_ANTEPASADO]`: nombre completo (con dos apellidos si se conocen) de un antepasado **fallecido (`deceased`)**
- `[ANIO_NACIMIENTO_APROX]`: año o rango aproximado de nacimiento del antepasado fallecido
- `[ANIO_DEFUNCION]`: año conocido o aproximado de defunción
- `[MUNICIPIO_PROVINCIA]`: municipio y provincia en España (por ejemplo `Santander, Cantabria`)
- `[APELLIDO]`: apellido principal o variante histórica a investigar

## Configuración Autoresearch

**Objetivo**: Para cada antepasado confirmado como `deceased` en `[RUTA_REPO]/datos/arbol.yaml` y `[RUTA_BOVEDA]/Arbol_Familiar.md`, buscar pistas respaldadas por fuentes sobre sus progenitores, hermanos o generaciones anteriores, clasificando cada candidato con rigor (`strong_signal`, `moderate_signal`, `speculative` o rechazado) sin mezclar hipótesis con hechos confirmados.

**Métrica**: Número de relaciones candidatas revisadas y clasificadas con fuente citada (`strong_signal`, `moderate_signal`, `speculative`, rechazadas o bloqueadas por privacidad).

**Dirección**: Maximizar clasificaciones documentadas y verificables; NO maximizar la cantidad bruta de personas añadidas.

**Verificación**: Contar en `[RUTA_BOVEDA]/Registro_Investigacion.md` las relaciones candidatas evaluadas en la iteración desglosadas por nivel (`strong_signal`, `moderate_signal`, `speculative`, rechazadas y omitidas por privacidad), y ejecutar `python3 scripts/validar_repo.py`.

**Salvaguarda**:
- **Regla estricta de privacidad:** las búsquedas autónomas DEBEN omitir a toda persona con `estado_vital` / `life_status` igual a `living` o `unknown`. Trata a la persona raíz, sus hermanos, sus padres y a cualquiera sin defunción confirmada como bloqueados por privacidad salvo marca explícita `deceased`.
- No publiques ni introduzcas en búsquedas web fechas exactas de nacimiento, domicilios, teléfonos ni contactos de personas `living` o `unknown`.
- No inventes antepasados, segundos apellidos, fechas ni lugares. Toda incorporación exige una fuente citada; todo dato desconocido permanece como `[COMPLETAR]`.
- No aceptes un árbol de usuarios (Geni, Ancestry, MyHeritage, WikiTree o árbol colaborativo de FamilySearch) como prueba de parentesco por sí solo: clasifícalo como `speculative` y llévalo a `Preguntas_Abiertas.md` hasta encontrar corroboración independiente.
- No modifiques fechas ni nombres ya existentes durante la expansión; cualquier discrepancia corresponde a `02-auditoria-cruzada.md`.
- Prefiere registrar una pista débil en `[RUTA_BOVEDA]/Preguntas_Abiertas.md` antes que añadir un nodo poco fiable a `datos/arbol.yaml`.

**Iteraciones**: 8

**Protocolo**:

1. **Línea base:** lee `[RUTA_REPO]/datos/arbol.yaml` y `[RUTA_BOVEDA]/Arbol_Familiar.md` completos. Registra en `[RUTA_BOVEDA]/Registro_Investigacion.md` el punto de partida: antepasados `deceased` elegibles, personas `living` y `unknown` omitidas por privacidad, y ramas sin progenitores conocidos.
2. **Seleccionar objetivos elegibles:** elige únicamente nodos hoja con `estado_vital: deceased`. Si no existe todavía ningún antepasado `deceased` con datos suficientes, detén las búsquedas web, documenta qué pasos manuales de historia oral o Registro Civil faltan en `Preguntas_Abiertas.md` y termina la iteración sin inventar nada.
3. **Estrategia de búsqueda por antepasado fallecido:** consulta fuentes abiertas y referencias históricas en orden de calidad:
   a. Portales estatales e históricos: PARES (`pares.mcu.es`), Hemeroteca Digital BNE (`hemerotecadigital.bne.es`), Biblioteca Virtual de Prensa Histórica (`prensahistorica.mcu.es`), Gazeta/BOE histórico.
   b. Índices de registros civiles y parroquiales (FamilySearch, guías en `guias/archivos-espana-cantabria.md`) y catálogos regionales de Cantabria o Madrid.
   c. Consultas orientativas con nombre completo, dos apellidos, rango de años y municipio: `"[NOMBRE_ANTEPASADO]" "[MUNICIPIO_PROVINCIA]" [ANIO_NACIMIENTO_APROX]`, `"[NOMBRE_ANTEPASADO]" esquela [ANIO_DEFUNCION]`, `"[APELLIDO]" "[MUNICIPIO_PROVINCIA]" genealogia`.
4. **Evaluar cada hallazgo:** comprueba coincidencia en **nombre y dos apellidos, cronología biológica y geografía**. Evalúa el nivel de fuente (Nivel 1, 2 o 3), descarta homónimos plausibles y asigna `strong_signal`, `moderate_signal`, `speculative` o `rechazado`.
5. **Actualizar los archivos del repositorio:**
   - Solo incorpora a `datos/arbol.yaml` y `boveda/Arbol_Familiar.md` relaciones con `strong_signal` o `moderate_signal` y fuente citada (creando su ficha en `boveda/personas/` desde `boveda/plantillas/persona.md`).
   - Lleva las pistas `speculative` o de fuente única terciaria a `[RUTA_BOVEDA]/Preguntas_Abiertas.md` y `preguntas_abiertas` en `datos/arbol.yaml`.
6. **Registrar resultados positivos y negativos:** anota en `[RUTA_BOVEDA]/Registro_Investigacion.md` fecha, objetivo, consultas exactas, fuentes revisadas, resultado (incluyendo búsquedas sin coincidencias) y siguiente paso.
7. **Regenerar y validar:** si se modificó `datos/arbol.yaml`, ejecuta `python3 scripts/generar_vistas.py`, `python3 scripts/validar_repo.py` y `python3 scripts/localizador_arbol.py --boveda boveda --check`.
8. **Resumen de cierre:** informa el desglose exacto de candidatos fuertes, moderados, especulativos, rechazados y omitidos por privacidad. Si el árbol creció sin mejorar la calidad de las fuentes, considera fallida la iteración.
