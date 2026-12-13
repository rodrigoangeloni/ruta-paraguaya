/* Filtro de destinos por región.
   Mantiene el estado en aria-pressed y anuncia cuántos destinos quedan visibles. */

(function () {
  "use strict";

  var botones = document.querySelectorAll(".filtro");
  var tarjetas = document.querySelectorAll(".destino");
  var estado = document.getElementById("filtro-estado");

  if (!botones.length || !tarjetas.length) return;

  function anunciar(mensaje) {
    if (!estado) return;
    estado.textContent = "";
    window.setTimeout(function () {
      estado.textContent = mensaje;
    }, 50);
  }

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      var region = boton.dataset.region;

      botones.forEach(function (otro) {
        otro.setAttribute("aria-pressed", String(otro === boton));
      });

      var visibles = 0;
      tarjetas.forEach(function (tarjeta) {
        var mostrar = region === "todas" || tarjeta.dataset.region === region;
        tarjeta.hidden = !mostrar;
        if (mostrar) visibles += 1;
      });

      anunciar(
        region === "todas"
          ? "Mostrando los " + visibles + " destinos."
          : "Mostrando " + visibles + (visibles === 1 ? " destino" : " destinos") + " de la región " + region + "."
      );
    });
  });
})();
