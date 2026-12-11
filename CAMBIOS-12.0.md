# MediaCenter 12.0

- Navegación superior de escritorio con Música, Cine, Películas, Series, Biblioteca, búsqueda, ajustes e importación. Navegación inferior móvil conservada.
- Barra superior separada del destacado; tipografía sans serif del sistema, nuevo icono y logo M, fondos oscuros y botones más simples.
- Cine agrupado en películas, series y videos; acceso a episodios desde el destacado. Detalle de serie con selector de temporada, miniaturas, progreso y continuación de reproducción.
- Cursor y controles de video se ocultan tras 2,5 segundos sin actividad al reproducir; aparecen al mover el puntero o pausar. Controles accesibles mediante teclado.
- TMDB identifica automáticamente nuevas importaciones y archivos de video sin ficha al arrancar o reconectar, con token configurado. Solo acepta coincidencias únicas de título/año; revisar casos ambiguos desde Configuración. Conserva fichas anteriores offline, y descarga miniaturas de episodio para nuevas identificaciones cuando estén disponibles. No sube los videos.
- Conserva IndexedDB, nombres de claves y estructura de almacenamiento. Mantén el mismo origen (dominio/puerto) para conservar los datos. No borres almacenamiento ni desinstales la PWA antes de verificar la actualización.
- Service worker v12.0 para renovar archivos de interfaz. Si ves la anterior, cierra las pestañas y vuelve a abrir/recargar con conexión.

## Verificación
Sintaxis de todos los scripts comprobada con Node. Pruebas de coincidencia TMDB simulada, interpretación de nombres y organización de temporadas aprobadas. El entorno impide abrir páginas locales en Chromium, por lo que la ejecución visual y la reproducción real no se verificaron; tampoco se probó TMDB con un token real. Las imágenes conceptuales de la conversación no están incrustadas como interfaz ni datos de ejemplo.
