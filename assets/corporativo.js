/* Formulario «Hablemos de una colaboración» (corporativo.html, 1 ene 2027).
   No guarda ni envía datos desde la web: arma un mensaje listo y lo abre en WhatsApp
   o en el programa de correo de la persona, dirigido a info@cuidamostuherida.com. Lo atiende CTH.
   Sin datos de salud: solo la organización y la persona de contacto. */
(function () {
  'use strict';

  var WA = 'https://wa.me/584166181760?text=';
  var CORREO = 'info@cuidamostuherida.com';
  var CODIGO = 'WEB-CORPORATIVO';

  var form = document.getElementById('form-corporativo');
  if (!form) return;
  var porCorreo = document.getElementById('corp-correo');

  function dato(campo) {
    return form.elements[campo].value.trim().replace(/\s+/g, ' ');
  }

  function mensaje() {
    return 'Hola, soy ' + dato('contacto') + '. Quiero conversar sobre una colaboración con CTH.' +
      '\nOrganización: ' + dato('organizacion') +
      '\nTipo: ' + dato('tipo') +
      '\nTeléfono: ' + dato('telefono') +
      '\nCorreo: ' + dato('correo');
  }

  function abrirCorreo() {
    window.location.href = 'mailto:' + CORREO +
      '?subject=' + encodeURIComponent('Solicitud de colaboración (' + CODIGO + ')') +
      '&body=' + encodeURIComponent(mensaje().replace(/\n/g, '\r\n'));
  }

  function abrirWhatsApp() {
    var url = WA + encodeURIComponent(mensaje() + '\n(' + CODIGO + ')');
    // Con «noopener», window.open siempre devuelve null: se abre sin él y se corta el vínculo después.
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (err) { /* nada */ } }
    else window.location.href = url;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    abrirWhatsApp();
  });
  porCorreo.addEventListener('click', function () {
    if (form.reportValidity()) abrirCorreo();
  });
})();
