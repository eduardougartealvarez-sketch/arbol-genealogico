# 03 — Auditoría de citas y calidad de fuentes

Comprueba que cada ficha de persona y cada relación del árbol cite fuentes verificables e independientes y tenga asignados correctamente `nivel_evidencia` (`evidence_tier`) y `estado_perfil` (`profile_status`).

Tarjeta de revisión obligatoria tras la ejecución: [tarjetas_revision/03-auditoria-fuentes.md](../tarjetas_revision/03-auditoria-fuentes.md).

## Datos a completar

- `[RUTA_REPO]`: ruta raíz del repositorio (por ejemplo `/home/hatch/workspace/arbol-genealogico`)
- `[RUTA_BOVEDA]`: ruta a la bóveda Markdown (por ejemplo `boveda`)
- `[SOLO_LOCAL]`: `si` (auditar sin búsquedas web) o `no` (permitir búsqueda web únicamente para personas `deceased`)

## Configuración Autoresearch

**Objetivo**: Revisar todas las fichas `type: person` en `[RUTA_BOVEDA]/personas/` y las entradas de `personas` y `fuentes` en `[RUTA_REPO]/datos/arbol.yaml` para identificar fichas sin fuentes o con una sola fuente terciaria, ajustar con honestidad `nivel_evidencia` y `estado_perfil`, y (solo para personas `deceased` cuando `[SOLO_LOCAL]` sea `no`) buscar una segunda fuente independiente.

**Métrica**: Número de fichas de personas fallecidas (`deceased`) con menos de dos fuentes independientes (o sin fuente primaria de Nivel 1), más número de fichas con `nivel_evidencia` inflado respecto a sus fuentes reales.

**Dirección**: Minimizar (cuanto más cerca de 0, mejor).

**Verificación**: Revisar la tabla de estado de fuentes en `[RUTA_BOVEDA]/Registro_Investigacion.md` (categorías `VALIDADA`, `NECESITA_CORROBORACION`, `SIN_FUENTE`, `OMITIDA_PRIVACIDAD`) y confirmar salida `0` de `python3 scripts/validar_repo.py`.

**Salvaguarda**:
- **Regla estricta de privacidad:** toda búsqueda web autónoma DEBE omitir por completo a personas con `estado_vital` / `life_status` igual a `living` o `unknown`. Para esas personas la auditoría se limita a revisar citas locales y comprobar que no haya fechas exactas ni datos sensibles expuestos.
- No cuentes dos árboles de internet copiados entre sí (por ejemplo dos perfiles que replican el mismo error) como dos fuentes independientes.
- No añadas fuentes especulativas ni enlaces genéricos a páginas de resultados de búsqueda; cada cita debe permitir volver exactamente al documento o nota.
- Nunca subas `nivel_evidencia` a `strong_signal` sin una fuente primaria de Nivel 1 sin contradicciones o dos fuentes independientes concordantes.
- Mantén separados `evidence_tier` y `profile_status`; nunca utilices la clave obsoleta `confidence:`.

**Iteraciones**: 8

**Protocolo**:

1. **Inventario completo:** lee `datos/arbol.yaml` y todas las fichas de `[RUTA_BOVEDA]/personas/`. Para cada persona anota su `estado_vital` (`living`, `deceased`, `unknown`), sus fuentes citadas, el nivel de cada fuente (`1`, `2`, `3`), su `nivel_evidencia` actual y su `estado_perfil`.
2. **Clasificar cada ficha:**
   - `VALIDADA`: al menos 1 fuente primaria de Nivel 1 sin contradicciones o 2+ fuentes independientes concordantes.
   - `NECESITA_CORROBORACION`: 1 sola fuente secundaria o terciaria (por ejemplo historia oral `F001`).
   - `SIN_FUENTE`: 0 fuentes citadas.
   - `OMITIDA_PRIVACIDAD`: persona `living` o `unknown` (se audita solo localmente; prohibido buscar en internet).
3. **Corregir inflación de confianza:** si una ficha tiene `strong_signal` pero solo cuenta con historia oral o una fuente terciaria, rebaja su `nivel_evidencia` a `moderate_signal` o `speculative` según [guias/privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md) y sincroniza `datos/arbol.yaml` con `boveda/personas/*.md`.
4. **Buscar corroboración solo para `deceased` (si `[SOLO_LOCAL]` = `no`):** para cada persona `deceased` marcada como `NECESITA_CORROBORACION` o `SIN_FUENTE`, busca fuentes independientes en archivos españoles (PARES, Hemeroteca Digital BNE, Prensa Histórica, índices de FamilySearch).
5. **Documentar hallazgos y tareas pendientes:**
   - Si encuentras corroboración verificada, regístrala en `fuentes` de `datos/arbol.yaml` y en `Fuentes documentales` de la ficha.
   - Si no encuentras corroboración (o si la persona es `living`/`unknown`), crea una tarea concreta y práctica en `[RUTA_BOVEDA]/Preguntas_Abiertas.md` (por ejemplo: consultar Libro de Familia o solicitar certificado literal) y registra las búsquedas fallidas en `[RUTA_BOVEDA]/Registro_Investigacion.md`.
6. **Sincronizar y validar:** ejecuta `python3 scripts/generar_vistas.py` y `python3 scripts/validar_repo.py`.
7. **Informe final:** resume cuántas fichas están validadas, cuántas necesitan corroboración, cuántas se omitieron por privacidad y qué niveles de evidencia se ajustaron.
