# MediaCenter 13.0 — Cine inmersivo

- Navegación superior transparente sobre la imagen, con Música, Cine y Videos. Búsqueda, configuración e importación como iconos. El menú también funciona en pantalla pequeña.
- Cine contiene únicamente películas y series identificadas/clasificadas. Los videos personales quedan en Videos. Se conserva la clasificación automática anterior de TMDB; si un archivo coincide inequívocamente con una película, pasará a Cine.
- Los catálogos utilizan un destacado de gran formato, filas de tarjetas horizontales, progreso y favoritos. Música conserva el reproductor, sus controles y playlists.
- Las fichas de películas y series son páginas integradas, no ventanas emergentes. Incluyen reproducción, sinopsis, lista, opciones y temporadas/episodios locales. Los títulos y miniaturas se leen de los metadatos guardados, sin inventar contenido.
- Si TMDB dispone de logotipo del título, se muestra automáticamente el gráfico original (español preferente, inglés como alternativa) en lugar del texto. Se guarda en una caché separada para el uso offline. Requiere conexión y token válido para la primera descarga; si no existe, se usa la tipografía normal. Hasta tres solicitudes de logos simultáneas.
- Se mantienen el nombre y esquema de IndexedDB, las claves de localStorage, los archivos vinculados y el reproductor de 12.0. Service worker de aplicación actualizado; caché de logos independiente.

## Actualización
Sustituye los archivos de la versión anterior, conservando el mismo origen web (protocolo, dominio y puerto) y la misma ruta de la PWA. No borres los datos del sitio. Abre la app con conexión para actualizar su caché y recarga. La app no contiene películas ni canciones de ejemplo.

## Comprobaciones
Sintaxis JS comprobada. Prueba de interfaz en Chromium con HTML/CSS/JS cargados directamente, almacenamiento simulado y registros de ejemplo externos al ZIP: catálogo, ficha de serie, cambio de temporada, regreso, ficha de película, videos, música, búsqueda y ancho móvil. La navegación HTTP local fue bloqueada por las políticas del entorno; no se verificó el service worker en ejecución real, las descargas TMDB con un token válido ni la reproducción de archivos reales en esta prueba.
