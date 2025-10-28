import { ServiceLogin } from "./services/service.login.js";
import { ServiceBienvenida } from "./services/service.bienvenida.js";
import { ServiceJuego } from "./services/service.juego.js";
import { ServiceResultado } from "./services/service.resultado.js";

const pagina = document.body.getAttribute('data-pagina');

//PAGINA DE LOGIN (INDEX.HTML)
if (pagina === 'login') {
  ServiceLogin.almacenarUsuario();

  //Configurar el evento del formulario
  const formularioLogin = document.getElementById('formulario-login');

  formularioLogin.addEventListener('submit', function (event) {
    event.preventDefault();
    const usuarioIngresado = document.getElementById('usuario').value;
    const contraseniaIngresada = document.getElementById('contrasenia').value;

    const resultado = ServiceLogin.comprobarUsuario(usuarioIngresado, contraseniaIngresada);
    if (resultado.exito) {
      window.location.href = 'html/bienvenida.html';
    } else {
      const mensajeError = document.getElementById('mensaje-error');
      mensajeError.textContent = resultado.mensaje;
    }
  });
}

// PÁGINA DE BIENVENIDA
else if (pagina === 'bienvenida') {
  // Configurar eventos de los botones de nivel
  document.getElementById('btnPrincipiante').addEventListener('click', function () {
    ServiceBienvenida.seleccionarNivel('principiante');
  });

  document.getElementById('btnIntermedio').addEventListener('click', function () {
    ServiceBienvenida.seleccionarNivel('intermedio');
  });

  document.getElementById('btnAvanzado').addEventListener('click', function () {
    ServiceBienvenida.seleccionarNivel('avanzado');
  });

}

// PÁGINA DE JUEGO 
else if (pagina === 'juego') {
  ServiceJuego.inicializarJuego()
}

// PÁGINA DE RESULTADO 
else if (pagina === 'resultado') {
  ServiceResultado.victoriaOderrota();
  ServiceResultado.configurarBotones();
}




