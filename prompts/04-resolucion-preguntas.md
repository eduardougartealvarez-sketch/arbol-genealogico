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
- **Regla estricta de privacidad:** toda búsqueda web autónoma DEBE omitir por completo cualquier pregunta que apunte a personas con `estado_vital` / `life_status` igual a `living` o `unknown`. Para esas preguntas, NO busques en internet: prepara preguntas concretas de entrevista familiar o solicitudes de documentación doméstica (Libro de Familia) y marca claramente que requieren acción humana privada.
- No marques una pregunta como `resuelta` a menos que la evidencia alcance `strong_signal` (fuente primaria de Nivel 1 sin contradicciones o dos fuentes independientes concordantes).
- Usa `parcial` cuando hayas avanzado con pistas creíbles pero falte el documento decisivo.
- No sobrescribas una pregunta ya `resuelta` salvo que aparezca nueva evidencia primaria contradictoria (en cuyo caso documenta también la discrepancia).
- Registra obligatoriamente cada búsqueda fallida como resultado negativo en `[RUTA_BOVEDA]/Registro_Investigacion.md`.

**Iteraciones**: 10

**Protocolo**:

1. **Leer todas las preguntas abiertas:** analiza `[RUTA_BOVEDA]/Preguntas_Abiertas.md` y el bloque `preguntas_abiertas` de `datos/arbol.yaml`. Verifica sincronización entre ambos archivos.
2. **Filtrar por privacidad y priorizar:**
   - Separa preguntas que afectan a personas `living` o `unknown` (canal **solo privado/humano**: entrevista familiar, Libro de Familia, documentos en casa) de preguntas sobre antepasados `deceased` (canal **investigación documental/archivo**).
   - Ordena por prioridad (`alta` > `media` > `baja`) y factibilidad inmediata.
3. **Ejecutar cada pregunta según su canal:**
   - **Canal privado (`living` / `unknown`):** no hagas búsquedas web. Refina el `siguiente_paso` con preguntas precisas para la familia o documentos concretos que revisar en casa, usando `listas_verificacion/entrevistar-familiar.md`.
   - **Canal documental (`deceased`):** consulta las fuentes pertinentes descritas en `guias/archivos-espana-cantabria.md` (PARES, Hemeroteca Digital BNE, Prensa Histórica, catálogos de archivos de Cantabria y Madrid) y contrasta cada hallazgo.
4. **Actualizar estado y propagar cambios:**
   - `resuelta`: añade fecha, respuesta breve y fuente exacta.
   - `parcial`: indica qué se aclaró y qué documento falta para cerrar la pregunta.
   - Sin avance: documenta las consultas negativas en `[RUTA_BOVEDA]/Registro_Investigacion.md`.
   - Si una respuesta confirmada actualiza datos de una persona, propaga el cambio a `datos/arbol.yaml`, su ficha en `boveda/personas/`, `boveda/Arbol_Familiar.md` y `boveda/Linea_Temporal.md`, y abre nuevas preguntas derivadas si surgen.
5. **Sincronizar y validar:** ejecuta `python3 scripts/generar_vistas.py`, `python3 scripts/validar_repo.py` y `python3 scripts/localizador_arbol.py --boveda boveda --check`.
6. **Resumen de cierre:** informa cuántas preguntas quedaron resueltas, parciales, en espera de entrevista privada o con búsquedas negativas registradas.
