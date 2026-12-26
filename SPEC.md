# SPEC.md — Especificaciones Técnicas y Funcionales
**Proyecto:** Rubik Pixel Studio & Solver  
**Versión:** 1.0.0  
**Arquitectura:** Single-Page Application (SPA) con HTML5, CSS3 y Vanilla JavaScript (`index.html`), más el solucionador Kociemba local (`vendor/cubejs/`).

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
  - *Vista 3D Interactiva:* Permite pintar con el botón izquierdo, desplazar con el central y orbitar con el derecho; también ejecuta giros de capas (`U`, `D`, `F`, `B`, `L`, `R`).
  - *Vista Plana (Net):* Despliega las 6 caras en formato cruceta 2D para edición rápida.
  - En ambas vistas se puede desplazar el contenido con el botón central, independientemente del zoom.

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

### RF-06: Solución paso a paso
1. **Activación:** El botón **Solución paso a paso** del encabezado resuelve el estado actual de las seis caras; desde la pantalla de armado también puede resolverse la distribución hecha en la bandeja.
2. **Resolución Automática e Híbrida:**
   - Si el tablero coincide con el estado actual del cubo, invierte el historial registrado de giros. La inversión resuelve mezclas conocidas de 2×2 a 40×40 y conserva los diseños de pixel art.
   - Si el estado fue armado manualmente y no coincide con el estado actual, usa Kociemba (`cubejs` 1.3.2) para calcular soluciones de cubos estándar 2×2 o 3×3.
   - Para un 2×2 manual, cada cara del diseño base debe tener un color sólido y distinto; los colores se usan para identificar los seis centros virtuales del cubo equivalente 3×3.
   - Para un 3×3 manual, cada ficha debe ser de color sólido. El color de cada centro identifica su cara y cada color debe aparecer nueve veces.
   - Los estados incompletos, ilegales o no compatibles se rechazan; no se muestran secuencias genéricas como si fueran soluciones.
3. **Controles y reproducción:** El solucionador muestra el movimiento actual y su descripción geográfica. El usuario puede ajustar la duración de **150 a 1500 ms por movimiento**, pausar, continuar, avanzar, retroceder y detener la secuencia.
   - Si todas las fichas son de colores sólidos, cada giro se interpola geométricamente en la vista 3D.
   - Con pixel art, cada movimiento se aplica al terminar el intervalo configurado para conservar íntegra la ilustración de las fichas.
4. **Límites:** Los estados armados manualmente con pixel art no se convierten a colores estándar. Tampoco se resuelven manualmente estados 4×4 o mayores; en esos tamaños solo se invierte un historial conocido de giros de la aplicación.
5. **Inicialización local:** Los archivos de `cubejs` se distribuyen bajo licencia MIT en `vendor/cubejs/`. Las tablas de Kociemba se inicializan al primer uso del solucionador manual y no requieren una conexión de red.

### RF-07: Pantalla de armado y vista 3D en vivo
- El botón **Terminar** abre una pantalla adicional con las casillas grises de una cara, un selector de cara y una bandeja con todos los segmentos diseñados.
- El usuario coloca cada segmento seleccionándolo y haciendo clic en una casilla, o arrastrándolo directamente al tablero. Puede girar la ficha seleccionada y reemplazar una ya colocada.
- Una vista 3D refleja inmediatamente los segmentos asignados en las seis caras; permite orbitar con el botón derecho y desplazar con el central.
- El botón **Resolver paso a paso** valida el armado y reutiliza el solucionador existente. Los controles permiten avanzar, retroceder, pausar y continuar.
- **Terminar y volver a creación** devuelve al editor y conserva el diseño. La bandeja se regenera si cambia el diseño o las dimensiones.
- La bandeja muestra los segmentos de forma virtualizada para evitar crear miles de elementos gráficos a la vez en cubos grandes.

---

## 3. Estructura de Datos (`state`)

```json
{
  "N": 4,
  "P": 12,
  "activeColor": "#2e8b57",
  "viewMode": "3D",
  "zoom": 1,
  "panX": 0,
  "panY": 0,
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