---
type: research-strategy
created: "2026-12-23"
updated: "2026-12-24"
tags: [genealogia, estrategia, metodologia, privacidad, fases]
---

# Estrategia de investigación por fases

Plan maestro de investigación genealógica para el árbol de **Eduardo Ugarte Álvarez**, actualizado tras la investigación web del `2026-12-24`.

## Punto de partida actual (`datos/arbol.yaml`)

- **Personas registradas**: **31** (`P001`–`P031`), repartidas en **9 familias** (`FAM001`–`FAM009`) y **5 generaciones** (`-4` a `0`).
- **Estado vital actual**:
  - `living`: **9 personas** (`P001`, `P002`, `P003`, `P004`, `P008`, `P010`, `P011`, `P012`, `P013`).
  - `unknown`: **4 personas** (`P023`, `P024`, `P027`, `P031`).
  - `deceased` confirmados: **18 personas** (`P005`, `P006`, `P007`, `P009`, `P014`, `P015`, `P016`, `P017`, `P018`, `P019`, `P020`, `P021`, `P022`, `P025`, `P026`, `P028`, `P029`, `P030`).
- **Fuentes**: **18 fuentes** (`F001`–`F018`: 8 Nivel 1, 7 Nivel 2, 3 Nivel 3).
- **Pendientes**: **7 preguntas abiertas** (`Q001`–`Q004`, `Q006`, `Q008`–`Q009`; `Q005` y `Q007` resueltas) y **2 discrepancias abiertas** (`D002`, `D003`; `D001` resuelta).

## Prioridades inmediatas por eje geográfico

### 1. Entrevistas familiares (`offline`, `Q001`, `Q002`, `Q005`, `Q006`, `Q007`)
- Confirmar composición registral de apellidos de `P003` (`D003`) y `P004`, y apellidos/estado vital de `P012` y `P013`.
- Obtener el nombre legal completo y estado vital de **Mari Núñez-Polo Pellón** (`Q002`).
- Confirmar si `P005` tuvo una hermana llamada María Alicia Ugarte Martínez (`F013`, Ampuero).
- Confirmar colegio de las Mercedarias (`Q007`) e inventariar documentos domésticos (`Q006`).

### 2. Cantabria (`offline`/`hybrid`, `Q002`, `Q004`, `Q008`, `Q009`)
- **Ampuero y Laredo**: partida literal de nacimiento y defunción de `P005` (para documentar a `P014` y `P015`), matrimonio `FAM002` y nacimiento de `P003`.
- **San Pantaleón de Aras (Voto) / AHD Santander**: comprobar la hipótesis de matrimonio de `P016` con **Pilar Pellón García** (`F013`, `Q008`) y nacimientos de la generación `P006`/`P020`/`P021`.
- **Colegio Oficial de Veterinarios de Cantabria**: expediente y destinos municipales de `P005`.
- **Santander (Registro Civil y parroquia de Santiago)**: verificar etapa docente de `P008` y defunciones si procede.

### 3. Castilla y León (`offline`/`hybrid`, `Q003`, `Q009`)
- **La Mata del Páramo / San Pedro Bercianos (partido judicial de La Bañeza, León)**: partidas literales de nacimiento de `P007` (1935–1936), nacimiento/defunción de `P009` (1916 / 2019) y defunción de `P017`.
- **Sorriba del Esla / Cistierna (León) y AHDL**: actas de `P018`, `P019` y `P022` (identificar madre de `P018` de apellido Andrés) y localizar el número exacto de *MOLINUM* de nov–dic 2011 (`D002`).
- **Salamanca (Base Aérea de Matacán / archivo administrativo)**: cotejar el expediente del depósito de julio de 1960 de `P016` (`F017`). *(La antigua línea sobre Zamora quedó descartada al resolverse `D001`).*

### 4. Madrid y archivos estatales (`hybrid`/`online` solo para `deceased`, `Q008`, `Q002`)
- **Archivo General de la Administración (AGA, Alcalá de Henares)**: expediente personal del Cuerpo de Prisiones de `P016` Jesús Núñez-Polo Gómez de Zamora.
- **BOE / *Gaceta de Madrid***: cotejar imágenes PDF originales de `F003` (1933), `F004` (1937/1939), `F008` (1962/1978) y `F011` (1993).
- **Registro Civil Único de Madrid / Archivo de Villa**: nacimiento/defunción de `P021` (Alfonso Núñez-Polo Pellón) y padrón histórico juvenil de `P006`, `P020` y Mari.

## Flujo obligatorio de validación tras cada cambio

```bash
python3 scripts/generar_vistas.py
python3 scripts/validar_repo.py
python3 scripts/localizador_arbol.py --boveda boveda --check
```

## Enlaces relacionados

- [datos/arbol.yaml](../datos/arbol.yaml) · [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) · [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) · [Registro_Investigacion.md](./Registro_Investigacion.md) · [archivos-espana-cantabria.md](../guias/archivos-espana-cantabria.md)
