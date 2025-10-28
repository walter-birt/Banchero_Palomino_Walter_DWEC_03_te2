import { USUARIO_BBDD } from "../data/usuario.data.js";

function almacenarUsuario(){
  localStorage.setItem('usuarios', JSON.stringify(USUARIO_BBDD));

}

function comprobarUsuario(usuarioIngresado, contraseniaIngresada) {
    if (!/^[a-zA-Z0-9]+$/.test(contraseniaIngresada)) {
        return { exito: false, mensaje: "La contraseña debe cumplir con un formato de caracteres alfanuméricos" }
    }
    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios'));
   
    const usuarioEncontrado = usuariosGuardados.find(usu => usu.usuario === usuarioIngresado);

     //Verificacion si existe usuario y la contraseña coincide
    if (usuarioEncontrado && usuarioEncontrado.contrasenia === contraseniaIngresada) {
        return {exito: true}
    } else {
        return { exito: false, mensaje: "Usuario o contraseña incorrecto" };
    }

}

export const ServiceLogin = {
    comprobarUsuario: comprobarUsuario,
    almacenarUsuario: almacenarUsuario
};