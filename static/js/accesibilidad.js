/* Ruta Paraguaya — preferencias de accesibilidad
   Guarda en localStorage y aplica atributos data-* en <html>.
   Si localStorage está bloqueado, el sitio sigue usable con los valores por defecto. */

(function () {
  "use strict";

  var CLAVE = "ruta-paraguaya-prefs";
  var DEFAULTS = {
    texto: "100",
    vision: "normal",
    contraste: "normal",
    espaciado: "no",
    movimiento: "normal"
  };

  var html = document.documentElement;
  var toggle = document.getElementById("a11y-toggle");
  var panel = document.getElementById("a11y-panel");
  var status = document.getElementById("a11y-status");

  function leerPreferencias() {
    try {
      var guardado = JSON.parse(localStorage.getItem(CLAVE) || "{}");
      return Object.assign({}, DEFAULTS, guardado);
    } catch (error) {
      return Object.assign({}, DEFAULTS);
    }
  }

  function guardarPreferencias(prefs) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(prefs));
    } catch (error) {
      /* Sin almacenamiento: la sesión actual igual funciona. */
    }
  }

  function anunciar(mensaje) {
    if (!status) return;
    status.textContent = "";
    window.setTimeout(function () {
      status.textContent = mensaje;
    }, 60);
  }

  function nombreVision(vision) {
    var nombres = {
      normal: "Paleta estándar",
      deuteranopia: "Deuteranopia",
      protanopia: "Protanopia",
      tritanopia: "Tritanopia"
    };
    return nombres[vision] || vision;
  }

  function aplicar(prefs) {
    html.dataset.texto = prefs.texto;
    html.dataset.vision = prefs.vision;
    html.dataset.contraste = prefs.contraste;
    html.dataset.espaciado = prefs.espaciado;
    html.dataset.movimiento = prefs.movimiento;

    var resumen = document.getElementById("a11y-resumen");
    if (resumen) {
      resumen.textContent =
        "Texto " + prefs.texto + " % · " +
        nombreVision(prefs.vision) + " · " +
        (prefs.contraste === "alto" ? "Alto contraste" : "Contraste normal") +
        (prefs.espaciado === "si" ? " · Espaciado ampliado" : "") +
        (prefs.movimiento === "reducido" ? " · Movimiento reducido" : "");
    }

    var botonesTexto = panel ? panel.querySelectorAll("button[data-texto]") : [];
    botonesTexto.forEach(function (boton) {
      boton.setAttribute("aria-pressed", String(boton.dataset.texto === prefs.texto));
    });
    var selectVision = document.getElementById("vision");
    if (selectVision) selectVision.value = prefs.vision;
    var altoContraste = document.getElementById("alto-contraste");
    if (altoContraste) altoContraste.checked = prefs.contraste === "alto";
    var espaciado = document.getElementById("espaciado");
    if (espaciado) espaciado.checked = prefs.espaciado === "si";
    var menosMovimiento = document.getElementById("menos-movimiento");
    if (menosMovimiento) menosMovimiento.checked = prefs.movimiento === "reducido";
  }

  var prefs = leerPreferencias();
  aplicar(prefs);

  if (!toggle || !panel) return;

  function abrirPanel(abrir) {
    panel.hidden = !abrir;
    toggle.setAttribute("aria-expanded", String(abrir));
    if (abrir) {
      var primero = panel.querySelector("button, select, input");
      if (primero) primero.focus();
    }
  }

  toggle.addEventListener("click", function () {
    abrirPanel(panel.hidden);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !panel.hidden) {
      abrirPanel(false);
      toggle.focus();
    }
  });

  document.addEventListener("keydown", function (evento) {
    if (!evento.altKey) return;
    var tecla = (evento.key || "").toLowerCase();
    if (tecla === "m") {
      evento.preventDefault();
      var primerEnlace = document.querySelector(".nav-principal a");
      if (primerEnlace) primerEnlace.focus();
      anunciar("Navegación principal.");
    } else if (tecla === "a") {
      evento.preventDefault();
      var abrir = panel.hidden;
      abrirPanel(abrir);
      if (!abrir) toggle.focus();
    } else if (tecla === "r") {
      evento.preventDefault();
      var enlaceRegistro = document.querySelector('a[href*="registro"]');
      window.location.assign(
        enlaceRegistro ? enlaceRegistro.getAttribute("href") : "/registro"
      );
    }
  });

  document.addEventListener("click", function (evento) {
    if (panel.hidden) return;
    if (panel.contains(evento.target) || toggle.contains(evento.target)) return;
    abrirPanel(false);
  });

  panel.querySelectorAll("[data-texto]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      prefs.texto = boton.dataset.texto;
      aplicar(prefs);
      guardarPreferencias(prefs);
      anunciar("Tamaño del texto: " + prefs.texto + " por ciento.");
    });
  });

  var selectVision = document.getElementById("vision");
  if (selectVision) {
    selectVision.addEventListener("change", function () {
      prefs.vision = selectVision.value;
      aplicar(prefs);
      guardarPreferencias(prefs);
      anunciar("Paleta " + nombreVision(prefs.vision) + " aplicada.");
    });
  }

  var altoContraste = document.getElementById("alto-contraste");
  if (altoContraste) {
    altoContraste.addEventListener("change", function () {
      prefs.contraste = altoContraste.checked ? "alto" : "normal";
      aplicar(prefs);
      guardarPreferencias(prefs);
      anunciar(altoContraste.checked ? "Alto contraste activado." : "Alto contraste desactivado.");
    });
  }

  var espaciado = document.getElementById("espaciado");
  if (espaciado) {
    espaciado.addEventListener("change", function () {
      prefs.espaciado = espaciado.checked ? "si" : "no";
      aplicar(prefs);
      guardarPreferencias(prefs);
      anunciar(espaciado.checked ? "Espaciado ampliado activado." : "Espaciado normal.");
    });
  }

  var menosMovimiento = document.getElementById("menos-movimiento");
  if (menosMovimiento) {
    menosMovimiento.addEventListener("change", function () {
      prefs.movimiento = menosMovimiento.checked ? "reducido" : "normal";
      aplicar(prefs);
      guardarPreferencias(prefs);
      anunciar(menosMovimiento.checked ? "Movimiento reducido." : "Movimiento normal.");
    });
  }

  var reset = document.getElementById("a11y-reset");
  if (reset) {
    reset.addEventListener("click", function () {
      prefs = Object.assign({}, DEFAULTS);
      aplicar(prefs);
      guardarPreferencias(prefs);
      anunciar("Preferencias restablecidas.");
    });
  }
})();
