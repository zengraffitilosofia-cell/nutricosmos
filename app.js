// --- FUNCIONES PURAS ---

function calcularTipo(respuestas, datosAutotest) {
  // Bloque 4
  return null;
}

function calcularResultado(estado, datos) {
  // Bloque 7
  return null;
}

// --- FIN FUNCIONES PURAS ---

(function () {
  'use strict';

  var D;
  var estado;

  function crearEstado() {
    return {
      tipo: null,
      sensible: false,
      sensibleSugerida: false,
      granos: false,
      origen: null,
      autotest: {},
      seguridad: {},
      habitos: {},
      historial: []
    };
  }

  // --- Inicio ---

  function iniciar() {
    fetch('datos.json')
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (d) {
        D = d;
        estado = crearEstado();
        arrancar();
      })
      .catch(function () {
        document.getElementById('error-carga').hidden = false;
      });
  }

  function arrancar() {
    document.getElementById('app').hidden = false;
    document.getElementById('pie').hidden = false;
    pintarP0();
  }

  // --- P0 ---

  function pintarP0() {
    ponerAviso(document.getElementById('aviso-inicio'), D.avisos['AV-INICIO'].texto);
    document.getElementById('btn-empezar').textContent = D.textos_ui.empezar;
    document.getElementById('enlace-aviso-legal').textContent = D.textos_ui.aviso_legal;
  }

  // --- Utilidades ---

  function ponerAviso(el, texto, tipo) {
    el.textContent = '';
    var icono = document.createElement('span');
    icono.className = 'aviso-icono';
    icono.setAttribute('aria-hidden', 'true');
    icono.textContent = tipo === 'bloqueo' ? '\u26D4' : '\u2139';
    var p = document.createElement('p');
    p.textContent = texto;
    el.appendChild(icono);
    el.appendChild(p);
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
