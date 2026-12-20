// --- FUNCIONES PURAS ---

function calcularTipo(respuestas, datosAutotest) {
  var calc = datosAutotest.calculo;
  var preguntas = datosAutotest.preguntas;
  var puntos = { seca: 0, grasa: 0, mixta: 0 };
  var sensible = false;
  var sensibleSugerida = false;
  var granos = false;

  for (var i = 0; i < preguntas.length; i++) {
    var p = preguntas[i];
    var respId = respuestas[p.id];
    if (!respId) continue;
    var resp = null;
    for (var j = 0; j < p.respuestas.length; j++) {
      if (p.respuestas[j].id === respId) { resp = p.respuestas[j]; break; }
    }
    if (!resp) continue;
    if (calc.preguntas_que_suman.indexOf(p.id) !== -1 && resp.suma) {
      for (var clave in resp.suma) {
        puntos[clave] = (puntos[clave] || 0) + resp.suma[clave];
      }
    }
    if (resp.marca === 'sensible') sensible = true;
    if (resp.marca === 'sensible_sugerida') sensibleSugerida = true;
    if (resp.marca === 'granos') granos = true;
  }

  var total = puntos.seca + puntos.grasa + puntos.mixta;
  var max = Math.max(puntos.seca, puntos.grasa, puntos.mixta);
  var ganadores = [];
  if (puntos.seca === max) ganadores.push('seca');
  if (puntos.grasa === max) ganadores.push('grasa');
  if (puntos.mixta === max) ganadores.push('mixta');

  var tipo = null;
  var tiposPosibles = null;
  var necesitaEleccion = false;

  if (total < calc.minimo_puntos_total) {
    necesitaEleccion = true;
    tiposPosibles = ['seca', 'grasa', 'mixta'];
  } else if (ganadores.length === 1) {
    tipo = ganadores[0];
  } else if (ganadores.length === 2) {
    if (ganadores.indexOf('seca') !== -1 && ganadores.indexOf('grasa') !== -1) {
      tipo = 'mixta';
    } else {
      necesitaEleccion = true;
      tiposPosibles = ganadores;
    }
  } else {
    necesitaEleccion = true;
    tiposPosibles = ['seca', 'grasa', 'mixta'];
  }

  return {
    tipo: tipo,
    tiposPosibles: tiposPosibles,
    necesitaEleccion: necesitaEleccion,
    sensible: sensible,
    sensibleSugerida: sensibleSugerida,
    granos: granos,
    puntos: puntos
  };
}

function calcularResultado(estado, datos) {
  var habitos = datos.habitos;
  var niv = datos.nivel;
  var puntosPreguntas = {};
  var total = 0;
  var areasPuntos = {};

  for (var i = 0; i < habitos.length; i++) {
    var q = habitos[i];
    var idx = estado.habitos[q.id];
    var pts = (idx != null) ? q.respuestas[idx].puntos : 0;
    puntosPreguntas[q.id] = pts;
    total += pts;
    if (!areasPuntos[q.area]) areasPuntos[q.area] = 0;
    areasPuntos[q.area] += pts;
  }

  var nivelId = null;
  var nivelNombre = null;
  for (var j = 0; j < niv.cortes.length; j++) {
    var c = niv.cortes[j];
    if (total >= c.desde && total <= c.hasta) {
      nivelId = c.id;
      nivelNombre = c.nombre;
      break;
    }
  }

  var regla = niv.regla_minimo_n2;
  for (var k = 0; k < regla.condiciones.length; k++) {
    var cond = regla.condiciones[k];
    if (puntosPreguntas[cond.pregunta] >= cond.puntos && nivelId === 'N-1') {
      nivelId = 'N-2';
      for (var r = 0; r < niv.cortes.length; r++) {
        if (niv.cortes[r].id === 'N-2') { nivelNombre = niv.cortes[r].nombre; break; }
      }
      break;
    }
  }

  var envArea = niv.envejecimiento.area;
  var envTotal = areasPuntos[envArea] || 0;
  var envNombre = null;
  for (var l = 0; l < niv.envejecimiento.cortes.length; l++) {
    var ec = niv.envejecimiento.cortes[l];
    if (envTotal >= ec.desde && envTotal <= ec.hasta) {
      envNombre = ec.nombre;
      break;
    }
  }

  var areas = {};
  for (var areaKey in niv.areas) {
    areas[areaKey] = {
      nombre: niv.areas[areaKey].nombre,
      puntos: areasPuntos[areaKey] || 0,
      maximo: niv.areas[areaKey].maximo
    };
  }

  var prioConf = niv.prioridades;
  var candidatos = [];
  for (var m = 0; m < habitos.length; m++) {
    var qm = habitos[m];
    var ptm = puntosPreguntas[qm.id];
    if (prioConf.excluir_cero_puntos && ptm === 0) continue;
    candidatos.push({ id: qm.id, area: qm.area, puntos: ptm, indice: m });
  }
  var ordenAreas = prioConf.orden_areas_en_empate;
  candidatos.sort(function (a, b) {
    if (b.puntos !== a.puntos) return b.puntos - a.puntos;
    var aA = ordenAreas.indexOf(a.area);
    var aB = ordenAreas.indexOf(b.area);
    if (aA !== aB) return aA - aB;
    return a.indice - b.indice;
  });
  var prioridades = [];
  for (var n = 0; n < Math.min(prioConf.cuantas, candidatos.length); n++) {
    prioridades.push(candidatos[n].id);
  }

  return {
    total: total,
    nivel: { id: nivelId, nombre: nivelNombre },
    envejecimiento: { total: envTotal, nombre: envNombre },
    areas: areas,
    prioridades: prioridades,
    puntosPreguntas: puntosPreguntas
  };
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
      tiposPosibles: null,
      sensible: false,
      sensibleSugerida: false,
      granos: false,
      origen: null,
      avisos: [],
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
    pintarLegal();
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

  function limpiarContenedor(el) {
    if (!el) return;
    if (el.tagName === 'FIELDSET') {
      var legend = el.querySelector('legend');
      el.textContent = '';
      if (legend) el.appendChild(legend);
    } else {
      el.textContent = '';
    }
  }

  function empezarDeNuevo() {
    var contenedores = [
      'grupo-tipo', 'grupo-elegir-tipo',
      'preguntas-autotest', 'preguntas-seguridad',
      'preguntas-habitos', 'contenido-resultado'
    ];
    for (var i = 0; i < contenedores.length; i++) {
      limpiarContenedor(document.getElementById(contenedores[i]));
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

    // P1: tipo
    document.getElementById('grupo-tipo').addEventListener('change', function () {
      document.getElementById('btn-continuar-p1').disabled =
        !document.querySelector('#grupo-tipo input:checked');
    });

    document.getElementById('btn-no-lo-se').addEventListener('click', function () {
      estado.origen = 'autotest';
      pintarAutotest();
      irA('p1a');
    });

    document.getElementById('btn-continuar-p1').addEventListener('click', function () {
      var sel = document.querySelector('#grupo-tipo input:checked');
      if (!sel) return;
      estado.tipo = sel.value;
      estado.sensible = document.getElementById('cb-sensible').checked;
      estado.sensibleSugerida = false;
      estado.granos = false;
      estado.origen = 'directo';
      pintarP2();
      irA('p2');
    });

    // P1a: autotest
    document.getElementById('preguntas-autotest').addEventListener('change', function (e) {
      if (e.target.type === 'radio') {
        estado.autotest[e.target.name] = e.target.value;
        document.getElementById('btn-continuar-p1a').disabled =
          Object.keys(estado.autotest).length < D.autotest.preguntas.length;
      }
    });

    document.getElementById('btn-continuar-p1a').addEventListener('click', function () {
      var res = calcularTipo(estado.autotest, D.autotest);
      estado.sensible = res.sensible;
      estado.sensibleSugerida = res.sensibleSugerida;
      estado.granos = res.granos;
      if (res.necesitaEleccion) {
        estado.tipo = null;
        estado.tiposPosibles = res.tiposPosibles;
      } else {
        estado.tipo = res.tipo;
        estado.tiposPosibles = null;
      }
      pintarP2();
      irA('p2');
    });

    // P2: confirmación tipo
    document.getElementById('btn-continuar-p2').addEventListener('click', function () {
      pintarP3();
      irA('p3');
    });

    document.getElementById('btn-continuar-p2-directo').addEventListener('click', function () {
      pintarP3();
      irA('p3');
    });

    document.getElementById('btn-cambiar-tipo').addEventListener('click', function () {
      estado.origen = 'directo';
      while (estado.historial.length > 0 &&
             estado.historial[estado.historial.length - 1] !== 'p1') {
        estado.historial.pop();
      }
      if (estado.historial.length === 0 ||
          estado.historial[estado.historial.length - 1] !== 'p1') {
        estado.historial.push('p1');
      }
      pintarP1();
      mostrarPantalla('p1');
    });

    document.getElementById('grupo-elegir-tipo').addEventListener('change', function () {
      var sel = document.querySelector('#grupo-elegir-tipo input:checked');
      document.getElementById('btn-confirmar-elegido').disabled = !sel;
      if (sel) {
        estado.tipo = sel.value;
        mostrarInfoTipo(sel.value);
      }
    });

    document.getElementById('btn-confirmar-elegido').addEventListener('click', function () {
      if (!estado.tipo) return;
      pintarP3();
      irA('p3');
    });

    // P3: seguridad
    document.getElementById('preguntas-seguridad').addEventListener('change', function (e) {
      var input = e.target;
      if (input.type !== 'radio' && input.type !== 'checkbox') return;
      var qId = input.name;
      if (input.type === 'radio') {
        estado.seguridad[qId] = input.value;
      } else {
        if (input.dataset.excluyente === 'true' && input.checked) {
          var hermanos = document.querySelectorAll(
            'input[name="' + qId + '"]:not([data-excluyente])');
          for (var i = 0; i < hermanos.length; i++) hermanos[i].checked = false;
        } else if (input.dataset.excluyente !== 'true' && input.checked) {
          var excl = document.querySelector(
            'input[name="' + qId + '"][data-excluyente]');
          if (excl) excl.checked = false;
        }
        var checked = document.querySelectorAll('input[name="' + qId + '"]:checked');
        var arr = [];
        for (var j = 0; j < checked.length; j++) arr.push(checked[j].value);
        estado.seguridad[qId] = arr;
      }
      comprobarP3Completo();
    });

    document.getElementById('btn-continuar-p3').addEventListener('click', function () {
      recogerAvisosSeguridad();
      if (estado.seguridad['Q-S3'] === 'si') {
        pintarPX();
        irA('px');
        return;
      }
      pintarP4();
      irA('p4');
    });

    // P4: hábitos
    document.getElementById('preguntas-habitos').addEventListener('change', function (e) {
      if (e.target.type === 'radio') {
        estado.habitos[e.target.name] = Number(e.target.value);
        comprobarP4Completo();
      }
    });

    document.getElementById('btn-ver-resultado').addEventListener('click', function () {
      pintarP5();
      irA('p5');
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
    if (!grupo.querySelector('input')) {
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

  function pintarAutotest() {
    document.getElementById('titulo-p1a').textContent = D.textos_ui.titulo_p1;
    document.getElementById('instrucciones-autotest').textContent = D.autotest.instrucciones;

    var contenedor = document.getElementById('preguntas-autotest');
    if (contenedor.children.length > 0) return;

    var preguntas = D.autotest.preguntas;
    for (var i = 0; i < preguntas.length; i++) {
      var p = preguntas[i];
      var fieldset = document.createElement('fieldset');
      var legend = document.createElement('legend');
      legend.textContent = p.texto;
      fieldset.appendChild(legend);
      for (var j = 0; j < p.respuestas.length; j++) {
        var r = p.respuestas[j];
        var label = document.createElement('label');
        label.className = 'opcion-radio';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = p.id;
        input.value = r.id;
        if (estado.autotest[p.id] === r.id) input.checked = true;
        var span = document.createElement('span');
        span.textContent = r.texto;
        label.appendChild(input);
        label.appendChild(span);
        fieldset.appendChild(label);
      }
      contenedor.appendChild(fieldset);
    }

    document.getElementById('btn-continuar-p1a').textContent = D.textos_ui.continuar;
    document.getElementById('btn-continuar-p1a').disabled =
      Object.keys(estado.autotest).length < preguntas.length;
  }

  function pintarP2() {
    document.getElementById('titulo-p2').textContent = D.textos_ui.titulo_p2;
    document.getElementById('bloque-estimacion').hidden = true;
    document.getElementById('bloque-elegir-tipo').hidden = true;
    document.getElementById('btn-continuar-p2-directo').hidden = true;
    document.getElementById('info-sensible').hidden = true;
    document.getElementById('info-sensible-sugerida').hidden = true;

    if (estado.tipo) mostrarInfoTipo(estado.tipo);

    if (estado.sensible) {
      document.getElementById('info-sensible').hidden = false;
      document.getElementById('info-sensible-titulo').textContent = D.sensible.nombre;
      document.getElementById('info-sensible-desc').textContent = D.sensible.descripcion;
    }

    if (estado.sensibleSugerida && !estado.sensible) {
      document.getElementById('info-sensible-sugerida').hidden = false;
      document.getElementById('texto-puede-interesarte').textContent =
        D.textos_ui.puede_interesarte;
      document.getElementById('desc-sensible-sugerida').textContent =
        D.sensible.descripcion;
    }

    ponerAviso(document.getElementById('aviso-tras-desc'), D.aviso_tras_descripcion);

    if (estado.origen === 'directo') {
      document.getElementById('btn-continuar-p2-directo').hidden = false;
      document.getElementById('btn-continuar-p2-directo').textContent = D.textos_ui.continuar;
    } else if (estado.origen === 'autotest') {
      if (estado.tipo && !estado.tiposPosibles) {
        document.getElementById('bloque-estimacion').hidden = false;
        document.getElementById('texto-estimacion').textContent = D.textos_ui.estimacion;
        document.getElementById('btn-continuar-p2').textContent = D.textos_ui.continuar;
        document.getElementById('btn-cambiar-tipo').textContent = D.textos_ui.cambiar_tipo;
      } else if (estado.tiposPosibles) {
        document.getElementById('bloque-elegir-tipo').hidden = false;
        document.getElementById('texto-elegir-tipo').textContent = D.textos_ui.elige_tipo;
        document.getElementById('legend-elegir-tipo').textContent = D.textos_ui.elige_tipo;
        var grupo = document.getElementById('grupo-elegir-tipo');
        limpiarContenedor(grupo);
        for (var i = 0; i < estado.tiposPosibles.length; i++) {
          var clave = estado.tiposPosibles[i];
          var tipoObj = buscarTipo(clave);
          if (!tipoObj) continue;
          var label = document.createElement('label');
          label.className = 'opcion-radio';
          var input = document.createElement('input');
          input.type = 'radio';
          input.name = 'tipo-elegir';
          input.value = clave;
          var span = document.createElement('span');
          span.textContent = tipoObj.nombre;
          label.appendChild(input);
          label.appendChild(span);
          grupo.appendChild(label);
        }
        document.getElementById('btn-confirmar-elegido').textContent = D.textos_ui.continuar;
        document.getElementById('btn-confirmar-elegido').disabled = true;
      }
    }
  }

  function pintarP3() {
    document.getElementById('titulo-p3').textContent = D.textos_ui.titulo_p3;
    var contenedor = document.getElementById('preguntas-seguridad');
    if (contenedor.children.length > 0) { comprobarP3Completo(); return; }
    for (var i = 0; i < D.seguridad.length; i++) {
      var q = D.seguridad[i];
      var fieldset = document.createElement('fieldset');
      var legend = document.createElement('legend');
      legend.textContent = q.texto;
      fieldset.appendChild(legend);
      for (var j = 0; j < q.respuestas.length; j++) {
        var r = q.respuestas[j];
        var label = document.createElement('label');
        label.className = q.multiple ? 'opcion-check' : 'opcion-radio';
        var input = document.createElement('input');
        input.type = q.multiple ? 'checkbox' : 'radio';
        input.name = q.id;
        input.value = r.id;
        if (r.excluyente) input.dataset.excluyente = 'true';
        if (q.multiple) {
          if (estado.seguridad[q.id] &&
              estado.seguridad[q.id].indexOf(r.id) !== -1) input.checked = true;
        } else {
          if (estado.seguridad[q.id] === r.id) input.checked = true;
        }
        var span = document.createElement('span');
        span.textContent = r.texto;
        label.appendChild(input);
        label.appendChild(span);
        fieldset.appendChild(label);
      }
      contenedor.appendChild(fieldset);
    }
    document.getElementById('btn-continuar-p3').textContent = D.textos_ui.continuar;
    comprobarP3Completo();
  }

  function comprobarP3Completo() {
    var completo = true;
    for (var i = 0; i < D.seguridad.length; i++) {
      var q = D.seguridad[i];
      var resp = estado.seguridad[q.id];
      if (!resp) { completo = false; break; }
      if (q.multiple && resp.length === 0) { completo = false; break; }
    }
    document.getElementById('btn-continuar-p3').disabled = !completo;
  }

  function recogerAvisosSeguridad() {
    var vistos = {};
    estado.avisos = [];
    for (var i = 0; i < D.seguridad.length; i++) {
      var q = D.seguridad[i];
      var resp = estado.seguridad[q.id];
      if (!resp) continue;
      var ids = q.multiple ? resp : [resp];
      for (var j = 0; j < ids.length; j++) {
        for (var k = 0; k < q.respuestas.length; k++) {
          if (q.respuestas[k].id === ids[j] && q.respuestas[k].aviso) {
            var av = q.respuestas[k].aviso;
            if (!vistos[av]) {
              vistos[av] = true;
              estado.avisos.push(av);
            }
          }
        }
      }
    }
  }

  function pintarP5() {
    var resultado = calcularResultado(estado, D);
    var nivelId = resultado.nivel.id;
    var porNivel = D.resultado.por_nivel[nivelId] || {};
    var ordenBloques = porNivel.orden_bloques || D.resultado.orden_bloques;
    document.getElementById('titulo-p5').textContent = D.textos_ui.titulo_p5;
    var ctn = document.getElementById('contenido-resultado');
    ctn.textContent = '';
    var fU = {};
    for (var i = 0; i < ordenBloques.length; i++) {
      var b = ordenBloques[i];
      if (b === 'avisos') bloqueAvisos(ctn);
      else if (b === 'nivel') bloqueNivel(ctn, resultado, porNivel, fU);
      else if (b === 'prioridades') bloquePrioridades(ctn, resultado, fU);
      else if (b === 'otros_cambios') bloqueOtrosCambios(ctn, resultado, fU);
      else if (b === 'dieta_base') bloqueDietaBase(ctn, porNivel, fU);
      else if (b === 'tipo_piel') bloqueTipoPiel(ctn, fU);
      else if (b === 'que_limitar') bloqueQueLimitar(ctn, fU);
      else if (b === 'fuentes') bloqueFuentes(ctn, fU);
    }
  }

  function bloqueAvisos(ctn) {
    for (var i = 0; i < estado.avisos.length; i++) {
      var av = D.avisos[estado.avisos[i]];
      if (!av) continue;
      var tpl = document.getElementById('tpl-aviso-resultado');
      var c = document.importNode(tpl.content, true);
      c.querySelector('.aviso-texto').textContent = av.texto;
      ctn.appendChild(c);
    }
  }

  function bloqueNivel(ctn, res, porNivel, fU) {
    var sec = crearSeccion();
    var ent = document.createElement('p');
    ent.className = 'resultado-entrada';
    ent.textContent = porNivel.entrada;
    sec.appendChild(ent);
    var nv = document.createElement('p');
    nv.className = 'resultado-nivel';
    nv.textContent = res.nivel.nombre + ' (' + res.total + '/' + D.nivel.maximo_total + ')';
    sec.appendChild(nv);
    var avEl = document.createElement('div');
    avEl.className = 'aviso';
    avEl.setAttribute('role', 'note');
    ponerAviso(avEl, D.avisos[D.nivel.aviso].texto);
    sec.appendChild(avEl);
    var ri = document.createElement('p');
    ri.className = 'resultado-riesgo';
    ri.textContent = D.textos_ui.riesgo_envejecimiento + ': ' + res.envejecimiento.nombre;
    sec.appendChild(ri);
    var ord = ['E', 'A', 'V'];
    for (var i = 0; i < ord.length; i++) {
      var area = res.areas[ord[i]];
      if (!area) continue;
      var tpl = document.getElementById('tpl-barra-area');
      var cl = document.importNode(tpl.content, true);
      cl.querySelector('.barra-nombre').textContent = area.nombre;
      var meter = cl.querySelector('[role="meter"]');
      meter.setAttribute('aria-valuemax', area.maximo);
      meter.setAttribute('aria-valuenow', area.puntos);
      meter.setAttribute('aria-label', area.nombre);
      cl.querySelector('.barra-relleno').style.width =
        (area.maximo > 0 ? area.puntos / area.maximo * 100 : 0) + '%';
      cl.querySelector('.barra-valores').textContent = area.puntos + '/' + area.maximo;
      sec.appendChild(cl);
    }
    ctn.appendChild(sec);
  }

  function bloquePrioridades(ctn, res, fU) {
    if (res.prioridades.length === 0) return;
    var sec = crearSeccion();
    var t = document.createElement('h3');
    t.textContent = D.resultado.titulos_bloques.prioridades;
    sec.appendChild(t);
    for (var i = 0; i < res.prioridades.length; i++) {
      var cId = buscarConsejoId(res.prioridades[i]);
      if (cId) anadirConsejo(sec, cId, fU);
    }
    ctn.appendChild(sec);
  }

  function bloqueOtrosCambios(ctn, res, fU) {
    var otros = [];
    for (var i = 0; i < D.habitos.length; i++) {
      var q = D.habitos[i];
      if (res.puntosPreguntas[q.id] > 0 && res.prioridades.indexOf(q.id) === -1) {
        otros.push(q.consejo);
      }
    }
    if (otros.length === 0) return;
    var sec = crearSeccion();
    var t = document.createElement('h3');
    t.textContent = D.resultado.titulos_bloques.otros_cambios;
    sec.appendChild(t);
    for (var j = 0; j < otros.length; j++) anadirConsejo(sec, otros[j], fU);
    ctn.appendChild(sec);
  }

  function bloqueDietaBase(ctn, porNivel, fU) {
    var db = D.dieta_base;
    var sec = crearSeccion();
    var t = document.createElement('h3');
    t.textContent = D.resultado.titulos_bloques.dieta_base;
    sec.appendChild(t);
    var pat = document.createElement('p');
    pat.textContent = db.patron.texto;
    sec.appendChild(pat);
    anadirBadges(sec, db.patron.niveles);
    registrarFuentes(db.patron.fuentes, fU);
    if (porNivel.dieta_base_resumida) {
      var ul = document.createElement('ul');
      for (var i = 0; i < db.nutrientes.length; i++) {
        var li = document.createElement('li');
        var strong = document.createElement('strong');
        strong.textContent = db.nutrientes[i].nutriente;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(': ' + db.nutrientes[i].ejemplos));
        ul.appendChild(li);
      }
      sec.appendChild(ul);
    } else {
      for (var j = 0; j < db.nutrientes.length; j++) {
        var n = db.nutrientes[j];
        var div = document.createElement('div');
        div.className = 'nutriente-bloque';
        var nombre = document.createElement('strong');
        nombre.textContent = n.nutriente;
        div.appendChild(nombre);
        var ej = document.createElement('p');
        ej.className = 'nutriente-ejemplos';
        ej.textContent = n.ejemplos;
        div.appendChild(ej);
        var decl = document.createElement('p');
        decl.className = 'nutriente-declaracion';
        decl.textContent = n.declaracion;
        div.appendChild(decl);
        sec.appendChild(div);
      }
    }
    anadirBadges(sec, [db.nivel_nutrientes]);
    var nota = document.createElement('p');
    nota.className = 'nota-nivel-a';
    nota.textContent = db.nota;
    sec.appendChild(nota);
    fU[db.fuente_nutrientes] = true;
    ctn.appendChild(sec);
  }

  function bloqueTipoPiel(ctn, fU) {
    var sec = crearSeccion();
    var t = document.createElement('h3');
    t.textContent = D.resultado.titulos_bloques.tipo_piel;
    sec.appendChild(t);
    var bt = D.bloques_tipo[estado.tipo];
    if (bt) {
      var p = document.createElement('p');
      p.textContent = bt.texto;
      sec.appendChild(p);
      if (estado.granos && bt.texto_granos) {
        var pg = document.createElement('p');
        pg.textContent = bt.texto_granos;
        sec.appendChild(pg);
        if (bt.consejo_granos) {
          var cg = D.consejos[bt.consejo_granos];
          if (cg) {
            anadirConsejo(sec, cg, fU);
          }
        }
      }
      anadirBadges(sec, bt.niveles);
      if (bt.nota_niveles) {
        var nn = document.createElement('span');
        nn.className = 'nota-niveles';
        nn.textContent = bt.nota_niveles;
        sec.appendChild(nn);
      }
      registrarFuentes(bt.fuentes, fU);
    }
    if (estado.sensible) {
      var bs = D.bloques_tipo.sensible;
      var ps = document.createElement('p');
      ps.textContent = bs.texto;
      sec.appendChild(ps);
      anadirBadges(sec, bs.niveles);
      if (bs.nota_niveles) {
        var ns = document.createElement('span');
        ns.className = 'nota-niveles';
        ns.textContent = bs.nota_niveles;
        sec.appendChild(ns);
      }
      registrarFuentes(bs.fuentes, fU);
    }
    ctn.appendChild(sec);
  }

  function bloqueQueLimitar(ctn, fU) {
    var sec = crearSeccion();
    var t = document.createElement('h3');
    t.textContent = D.resultado.titulos_bloques.que_limitar;
    sec.appendChild(t);
    var ul = document.createElement('ul');
    for (var i = 0; i < D.que_limitar.length; i++) {
      var item = D.que_limitar[i];
      var li = document.createElement('li');
      var strong = document.createElement('strong');
      strong.textContent = item.que;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(': ' + item.por_que + ' '));
      anadirBadges(li, item.niveles);
      ul.appendChild(li);
    }
    sec.appendChild(ul);
    var nota = document.createElement('p');
    nota.className = 'nota-suplementos';
    nota.textContent = D.nota_suplementos;
    sec.appendChild(nota);
    ctn.appendChild(sec);
  }

  function bloqueFuentes(ctn, fU) {
    var sec = crearSeccion();
    var t = document.createElement('h3');
    t.textContent = D.resultado.titulos_bloques.fuentes;
    sec.appendChild(t);
    var ul = document.createElement('ul');
    ul.className = 'lista-fuentes';
    for (var id in fU) {
      var f = D.fuentes[id];
      if (!f) continue;
      var tpl = document.getElementById('tpl-fuente');
      var cl = document.importNode(tpl.content, true);
      var enlace = cl.querySelector('.fuente-enlace');
      enlace.textContent = f.texto;
      enlace.href = f.url;
      if (f.europea === false) {
        var ne = cl.querySelector('.fuente-no-europea');
        ne.hidden = false;
        ne.textContent = D.textos_ui.fuente_no_europea || '(fuente no europea)';
      }
      ul.appendChild(cl);
    }
    sec.appendChild(ul);
    ctn.appendChild(sec);
  }

  function crearSeccion() {
    var s = document.createElement('section');
    s.className = 'bloque-resultado';
    return s;
  }

  function buscarConsejoId(qId) {
    for (var i = 0; i < D.habitos.length; i++) {
      if (D.habitos[i].id === qId) return D.habitos[i].consejo;
    }
    return null;
  }

  function anadirConsejo(parent, cId, fU) {
    var c = D.consejos[cId];
    if (!c) return;
    var tpl = document.getElementById('tpl-consejo');
    var cl = document.importNode(tpl.content, true);
    cl.querySelector('.consejo-titulo').textContent = c.titulo;
    cl.querySelector('.consejo-texto').textContent = c.texto;
    anadirBadges(cl.querySelector('.consejo-evidencias'), c.niveles);
    registrarFuentes(c.fuentes, fU);
    parent.appendChild(cl);
  }

  function anadirBadges(parent, niveles) {
    if (!niveles) return;
    for (var i = 0; i < niveles.length; i++) {
      var n = niveles[i];
      var span = document.createElement('span');
      span.className = 'badge-evidencia badge-' + n.toLowerCase();
      span.textContent = n + ' \u2014 ' + D.niveles_evidencia[n];
      parent.appendChild(span);
    }
  }

  function registrarFuentes(arr, fU) {
    if (!arr) return;
    for (var i = 0; i < arr.length; i++) fU[arr[i]] = true;
  }

  function pintarP4() {
    document.getElementById('titulo-p4').textContent = D.textos_ui.titulo_p4;
    var contenedor = document.getElementById('preguntas-habitos');
    if (contenedor.children.length > 0) { comprobarP4Completo(); return; }
    for (var i = 0; i < D.habitos.length; i++) {
      var q = D.habitos[i];
      var fieldset = document.createElement('fieldset');
      var legend = document.createElement('legend');
      legend.textContent = q.texto;
      fieldset.appendChild(legend);
      for (var j = 0; j < q.respuestas.length; j++) {
        var r = q.respuestas[j];
        var label = document.createElement('label');
        label.className = 'opcion-radio';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = q.id;
        input.value = String(j);
        if (estado.habitos[q.id] === j) input.checked = true;
        var span = document.createElement('span');
        span.textContent = r.texto;
        label.appendChild(input);
        label.appendChild(span);
        fieldset.appendChild(label);
      }
      contenedor.appendChild(fieldset);
    }
    document.getElementById('btn-ver-resultado').textContent = D.textos_ui.ver_resultado;
    comprobarP4Completo();
  }

  function comprobarP4Completo() {
    var completo = true;
    for (var i = 0; i < D.habitos.length; i++) {
      if (estado.habitos[D.habitos[i].id] == null) { completo = false; break; }
    }
    document.getElementById('btn-ver-resultado').disabled = !completo;
  }

  function pintarLegal() {
    document.getElementById('titulo-legal').textContent = D.textos_ui.aviso_legal;
    ponerAviso(document.getElementById('contenido-legal-aviso'), D.avisos['AV-INICIO'].texto);
    document.getElementById('titulo-fuentes-legal').textContent =
      D.resultado.titulos_bloques.fuentes;
    var lista = document.getElementById('lista-fuentes-legal');
    if (lista.children.length > 0) return;
    for (var id in D.fuentes) {
      var f = D.fuentes[id];
      var tpl = document.getElementById('tpl-fuente');
      var cl = document.importNode(tpl.content, true);
      var enlace = cl.querySelector('.fuente-enlace');
      enlace.textContent = f.texto;
      enlace.href = f.url;
      if (f.europea === false) {
        var ne = cl.querySelector('.fuente-no-europea');
        ne.hidden = false;
        ne.textContent = D.textos_ui.fuente_no_europea || '(fuente no europea)';
      }
      lista.appendChild(cl);
    }
  }

  function pintarPX() {
    ponerAviso(document.getElementById('aviso-tca'), D.avisos['AV-TCA'].texto, 'bloqueo');
  }

  // --- Utilidades ---

  function buscarTipo(clave) {
    for (var i = 0; i < D.tipos.length; i++) {
      if (D.tipos[i].clave === clave) return D.tipos[i];
    }
    return null;
  }

  function mostrarInfoTipo(clave) {
    var t = buscarTipo(clave);
    if (!t) return;
    document.getElementById('info-tipo-nombre').textContent = t.nombre;
    document.getElementById('info-tipo-desc').textContent = t.descripcion;
  }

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
