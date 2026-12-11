# MediaCenter 10.1 · Rediseño visual

- Cine usa un acento coral; Música, ámbar. El fondo se adapta a tu portada si hay una.
- Se destacan el botón principal, el progreso, las portadas y los filtros. Los controles son más amplios en celular y se respeta la preferencia de reducir movimiento.
- No cambiaron IndexedDB, playlists, progreso, TMDB ni las funciones de importación o reproducción.

## Probar o actualizar
Para probar esta copia sin alterar tu instalación, abre la carpeta con Live Server en otro puerto. Esa prueba tendrá una biblioteca separada. Para actualizar tu instalación habitual, conserva una copia de los archivos 10.0 y reemplázalos sin cambiar el navegador, su perfil, el protocolo, la dirección o el puerto. No borres los datos del sitio. Cierra las otras pestañas de MediaCenter y vuelve a abrirla. En Configuración debe decir 10.1.

--- 

# MediaCenter 4.0 — Cinema Glass

Rediseño de la interfaz: fondo ambiental basado en la portada destacada, tonos cálidos y negros, controles translúcidos, destacados seleccionables, historial lateral en escritorio y filas horizontales en móvil. Las playlists están accesibles desde Música y conservan su selector de canciones. `theme.css` contiene la capa de diseño. Los archivos se mantienen en IndexedDB y las listas en localStorage; el Service Worker usa una caché nueva. Para actualizar sin perder biblioteca, conserva la misma dirección (origen) del sitio y no borres los datos.

# MediaCenter 2.0
PWA multimedia en español, enfocada en Android, adaptable a escritorio. No requiere cuentas, servidores de reproducción, paquetes npm ni bibliotecas externas.

## Probar en PC
1. Descomprime el ZIP.
2. Abre la carpeta MediaCenter en VS Code y utiliza Live Server, o abre una terminal en la carpeta y ejecuta `python -m http.server 8000` (Windows: `py -m http.server 8000`).
3. Visita http://localhost:8000 en el navegador.
4. Agrega archivos propios. Puedes cambiar títulos, artistas y portadas desde los tres puntos de cada archivo.

## Instalar en el teléfono
1. Publica todos los archivos de la carpeta (incluyendo assets) en un alojamiento HTTPS gratuito como GitHub Pages. No subas tus canciones ni películas al repositorio: solo el código y sus recursos gráficos.
2. Abre la URL en Chrome de Android. Espera a que la cabecera indique «Disponible offline».
3. En el menú del navegador elige Instalar aplicación o Añadir a pantalla de inicio. En iOS, usa Safari > Compartir > Añadir a pantalla de inicio.
4. Importa tus archivos desde el teléfono. Abre la aplicación en modo avión para comprobar que funciona.

No abras index.html con doble clic si quieres probar instalación y service worker. HTTP en una IP de red local no es suficiente para el modo PWA seguro.

## Archivos
- index.html: estructura y símbolos SVG.
- styles.css: estilos, adaptación móvil, animaciones.
- app.js: lógica de interfaz, reproducción, filtros, edición, listas, importación y configuración.
- db.js: IndexedDB local, guarda metadatos y archivos Blob en almacenes separados.
- manifest.webmanifest: instalación, nombre e iconos.
- sw.js: caché offline del código; cambia la versión de CACHE al publicar actualizaciones.
- assets/: ilustraciones SVG e iconos PNG locales.

## Notas
- Los archivos importados se copian al almacenamiento del navegador y pueden ocupar espacio adicional. No se alteran los originales; eliminar una copia solo afecta a MediaCenter.
- El navegador puede imponer cuotas o eliminar datos, especialmente si no se concede almacenamiento persistente. Borrar datos del sitio elimina la biblioteca. Conserva los originales.
- La compatibilidad de formatos depende del navegador y de sus códecs. MP3 y MP4 con H.264/AAC suelen tener buena compatibilidad; MKV, AVI, HEVC, etc. pueden fallar. No hay conversor integrado.
- Se utiliza el nombre del archivo para inferir título y artista (Artista - Título); no se extraen las etiquetas ID3. Puedes editar los datos y elegir una portada. Los videos intentan generar una miniatura automática.
- La reproducción de música en segundo plano y en la pantalla de bloqueo depende del sistema operativo. Los videos se pausan al cerrar el reproductor y conservan su progreso periódicamente.
- Las playlists se guardan en localStorage. No hay sincronización entre dispositivos ni servidor multimedia.
- No contiene canciones ni películas de ejemplo; los gráficos de portada son ilustraciones originales incluidas en el proyecto.

## Cambios en 2.0
- Reproductores visualmente independientes: música con cola, progreso y volumen; cine con controles sobre la imagen, saltos de 10 s, velocidad y pantalla completa.
- El minirreproductor permite buscar en la línea temporal y silenciar. Los volúmenes de música y cine se guardan por separado. Solo se reproduce un archivo a la vez.
- En ciertos dispositivos (especialmente iOS), el sistema controla el volumen físico y puede ignorar el ajuste de volumen desde JavaScript; usa los botones de volumen del dispositivo.
- Para actualizar una instalación anterior, publica los archivos sobre la misma dirección y abre o recarga la PWA con internet. Se conserva IndexedDB si se mantiene el mismo origen. No borres los datos del sitio.

## Versión 5.0 — TMDB

1. Ejecuta la app con Live Server o en HTTPS, como antes.
2. En Configuración → Configurar TMDB, pega el token de acceso de lectura (el largo), no la clave corta. Pulsa Probar y guardar. Se recomienda regenerar cualquier credencial que se haya compartido.
3. En Cine, importa tus archivos y pulsa Identificar archivos. Elige un archivo; se propone una búsqueda a partir de su nombre. Confirma el resultado correcto (película o serie). También puedes buscar desde el menú de tres puntos de un video.
4. La ficha, portada y fondo se guardan en IndexedDB como datos locales. Desde el menú del video puedes abrir la ficha sin conexión. No se envían los videos, solo la consulta del título a TMDB. Los episodios se asocian a la ficha general de la serie.
5. La caché de metadatos se considera válida durante 180 días como límite conservador; al iniciar después de caducar se elimina. Puedes actualizarla antes desde la ficha. Revisa las condiciones vigentes de TMDB para tu uso. Los archivos multimedia nunca se eliminan por esta caducidad.
6. El token se guarda en localStorage del navegador, no en el ZIP. No es una bóveda segura: evita dispositivos compartidos; si publicas la app, no incluyas el token en el código.

Atribución: This product uses the TMDB API but is not endorsed or certified by TMDB. https://www.themoviedb.org. Antes de distribuir públicamente, incorpora uno de los logotipos oficiales aprobados según https://developer.themoviedb.org/docs/faq; el entorno de creación no permitió descargar el recurso oficial.

Se verificó sintaxis y se probó el módulo de API con respuestas simuladas; conexión real, instalación y almacenamiento offline en el teléfono requieren prueba en el navegador del usuario.

## Versión 6.0 — almacenamiento híbrido

Actualiza los archivos de la versión anterior en la **misma ubicación web (origen: protocolo, host y puerto)**. Conserva el mismo perfil del navegador, no borres los datos del sitio y mantén la ruta de instalación. La base IndexedDB, los identificadores, las claves de localStorage y las copias existentes no cambian. Guarda un respaldo de los originales.

- Agregar archivos → Vincular originales: guarda metadatos y, cuando el navegador lo admite, un identificador de acceso de solo lectura al original. No almacena el archivo multimedia en IndexedDB. Si el navegador no conserva permisos, vuelve a seleccionar el original. El modo alternativo conserva el acceso solo durante la sesión.
- Agregar archivos → Importar copia local: funciona como en v5.
- Las fichas de TMDB, favoritos, progreso y playlists se conservan en los dos modos. Los archivos ya importados no se convierten automáticamente.
- En Configuración se muestran las copias multimedia y el tamaño de los archivos vinculados por separado. La cuota estimada depende del navegador.
- Si el archivo está en una ubicación en nube no disponible offline, no se podrá reproducir sin conexión. Mantén los originales descargados en el dispositivo.

## Versión 7.0 — Series
Cine > Series: los episodios se agrupan por serie, con temporadas y números detectados por nombres como `Serie S01E02.mp4`, `Serie 1x02.mp4` o `Serie Temporada 1 Episodio 2.mp4`. Usa el menú de un video > Organizar como episodio para corregirlos manualmente. Identifica una serie en TMDB y confirma si quieres aplicar la ficha a los otros episodios locales del mismo nombre; se consultan los títulos de la temporada cuando están disponibles. No se descargan episodios de internet. Las fichas existentes y los archivos conservan sus IDs; la base de datos y el token mantienen las mismas claves. Mantén el mismo origen (URL, puerto y navegador) al actualizar. No borres datos del sitio.

## Versión 8.0: importar series por carpeta
En Cine > Agregar > Series, elige Vincular carpeta o Copiar carpeta. Selecciona la carpeta principal, cuyo nombre identifica la serie. Las subcarpetas `1`, `2`, `Temporada 1`, `Season 01`, `S01` y `Especiales` se reconocen como temporadas. Se usan los números explícitos de episodio cuando existen; si no, el orden natural de los nombres. Revisa los números antes de identificar con TMDB. No se importa video fuera de una carpeta de temporada. Vincular usa el selector avanzado si está disponible; con el selector básico el acceso original solo está garantizado durante la sesión. Si el dispositivo no admite seleccionar carpetas, usa la importación por archivos. La base de datos conserva su nombre y versión. Actualiza en la misma URL y puerto.

## Versión 9.0 — reconocimiento automático TMDB
Al importar o vincular una carpeta de serie, MediaCenter usa el nombre de la carpeta principal y los números de sus temporadas y episodios. Con token configurado e internet, consulta TMDB al terminar de guardar los archivos. Solo aplica coincidencias exactas únicas entre los resultados devueltos (título original o traducido; año opcional). Si hay dudas, usa Identificar archivos para escoger manualmente. Si no hay conexión o falta el token, se conserva la tarea pendiente y se intenta al volver a conectarse o abrir la app. Las fichas ya válidas no se sustituyen automáticamente. En Cine > Identificar archivos > Identificar series automáticamente puedes intentar reconocer las series anteriores. No se suben los videos ni se cambian las rutas o modos de almacenamiento. El token y la base de datos conservan las claves previas.

## Versión 10.0 — Reconocimiento automático de películas

- Selecciona Cine → Agregar contenido → Películas, y vincula o importa archivos. Si TMDB está configurado y hay conexión, se buscan automáticamente por título y año, si está en el nombre. Ejemplo: `Interstellar.2014.1080p.mp4`.
- Las coincidencias exactas únicas se aplican automáticamente; si hay dudas, usa Identificar archivos y selecciona la ficha manualmente. Los videos personales no se identifican automáticamente.
- Las películas sin conexión quedan pendientes y se reintentan al abrir la app, recuperar conexión o guardar el token. Para películas antiguas sin ficha, usa Cine → Identificar archivos → Identificar películas y series automáticamente.
- No cambia la base de datos, ni se vuelven a copiar los archivos. Mantén el mismo origen (dirección y puerto). Los carteles y datos descargados quedan almacenados localmente según la política de caché ya implementada.
