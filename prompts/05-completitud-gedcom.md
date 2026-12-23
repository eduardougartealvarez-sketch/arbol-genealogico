# 05 — Completitud y seguridad de exportación GEDCOM 5.5.1

Verifica que la exportación `datos/arbol.ged` generada desde `datos/arbol.yaml` refleje fielmente a los antepasados documentados y proteja de forma estricta a toda persona viva (`living`) o sin fallecimiento confirmado (`unknown`).

Tarjeta de revisión obligatoria tras la ejecución: [tarjetas_revision/05-completitud-gedcom.md](../tarjetas_revision/05-completitud-gedcom.md).

## Datos a completar

- `[RUTA_REPO]`: ruta raíz del repositorio (por ejemplo `/home/hatch/workspace/arbol-genealogico`)
- `[RUTA_GEDCOM]`: ruta al archivo GEDCOM a auditar (por ejemplo `datos/arbol.ged`)
- `[DESTINO_EXPORTACION]`: `uso_privado_local` o `compartir_externamente` (si es externo, exige anonimización adicional de personas `living` y `unknown`)

## Configuración Autoresearch

**Objetivo**: Confirmar que `[RUTA_GEDCOM]` cumple el estándar GEDCOM 5.5.1 UTF-8, coincide con los datos y relaciones de `[RUTA_REPO]/datos/arbol.yaml` y `boveda/Arbol_Familiar.md` para las personas fallecidas (`deceased`), y protege rigurosamente la privacidad de todas las personas `living` y `unknown`.

**Métrica**: Número de errores de integridad GEDCOM, personas fallecidas incompletas o fugas de privacidad detectadas en `[RUTA_GEDCOM]`.

**Dirección**: Minimizar (el objetivo obligatorio es 0).

**Verificación**: Ejecutar `python3 scripts/generar_vistas.py --check` y `python3 scripts/validar_repo.py`, e inspeccionar el informe de auditoría GEDCOM confirmando 0 fugas de privacidad y 0 referencias huérfanas.

**Salvaguarda**:
- **Regla estricta de privacidad:** no ejecutes búsquedas web sobre personas `living` ni `unknown`, y no expongas jamás en un GEDCOM fechas exactas de nacimiento, domicilios, teléfonos, correos, notas privadas ni rutas locales de archivos personales de personas `living` o `unknown`.
- Si `[DESTINO_EXPORTACION]` es `compartir_externamente`, exige una copia aparte redactada fuera de `datos/arbol.ged` (por ejemplo en `.private/`) donde los nombres, lugares y enlaces familiares de personas `living` y `unknown` estén omitidos o sustituidos por etiquetas genéricas (`Persona Viva`), y aplica `listas_verificacion/compartir-con-seguridad.md`.
- Nunca edites `datos/arbol.ged` manualmente sin actualizar primero `datos/arbol.yaml` (fuente de verdad) y regenerar con `python3 scripts/generar_vistas.py`.
- No alteres ni "maquilles" datos genealógicos del árbol únicamente para satisfacer etiquetas GEDCOM; las fuentes mandan sobre el formato.
- Mantén siempre el formato GEDCOM 5.5.1 UTF-8 con cabecera `0 HEAD` y cierre `0 TRLR`.

**Iteraciones**: 6

**Protocolo**:

1. **Regenerar y comprobar sincronización base:** ejecuta `python3 scripts/generar_vistas.py --check` (o `python3 scripts/generar_vistas.py` si `datos/arbol.yaml` cambió recientemente) para asegurar que `datos/arbol.ged` refleja el estado actual.
2. **Clasificar personas por privacidad:** lee `datos/arbol.yaml` y separa las personas en dos grupos:
   - `deceased` (publicables con datos documentados).
   - `living` y `unknown` (protegidas: sin fecha exacta de nacimiento ni datos sensibles).
3. **Auditar estructura GEDCOM 5.5.1 en `[RUTA_GEDCOM]`:**
   - Verifica cabecera `0 HEAD`, `2 VERS 5.5.1`, `1 CHAR UTF-8` y cierre `0 TRLR`.
   - Comprueba que cada registro `INDI` tiene `1 NAME`, que cada `FAM` tiene al menos `HUSB` o `WIFE` y que todos los enlaces `FAMC`, `FAMS`, `HUSB`, `WIFE`, `CHIL` y `SOUR` apuntan a identificadores existentes sin duplicados ni ciclos.
   - Comprueba que ningún marcador `[COMPLETAR]` se haya colado como fecha o lugar inválido en etiquetas `2 DATE` o `2 PLAC`.
4. **Auditar privacidad línea por línea:** revisa cada `INDI`, `FAM` y `NOTE` de personas `living` y `unknown` para garantizar que no haya fechas exactas (`AAAA-MM-DD`, `DD/MM/AAAA`, `DD MMM AAAA`), correos electrónicos, teléfonos ni direcciones exactas.
5. **Revisar completitud de antepasados `deceased`:** comprueba que todos los eventos vitales documentados (nacimiento, defunción, matrimonio, fuentes) de antepasados `deceased` presentes en `boveda/personas/*.md` estén cargados en `datos/arbol.yaml` y aparezcan en `[RUTA_GEDCOM]`.
6. **Corregir en la fuente de verdad y revalidar:** si detectas carencias en datos de fallecidos, corrige `datos/arbol.yaml`, regenera con `python3 scripts/generar_vistas.py` y valida con `python3 scripts/validar_repo.py`.
7. **Registrar resultado:** anota el resultado de la auditoría GEDCOM en `boveda/Registro_Investigacion.md` (incluyendo si el archivo es apto solo para uso local o qué redacción adicional requiere antes de compartirse).
