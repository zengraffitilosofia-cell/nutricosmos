'use strict';

(function () {
  var CLAVE_COOKIES = 'nutricosmos_cookies';
  var MAX_MESES = 24;
  var GTM_ID = 'GTM-XXXXXXX';

  function consentimientoGuardado() {
    try {
      var raw = localStorage.getItem(CLAVE_COOKIES);
      if (!raw) return null;
      var datos = JSON.parse(raw);
      var fecha = new Date(datos.fecha);
      var limite = new Date();
      limite.setMonth(limite.getMonth() - MAX_MESES);
      if (fecha < limite) {
        localStorage.removeItem(CLAVE_COOKIES);
        return null;
      }
      return datos.acepta;
    } catch (e) {
      return null;
    }
  }

  function guardarConsentimiento(acepta) {
    try {
      localStorage.setItem(CLAVE_COOKIES, JSON.stringify({
        acepta: acepta,
        fecha: new Date().toISOString()
      }));
    } catch (e) {
      // localStorage no disponible: no pasa nada
    }
  }

  function borrarConsentimiento() {
    try {
      localStorage.removeItem(CLAVE_COOKIES);
    } catch (e) {
      // sin localStorage
    }
  }

  // Consent Mode v2: valores por defecto (todo denegado)
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });

  function cargarGTM() {
    if (document.getElementById('gtm-script')) return;
    var s = document.createElement('script');
    s.id = 'gtm-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  }

  function aceptarCookies() {
    gtag('consent', 'update', {
      analytics_storage: 'granted'
    });
    guardarConsentimiento(true);
    cargarGTM();
    cerrarBanner();
  }

  function rechazarCookies() {
    guardarConsentimiento(false);
    cerrarBanner();
  }

  function cerrarBanner() {
    var banner = document.getElementById('banner-cookies');
    if (banner) banner.hidden = true;
  }

  function mostrarBanner() {
    var banner = document.getElementById('banner-cookies');
    if (banner) banner.hidden = false;
  }

  function reconfigurarCookies() {
    borrarConsentimiento();
    borrarCookiesAnalytics();
    gtag('consent', 'update', {
      analytics_storage: 'denied'
    });
    mostrarBanner();
  }

  function borrarCookiesAnalytics() {
    var cookies = document.cookie.split(';');
    for (var i = 0; i < cookies.length; i++) {
      var nombre = cookies[i].split('=')[0].trim();
      if (nombre.indexOf('_ga') === 0 || nombre.indexOf('_gid') === 0) {
        document.cookie = nombre + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      }
    }
  }

  // Eventos al dataLayer (nunca datos del test)
  function evento(nombre, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: nombre }, params || {}));
  }

  // Inicialización
  function init() {
    var previo = consentimientoGuardado();

    if (previo === true) {
      gtag('consent', 'update', { analytics_storage: 'granted' });
      cargarGTM();
    } else if (previo === null) {
      mostrarBanner();
    }
    // Si previo === false, no hacemos nada (banner cerrado, sin GTM)

    // Botones del banner
    var btnAceptar = document.getElementById('cookies-aceptar');
    var btnRechazar = document.getElementById('cookies-rechazar');
    if (btnAceptar) btnAceptar.addEventListener('click', aceptarCookies);
    if (btnRechazar) btnRechazar.addEventListener('click', rechazarCookies);

    // Enlace de reconfigurar
    var enlaces = document.querySelectorAll('[data-cookies="reconfigurar"]');
    for (var i = 0; i < enlaces.length; i++) {
      enlaces[i].addEventListener('click', function (e) {
        e.preventDefault();
        reconfigurarCookies();
      });
    }
  }

  // Exponer evento para app.js
  window.medicionEvento = evento;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
