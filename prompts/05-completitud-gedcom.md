# 05 — Completitud y validez de exportación GEDCOM 5.5.1

Verifica que la exportación `datos/arbol.ged` generada desde `datos/arbol.yaml` sea válida en GEDCOM 5.5.1 UTF-8 y refleje fielmente a todas las personas documentadas (`living`, `unknown` y `deceased`).

Tarjeta de revisión obligatoria tras la ejecución: [tarjetas_revision/05-completitud-gedcom.md](../tarjetas_revision/05-completitud-gedcom.md).

## Datos a completar

- `[RUTA_REPO]`: ruta raíz del repositorio (por ejemplo `/home/hatch/workspace/arbol-genealogico`)
- `[RUTA_GEDCOM]`: ruta al archivo GEDCOM a auditar (por ejemplo `datos/arbol.ged`)
- `[DESTINO_EXPORTACION]`: `publico_o_github` (exportación completa con `privacidad_personas_vivas: false`) o `copia_reducida_opcional` (solo si el titular pide anonimizar una copia externa)

## Configuración Autoresearch

**Objetivo**: Confirmar que `[RUTA_GEDCOM]` cumple el estándar GEDCOM 5.5.1 UTF-8 y coincide con los datos, fechas y relaciones de `[RUTA_REPO]/datos/arbol.yaml` y `boveda/Arbol_Familiar.md` para todas las personas (`living`, `unknown` y `deceased`).

**Métrica**: Número de errores de integridad GEDCOM, datos confirmados ausentes o referencias huérfanas detectadas en `[RUTA_GEDCOM]`.

**Dirección**: Minimizar (el objetivo obligatorio es 0).

**Verificación**: Ejecutar `python3 scripts/generar_vistas.py --check` y `python3 scripts/validar_repo.py`, e inspeccionar el informe de auditoría GEDCOM confirmando 0 errores estructurales y 0 referencias huérfanas.

**Salvaguarda**:
- **Política de datos abierta:** con `privacidad_personas_vivas: false`, `datos/arbol.ged` incluye todas las fechas y datos confirmados de personas `living`, `unknown` y `deceased`. Solo si `[DESTINO_EXPORTACION]` es `copia_reducida_opcional`, crea una copia redactada aparte en `.private/`.
- Nunca edites `datos/arbol.ged` manualmente sin actualizar primero `datos/arbol.yaml` (fuente de verdad) y regenerar con `python3 scripts/generar_vistas.py`.
- No alteres ni "maquilles" datos genealógicos del árbol únicamente para satisfacer etiquetas GEDCOM; las fuentes mandan sobre el formato.
- Mantén siempre el formato GEDCOM 5.5.1 UTF-8 con cabecera `0 HEAD` y cierre `0 TRLR`.

**Iteraciones**: 6

**Protocolo**:

1. **Regenerar y comprobar sincronización base:** ejecuta `python3 scripts/generar_vistas.py --check` (o `python3 scripts/generar_vistas.py` si `datos/arbol.yaml` cambió recientemente) para asegurar que `datos/arbol.ged` refleja el estado actual.
2. **Revisar configuración de exportación:** comprueba el valor de `meta.privacidad_personas_vivas` en `datos/arbol.yaml` (`false` = exportación completa de `living`, `unknown` y `deceased`).
3. **Auditar estructura GEDCOM 5.5.1 en `[RUTA_GEDCOM]`:**
   - Verifica cabecera `0 HEAD`, `2 VERS 5.5.1`, `1 CHAR UTF-8` y cierre `0 TRLR`.
   - Comprueba que cada registro `INDI` tiene `1 NAME`, que cada `FAM` tiene al menos `HUSB` o `WIFE` y que todos los enlaces `FAMC`, `FAMS`, `HUSB`, `WIFE`, `CHIL` y `SOUR` apuntan a identificadores existentes sin duplicados ni ciclos.
   - Comprueba que ningún marcador `[COMPLETAR]` se haya colado como fecha o lugar inválido en etiquetas `2 DATE` o `2 PLAC`.
4. **Revisar exactitud de fechas y notas:** comprueba que las fechas exportadas coinciden literalmente con `datos/arbol.yaml` (y que `denylist.txt` opcional no reporta errores si existe).
5. **Revisar completitud general:** comprueba que todos los eventos vitales documentados (nacimiento, defunción, matrimonio, fuentes) de `boveda/personas/*.md` estén cargados en `datos/arbol.yaml` y aparezcan en `[RUTA_GEDCOM]`.
6. **Corregir en la fuente de verdad y revalidar:** si detectas carencias o desajustes, corrige `datos/arbol.yaml`, regenera con `python3 scripts/generar_vistas.py` y valida con `python3 scripts/validar_repo.py`.
7. **Registrar resultado:** anota el resultado de la auditoría GEDCOM en `boveda/Registro_Investigacion.md`.
