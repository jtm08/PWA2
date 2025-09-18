/*
 * sw.js
 *
 * Service Worker para la práctica.  Se escucha el evento «fetch» y se
 * interceptan las peticiones de imágenes con extensiones .jpg y .png para
 * devolver imágenes predefinidas.  Esto ilustra cómo un SW puede controlar
 * las respuestas de red y proporcionar contenido alternativo incluso sin
 * conexión.
 */

self.addEventListener('fetch', function (evento) {
  // Muestra por consola la URL solicitada.  Útil para depuración.
  console.log('Interceptando solicitud:', evento.request.url);

  // Si la solicitud termina en .jpg devolvemos siempre unicorn.jpg
  if (/\.jpg$/i.test(evento.request.url)) {
    evento.respondWith(fetch('unicorn.jpg'));
    return;
  }

  // Si la solicitud termina en .png devolvemos utp.png
  if (/\.png$/i.test(evento.request.url)) {
    evento.respondWith(fetch('utp.png'));
    return;
  }
  // Para el resto de recursos dejamos pasar la petición al servidor
});