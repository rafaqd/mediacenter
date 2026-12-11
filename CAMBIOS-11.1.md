# MediaCenter 11.1 · Negro puro, más movimiento, menos ruido

- Fondo, barra lateral, reproductores y tarjetas en negro puro (#000); el color de acento (ámbar en Música, coral en Cine) destaca más.
- El destacado ocupa todo el ancho, empieza bajo la barra superior y se funde con el fondo negro. Rota solo cada 9 s (se pausa con el cursor encima, con ventanas abiertas o si activas "reducir movimiento").
- Movimiento: zoom lento en la imagen del destacado, entrada escalonada del texto y de los pósters, brillo suave en el botón Reproducir.
- Se quitó lo repetido: migas de pan, indicador "Local", nota "Tu espacio personal", título de página, enlace "Ver en progreso/historial", texto del aviso de TMDB (queda solo el botón Identificar archivos) y la sección "Agregar contenido" de Cine (usa el botón + de arriba).
- No se tocó la lógica de datos. Archivos nuevos/cambiados: theme.css (bloque 11.1 al final), motion.js, index.html, sw.js, manifest, versión en Configuración.
- Para volver a 11.0: borra el bloque "/* 11.1" de theme.css y quita motion.js de index.html.
