/* Sección Aprende: tarjetas de los Shorts de YouTube de CTH.
   Los datos vienen de assets/shorts.js, que se actualiza solo cada hora
   (.github/workflows/shorts-youtube.yml). Este archivo no se toca al publicar un Short.
   Cada tarjeta abre el Short en YouTube, en otra pestaña: la página no carga el reproductor. */
(function () {
  var datos = window.CTH_SHORTS;
  var caja = document.querySelector('[data-shorts]');
  var lista = document.querySelector('[data-shorts-lista]');
  if (!caja || !lista || !datos || !datos.videos || !datos.videos.length) return;

  datos.videos.forEach(function (v) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.className = 'short-card';
    a.href = 'https://www.youtube.com/shorts/' + encodeURIComponent(v.id);
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', v.titulo + ' (video en YouTube, se abre en otra pestaña)');

    var marco = document.createElement('span');
    marco.className = 'short-img';
    var img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 270;
    img.height = 480;
    img.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/oardefault.jpg';
    // Si YouTube no tiene la portada vertical, devuelve una imagen de 120 px: se usa la horizontal, recortada.
    img.addEventListener('load', function () {
      if (img.naturalWidth < 200 && img.src.indexOf('hqdefault') === -1) {
        img.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg';
      }
    });
    var play = document.createElement('span');
    play.className = 'short-play';
    play.setAttribute('aria-hidden', 'true');
    marco.appendChild(img);
    marco.appendChild(play);

    var titulo = document.createElement('span');
    titulo.className = 'short-titulo';
    titulo.textContent = v.titulo;

    a.appendChild(marco);
    a.appendChild(titulo);
    li.appendChild(a);
    lista.appendChild(li);
  });
  caja.hidden = false;
})();
