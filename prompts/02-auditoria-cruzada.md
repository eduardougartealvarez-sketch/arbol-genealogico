# 02 — Auditoría cruzada de coherencia y discrepancias

Compara cada persona, fecha, lugar y parentesco entre `datos/arbol.yaml`, `boveda/Arbol_Familiar.md`, las fichas en `boveda/personas/` y las transcripciones de documentos, documentando cada conflicto sin ocultar datos.

Tarjeta de revisión obligatoria tras la ejecución: [tarjetas_revision/02-auditoria-cruzada.md](../tarjetas_revision/02-auditoria-cruzada.md).

## Datos a completar

- `[RUTA_REPO]`: ruta raíz del repositorio (por ejemplo `/home/hatch/workspace/arbol-genealogico`)
- `[RUTA_BOVEDA]`: ruta a la bóveda Markdown (por ejemplo `boveda`)
- `[ARCHIVO_AUDITORIA]`: ruta de salida del informe local (por ejemplo `boveda/Auditoria_Cruzada.md` o sección en `boveda/Registro_Investigacion.md`)
- `[PERSONA_EJEMPLO]`: identificador o nombre de referencia para revisar el formato de tabla

## Configuración Autoresearch

**Objetivo**: Verificar que todos los nombres, apellidos, estados vitales, niveles de evidencia, fechas, lugares y relaciones coincidan exactamente entre `[RUTA_REPO]/datos/arbol.yaml`, `[RUTA_BOVEDA]/Arbol_Familiar.md`, `[RUTA_BOVEDA]/personas/*.md` y las transcripciones disponibles, resolviendo o documentando cada discrepancia según la jerarquía de fuentes.

**Métrica**: Número de discrepancias sin documentar ni resolver entre `datos/arbol.yaml`, `boveda/Arbol_Familiar.md` y las fichas/transcripciones.

**Dirección**: Minimizar (cuanto más cerca de 0, mejor).

**Verificación**: Contar filas con estado `PENDIENTE` o `CONFLICTO` en `[ARCHIVO_AUDITORIA]` y verificar código de salida `0` en `python3 scripts/validar_repo.py` y `python3 scripts/localizador_arbol.py --boveda boveda --check`.

**Salvaguarda**:
- **Regla estricta de privacidad:** esta auditoría trabaja exclusivamente con archivos locales del repositorio; cualquier búsqueda externa autónoma DEBE omitir por completo a personas con `estado_vital` / `life_status` igual a `living` o `unknown`. No introduzcas nunca fechas exactas de nacimiento ni datos de contacto en personas `living` o `unknown`.
- Cuando dos fuentes se contradigan, aplica la jerarquía estricta: Nivel 1 (primaria: certificados literales, Libro de Familia, partidas parroquiales) > Nivel 2 (secundaria: prensa, índices) > Nivel 3 (terciaria: historia oral, árboles de usuarios).
- Nunca sobrescribas una contradicción en silencio: conserva ambas versiones en `discrepancias` de `datos/arbol.yaml` y en la sección `## Discrepancias de datos` de la ficha de la persona.
- Nunca alteres una transcripción de fuente primaria para que "encaje" con el árbol: si discrepan, el error suele estar en el árbol.
- No fusiones dos personas solo por coincidencia de nombre o apellido.

**Iteraciones**: 10

**Protocolo**:

1. **Inventario maestro:** lee `[RUTA_REPO]/datos/arbol.yaml`, `[RUTA_BOVEDA]/Arbol_Familiar.md` y todas las fichas en `[RUTA_BOVEDA]/personas/`. Extrae para cada persona: `id`, nombre y dos apellidos, `estado_vital`/`life_status`, `nivel_evidencia`/`evidence_tier`, `estado_perfil`/`profile_status`, nacimiento, defunción, origen, residencia y relaciones familiares.
2. **Cruce sistemático:** compara campo por campo los datos de `datos/arbol.yaml` frente a su ficha en `boveda/personas/`, su entrada en `boveda/Arbol_Familiar.md` y cualquier transcripción o nota de entrevista disponible en `boveda/`.
3. **Detectar zonas de alto riesgo:**
   - Diferencias entre el orden o grafía de los dos apellidos españoles (`Álvarez` / `Alvarez`, partículas `de`, etc.).
   - Desajustes entre `estado_vital` en YAML y `life_status` en Markdown.
   - Fechas exactas introducidas accidentalmente en personas `living` o `unknown`.
   - Municipios genéricos (`Santander` provincia frente a `Santander` capital) o cambios históricos de denominación.
4. **Registrar cada discrepancia:** anota persona, campo, valor en `datos/arbol.yaml`, valor en `boveda/`, fuente prevalente, justificación y estado (`RESUELTA` o `PENDIENTE`).
5. **Aplicar correcciones documentadas:** corrige el archivo erróneo cuando una fuente de mayor jerarquía lo justifique, manteniendo el rastro en `## Discrepancias de datos` y en `discrepancias` de `datos/arbol.yaml`. Si no hay fuente decisiva, deja el conflicto abierto en `boveda/Preguntas_Abiertas.md`.
6. **Sincronizar y validar:** ejecuta `python3 scripts/generar_vistas.py`, `python3 scripts/validar_repo.py` y `python3 scripts/localizador_arbol.py --boveda boveda --check`.
7. **Registrar cierre:** añade un resumen en `[RUTA_BOVEDA]/Registro_Investigacion.md` con total de discrepancias detectadas, resueltas y pendientes.
