/* Ruta Paraguaya — validación del registro en el cliente.
   Replica las reglas del servidor (app/validators.py) para dar respuesta inmediata.
   El servidor vuelve a validar: el cliente nunca es la única barrera. */

(function () {
  "use strict";

  var form = document.querySelector(".formulario");
  if (!form) return;

  var modoEstatico = form.dataset.modo === "estatico";

  var CAMPOS = [
    "nombre",
    "apellido",
    "ci",
    "fecha_nac",
    "email",
    "telefono",
    "departamento",
    "direccion",
    "password",
    "password2"
  ];

  var reEmail = /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/;
  var reNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,60}$/;
  var reCi = /^(\d{5,8}|\d{1,2}\.\d{3}\.\d{3}|\d{2,3}\.\d{3})$/;
  var reTel = /^(\+595|0)(9\d{8}|[2-8]\d{7,8})$/;
  var reSimbolo = /[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9\s]/;

  function valor(id) {
    var el = document.getElementById(id);
    if (!el) return "";
    if (id === "password" || id === "password2") return el.value;
    return el.value.trim();
  }

  function errorNombre(v, campo) {
    if (!v) return "Ingresá tu " + campo + ".";
    if (!reNombre.test(v)) {
      return "El " + campo + " solo puede tener letras, espacios, apóstrofes o guiones (2 a 60 caracteres).";
    }
    return null;
  }

  function errorPassword(v) {
    if (v.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
    if (v.length > 128) return "La contraseña no puede superar los 128 caracteres.";
    if (!/[A-ZÁÉÍÓÚÜÑ]/.test(v)) return "La contraseña debe incluir al menos una letra mayúscula.";
    if (!/[a-záéíóúüñ]/.test(v)) return "La contraseña debe incluir al menos una letra minúscula.";
    if (!/\d/.test(v)) return "La contraseña debe incluir al menos un número.";
    if (!reSimbolo.test(v)) return "La contraseña debe incluir al menos un símbolo (por ejemplo: !, #, $).";
    return null;
  }

  function errorFecha(v) {
    if (!v) return "Ingresá tu fecha de nacimiento.";
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (!m) return "La fecha de nacimiento no es válida.";
    var anio = Number(m[1]);
    var mes = Number(m[2]);
    var dia = Number(m[3]);
    var check = new Date(Date.UTC(anio, mes - 1, dia));
    if (
      isNaN(check.getTime()) ||
      check.getUTCFullYear() !== anio ||
      check.getUTCMonth() !== mes - 1 ||
      check.getUTCDate() !== dia
    ) {
      return "La fecha de nacimiento no es válida.";
    }
    var hoy = new Date();
    var hAnio = hoy.getFullYear();
    var hMes = hoy.getMonth() + 1;
    var hDia = hoy.getDate();
    if (
      anio > hAnio ||
      (anio === hAnio && (mes > hMes || (mes === hMes && dia > hDia)))
    ) {
      return "La fecha de nacimiento no puede ser futura.";
    }
    var edad = hAnio - anio - (hMes < mes || (hMes === mes && hDia < dia) ? 1 : 0);
    if (edad < 18) return "Debés tener al menos 18 años para registrarte.";
    if (edad > 110) return "Revisá la fecha de nacimiento.";
    return null;
  }

  var reglas = {
    nombre: function (v) { return errorNombre(v, "nombre"); },
    apellido: function (v) { return errorNombre(v, "apellido"); },
    email: function (v) {
      if (!v) return "Ingresá tu correo electrónico.";
      if (v.length > 254 || !reEmail.test(v)) {
        return "El correo no tiene un formato válido (ejemplo: nombre@dominio.com).";
      }
      return null;
    },
    password: errorPassword,
    password2: function (v) {
      var pass = valor("password");
      if (pass && v !== pass) return "Las contraseñas no coinciden.";
      return null;
    },
    ci: function (v) {
      if (!v) return "Ingresá tu cédula de identidad.";
      if (!reCi.test(v)) {
        return "La cédula debe tener entre 5 y 8 dígitos, con o sin puntos (ejemplo: 3.456.789).";
      }
      return null;
    },
    telefono: function (v) {
      var limpio = v.replace(/[\s().-]/g, "");
      if (!limpio) return "Ingresá tu teléfono.";
      if (!reTel.test(limpio)) {
        return "Ingresá un teléfono de Paraguay: +595 9xx xxx xxx (móvil) o fijo nacional (021, 061, 071, etc.).";
      }
      return null;
    },
    departamento: function (v) {
      return v ? null : "Seleccioná tu departamento.";
    },
    direccion: function (v) {
      if (v.length > 200) return "La dirección no puede superar los 200 caracteres.";
      return null;
    },
    fecha_nac: errorFecha
  };

  function validar(campo) {
    if (campo === "terminos") {
      var check = document.getElementById("terminos");
      return check && check.checked
        ? null
        : "Tenés que aceptar los términos y el aviso de datos personales.";
    }
    return reglas[campo] ? reglas[campo](valor(campo)) : null;
  }

  function describir(campo, conError) {
    var input = document.getElementById(campo);
    if (!input) return;
    var ayuda = document.getElementById("ayuda-" + campo);
    if (conError) {
      input.setAttribute(
        "aria-describedby",
        (ayuda ? "ayuda-" + campo + " " : "") + "error-" + campo
      );
    } else if (ayuda) {
      input.setAttribute("aria-describedby", "ayuda-" + campo);
    } else {
      input.removeAttribute("aria-describedby");
    }
  }

  function mostrar(campo, mensaje) {
    var input = document.getElementById(campo);
    if (!input) return;
    var parrafo = document.getElementById("error-" + campo);
    if (!parrafo) {
      parrafo = document.createElement("p");
      parrafo.id = "error-" + campo;
      parrafo.className = "error";
      if (campo === "terminos") {
        var contenedor = input.closest(".campo");
        (contenedor || input.parentNode).appendChild(parrafo);
      } else {
        var ayuda = document.getElementById("ayuda-" + campo);
        (ayuda || input).insertAdjacentElement("afterend", parrafo);
      }
    }
    parrafo.textContent = mensaje;
    input.setAttribute("aria-invalid", "true");
    describir(campo, true);
    var caja = input.closest(".campo");
    if (caja) caja.classList.add("campo--error");
  }

  function limpiar(campo) {
    var parrafo = document.getElementById("error-" + campo);
    if (parrafo) parrafo.remove();
    var input = document.getElementById(campo);
    if (!input) return;
    input.removeAttribute("aria-invalid");
    describir(campo, false);
    var caja = input.closest(".campo");
    if (caja) caja.classList.remove("campo--error");
  }

  function actualizarResumen(erroresLista) {
    var existente = document.getElementById("resumen-errores");
    if (!erroresLista.length) {
      if (existente) existente.remove();
      return null;
    }
    if (!existente) {
      existente = document.createElement("div");
      existente.id = "resumen-errores";
      existente.className = "resumen-errores";
      existente.setAttribute("role", "alert");
      existente.setAttribute("tabindex", "-1");
      form.parentNode.insertBefore(existente, form);
    }
    existente.innerHTML = "";
    var titulo = document.createElement("p");
    var strong = document.createElement("strong");
    strong.textContent = "Revisá estos campos:";
    titulo.appendChild(strong);
    existente.appendChild(titulo);

    var ul = document.createElement("ul");
    erroresLista.forEach(function (item) {
      var li = document.createElement("li");
      var enlace = document.createElement("a");
      enlace.href = "#" + item.campo;
      enlace.textContent = item.mensaje;
      li.appendChild(enlace);
      ul.appendChild(li);
    });
    existente.appendChild(ul);
    return existente;
  }

  CAMPOS.forEach(function (campo) {
    var input = document.getElementById(campo);
    if (!input) return;
    input.addEventListener("blur", function () {
      var mensaje = validar(campo);
      if (mensaje) mostrar(campo, mensaje);
      else limpiar(campo);
    });
    input.addEventListener("input", function () {
      if (campo === "password" && document.getElementById("error-password2")) {
        var err2 = validar("password2");
        if (err2) mostrar("password2", err2);
        else limpiar("password2");
      }
      if (!document.getElementById("error-" + campo)) return;
      var mensaje = validar(campo);
      if (mensaje) mostrar(campo, mensaje);
      else limpiar(campo);
    });
  });

  var terminos = document.getElementById("terminos");
  if (terminos) {
    terminos.addEventListener("change", function () {
      if (terminos.checked) limpiar("terminos");
      else mostrar("terminos", validar("terminos"));
    });
  }

  form.addEventListener("submit", function (evento) {
    var erroresLista = [];
    CAMPOS.forEach(function (campo) {
      var mensaje = validar(campo);
      if (mensaje) {
        mostrar(campo, mensaje);
        erroresLista.push({ campo: campo, mensaje: mensaje });
      } else {
        limpiar(campo);
      }
    });
    var mensajeTerminos = validar("terminos");
    if (mensajeTerminos) {
      mostrar("terminos", mensajeTerminos);
      erroresLista.push({ campo: "terminos", mensaje: mensajeTerminos });
    } else {
      limpiar("terminos");
    }
    if (erroresLista.length) {
      evento.preventDefault();
      var resumenEl = actualizarResumen(erroresLista);
      if (resumenEl) {
        resumenEl.scrollIntoView({ block: "start" });
      }
      var primero = document.getElementById(erroresLista[0].campo);
      if (primero) {
        primero.focus({ preventScroll: true });
      }
    } else {
      actualizarResumen([]);
      if (modoEstatico) {
        evento.preventDefault();
        var email = valor("email").toLowerCase();
        var clave = "rp_emails";
        var usados = [];
        try {
          usados = JSON.parse(localStorage.getItem(clave) || "[]");
        } catch (error) {
          usados = [];
        }
        if (usados.indexOf(email) !== -1) {
          var mensaje = "Ya existe una cuenta con ese correo.";
          mostrar("email", mensaje);
          var resumenEl = actualizarResumen([{ campo: "email", mensaje: mensaje }]);
          if (resumenEl) {
            resumenEl.scrollIntoView({ block: "start" });
          }
          var inputEmail = document.getElementById("email");
          if (inputEmail) {
            inputEmail.focus({ preventScroll: true });
          }
          return;
        }
        usados.push(email);
        localStorage.setItem(clave, JSON.stringify(usados));
        window.location.href = "registro_ok.html";
      }
    }
  });

  var resumen = document.getElementById("resumen-errores");
  if (resumen) resumen.focus();
})();
