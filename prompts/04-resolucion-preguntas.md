# 04 — Resolución sistemática de preguntas abiertas

Ataca de forma ordenada y verificable las preguntas abiertas registradas en `boveda/Preguntas_Abiertas.md` y en `datos/arbol.yaml`, priorizando las de mayor impacto y resolubilidad.

Tarjeta de revisión obligatoria tras la ejecución: [tarjetas_revision/04-resolucion-preguntas.md](../tarjetas_revision/04-resolucion-preguntas.md).

## Datos a completar

- `[RUTA_REPO]`: ruta raíz del repositorio (por ejemplo `/home/hatch/workspace/arbol-genealogico`)
- `[RUTA_BOVEDA]`: ruta a la bóveda Markdown (por ejemplo `boveda`)
- `[ID_PREGUNTA_OBJETIVO]`: identificador concreto (`Q001`, `Q002`, ...) o `TODAS_ELEGIBLES` para atacar todas las preguntas aptas según prioridad

## Configuración Autoresearch

**Objetivo**: Para cada pregunta abierta en `[RUTA_BOVEDA]/Preguntas_Abiertas.md` y `preguntas_abiertas` de `[RUTA_REPO]/datos/arbol.yaml`, ejecutar la estrategia de investigación adecuada (o preparar el plan de entrevista/archivo si involucra personas vivas) y avanzar su estado con evidencia verificada.

**Métrica**: Número de preguntas abiertas elegibles que permanecen sin respuesta ni plan de acción actualizado (`estado: abierta`).

**Dirección**: Minimizar el número de preguntas sin resolver manteniendo intacto el estándar de evidencia.

**Verificación**: Contar preguntas en estado `abierta`, `parcial` y `resuelta` en `datos/arbol.yaml` y `[RUTA_BOVEDA]/Preguntas_Abiertas.md`, y confirmar que `python3 scripts/validar_repo.py` devuelve código `0`.

**Salvaguarda**:
- **Política de búsqueda abierta:** con `privacidad_personas_vivas: false`, no existen restricciones de búsqueda web ni de archivo para personas `living`, `unknown` o `deceased`. Elige en cada caso la vía más útil (`online`, `hybrid` u `offline`) y respeta los bloqueos técnicos externos (HTTP 403, CAPTCHAs).
- No marques una pregunta como `resuelta` a menos que la evidencia alcance `strong_signal` (fuente primaria de Nivel 1 sin contradicciones o dos fuentes independientes concordantes).
- Usa `parcial` cuando hayas avanzado con pistas creíbles pero falte el documento decisivo.
- No sobrescribas una pregunta ya `resuelta` salvo que aparezca nueva evidencia primaria contradictoria (en cuyo caso documenta también la discrepancia).
- Registra obligatoriamente cada búsqueda fallida como resultado negativo en `[RUTA_BOVEDA]/Registro_Investigacion.md`.

**Iteraciones**: 10

**Protocolo**:

1. **Leer todas las preguntas abiertas:** analiza `[RUTA_BOVEDA]/Preguntas_Abiertas.md` y el bloque `preguntas_abiertas` de `datos/arbol.yaml`. Verifica sincronización entre ambos archivos.
2. **Priorizar preguntas:**
   - Ordena por prioridad (`alta` > `media` > `baja`) y factibilidad inmediata, identificando qué canal (`online`, `hybrid` u `offline`) aporta la mejor evidencia para cada pregunta independientemente de si la persona es `living`, `unknown` o `deceased`.
3. **Ejecutar cada pregunta según su canal:**
   - **Canal familiar / doméstico (`offline`):** refina el `siguiente_paso` con preguntas precisas para la familia o documentos concretos que revisar en casa, usando `listas_verificacion/entrevistar-familiar.md`.
   - **Canal documental / web (`online` / `hybrid`):** consulta las fuentes pertinentes descritas en `guias/archivos-espana-cantabria.md` (PARES, Hemeroteca Digital BNE, Prensa Histórica, boletines oficiales, prensa y catálogos de archivos de Cantabria, Castilla y León y Madrid) y contrasta cada hallazgo.
4. **Actualizar estado y propagar cambios:**
   - `resuelta`: añade fecha, respuesta breve y fuente exacta.
   - `parcial`: indica qué se aclaró y qué documento falta para cerrar la pregunta.
   - Sin avance: documenta las consultas negativas en `[RUTA_BOVEDA]/Registro_Investigacion.md`.
   - Si una respuesta confirmada actualiza datos de una persona, propaga el cambio a `datos/arbol.yaml`, su ficha en `boveda/personas/`, `boveda/Arbol_Familiar.md` y `boveda/Linea_Temporal.md`, y abre nuevas preguntas derivadas si surgen.
5. **Sincronizar y validar:** ejecuta `python3 scripts/generar_vistas.py`, `python3 scripts/validar_repo.py` y `python3 scripts/localizador_arbol.py --boveda boveda --check`.
6. **Resumen de cierre:** informa cuántas preguntas quedaron resueltas, parciales, en espera de entrevista privada o con búsquedas negativas registradas.
