function victoriaOderrota(){
    const resultado = JSON.parse(sessionStorage.getItem('resultadoJuego'));
    const contenedorResultado = document.getElementById("resultado-contenedor");
    const parrafo = document.createElement("p");
    const motivo = document.createElement("p");
    const cantidadAciertos = document.createElement("p"); 

    if (resultado.victoria){
       parrafo.textContent= '¡Ganaste! Muy buena memoria.'
       parrafo.classList.add("mensaje-ganador");
       motivo.textContent= `Motivo: ${resultado.motivo}`
       motivo.classList.add("aciertos-totales");
       cantidadAciertos.textContent = `Aciertos totales: ${resultado.pares}`
       cantidadAciertos.classList.add("aciertos-totales");
       contenedorResultado.appendChild(parrafo);
       contenedorResultado.appendChild(motivo);
       contenedorResultado.appendChild(cantidadAciertos);

    }else{
        parrafo.textContent= '¡Has perdido! Vuelve a intentarlo.';
        parrafo.classList.add("mensaje-perdedor");
        motivo.textContent= `Motivo: ${resultado.motivo}`
        motivo.classList.add("aciertos-totales");
        cantidadAciertos.textContent = `Aciertos totales: ${resultado.pares}`
        cantidadAciertos.classList.add("aciertos-totales");
        contenedorResultado.appendChild(parrafo);
        contenedorResultado.appendChild(motivo);
        contenedorResultado.appendChild(cantidadAciertos);
    }
}


function configurarBotones() {
    const botonInicio = document.getElementById("volverInicioBtn");
    botonInicio.addEventListener("click", function(){
        window.location.href = 'bienvenida.html';
    });

    const botonCerrarSesion = document.getElementById("cerrarSesionBtn");
    botonCerrarSesion.addEventListener("click", function(){
         sessionStorage.clear();
         window.location.href = '../index.html'; 
    });
}

export const ServiceResultado = {
    victoriaOderrota:victoriaOderrota,
    configurarBotones:configurarBotones
}