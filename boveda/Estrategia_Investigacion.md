---
type: research-strategy
created: "2026-12-23"
updated: "2026-12-28"
tags: [genealogia, estrategia, metodologia, privacidad, fases]
---

# Estrategia de investigación por fases

Plan maestro de investigación genealógica para el árbol de **Eduardo Ugarte Álvarez**, actualizado tras la investigación web del `2026-12-24`.

## Punto de partida actual (`datos/arbol.yaml`)

- **Personas registradas**: **122** (`P001`–`P122`), repartidas en **49 familias** (`FAM001`–`FAM049`) y **11 generaciones** (`-9` a `+1`).
- **Estado vital actual**:
  - `living`: **22 personas**.
  - `unknown`: **22 personas**.
  - `deceased` confirmados: **78 personas**.
- **Fuentes**: **35 fuentes** (`F001`–`F035`: 17 Nivel 1, 13 Nivel 2, 5 Nivel 3).
- **Pendientes**: **8 preguntas abiertas** (`Q001`–`Q004`, `Q006`, `Q008`–`Q010`; `Q005` y `Q007` resueltas) y **3 discrepancias abiertas** (`D002`, `D003`, `D005`; `D001` y `D004` resueltas).

## Prioridades inmediatas por eje geográfico

### 1. Entrevistas familiares (`offline`, `Q001`, `Q002`, `Q005`, `Q006`, `Q007`)
- Confirmar composición registral de apellidos de `P003` (`D003`) y `P004`, y apellidos/estado vital de `P012` y `P013`.
- Entrevistar a `P031` María Núñez-Polo Pellón («Mari», confirmada `living` en Ampuero el 25/12/2026) sobre nacimientos y recuerdos de la rama Núñez-Polo Pellón (`Q002`, `Q008`).
- Confirmar si `P005` tuvo una hermana llamada María Alicia Ugarte Martínez (`F013`, Ampuero).
- **Pista contextual Marrón/Ampuero (`Q010`)**: preguntar en casa si suena un **José Martínez Céspedes** de Marrón/Ampuero (`1931`, `F035`; parentesco con `P015` NO probado).
- **Confirmar colegio de las Mercedarias (`Q007`, resuelta)** e inventariar documentos domésticos (`Q006`).

### 2. Cantabria (`offline`/`hybrid`, `Q002`, `Q004`, `Q008`, `Q009`)
- **Ramales de la Victoria y Guardamino**: partidas literales de nacimiento/bautismo de la fratría Ugarte Ruiz (`FAM049`: `P120` hacia 1874, `P121` hacia 1883, `P122` y `P014`) para identificar a los progenitores comunes (`gen -4`, apellidos Ugarte y Ruiz) y acta matrimonial de `P122`.
- **Ampuero y Laredo**: partida literal de nacimiento y defunción de `P005` (para documentar a `P014` y `P015`), matrimonio `FAM002` y nacimiento de `P003`.
- **San Pantaleón de Aras (Voto) / AHD Santander**: comprobar la hipótesis de matrimonio de `P016` con **Pilar Pellón García** (`F013`, `Q008`) y nacimientos de la generación `P006`/`P020`/`P021`.
- **Colegio Oficial de Veterinarios de Cantabria**: expediente, destinos municipales de `P005` y consulta offline del libro **Losada Varea, *Un siglo de profesión veterinaria en Cantabria*** (Colegio Oficial Veterinario de Cantabria, 2009).
- **Santander (Registro Civil y parroquia de Santiago)**: verificar etapa docente de `P008` y defunciones si procede.

### 3. Castilla y León (`offline`/`hybrid`, `Q003`, `Q009`)
- **La Mata del Páramo / San Pedro Bercianos (partido judicial de La Bañeza, León)**: partidas literales de nacimiento de `P007` (1935–1936), nacimiento/defunción de `P009` (1916 / 2019) y defunción de `P017`.
- **Sorriba del Esla / Cistierna (León) y AHDL**: actas de `P018`, `P019` y `P022` (identificar madre de `P018` de apellido Andrés), expediente de la CHD sobre `D002` y estado real del azud (`D005`: derribo 2016 sin corroborar, `F033`). *(El texto íntegro de *MOLINUM* n.º 29 ya se localizó en el CSIC el 28/12/2026, `F032`.)*
- **Salamanca (Base Aérea de Matacán / archivo administrativo)**: cotejar el expediente del depósito de julio de 1960 de `P016` (`F017`). *(La antigua línea sobre Zamora quedó descartada al resolverse `D001`).*

### 4. Madrid y archivos estatales (`hybrid`/`online`, `Q008`, `Q009`, `Q002`)
- **Archivo General de la Administración (AGA, Alcalá de Henares)**: expedientes gubernativos de la Dirección General de Prisiones (1936–1980), inventarios **`IDD (07)015.003`** y **`015.004`** (`F031`), para la separación de 1939 y el apartamiento previo a abril de 1937 de `P016` Jesús Núñez-Polo Gómez de Zamora; y copia íntegra del **Padrón consular de españoles residentes en Veracruz (`31/12/1897`)** (`ES. 28005. AGA B-06-021-19669-0001-170`) para `P120` y `P121`.
- **Archivo General Militar de Guadalajara**: Expediente `6684` (Caja `275`, Sección Ordinarias) de `P122` Manuel Ugarte Ruiz para fecha de nacimiento, padres (`FAM049`) y esposa.
- **BOE / *Gaceta de Madrid***: cotejar columnas literales de `F003` (1933) y `F004` (1939). *(Los BOE de abril de 1937 ya se localizaron el 28/12/2026 en `F031`.)*
- **Registro Civil Único de Madrid / Archivo de Villa**: nacimiento/defunción de `P021` (Alfonso Núñez-Polo Pellón) y padrón histórico juvenil de `P006`, `P020` y Mari.

## Flujo obligatorio de validación tras cada cambio

```bash
python3 scripts/generar_vistas.py
python3 scripts/validar_repo.py
python3 scripts/localizador_arbol.py --boveda boveda --check
```

## Enlaces relacionados

- [datos/arbol.yaml](../datos/arbol.yaml) · [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) · [Personas_Sin_Resolver.md](./Personas_Sin_Resolver.md) · [Registro_Investigacion.md](./Registro_Investigacion.md) · [archivos-espana-cantabria.md](../guias/archivos-espana-cantabria.md)
