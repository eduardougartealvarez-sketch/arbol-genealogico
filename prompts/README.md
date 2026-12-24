# Prompts Autoresearch de Genealogía

Prompts estructurados en español para investigación genealógica asistida por IA (inspirados en el formato `/autoresearch` de `autoresearch-genealogy` y adaptables a cualquier asistente capaz de trabajar de forma iterativa y verificable).

> **Árboles fragmentados (opcional):** si en el futuro `boveda/Arbol_Familiar.md` crece y se divide en varios archivos declarados en su tabla de fragmentos (`| Archivo | Región | Contenido |`), trata cualquier referencia a `boveda/Arbol_Familiar.md` en estos prompts como extensible a todos los fragmentos listados.

## Política de búsqueda abierta

Por indicación del titular (`privacidad_personas_vivas: false`), todos los prompts pueden realizar búsquedas en internet y archivos tanto para personas vivas (`living`), sin fallecimiento confirmado (`unknown`) como fallecidas (`deceased`), manteniendo siempre el rigor documental (cero invenciones, cita obligatoria de fuentes y respeto a bloqueos técnicos externos). Consulta [guias/privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md).

## Cómo usar un prompt

1. Elige el prompt adecuado según tu fase actual (empieza por auditoría antes de expandir).
2. Copia el archivo y sustituye todos los marcadores indicados en la sección `## Datos a completar`.
3. Ejecuta el ciclo con tu asistente de IA (por ejemplo Claude Code con `/autoresearch` o sesión guiada).
4. **Antes de aceptar cambios**, abre la tarjeta de revisión correspondiente en [tarjetas_revision/README.md](../tarjetas_revision/README.md) y aplica [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md).
5. Si aceptas cambios en `datos/arbol.yaml` o `boveda/`, ejecuta siempre:
   ```bash
   python3 scripts/generar_vistas.py
   python3 scripts/validar_repo.py
   python3 scripts/localizador_arbol.py --boveda boveda --check
   ```

## Anatomía de cada prompt numerado

Todo prompt numerado comienza con `## Datos a completar` y continúa con `## Configuración Autoresearch` con los siete campos obligatorios:

| Campo | Propósito |
|---|---|
| **Objetivo** | Qué resultado concreto busca lograr el ciclo |
| **Métrica** | Cantidad medible que evalúa el avance real |
| **Dirección** | Si conviene maximizar o minimizar la métrica |
| **Verificación** | Comprobación objetiva para medir el estado actual |
| **Salvaguarda** | Límites estrictos de veracidad y rigor documental (qué NO hacer) |
| **Iteraciones** | Número máximo de ciclos autónomos |
| **Protocolo** | Pasos ordenados de cada iteración |

## Catálogo de prompts y tarjetas de revisión

| Prompt | Propósito | Tarjeta de revisión obligatoria |
|---|---|---|
| [01-expansion-arbol.md](01-expansion-arbol.md) | Buscar pistas documentadas de padres, hermanos o generaciones anteriores para cualquier persona del árbol (`living`, `unknown` o `deceased`) | [tarjetas_revision/01-expansion-arbol.md](../tarjetas_revision/01-expansion-arbol.md) |
| [02-auditoria-cruzada.md](02-auditoria-cruzada.md) | Detectar y documentar discrepancias entre `datos/arbol.yaml`, `boveda/Arbol_Familiar.md` y las fichas/transcripciones | [tarjetas_revision/02-auditoria-cruzada.md](../tarjetas_revision/02-auditoria-cruzada.md) |
| [03-auditoria-fuentes.md](03-auditoria-fuentes.md) | Comprobar que cada ficha de persona cite fuentes independientes y refleje correctamente su `nivel_evidencia` | [tarjetas_revision/03-auditoria-fuentes.md](../tarjetas_revision/03-auditoria-fuentes.md) |
| [04-resolucion-preguntas.md](04-resolucion-preguntas.md) | Atacar sistemáticamente las preguntas abiertas priorizadas en `boveda/Preguntas_Abiertas.md` y `datos/arbol.yaml` | [tarjetas_revision/04-resolucion-preguntas.md](../tarjetas_revision/04-resolucion-preguntas.md) |
| [05-completitud-gedcom.md](05-completitud-gedcom.md) | Verificar que `datos/arbol.ged` sea válido (GEDCOM 5.5.1), completo y esté sincronizado con `datos/arbol.yaml` | [tarjetas_revision/05-completitud-gedcom.md](../tarjetas_revision/05-completitud-gedcom.md) |

## Orden recomendado de uso

1. **Al empezar o tras añadir datos familiares:** ejecuta [02-auditoria-cruzada.md](02-auditoria-cruzada.md) y [03-auditoria-fuentes.md](03-auditoria-fuentes.md).
2. **Para ampliar o resolver dudas:** usa [04-resolucion-preguntas.md](04-resolucion-preguntas.md) o [01-expansion-arbol.md](01-expansion-arbol.md) sobre cualquier persona (`living`, `unknown` o `deceased`).
3. **Antes de exportar o compartir el árbol:** ejecuta [05-completitud-gedcom.md](05-completitud-gedcom.md) y revisa [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md).
