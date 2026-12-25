# SPEC.md — Especificaciones Técnicas y Funcionales
**Proyecto:** Rubik Pixel Studio & Solver  
**Versión:** 1.0.0  
**Arquitectura:** Single-Page Application (SPA) autocontenida en HTML5, CSS3 y Vanilla JavaScript (`index.html`).

---

## 1. Propósito del Sistema
Proveer una herramienta web interactiva que permita a cualquier usuario modelar cubos de Rubik personalizados mediante arte de píxeles (*pixel art*) o patrones geográficos (Mapa del Mundo), replicar estados mezclados de cubos físicos mediante colocación y rotación individual de piezas, y obtener una secuencia guiada de movimientos para resolverlos.

---

## 2. Requerimientos Funcionales (Compilado)

### RF-01: Configuración de Dimensiones del Cubo ($N \times N$)
- El usuario puede seleccionar el número de segmentos por arista del cubo en un rango entero de **$N = 2$ hasta $N = 40$**.
- Cada segmento (ficha) debe estar delimitado visualmente por bordes gruesos y oscuros que lo diferencien claramente de las fichas adyacentes.

### RF-02: Resolución de Píxeles por Ficha ($P \times P$) y Regla de Bloqueo
- Cada ficha individual contiene una sub-cuadrícula editable de píxeles.
- **Para cubos de $2 \times 2$ a $5 \times 5$:** El usuario puede elegir libremente la densidad de píxeles por ficha entre **$2 \times 2$ y $20 \times 20$ píxeles**.
- **Para cubos de $6 \times 6$ a $40 \times 40$:** El selector de resolución interna se bloquea automáticamente a un límite fijo de **$5 \times 5$ píxeles** por ficha, mostrando un aviso visual al usuario para preservar el rendimiento gráfico.

### RF-03: Herramientas de Pintura, Zoom y Vistas
- **Paleta de Colores:** Incluye colores predefinidos para biomas y mapas (Océano, Costa, Pasto/Selva, Bosque, Desierto, Montaña, Nieve/Hielo, Negro), un selector hexadecimal libre y un botón para rellenar una ficha completa de un solo color.
- **Zoom de Detalle:** Control deslizante (`1x` a `4x`) que permite acercarse para visualizar y editar píxeles individuales dentro de cada ficha.
- **Modos de Visualización:**
  - *Vista 3D Interactiva:* Permite rotar la cámara arrastrando fuera del cubo, pintar píxeles directamente sobre las caras visibles y ejecutar giros de capas (`U`, `D`, `F`, `B`, `L`, `R`).
  - *Vista Plana (Net):* Despliega las 6 caras en formato cruceta 2D para edición rápida.

### RF-04: Generador Predefinido "Mapa del Mundo"
- Botón dedicado que genera un mapamundi detallado respetando la oposición geográfica real:
  - **Cara Superior (`U`):** Groenlandia y casquete polar ártico (blanco/hielo).
  - **Cara Inferior (`D`):** Antártida (blanco/hielo).
  - **Cara Frontal (`F`):** América (Norteamérica, Centroamérica, Caribe, Sudamérica, selva amazónica y desiertos).
  - **Cara Trasera (`B`):** Asia y Oceanía en posición opuesta a América (incluyendo Japón, Indonesia, Australia con interior desértico y Nueva Zelanda).
  - **Cara Derecha (`R`):** Europa y África (incluyendo detalles finos como la península itálica, Sicilia, Reino Unido, Irlanda, Sáhara y Madagascar).
  - **Cara Izquierda (`L`):** Océano Pacífico e islas polinesias/Hawái.

### RF-05: Persistencia Local y Almacenamiento en Archivo
- **Auto-guardado en Navegador:** Cada cambio en el diseño, dimensiones, zoom o movimientos se serializa automáticamente en `localStorage` para restaurar el estado exacto al volver a abrir la página.
- **Exportación/Importación Manual:** Botón **Guardar Archivo** para descargar el estado completo en formato `.json` y botón **Cargar Archivo** para restaurar diseños previamente guardados en el dispositivo.

### RF-06: Flujo "Terminar", Bandeja de Fichas Rotatorias y Solucionador
1. **Activación:** Al hacer clic en el botón **Terminar**, se bloquea el modo de edición y se abre una pantalla dedicada de configuración de estado mezclado.
2. **Tablero Vacío y Bandeja:** Muestra las 6 caras del cubo vacías y una bandeja inferior con todas las fichas ($6 \times N^2$) extraídas del diseño del usuario.
3. **Colocación y Rotación de Fichas:** El usuario selecciona una ficha de la bandeja, puede **rotarla en pasos de 90°** (`0°`, `90°`, `180°`, `270°`) antes o después de colocarla para hacer coincidir la orientación exacta del dibujo en su cubo físico, y la inserta en la casilla correspondiente con un clic.
4. **Resolución Paso a Paso:** Incluye un botón para copiar directamente el estado mezclado actual y un motor de solución que guía al usuario movimiento por movimiento (`Anterior` / `Siguiente Paso`) con notación estándar y descripción geográfica.

---

## 3. Estructura de Datos (`state`)

```json
{
  "N": 4,
  "P": 12,
  "activeColor": "#2e8b57",
  "viewMode": "3D",
  "zoom": 1,
  "rotX": -0.45,
  "rotY": 0.65,
  "faces": {
    "U": [["#hex", "..."]],
    "D": [["#hex", "..."]],
    "F": [["#hex", "..."]],
    "B": [["#hex", "..."]],
    "L": [["#hex", "..."]],
    "R": [["#hex", "..."]]
  },
  "moveHistory": ["U", "R", "F"]
}