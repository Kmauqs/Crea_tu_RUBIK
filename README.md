# 🌍 Rubik Pixel Studio & Solver (2×2 – 40×40)

Aplicación web interactiva y autocontenida para diseñar, personalizar píxel por píxel, mezclar y resolver cubos de Rubik de cualquier dimensión (**2×2 hasta 40×40**), incluyendo un modo especial de **Mapa del Mundo** con relieves, biomas, continentes e islas detalladas.

Diseñada especialmente para resolver rompecabezas de imágenes y cubos no convencionales que los solucionadores tradicionales de colores sólidos no soportan.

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
- **Modo "Terminar" (Bandeja de Armado y Solucionador):**
  - Bloquea la edición y presenta un tablero vacío junto con una bandeja con todas las fichas diseñadas.
  - Permite seleccionar cada ficha, **rotarla en incrementos de 90°** y ubicarla en la casilla exacta donde aparece en el cubo físico mezclado.
  - Incluye guía de resolución paso a paso.

## 🚀 Despliegue e Instalación

Este proyecto no requiere dependencias externas, servidores backend ni procesos de compilación (`build`). Todo el código HTML, CSS y JavaScript reside en un único archivo (`index.html`).

### Uso Local
1. Descarga o clona este repositorio.
2. Haz doble clic en el archivo `index.html` para abrirlo directamente en Chrome, Edge, Firefox o Safari.

### Publicación en GitHub Pages
1. Sube los archivos `index.html`, `README.md` y `SPEC.md` a un repositorio público en GitHub.
2. Ve a **Settings > Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`, y haz clic en **Save**.
4. En unos segundos la aplicación estará disponible en línea mediante tu URL de GitHub Pages.

**Accede a la página desplegada aquí:** [https://kmauqs.github.io/Crea_tu_RUBIK/](https://kmauqs.github.io/Crea_tu_RUBIK/)

## 📄 Licencia

Proyecto creado para uso libre y comunitario.
