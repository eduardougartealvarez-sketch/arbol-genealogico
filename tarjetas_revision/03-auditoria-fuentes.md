# Tarjeta de revisión: 03 — Auditoría de fuentes

Prompt asociado: [03-auditoria-fuentes.md](../prompts/03-auditoria-fuentes.md)

## Buen resultado

- Todas las personas con fuentes insuficientes quedan listadas con claridad (`VALIDADA`, `NECESITA_CORROBORACION`, `SIN_FUENTE`).
- Se distingue correctamente entre fuentes primarias (Nivel 1), secundarias (Nivel 2) y terciarias (Nivel 3, como historia oral `F001` y `F002`).
- Los campos `nivel_evidencia` (`evidence_tier`) y `estado_perfil` (`profile_status`) reflejan con honestidad el respaldo real sin inflarlo.
- Las carencias de fuentes se traducen en tareas concretas (por ejemplo: entrevista familiar, Libro de Familia o partida literal en un Registro Civil específico).
- Las búsquedas de corroboración (realizadas para cualquier estado vital si procede) respetan bloqueos técnicos externos.

## Señales de alerta

- Una ficha se marca como `strong_signal` apoyándose solo en historia oral o en un único árbol de usuarios.
- Las citas enlazan únicamente a páginas genéricas de búsqueda en lugar de documentos o notas concretas.
- Dos árboles de internet que copiaron la misma información se cuentan como dos fuentes independientes.
- Se añaden etiquetas vagas como "archivo español" o "registro civil" sin municipio, año ni referencia concreta.

## Verificar manualmente

- Abre una muestra de las fuentes citadas y verifica que respaldan exactamente el hecho atribuido.
- Comprueba que las fuentes contadas como múltiples sean independientes entre sí.
- Confirma que `datos/arbol.yaml` y las fichas en `boveda/personas/` coinciden en `fuentes`, `nivel_evidencia` y `estado_perfil`.
- Aplica la lista [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md).

## Rechazar el resultado cuando

- Las citas son genéricas o no permiten volver a localizar el documento original.
- Se clasifica una fuente terciaria o secundaria como fuente primaria de Nivel 1.
- La auditoría eleva afirmaciones `speculative` a `strong_signal` sin aportar evidencia nueva.
- Se han incluido fuentes inaccesibles o inventadas sin haber verificado su contenido.

## Siguiente prompt

Ejecuta [04-resolucion-preguntas.md](../prompts/04-resolucion-preguntas.md) para atacar las preguntas abiertas detectadas.
