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
  var avanzando = false;

  var indicePregunta = { autotest: 0, seguridad: 0, habitos: 0 };

  var ICONOS_PREGUNTA = {
    'Q-AT1': 'img/zona-t.svg', 'Q-AT2': 'img/zona-t.svg', 'Q-AT4': 'img/zona-t.svg',
    'Q-H1': 'img/hab-tabaco.svg', 'Q-H2': 'img/hab-sol.svg', 'Q-H3': 'img/hab-sueno.svg',
    'Q-H4': 'img/hab-alcohol.svg', 'Q-H5': 'img/hab-ejercicio.svg',
    'Q-H6': 'img/hab-frutaverdura.svg', 'Q-H7': 'img/hab-azucar.svg',
    'Q-H8': 'img/hab-fritos.svg', 'Q-H9': 'img/hab-agua.svg'
  };

  var ICONOS_TIPO = {
    seca: 'img/tipo-seca.svg', grasa: 'img/tipo-grasa.svg', mixta: 'img/tipo-mixta.svg',
    sensible: 'img/tipo-sensible.svg'
  };

  var FOTOS_TIPO = {
    seca: 'img/piel_seca.webp', grasa: 'img/piel_grasa.webp', mixta: 'img/piel_mixta.webp'
  };

  var ETAPAS = {
    p1: 'piel', p1a: 'piel', p2: 'piel',
    p3: 'seguridad',
    p4: 'habitos',
    p5: 'resultado'
  };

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
      secciones[i].classList.remove('entra');
    }
    var el = document.getElementById('pantalla-' + id);
    el.hidden = false;
    el.classList.add('entra');
    pantallaActual = id;
    actualizarProgreso(id);
    window.scrollTo(0, 0);
    var titulo = el.querySelector('[tabindex="-1"]');
    if (titulo) titulo.focus();
  }

  function actualizarProgreso(pantallaId, indice, total) {
    var barra = document.getElementById('barra-progreso');
    var etapa = ETAPAS[pantallaId];
    if (!etapa) {
      barra.hidden = true;
      return;
    }
    barra.hidden = false;
    var etapas = barra.querySelectorAll('.progreso-etapa');
    var nombres = ['piel', 'seguridad', 'habitos', 'resultado'];
    var nombreUI = {
      piel: D.textos_ui.etapa_piel,
      seguridad: D.textos_ui.etapa_seguridad,
      habitos: D.textos_ui.etapa_habitos,
      resultado: D.textos_ui.etapa_resultado
    };
    var idx = nombres.indexOf(etapa);
    for (var i = 0; i < etapas.length; i++) {
      etapas[i].classList.remove('completada', 'activa');
      if (i < idx) etapas[i].classList.add('completada');
      else if (i === idx) etapas[i].classList.add('activa');
    }
    document.getElementById('progreso-etapa-nombre').textContent = nombreUI[etapa] || '';
    var contador = document.getElementById('progreso-contador');
    if (indice != null && total != null) {
      contador.textContent = (indice + 1) + ' ' + D.textos_ui.pregunta_de + ' ' + total;
    } else {
      contador.textContent = '';
    }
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
      'preguntas-habitos', 'avisos-resultado', 'portada-resultado', 'secciones-resultado'
    ];
    for (var i = 0; i < contenedores.length; i++) {
      limpiarContenedor(document.getElementById(contenedores[i]));
    }
    estado = crearEstado();
    indicePregunta = { autotest: 0, seguridad: 0, habitos: 0 };
    avanzando = false;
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

  // --- Transiciones entre preguntas ---

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function transicionPregunta(contenedor, direccion, callback) {
    var saleClass = direccion === 'adelante' ? 'sale-izq' : 'sale-der';
    var entraClass = direccion === 'adelante' ? 'entra-der' : 'entra-izq';
    var duracion = prefersReducedMotion() ? 0 : 300;

    avanzando = true;
    contenedor.classList.add(saleClass);
    setTimeout(function () {
      contenedor.classList.remove(saleClass);
      callback();
      contenedor.classList.add(entraClass);
      avanzando = false;
      setTimeout(function () {
        contenedor.classList.remove(entraClass);
      }, duracion);
    }, duracion);
  }

  // --- Eventos ---

  function configurarEventos() {
    document.getElementById('btn-empezar').addEventListener('click', function () {
      pintarP1();
      irA('p1');
    });

    document.getElementById('btn-atras-p1').addEventListener('click', atras);

    document.getElementById('btn-atras-p1a').addEventListener('click', function () {
      if (indicePregunta.autotest > 0) {
        indicePregunta.autotest--;
        var ctn = document.getElementById('preguntas-autotest');
        transicionPregunta(ctn, 'atras', function () {
          pintarPreguntaAutotest();
        });
      } else {
        atras();
      }
    });

    document.getElementById('btn-atras-p2').addEventListener('click', atras);

    document.getElementById('btn-atras-p3').addEventListener('click', function () {
      if (indicePregunta.seguridad > 0) {
        indicePregunta.seguridad--;
        var ctn = document.getElementById('preguntas-seguridad');
        transicionPregunta(ctn, 'atras', function () {
          pintarPreguntaSeguridad();
        });
      } else {
        atras();
      }
    });

    document.getElementById('btn-atras-p4').addEventListener('click', function () {
      if (indicePregunta.habitos > 0) {
        indicePregunta.habitos--;
        var ctn = document.getElementById('preguntas-habitos');
        transicionPregunta(ctn, 'atras', function () {
          pintarPreguntaHabito();
        });
      } else {
        atras();
      }
    });

    document.getElementById('btn-reiniciar-px').addEventListener('click', empezarDeNuevo);
    document.getElementById('btn-reiniciar-p5').addEventListener('click', empezarDeNuevo);

    document.getElementById('btn-atras-p5').addEventListener('click', function () {
      atras();
    });

    document.getElementById('btn-revisar-p5').addEventListener('click', function () {
      indicePregunta.habitos = 0;
      if (estado.historial[estado.historial.length - 1] === 'p5') {
        estado.historial.pop();
      }
      mostrarPantalla('p4');
      pintarPreguntaHabito();
    });

    document.getElementById('btn-atras-px').addEventListener('click', function () {
      atras();
    });

    document.getElementById('enlace-aviso-legal').addEventListener('click', irALegal);
    document.getElementById('btn-volver-legal').addEventListener('click', volverDeLegal);

    document.getElementById('grupo-tipo').addEventListener('change', function () {
      document.getElementById('btn-continuar-p1').disabled =
        !document.querySelector('#grupo-tipo input:checked');
    });

    document.getElementById('btn-no-lo-se').addEventListener('click', function () {
      estado.origen = 'autotest';
      indicePregunta.autotest = 0;
      irA('p1a');
      pintarAutotest();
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

    document.getElementById('btn-continuar-p2').addEventListener('click', function () {
      indicePregunta.seguridad = 0;
      irA('p3');
      pintarP3();
    });

    document.getElementById('btn-continuar-p2-directo').addEventListener('click', function () {
      indicePregunta.seguridad = 0;
      irA('p3');
      pintarP3();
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
      indicePregunta.seguridad = 0;
      irA('p3');
      pintarP3();
    });
  }

  // --- Auto-avance para radio (350ms) ---

  function programarAutoAvance(callback) {
    if (avanzando) return;
    avanzando = true;
    var delay = prefersReducedMotion() ? 100 : 350;
    setTimeout(function () {
      avanzando = false;
      callback();
    }, delay);
  }

  // --- Avance autotest ---

  function avanzarAutotest() {
    if (indicePregunta.autotest >= D.autotest.preguntas.length - 1) {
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
      irA('p2');
      pintarP2();
      return;
    }
    indicePregunta.autotest++;
    var ctn = document.getElementById('preguntas-autotest');
    transicionPregunta(ctn, 'adelante', function () {
      pintarPreguntaAutotest();
    });
  }

  // --- Avance seguridad ---

  function avanzarSeguridad() {
    var q = D.seguridad[indicePregunta.seguridad];
    if (q.id === 'Q-S3' && estado.seguridad['Q-S3'] === 'si') {
      recogerAvisosSeguridad();
      pintarPX();
      irA('px');
      return;
    }
    if (indicePregunta.seguridad >= D.seguridad.length - 1) {
      recogerAvisosSeguridad();
      indicePregunta.habitos = 0;
      irA('p4');
      pintarP4();
      return;
    }
    indicePregunta.seguridad++;
    var ctn = document.getElementById('preguntas-seguridad');
    transicionPregunta(ctn, 'adelante', function () {
      pintarPreguntaSeguridad();
    });
  }

  // --- Avance hábitos ---

  function avanzarHabito() {
    if (indicePregunta.habitos >= D.habitos.length - 1) {
      irA('p5');
      pintarP5();
      return;
    }
    indicePregunta.habitos++;
    var ctn = document.getElementById('preguntas-habitos');
    transicionPregunta(ctn, 'adelante', function () {
      pintarPreguntaHabito();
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
    document.getElementById('btn-revisar-p5').textContent = D.textos_ui.revisar_respuestas;
  }

  function pintarP0() {
    document.getElementById('titulo-web').textContent = D.textos_ui.nombre_web;
    document.getElementById('subtitulo-web').textContent = D.textos_ui.subtitulo_web;

    var pasos = document.getElementById('pasos-portada');
    if (pasos.children.length === 0) {
      var textos = [D.textos_ui.paso_portada_1, D.textos_ui.paso_portada_2, D.textos_ui.paso_portada_3];
      for (var i = 0; i < textos.length; i++) {
        var div = document.createElement('div');
        div.className = 'paso-portada';
        var num = document.createElement('span');
        num.className = 'paso-numero';
        num.textContent = String(i + 1);
        var p = document.createElement('p');
        p.textContent = textos[i];
        div.appendChild(num);
        div.appendChild(p);
        pasos.appendChild(div);
      }
    }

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
        if (ICONOS_TIPO[t.clave]) {
          var img = document.createElement('img');
          img.src = ICONOS_TIPO[t.clave];
          img.alt = '';
          img.className = 'icono-opcion';
          label.appendChild(img);
        }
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
    var campoSensible = document.getElementById('campo-sensible');
    if (!campoSensible.querySelector('.icono-opcion')) {
      var imgS = document.createElement('img');
      imgS.src = 'img/tipo-sensible.svg';
      imgS.alt = '';
      imgS.className = 'icono-opcion';
      campoSensible.insertBefore(imgS, campoSensible.firstChild);
    }
    document.getElementById('label-sensible').textContent = D.textos_ui.sensible_casilla;
    document.getElementById('btn-no-lo-se').textContent = D.textos_ui.no_lo_se;
    document.getElementById('btn-continuar-p1').textContent = D.textos_ui.continuar;
    document.getElementById('btn-continuar-p1').disabled = !estado.tipo;
  }

  function pintarAutotest() {
    document.getElementById('titulo-p1a').textContent = D.textos_ui.titulo_p1;
    pintarPreguntaAutotest();
  }

  function pintarPreguntaAutotest() {
    var preguntas = D.autotest.preguntas;
    var idx = indicePregunta.autotest;
    var p = preguntas[idx];
    var contenedor = document.getElementById('preguntas-autotest');
    contenedor.textContent = '';

    if (idx === 0) {
      var instr = document.createElement('p');
      instr.className = 'instrucciones';
      instr.textContent = D.autotest.instrucciones;
      contenedor.appendChild(instr);
    }

    if (ICONOS_PREGUNTA[p.id]) {
      var img = document.createElement('img');
      img.src = ICONOS_PREGUNTA[p.id];
      img.alt = p.id === 'Q-AT1' || p.id === 'Q-AT2' || p.id === 'Q-AT4'
        ? D.textos_ui.alt_zona_t : '';
      img.className = 'icono-pregunta';
      contenedor.appendChild(img);
    }

    var fieldset = document.createElement('fieldset');
    fieldset.className = 'pregunta-pantalla';
    var legend = document.createElement('legend');
    legend.textContent = p.texto;
    legend.tabIndex = -1;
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

    var btnSig = document.createElement('button');
    btnSig.type = 'button';
    btnSig.className = 'btn-siguiente-pregunta';
    btnSig.textContent = D.textos_ui.siguiente;
    btnSig.hidden = !estado.autotest[p.id];
    contenedor.appendChild(btnSig);

    fieldset.addEventListener('change', function (e) {
      if (e.target.type === 'radio') {
        estado.autotest[e.target.name] = e.target.value;
        btnSig.hidden = false;
        programarAutoAvance(avanzarAutotest);
      }
    });

    fieldset.addEventListener('click', function (e) {
      var el = e.target;
      while (el && el !== fieldset && el.type !== 'radio') el = el.parentElement;
      if (!el || el.type !== 'radio') return;
      if (estado.autotest[el.name] === el.value) {
        programarAutoAvance(avanzarAutotest);
      }
    });

    btnSig.addEventListener('click', function () {
      if (estado.autotest[p.id]) programarAutoAvance(avanzarAutotest);
    });

    actualizarProgreso('p1a', idx, preguntas.length);
    setTimeout(function () { legend.focus(); }, 50);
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
    pintarPreguntaSeguridad();
  }

  function pintarPreguntaSeguridad() {
    var idx = indicePregunta.seguridad;
    var q = D.seguridad[idx];
    var contenedor = document.getElementById('preguntas-seguridad');
    contenedor.textContent = '';

    var fieldset = document.createElement('fieldset');
    fieldset.className = 'pregunta-pantalla';
    var legend = document.createElement('legend');
    legend.textContent = q.texto;
    legend.tabIndex = -1;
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

    if (q.multiple) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-continuar-pregunta';
      btn.textContent = D.textos_ui.continuar;
      btn.disabled = !estado.seguridad[q.id] || estado.seguridad[q.id].length === 0;
      contenedor.appendChild(btn);

      fieldset.addEventListener('change', function (e) {
        var input = e.target;
        if (input.type !== 'checkbox') return;
        var qId = input.name;
        if (input.dataset.excluyente === 'true' && input.checked) {
          var hermanos = contenedor.querySelectorAll(
            'input[name="' + qId + '"]:not([data-excluyente])');
          for (var i = 0; i < hermanos.length; i++) hermanos[i].checked = false;
        } else if (input.dataset.excluyente !== 'true' && input.checked) {
          var excl = contenedor.querySelector(
            'input[name="' + qId + '"][data-excluyente]');
          if (excl) excl.checked = false;
        }
        var checked = contenedor.querySelectorAll('input[name="' + qId + '"]:checked');
        var arr = [];
        for (var k = 0; k < checked.length; k++) arr.push(checked[k].value);
        estado.seguridad[qId] = arr;
        btn.disabled = arr.length === 0;
      });

      btn.addEventListener('click', function () {
        avanzarSeguridad();
      });
    } else {
      var btnSigS = document.createElement('button');
      btnSigS.type = 'button';
      btnSigS.className = 'btn-siguiente-pregunta';
      btnSigS.textContent = D.textos_ui.siguiente;
      btnSigS.hidden = !estado.seguridad[q.id];
      contenedor.appendChild(btnSigS);

      fieldset.addEventListener('change', function (e) {
        if (e.target.type === 'radio') {
          estado.seguridad[e.target.name] = e.target.value;
          btnSigS.hidden = false;
          programarAutoAvance(avanzarSeguridad);
        }
      });

      fieldset.addEventListener('click', function (e) {
        var el = e.target;
        while (el && el !== fieldset && el.type !== 'radio') el = el.parentElement;
        if (!el || el.type !== 'radio') return;
        if (estado.seguridad[el.name] === el.value) {
          programarAutoAvance(avanzarSeguridad);
        }
      });

      btnSigS.addEventListener('click', function () {
        if (estado.seguridad[q.id]) programarAutoAvance(avanzarSeguridad);
      });
    }

    actualizarProgreso('p3', idx, D.seguridad.length);
    setTimeout(function () { legend.focus(); }, 50);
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

    var avCtn = document.getElementById('avisos-resultado');
    avCtn.textContent = '';
    var portCtn = document.getElementById('portada-resultado');
    portCtn.textContent = '';
    var secCtn = document.getElementById('secciones-resultado');
    secCtn.textContent = '';

    var fU = {};
    var cascadaIdx = 0;

    for (var i = 0; i < ordenBloques.length; i++) {
      var b = ordenBloques[i];
      if (b === 'avisos') bloqueAvisos(avCtn);
      else if (b === 'nivel') {
        pintarPortada(portCtn, resultado, porNivel);
        cascadaIdx = bloqueMargenMejora(secCtn, resultado, cascadaIdx);
      }
      else if (b === 'prioridades') cascadaIdx = bloquePrioridades(secCtn, resultado, fU, cascadaIdx);
      else if (b === 'otros_cambios') cascadaIdx = bloqueOtrosCambios(secCtn, resultado, fU, cascadaIdx);
      else if (b === 'dieta_base') cascadaIdx = bloqueDietaBase(secCtn, porNivel, fU, cascadaIdx);
      else if (b === 'menu_semanal') cascadaIdx = bloqueMenuSemanal(secCtn, resultado, fU, cascadaIdx);
      else if (b === 'tipo_piel') cascadaIdx = bloqueTipoPiel(secCtn, fU, cascadaIdx);
      else if (b === 'que_limitar') cascadaIdx = bloqueQueLimitar(secCtn, fU, cascadaIdx);
      else if (b === 'fuentes') cascadaIdx = bloqueFuentes(secCtn, fU, cascadaIdx);
    }
  }

  function primerFrase(texto) {
    var punto = texto.indexOf('. ');
    if (punto > 0) return texto.substring(0, punto + 1);
    return texto;
  }

  function buscarTipoNombre(clave) {
    for (var i = 0; i < D.tipos.length; i++) {
      if (D.tipos[i].clave === clave) return D.tipos[i].nombre;
    }
    return clave;
  }

  function ponerCascada(el, idx) {
    el.classList.add('cascada-item');
    el.style.animationDelay = (idx * 40) + 'ms';
  }

  function pintarPortada(ctn, res, porNivel) {
    var wrap = document.createElement('div');
    wrap.className = 'resultado-portada';

    if (FOTOS_TIPO[estado.tipo]) {
      var fotoPortada = document.createElement('img');
      fotoPortada.src = FOTOS_TIPO[estado.tipo];
      fotoPortada.alt = buscarTipoNombre(estado.tipo);
      fotoPortada.className = 'portada-foto-tipo';
      if (res.nivel.id === 'N-2') fotoPortada.classList.add('foto-dano-n2');
      if (res.nivel.id === 'N-3') fotoPortada.classList.add('foto-dano-n3');
      wrap.appendChild(fotoPortada);
    }

    var tipoRow = document.createElement('div');
    tipoRow.className = 'portada-tipo';
    if (ICONOS_TIPO[estado.tipo]) {
      var tipoImg = document.createElement('img');
      tipoImg.src = ICONOS_TIPO[estado.tipo];
      tipoImg.alt = '';
      tipoImg.className = 'portada-tipo-icono';
      tipoRow.appendChild(tipoImg);
    }
    var tipoNombre = document.createElement('span');
    tipoNombre.className = 'portada-tipo-nombre';
    tipoNombre.textContent = buscarTipoNombre(estado.tipo);
    tipoRow.appendChild(tipoNombre);
    wrap.appendChild(tipoRow);

    if (estado.sensible) {
      var badge = document.createElement('span');
      badge.className = 'badge-sensible';
      if (ICONOS_TIPO.sensible) {
        var sImg = document.createElement('img');
        sImg.src = 'img/tipo-sensible.svg';
        sImg.alt = '';
        badge.appendChild(sImg);
      }
      badge.appendChild(document.createTextNode(D.sensible.nombre));
      wrap.appendChild(badge);
    }

    var medidor = crearMedidorCircular(res);
    wrap.appendChild(medidor);

    var avNivel = document.createElement('div');
    avNivel.className = 'portada-aviso-nivel';
    avNivel.setAttribute('role', 'note');
    var avIcono = document.createElement('span');
    avIcono.className = 'aviso-icono';
    avIcono.setAttribute('aria-hidden', 'true');
    avIcono.textContent = '\u2139';
    avNivel.appendChild(avIcono);
    var avTxt = document.createElement('span');
    avTxt.textContent = D.avisos[D.nivel.aviso].texto;
    avNivel.appendChild(avTxt);
    wrap.appendChild(avNivel);

    var riesgoRow = document.createElement('div');
    riesgoRow.className = 'riesgo-compacto';
    var rLabel = document.createElement('span');
    rLabel.className = 'riesgo-label';
    rLabel.textContent = D.textos_ui.riesgo_envejecimiento + ':';
    riesgoRow.appendChild(rLabel);
    var rSegs = document.createElement('div');
    rSegs.className = 'riesgo-segs';
    var riesgoNum = res.envejecimiento.nombre === 'Bajo' ? 1 : (res.envejecimiento.nombre === 'Alto' ? 3 : 2);
    for (var s = 0; s < 3; s++) {
      var seg = document.createElement('div');
      seg.className = 'riesgo-seg';
      if (s < riesgoNum) seg.classList.add('activo-' + riesgoNum);
      rSegs.appendChild(seg);
    }
    riesgoRow.appendChild(rSegs);
    var rVal = document.createElement('span');
    rVal.className = 'riesgo-valor';
    rVal.textContent = res.envejecimiento.nombre;
    riesgoRow.appendChild(rVal);
    wrap.appendChild(riesgoRow);

    if (porNivel.entrada) {
      var entrada = document.createElement('p');
      entrada.className = 'portada-entrada';
      entrada.textContent = porNivel.entrada;
      wrap.appendChild(entrada);
    }

    ctn.appendChild(wrap);
  }

  function crearMedidorCircular(res) {
    var wrap = document.createElement('div');
    wrap.className = 'medidor-wrap';

    var r = 54;
    var circ = 2 * Math.PI * r;
    var fraccion = res.total / D.nivel.maximo_total;
    var offset = circ * (1 - fraccion);

    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 140 140');
    svg.setAttribute('class', 'medidor-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', res.nivel.nombre + ' ' + res.total + ' ' + D.textos_ui.puntos_de + ' ' + D.nivel.maximo_total);

    var track = document.createElementNS(ns, 'circle');
    track.setAttribute('cx', '70');
    track.setAttribute('cy', '70');
    track.setAttribute('r', String(r));
    track.setAttribute('class', 'medidor-track');
    svg.appendChild(track);

    var nivelNum = res.nivel.id === 'N-1' ? 1 : (res.nivel.id === 'N-2' ? 2 : 3);
    var fill = document.createElementNS(ns, 'circle');
    fill.setAttribute('cx', '70');
    fill.setAttribute('cy', '70');
    fill.setAttribute('r', String(r));
    fill.setAttribute('class', 'medidor-relleno medidor-n' + nivelNum);
    fill.setAttribute('stroke-dasharray', String(circ));
    fill.setAttribute('stroke-dashoffset', String(circ));
    svg.appendChild(fill);
    wrap.appendChild(svg);

    var centro = document.createElement('div');
    centro.className = 'medidor-centro';
    var nombre = document.createElement('span');
    nombre.className = 'medidor-nivel-nombre';
    nombre.textContent = res.nivel.nombre;
    centro.appendChild(nombre);
    var puntos = document.createElement('span');
    puntos.className = 'medidor-puntos';
    puntos.textContent = res.total + ' ' + D.textos_ui.puntos_de + ' ' + D.nivel.maximo_total;
    centro.appendChild(puntos);
    wrap.appendChild(centro);

    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        fill.setAttribute('stroke-dashoffset', String(offset));
      });
    });

    return wrap;
  }

  function buscarHabito(qId) {
    for (var i = 0; i < D.habitos.length; i++) {
      if (D.habitos[i].id === qId) return D.habitos[i];
    }
    return null;
  }

  function crearSeccionPlegable(titulo, abierta) {
    var tpl = document.getElementById('tpl-seccion-resultado');
    var cl = document.importNode(tpl.content, true);
    cl.querySelector('summary').textContent = titulo;
    if (abierta) cl.querySelector('details').setAttribute('open', '');
    return cl;
  }

  function bloqueAvisos(ctn) {
    var avisosFiltrados = [];
    for (var i = 0; i < estado.avisos.length; i++) {
      var av = D.avisos[estado.avisos[i]];
      if (av) avisosFiltrados.push(av);
    }
    if (avisosFiltrados.length === 0) return;

    var box = document.createElement('div');
    box.className = 'avisos-compactos';
    box.setAttribute('role', 'status');
    for (var j = 0; j < avisosFiltrados.length; j++) {
      var linea = document.createElement('div');
      linea.className = 'aviso-linea';
      var icono = document.createElement('span');
      icono.className = 'aviso-linea-icono';
      icono.setAttribute('aria-hidden', 'true');
      icono.textContent = '\u26A0';
      linea.appendChild(icono);
      var txt = document.createElement('span');
      txt.textContent = avisosFiltrados[j].texto;
      linea.appendChild(txt);
      box.appendChild(linea);
    }
    ctn.appendChild(box);
  }

  function bloqueMargenMejora(ctn, res, cascadaIdx) {
    var cl = crearSeccionPlegable(D.textos_ui.margen_mejora, false);
    var sec = cl.querySelector('.seccion-contenido');

    var ord = ['E', 'A', 'V'];
    for (var i = 0; i < ord.length; i++) {
      var area = res.areas[ord[i]];
      if (!area) continue;
      var tpl = document.getElementById('tpl-barra-area');
      var bc = document.importNode(tpl.content, true);
      bc.querySelector('.barra-nombre').textContent = area.nombre;
      var meter = bc.querySelector('[role="meter"]');
      meter.setAttribute('aria-valuemax', area.maximo);
      meter.setAttribute('aria-valuenow', area.puntos);
      meter.setAttribute('aria-label', area.nombre);
      bc.querySelector('.barra-relleno').style.width =
        (area.maximo > 0 ? area.puntos / area.maximo * 100 : 0) + '%';
      bc.querySelector('.barra-valores').textContent =
        area.puntos + ' ' + D.textos_ui.puntos_de + ' ' + area.maximo;
      sec.appendChild(bc);
    }
    var det = cl.querySelector('details');
    ponerCascada(det, cascadaIdx);
    ctn.appendChild(cl);
    return cascadaIdx + 1;
  }

  function bloquePrioridades(ctn, res, fU, cascadaIdx) {
    var prioCtn = document.createElement('div');
    prioCtn.className = 'prioridades-ctn';

    var titulo = document.createElement('h3');
    titulo.className = 'prioridades-titulo';
    titulo.textContent = D.resultado.titulos_bloques.prioridades;
    prioCtn.appendChild(titulo);

    if (res.prioridades.length === 0) {
      var sinP = document.createElement('p');
      sinP.className = 'sin-prioridades';
      sinP.textContent = D.textos_ui.sin_prioridades;
      prioCtn.appendChild(sinP);
      ponerCascada(prioCtn, cascadaIdx);
      ctn.appendChild(prioCtn);
      return cascadaIdx + 1;
    }

    for (var i = 0; i < res.prioridades.length; i++) {
      var qId = res.prioridades[i];
      var hab = buscarHabito(qId);
      if (!hab) continue;
      var consejo = D.consejos[hab.consejo];
      if (!consejo) continue;

      var det = document.createElement('details');
      det.className = 'tarjeta-prioridad';

      var sum = document.createElement('summary');
      if (ICONOS_PREGUNTA[qId]) {
        var ico = document.createElement('img');
        ico.src = ICONOS_PREGUNTA[qId];
        ico.alt = '';
        ico.className = 'prioridad-icono';
        sum.appendChild(ico);
      }
      var info = document.createElement('div');
      info.className = 'prioridad-info';
      var tit = document.createElement('div');
      tit.className = 'prioridad-titulo';
      tit.textContent = consejo.titulo;
      info.appendChild(tit);
      var preview = document.createElement('div');
      preview.className = 'prioridad-preview';
      preview.textContent = primerFrase(consejo.texto);
      info.appendChild(preview);
      sum.appendChild(info);
      det.appendChild(sum);

      var detalle = document.createElement('div');
      detalle.className = 'prioridad-detalle';
      var pTexto = document.createElement('p');
      pTexto.textContent = consejo.texto;
      detalle.appendChild(pTexto);
      anadirBadges(detalle, consejo.niveles);
      registrarFuentes(consejo.fuentes, fU);
      det.appendChild(detalle);

      ponerCascada(det, cascadaIdx + i);
      prioCtn.appendChild(det);
    }

    ctn.appendChild(prioCtn);
    return cascadaIdx + res.prioridades.length;
  }

  function bloqueOtrosCambios(ctn, res, fU, cascadaIdx) {
    var otros = [];
    for (var i = 0; i < D.habitos.length; i++) {
      var q = D.habitos[i];
      if (res.puntosPreguntas[q.id] > 0 && res.prioridades.indexOf(q.id) === -1) {
        otros.push(q.consejo);
      }
    }
    if (otros.length === 0) return cascadaIdx;
    var cl = crearSeccionPlegable(D.resultado.titulos_bloques.otros_cambios, false);
    var sec = cl.querySelector('.seccion-contenido');
    for (var j = 0; j < otros.length; j++) anadirConsejo(sec, otros[j], fU);
    var det = cl.querySelector('details');
    ponerCascada(det, cascadaIdx);
    ctn.appendChild(cl);
    return cascadaIdx + 1;
  }

  function bloqueDietaBase(ctn, porNivel, fU, cascadaIdx) {
    var db = D.dieta_base;
    var cl = crearSeccionPlegable(D.resultado.titulos_bloques.dieta_base, false);
    var sec = cl.querySelector('.seccion-contenido');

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
      var grid = document.createElement('div');
      grid.className = 'cuadricula-nutrientes';
      for (var j = 0; j < db.nutrientes.length; j++) {
        var n = db.nutrientes[j];
        var tpl = document.getElementById('tpl-tarjeta-nutriente');
        var nc = document.importNode(tpl.content, true);
        nc.querySelector('.nutriente-nombre').textContent = n.nutriente;
        nc.querySelector('.ejemplos').textContent = n.ejemplos;
        if (n.declaracion) {
          var decl = nc.querySelector('.nutriente-declaracion');
          decl.className = 'declaracion-a';
          decl.textContent = n.declaracion;
        }
        anadirBadges(nc.querySelector('.nutriente-evidencias'), [db.nivel_nutrientes]);
        grid.appendChild(nc);
      }
      sec.appendChild(grid);
    }

    var nota = document.createElement('p');
    nota.className = 'nota-niveles';
    nota.textContent = db.nota;
    sec.appendChild(nota);
    fU[db.fuente_nutrientes] = true;
    var det = cl.querySelector('details');
    ponerCascada(det, cascadaIdx);
    ctn.appendChild(cl);
    return cascadaIdx + 1;
  }

  function bloqueMenuSemanal(ctn, res, fU, cascadaIdx) {
    if (!D.menu_semanal || !D.menu_semanal.por_tipo) return cascadaIdx;
    var menu = D.menu_semanal;
    var menuTipo = menu.por_tipo[estado.tipo];
    if (!menuTipo) return cascadaIdx;
    var dias = menuTipo.dias;
    var porQueTipo = menu.por_que_plato && menu.por_que_plato[estado.tipo] || null;
    var sec = document.createElement('div');
    sec.className = 'menu-semanal';
    ponerCascada(sec, cascadaIdx);

    var titulo = document.createElement('h3');
    titulo.textContent = D.textos_ui.tu_semana;
    sec.appendChild(titulo);

    if (menu.aviso) {
      var aviso = document.createElement('p');
      aviso.className = 'menu-aviso';
      aviso.textContent = menu.aviso;
      sec.appendChild(aviso);
    }

    var tabs = document.createElement('div');
    tabs.className = 'menu-tabs';
    tabs.setAttribute('role', 'tablist');
    var hoy = new Date().getDay();
    var hoyIdx = hoy === 0 ? 6 : hoy - 1;
    if (hoyIdx >= dias.length) hoyIdx = 0;

    var panelCtn = document.createElement('div');
    panelCtn.setAttribute('role', 'tabpanel');

    dias.forEach(function (dia, i) {
      var tab = document.createElement('button');
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', i === hoyIdx ? 'true' : 'false');
      tab.textContent = dia.dia.charAt(0);
      tab.setAttribute('aria-label', dia.dia);
      tab.addEventListener('click', function () {
        tabs.querySelectorAll('[role="tab"]').forEach(function (t) {
          t.setAttribute('aria-selected', 'false');
        });
        tab.setAttribute('aria-selected', 'true');
        pintarDiaMenu(panelCtn, dia, menu.platos, porQueTipo);
      });
      tabs.appendChild(tab);
    });

    sec.appendChild(tabs);
    sec.appendChild(panelCtn);
    if (dias[hoyIdx]) pintarDiaMenu(panelCtn, dias[hoyIdx], menu.platos, porQueTipo);

    if (estado.sensible && menu.ajustes_sensible) {
      var ajSec = document.createElement('div');
      ajSec.className = 'menu-cambios';
      var ajTitulo = document.createElement('p');
      ajTitulo.className = 'menu-cambios-titulo';
      ajTitulo.textContent = D.bloques_tipo.sensible.nombre;
      ajSec.appendChild(ajTitulo);
      menu.ajustes_sensible.forEach(function (a) {
        var p = document.createElement('p');
        p.className = 'menu-cambio';
        p.textContent = a.texto;
        anadirBadges(p, a.niveles);
        registrarFuentes(a.fuentes, fU);
        ajSec.appendChild(p);
      });
      sec.appendChild(ajSec);
    }

    if (menu.cambios_por_habito) {
      var activos = menu.cambios_por_habito.filter(function (c) {
        return res.puntosPreguntas[c.pregunta] >= c.desde_puntos;
      });
      if (activos.length > 0) {
        var cambiosSec = document.createElement('div');
        cambiosSec.className = 'menu-cambios';
        var chTitulo = document.createElement('p');
        chTitulo.className = 'menu-cambios-titulo';
        chTitulo.textContent = D.textos_ui.cambios_habito;
        cambiosSec.appendChild(chTitulo);
        activos.forEach(function (c) {
          var p = document.createElement('p');
          p.className = 'menu-cambio';
          p.textContent = c.texto;
          anadirBadges(p, c.niveles);
          registrarFuentes(c.fuentes, fU);
          cambiosSec.appendChild(p);
        });
        sec.appendChild(cambiosSec);
      }
    }

    ctn.appendChild(sec);
    return cascadaIdx + 1;
  }

  function pintarDiaMenu(ctn, dia, platos, porQueTipo) {
    ctn.textContent = '';
    var momentos = [
      { clave: 'desayuno', nombre: 'Desayuno' },
      { clave: 'comida', nombre: 'Comida' },
      { clave: 'cena', nombre: 'Cena' }
    ];
    momentos.forEach(function (m) {
      var platoId = dia[m.clave];
      if (!platoId || !platos[platoId]) return;
      var platoData = platos[platoId];
      var card = document.createElement('div');
      card.className = 'menu-comida';

      var momento = document.createElement('span');
      momento.className = 'menu-momento';
      momento.textContent = m.nombre;
      card.appendChild(momento);

      if (platoData.foto) {
        var fotoPlato = document.createElement('img');
        fotoPlato.src = platoData.foto;
        fotoPlato.alt = platoData.nombre;
        fotoPlato.className = 'menu-foto';
        fotoPlato.loading = 'lazy';
        fotoPlato.addEventListener('error', function () { this.hidden = true; });
        card.appendChild(fotoPlato);
      }

      var plato = document.createElement('p');
      plato.className = 'menu-plato';
      plato.textContent = platoData.nombre;
      card.appendChild(plato);

      if (porQueTipo && porQueTipo[platoId]) {
        var porQue = document.createElement('p');
        porQue.className = 'menu-porque';
        porQue.textContent = porQueTipo[platoId];
        card.appendChild(porQue);
      }

      if (platoData.nutrientes && platoData.nutrientes.length > 0) {
        var chips = document.createElement('div');
        chips.className = 'menu-chips';

        var declaracionEl = document.createElement('p');
        declaracionEl.className = 'declaracion-chip';
        declaracionEl.hidden = true;

        var maxChips = 3;
        var nutrientesVisibles = platoData.nutrientes.slice(0, maxChips);
        nutrientesVisibles.forEach(function (nombre) {
          var chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'chip-nutriente';
          chip.textContent = nombre;

          var nd = null;
          if (D.dieta_base && D.dieta_base.nutrientes) {
            for (var n = 0; n < D.dieta_base.nutrientes.length; n++) {
              if (D.dieta_base.nutrientes[n].nutriente === nombre) {
                nd = D.dieta_base.nutrientes[n];
                break;
              }
            }
          }

          chip.addEventListener('click', function () {
            var wasActivo = chip.classList.contains('activo');
            chips.querySelectorAll('.chip-nutriente').forEach(function (c) {
              c.classList.remove('activo');
            });
            if (wasActivo) {
              declaracionEl.hidden = true;
            } else {
              chip.classList.add('activo');
              if (nd) {
                declaracionEl.textContent = nd.declaracion;
                declaracionEl.hidden = false;
              }
            }
          });
          chips.appendChild(chip);
        });

        card.appendChild(chips);
        card.appendChild(declaracionEl);
      }
      ctn.appendChild(card);
    });
  }

  function bloqueTipoPiel(ctn, fU, cascadaIdx) {
    var cl = crearSeccionPlegable(D.resultado.titulos_bloques.tipo_piel, false);
    var sec = cl.querySelector('.seccion-contenido');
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
          anadirConsejo(sec, bt.consejo_granos, fU);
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
    pintarRecomendacionesTipo(sec, fU);
    var det = cl.querySelector('details');
    ponerCascada(det, cascadaIdx);
    ctn.appendChild(cl);
    return cascadaIdx + 1;
  }

  function pintarRecomendacionesTipo(sec, fU) {
    if (!D.recomendaciones_por_tipo) return;
    var recs = D.recomendaciones_por_tipo[estado.tipo];
    if (!recs) return;

    var avisoEl = document.createElement('p');
    avisoEl.className = 'aviso-inline';
    avisoEl.textContent = D.textos_ui.aviso_recomendaciones_tipo;
    sec.appendChild(avisoEl);

    var tituloRec = document.createElement('h4');
    tituloRec.textContent = D.textos_ui.recomendaciones_tipo;
    sec.appendChild(tituloRec);

    if (recs.priorizar && recs.priorizar.length > 0) {
      var hP = document.createElement('p');
      hP.className = 'rec-subtitulo rec-priorizar';
      hP.textContent = D.textos_ui.priorizar;
      sec.appendChild(hP);
      pintarListaRecs(sec, recs.priorizar, fU);
    }
    if (recs.moderar && recs.moderar.length > 0) {
      var hM = document.createElement('p');
      hM.className = 'rec-subtitulo rec-moderar';
      hM.textContent = D.textos_ui.moderar;
      sec.appendChild(hM);
      pintarListaRecs(sec, recs.moderar, fU);
    }

    if (estado.sensible) {
      var recS = D.recomendaciones_por_tipo.sensible;
      if (recS && recS.moderar && recS.moderar.length > 0) {
        var hS = document.createElement('p');
        hS.className = 'rec-subtitulo rec-moderar';
        hS.textContent = D.textos_ui.moderar + ' (' + D.bloques_tipo.sensible.nombre + ')';
        sec.appendChild(hS);
        pintarListaRecs(sec, recS.moderar, fU);
      }
    }
  }

  function pintarListaRecs(sec, lista, fU) {
    lista.forEach(function (r) {
      var item = document.createElement('div');
      item.className = 'rec-item';
      var nombre = document.createElement('span');
      nombre.className = 'rec-alimento';
      nombre.textContent = r.alimento;
      item.appendChild(nombre);
      var porque = document.createElement('span');
      porque.className = 'rec-porque';
      porque.textContent = r.por_que;
      item.appendChild(porque);
      anadirBadges(item, r.niveles);
      registrarFuentes(r.fuentes, fU);
      sec.appendChild(item);
    });
  }

  function bloqueQueLimitar(ctn, fU, cascadaIdx) {
    var cl = crearSeccionPlegable(D.resultado.titulos_bloques.que_limitar, false);
    var sec = cl.querySelector('.seccion-contenido');

    var lista = document.createElement('ul');
    lista.className = 'lista-limitar';
    for (var i = 0; i < D.que_limitar.length; i++) {
      var item = D.que_limitar[i];
      var li = document.createElement('li');
      li.className = 'item-limitar';
      var que = document.createElement('span');
      que.className = 'limitar-que';
      que.textContent = item.que;
      var porque = document.createElement('span');
      porque.className = 'limitar-porque';
      porque.textContent = item.por_que;
      li.appendChild(que);
      li.appendChild(porque);
      anadirBadges(li, item.niveles);
      lista.appendChild(li);
    }
    limitarItems(lista, 4);
    sec.appendChild(lista);

    var nota = document.createElement('p');
    nota.className = 'nota-niveles';
    nota.textContent = D.nota_suplementos;
    sec.appendChild(nota);
    var det = cl.querySelector('details');
    ponerCascada(det, cascadaIdx);
    ctn.appendChild(cl);
    return cascadaIdx + 1;
  }

  function bloqueFuentes(ctn, fU, cascadaIdx) {
    var cl = crearSeccionPlegable(D.resultado.titulos_bloques.fuentes, false);
    var sec = cl.querySelector('.seccion-contenido');

    var leyenda = document.createElement('div');
    leyenda.className = 'leyenda-evidencia';
    var claves = ['A', 'B', 'C', 'S', 'P'];
    for (var le = 0; le < claves.length; le++) {
      var clave = claves[le];
      if (!D.niveles_evidencia[clave]) continue;
      var fila = document.createElement('div');
      fila.className = 'leyenda-fila';
      var chip = document.createElement('span');
      chip.className = 'evidencia evidencia-' + clave;
      chip.textContent = clave;
      fila.appendChild(chip);
      var desc = document.createElement('span');
      desc.className = 'leyenda-desc';
      desc.textContent = D.niveles_evidencia[clave];
      fila.appendChild(desc);
      leyenda.appendChild(fila);
    }
    sec.appendChild(leyenda);

    var ul = document.createElement('ul');
    ul.className = 'lista-fuentes';
    for (var id in fU) {
      var f = D.fuentes[id];
      if (!f) continue;
      var tpl = document.getElementById('tpl-fuente');
      var fc = document.importNode(tpl.content, true);
      var enlace = fc.querySelector('.fuente-enlace');
      enlace.textContent = f.texto;
      enlace.href = f.url;
      if (f.europea === false) {
        var ne = fc.querySelector('.fuente-no-europea');
        ne.hidden = false;
        ne.textContent = D.textos_ui.fuente_no_europea;
      }
      ul.appendChild(fc);
    }
    sec.appendChild(ul);
    var det = cl.querySelector('details');
    ponerCascada(det, cascadaIdx);
    ctn.appendChild(cl);
    return cascadaIdx + 1;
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
      span.className = 'evidencia evidencia-' + n;
      span.textContent = n;
      span.setAttribute('title', D.niveles_evidencia[n]);
      span.setAttribute('aria-label', n + ' \u2014 ' + D.niveles_evidencia[n]);
      span.setAttribute('tabindex', '0');
      span.setAttribute('role', 'note');
      parent.appendChild(span);
    }
  }

  function registrarFuentes(arr, fU) {
    if (!arr) return;
    for (var i = 0; i < arr.length; i++) fU[arr[i]] = true;
  }

  function limitarItems(parent, max) {
    var hijos = parent.children;
    if (hijos.length <= max) return;
    for (var i = max; i < hijos.length; i++) {
      hijos[i].classList.add('item-oculto');
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-ver-mas';
    btn.textContent = D.textos_ui.ver_mas || 'Ver más';
    btn.addEventListener('click', function () {
      var items = parent.querySelectorAll('.item-oculto');
      for (var j = 0; j < items.length; j++) {
        items[j].classList.remove('item-oculto');
      }
      btn.hidden = true;
    });
    parent.appendChild(btn);
  }

  function pintarP4() {
    document.getElementById('titulo-p4').textContent = D.textos_ui.titulo_p4;
    pintarPreguntaHabito();
  }

  function pintarPreguntaHabito() {
    var idx = indicePregunta.habitos;
    var q = D.habitos[idx];
    var contenedor = document.getElementById('preguntas-habitos');
    contenedor.textContent = '';

    if (ICONOS_PREGUNTA[q.id]) {
      var img = document.createElement('img');
      img.src = ICONOS_PREGUNTA[q.id];
      img.alt = '';
      img.className = 'icono-pregunta';
      contenedor.appendChild(img);
    }

    var fieldset = document.createElement('fieldset');
    fieldset.className = 'pregunta-pantalla';
    var legend = document.createElement('legend');
    legend.textContent = q.texto;
    legend.tabIndex = -1;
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

    var btnSigH = document.createElement('button');
    btnSigH.type = 'button';
    btnSigH.className = 'btn-siguiente-pregunta';
    btnSigH.textContent = D.textos_ui.siguiente;
    btnSigH.hidden = (estado.habitos[q.id] == null);
    contenedor.appendChild(btnSigH);

    fieldset.addEventListener('change', function (e) {
      if (e.target.type === 'radio') {
        estado.habitos[e.target.name] = Number(e.target.value);
        btnSigH.hidden = false;
        programarAutoAvance(avanzarHabito);
      }
    });

    fieldset.addEventListener('click', function (e) {
      var el = e.target;
      while (el && el !== fieldset && el.type !== 'radio') el = el.parentElement;
      if (!el || el.type !== 'radio') return;
      if (estado.habitos[el.name] === Number(el.value)) {
        programarAutoAvance(avanzarHabito);
      }
    });

    btnSigH.addEventListener('click', function () {
      if (estado.habitos[q.id] != null) programarAutoAvance(avanzarHabito);
    });

    actualizarProgreso('p4', idx, D.habitos.length);
    setTimeout(function () { legend.focus(); }, 50);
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
        ne.textContent = D.textos_ui.fuente_no_europea;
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
    var icono = document.getElementById('icono-tipo-p2');
    if (ICONOS_TIPO[clave]) {
      icono.src = ICONOS_TIPO[clave];
      icono.alt = t.nombre;
      icono.hidden = false;
    } else {
      icono.hidden = true;
    }
    var foto = document.getElementById('foto-tipo-p2');
    if (FOTOS_TIPO[clave]) {
      foto.src = FOTOS_TIPO[clave];
      foto.alt = t.nombre;
      foto.hidden = false;
    } else {
      foto.hidden = true;
    }
    var zonaT = document.getElementById('zona-t-p2');
    if (zonaT) zonaT.remove();
    if (clave === 'mixta') {
      var img = document.createElement('img');
      img.id = 'zona-t-p2';
      img.src = 'img/zona-t.svg';
      img.alt = D.textos_ui.alt_zona_t || '';
      img.className = 'zona-t-p2';
      var tarjeta = document.querySelector('.tarjeta-tipo-p2');
      tarjeta.appendChild(img);
    }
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
