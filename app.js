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
  var pantallaActual = null;
  var pantallaAnteriorLegal = null;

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
    pintarTextosFijos();
    pintarP0();
    configurarEventos();
    irA('p0');
  }

  // --- Navegación ---

  function mostrarPantalla(id) {
    var secciones = document.querySelectorAll('#app > .pantalla');
    for (var i = 0; i < secciones.length; i++) {
      secciones[i].hidden = true;
    }
    var el = document.getElementById('pantalla-' + id);
    el.hidden = false;
    pantallaActual = id;
    window.scrollTo(0, 0);
    var titulo = el.querySelector('[tabindex="-1"]');
    if (titulo) titulo.focus();
  }

  function irA(id) {
    estado.historial.push(id);
    mostrarPantalla(id);
  }

  function atras() {
    if (estado.historial.length > 1) {
      estado.historial.pop();
      mostrarPantalla(estado.historial[estado.historial.length - 1]);
    }
  }

  function empezarDeNuevo() {
    var contenedores = [
      'grupo-tipo', 'preguntas-autotest', 'preguntas-seguridad',
      'preguntas-habitos', 'contenido-resultado'
    ];
    for (var i = 0; i < contenedores.length; i++) {
      var el = document.getElementById(contenedores[i]);
      if (el) el.textContent = '';
    }
    estado = crearEstado();
    irA('p0');
  }

  function irALegal() {
    pantallaAnteriorLegal = pantallaActual;
    mostrarPantalla('legal');
  }

  function volverDeLegal() {
    if (pantallaAnteriorLegal) {
      mostrarPantalla(pantallaAnteriorLegal);
      pantallaAnteriorLegal = null;
    }
  }

  // --- Eventos ---

  function configurarEventos() {
    document.getElementById('btn-empezar').addEventListener('click', function () {
      pintarP1();
      irA('p1');
    });

    document.getElementById('btn-atras-p1').addEventListener('click', atras);
    document.getElementById('btn-atras-p1a').addEventListener('click', atras);
    document.getElementById('btn-atras-p2').addEventListener('click', atras);
    document.getElementById('btn-atras-p3').addEventListener('click', atras);
    document.getElementById('btn-atras-p4').addEventListener('click', atras);

    document.getElementById('btn-reiniciar-px').addEventListener('click', empezarDeNuevo);
    document.getElementById('btn-reiniciar-p5').addEventListener('click', empezarDeNuevo);

    document.getElementById('enlace-aviso-legal').addEventListener('click', irALegal);
    document.getElementById('btn-volver-legal').addEventListener('click', volverDeLegal);

    document.getElementById('grupo-tipo').addEventListener('change', function () {
      document.getElementById('btn-continuar-p1').disabled =
        !document.querySelector('#grupo-tipo input:checked');
    });

    document.getElementById('btn-no-lo-se').addEventListener('click', function () {
      estado.origen = 'autotest';
      irA('p1a');
    });

    document.getElementById('btn-continuar-p1').addEventListener('click', function () {
      var sel = document.querySelector('#grupo-tipo input:checked');
      if (!sel) return;
      estado.tipo = sel.value;
      estado.sensible = document.getElementById('cb-sensible').checked;
      estado.origen = 'directo';
      irA('p2');
    });
  }

  // --- Pintado ---

  function pintarTextosFijos() {
    var btnsAtras = document.querySelectorAll('.btn-atras');
    for (var i = 0; i < btnsAtras.length; i++) {
      btnsAtras[i].textContent = D.textos_ui.atras;
    }
    document.getElementById('enlace-aviso-legal').textContent = D.textos_ui.aviso_legal;
    document.getElementById('btn-reiniciar-px').textContent = D.textos_ui.empezar_de_nuevo;
    document.getElementById('btn-reiniciar-p5').textContent = D.textos_ui.empezar_de_nuevo;
  }

  function pintarP0() {
    ponerAviso(document.getElementById('aviso-inicio'), D.avisos['AV-INICIO'].texto);
    document.getElementById('btn-empezar').textContent = D.textos_ui.empezar;
  }

  function pintarP1() {
    document.getElementById('titulo-p1').textContent = D.textos_ui.titulo_p1;
    document.getElementById('legend-tipo').textContent = D.textos_ui.titulo_p1;

    var grupo = document.getElementById('grupo-tipo');
    if (grupo.children.length === 0) {
      for (var i = 0; i < D.tipos.length; i++) {
        var t = D.tipos[i];
        var label = document.createElement('label');
        label.className = 'opcion-radio';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'tipo';
        input.value = t.clave;
        var span = document.createElement('span');
        span.textContent = t.nombre;
        label.appendChild(input);
        label.appendChild(span);
        grupo.appendChild(label);
      }
    }

    if (estado.tipo) {
      var prev = grupo.querySelector('input[value="' + estado.tipo + '"]');
      if (prev) prev.checked = true;
    }
    document.getElementById('cb-sensible').checked = estado.sensible;

    document.getElementById('label-sensible').textContent = D.textos_ui.sensible_casilla;
    document.getElementById('btn-no-lo-se').textContent = D.textos_ui.no_lo_se;
    document.getElementById('btn-continuar-p1').textContent = D.textos_ui.continuar;
    document.getElementById('btn-continuar-p1').disabled = !estado.tipo;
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
