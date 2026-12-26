# 🌍 Rubik Pixel Studio & Solver (2×2 – 40×40)

Aplicación web interactiva para diseñar y personalizar cubos de Rubik píxel por píxel, con dimensiones de **2×2 hasta 40×40** y un modo especial de **Mapa del Mundo** con relieves, biomas, continentes e islas detalladas.

Diseñada especialmente para resolver rompecabezas de imágenes y cubos no convencionales que los solucionadores tradicionales de colores sólidos no soportan.

Esta web interactiva es un desarrollo realizado con Vibecoding por mi hijo cuando tenía 6 años. Posteriormente, mejoré algunos detalles técnicos y cambié el tema visual; en un 90% aproximadamente, la funcionalidad es de su autoría.

## ✨ Características Principales

- **Dimensiones Escalables (2×2 a 40×40):** Configura el tamaño del cubo desde un 2×2 hasta un 40×40 con divisiones gruesas y claras entre segmentos.
- **Editor de Píxeles por Ficha:**
  - En cubos de **2×2 a 5×5**, permite personalizar cada ficha con una cuadrícula interna de hasta **20×20 píxeles** para lograr trazos finos y detalles complejos.
  - En cubos de **6×6 a 40×40**, bloquea automáticamente la resolución interna a un máximo de **5×5 píxeles** por ficha para garantizar fluidez y rendimiento óptimo en el navegador.
- **Preset Geográfico "Mapa del Mundo":** Genera automáticamente un mapamundi detallado distribuido geográficamente (Groenlandia/Ártico arriba, Antártida abajo, América al frente, Asia/Oceanía atrás, África/Europa a la derecha y Océano Pacífico a la izquierda), incluyendo detalles como la península itálica, Reino Unido, Japón, Madagascar e islas del Caribe.
- **Vista 3D Interactiva y Vista Plana:** Pinta directamente sobre el modelo 3D rotatorio o sobre la red desplegada de 6 caras con herramienta de zoom.
- **Persistencia Automática y Local:**
  - Guardado automático en `localStorage` para retomar el trabajo exactamente donde se dejó al recargar la página.
  - Exportación e importación de proyectos en archivos locales (`.json`).
- **Solucionador automático desde el estado 3D:**
  - El botón **Resolver y visualizar en 3D** del encabezado copia automáticamente el estado visible como estado mezclado.
  - Resuelve mezclas hechas con los giros de la aplicación invirtiendo su historial, también en cubos con pixel art y tamaños de 2×2 a 40×40.
  - Para estados armados manualmente, calcula soluciones de cubos 2×2 y 3×3 legales con fichas de colores sólidos.
  - Reproduce la secuencia en la vista 3D con velocidad ajustable y controles de pausa, continuación, avance, retroceso y detención.
  - Valida el estado antes de resolverlo y avisa cuando faltan fichas o la configuración no es compatible.

### Resolver un cubo
1. Diseña el cubo y usa los giros de la aplicación para mezclarlo.
2. Pulsa **Resolver y visualizar en 3D** en el encabezado. El estado visible se toma automáticamente como estado mezclado.
3. Ajusta la duración por movimiento y usa **Pausar**, **Siguiente Paso** o **Anterior** para controlar la reproducción.

Los estados armados manualmente se resuelven automáticamente solo para cubos **2×2 y 3×3 con colores sólidos**. El diseño base del 2×2 debe tener un color uniforme distinto por cara. No se calculan soluciones para estados manuales con pixel art ni para tamaños 4×4 o mayores. La duración configurable va de **150 a 1500 ms por movimiento**. Para cubos con pixel art, la reproducción aplica cada giro al estado 3D en el intervalo configurado; la animación geométrica interpolada está disponible cuando las fichas son colores sólidos.

## 🚀 Despliegue e Instalación

La aplicación no requiere servicios externos, conexión a Internet, backend ni procesos de compilación (`build`). La interfaz está en `index.html` y el solucionador Kociemba `cubejs` 1.3.2 se incluye localmente en `vendor/cubejs/` con su licencia MIT.

### Uso Local
1. Descarga o clona este repositorio.
2. Haz doble clic en el archivo `index.html` para abrirlo directamente en Chrome, Edge, Firefox o Safari.

Las pruebas del solucionador se ejecutan con `node tests/solver.test.js`.

### Publicación en GitHub Pages
1. Sube `index.html`, `README.md`, `SPEC.md` y la carpeta `vendor/cubejs/` a un repositorio público en GitHub.
2. Ve a **Settings > Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`, y haz clic en **Save**.
4. En unos segundos la aplicación estará disponible en línea mediante tu URL de GitHub Pages.

**Accede a la página desplegada aquí:** [https://kmauqs.github.io/Crea_tu_RUBIK/](https://kmauqs.github.io/Crea_tu_RUBIK/)

## 📄 Licencia

Proyecto creado para uso libre y comunitario.

El solucionador incluido `cubejs` 1.3.2 está distribuido bajo licencia MIT; consulta `vendor/cubejs/LICENSE`.
