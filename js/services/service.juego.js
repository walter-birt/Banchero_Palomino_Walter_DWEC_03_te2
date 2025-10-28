// Variables globales
let cartasVolteadas = []; 
let paresEncontrados = 0; 
let puedeVoltear = true; 
let temporizador;
let tiempoRestante;
let pistaActiva = false;

function inicializarJuego() {
    //Obtener configuración del nivel seleccionado
    const nivel = sessionStorage.getItem('nivelSeleccionado');
    const configuracion = JSON.parse(sessionStorage.getItem('configuracionJuego'));

    const nivelActual =document.getElementById("nivel-actual");
    nivelActual.textContent= `Nivel: ${nivel}`;

    //Crear el tablero
    crearTablero(configuracion);

    //Iniciar el temporizador
    iniciarTemporizador(configuracion.tiempo);

    //Detectar teclas pulsadas
    detectarTeclado();
}

function crearTablero(config) {

    const tablero = document.getElementById('tablero');
    
    // Estilo grid dinámico
    tablero.style.display = 'grid';
    tablero.style.gridTemplateColumns = `repeat(${config.columnas}, 1fr)`;
    tablero.style.gridTemplateRows = `repeat(${config.filas}, 1fr)`;
    tablero.style.gap = '10px';
    tablero.innerHTML = '';

    // Generar y mezclar cartas
    const cartasMezcladas = mezclarArray(generarParesDeCartas(config.pares));
    
    // Crear cada carta en el tablero
    cartasMezcladas.forEach((valorCarta, index) => {
        const carta = document.createElement('div');
        carta.className = 'carta';
        carta.dataset.valor = valorCarta;
        carta.textContent = '?'; 
        carta.tabIndex = 0;
        
        // Evento para cuando hagan clic en la carta
        carta.addEventListener('click', () => voltearCarta(carta));

        // Evento para cuando hagan doble clic en la carta y dar la pista
        carta.addEventListener('dblclick', (event) => {
            event.preventDefault(); 
            event.stopPropagation(); 
            mostrarPista(carta);
        });
        // Evento puntero sobre la carta
        carta.addEventListener('mouseover', () => {
            carta.style.transform = 'scale(1.05)';
            carta.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
            carta.style.cursor = 'pointer';
        });

        // Evento puntero fuera de la carta
        carta.addEventListener('mouseout', () => {
            carta.style.transform = 'scale(1)';
            carta.style.boxShadow = 'none';
        });
    
        
        tablero.appendChild(carta);
    });
}

function generarParesDeCartas(numPares) {
    // Creo el array de pares
    const pares = [];
    for (let i = 1; i <= numPares; i++) {
        pares.push(i); 
        pares.push(i); 
    }
    return pares;
}

function mezclarArray(array) {
    // Aleatorizar el orden de las cartas
    return array.sort(() => Math.random() - 0.5);
}


function voltearCarta(carta) {
     // Si no puede voltear o la carta ya está volteada, ignorar
    if (!puedeVoltear || carta.classList.contains('volteada') || carta.classList.contains('acertada') || cartasVolteadas.length >= 2) {
        return;
    }
    
    // Bloquear inmediatamente
    puedeVoltear = false;
     
    // Mostrar el valor de la carta
    carta.textContent = carta.dataset.valor;
    carta.classList.add('volteada');
    cartasVolteadas.push(carta);
        
    // Verificar si tenemos 2 cartas volteadas
    if (cartasVolteadas.length === 2) {
        setTimeout(verificarPar, 1000); 
    }else {
        setTimeout(() => {
            puedeVoltear = true;
        }, 300);
    }
}

function verificarPar() {
    const [carta1, carta2] = cartasVolteadas;
    const aciertos = document.getElementById("aciertosContador");
    //Comprobar si son iguales
    if (carta1.dataset.valor === carta2.dataset.valor) {
        // Las cartas se quedan volteadas
        carta1.classList.remove('volteada');
        carta2.classList.remove('volteada');
        carta1.classList.add('acertada');
        carta2.classList.add('acertada');
         // Si hacen par
        paresEncontrados++;
        aciertos.textContent = paresEncontrados;
        // Verificar si ganó
        comprobarVictoria();
    } else {
        // Si no hacen par, voltear de nuevo
        carta1.textContent = '?';
        carta2.textContent = '?';
        carta1.classList.remove('volteada');
        carta2.classList.remove('volteada');
    }
    
    //Resetear para siguiente turno
    cartasVolteadas = [];
    puedeVoltear = true;
}

function mostrarPista(carta){
    if (pistaActiva) {
        return;
    }
    pistaActiva = true; 

    //Guardar el estado actual de todas las cartas
    const cartas = document.querySelectorAll('.carta');
    const estadosOriginales = [];
    
    cartas.forEach((carta, index) => {
        estadosOriginales[index] = {
            texto: carta.textContent,
            claseVolteada: carta.classList.contains('volteada'),
            claseAcertada: carta.classList.contains('acertada'),
            backgroundColor: carta.style.backgroundColor,
            color: carta.style.color
        };
        
        //Mostrar todas las cartas, menos las ya acertadas
        if (!carta.classList.contains('acertada')) {
            carta.textContent = carta.dataset.valor;
            carta.style.backgroundColor = '#ffeb3b'; 
            carta.style.color = '#000';
            carta.classList.add('volteada'); 
        }
    });
    
    //Bloquear interacción durante la pista
    puedeVoltear = false;
    
    // Restaurar después de medio segundo
    setTimeout(() => {      
        cartas.forEach((carta, index) => {
            const estadoOriginal = estadosOriginales[index];

            if (!estadoOriginal.claseAcertada) {
                carta.textContent = estadoOriginal.texto;
                carta.style.backgroundColor = estadoOriginal.backgroundColor;
                carta.style.color = estadoOriginal.color;
                
                if (!estadoOriginal.claseVolteada) {
                    carta.classList.remove('volteada');
                }
            }
        });
        
        puedeVoltear = true;
        pistaActiva = false; 
        
    }, 500); 
}

//FUNCION TEMPORIZADOR
function iniciarTemporizador(tiempoSegundos) {
    tiempoRestante = tiempoSegundos;
    const tiempoElement = document.getElementById('tiempo-restante');
    
    // Inicializar display
    tiempoElement.textContent = tiempoRestante;
    temporizador = setInterval(() => {
        tiempoRestante--;
        tiempoElement.textContent = tiempoRestante;
        
        if (tiempoRestante <= 0) {
            clearInterval(temporizador);
            sessionStorage.setItem('resultadoJuego', JSON.stringify({
                victoria: false,
                nivel: sessionStorage.getItem('nivelSeleccionado'),
                pares: paresEncontrados,
                motivo: "Tiempo agotado"
            }));
            window.location.href = 'resultado.html';
        }
    }, 1000);
}

//ESTADO DE JUEGO VICTORIA O DERROTA
function comprobarVictoria() {
    const config = JSON.parse(sessionStorage.getItem('configuracionJuego'));
    
    if (paresEncontrados === config.pares) {
        clearInterval(temporizador); // Detener temporizador
        
        setTimeout(() => {
            sessionStorage.setItem('resultadoJuego', JSON.stringify({
                victoria: true,
                nivel: sessionStorage.getItem('nivelSeleccionado'),
                pares: paresEncontrados,
                tiempoRestante: tiempoRestante,
                motivo: "¡Todos los pares encontrados!"
            }));
            window.location.href = 'resultado.html';
        }, 1000);
    }
}
// Detectar las teclas presionadas (menú)
function detectarTeclado() {
    document.addEventListener('keydown', function(event) {
        if (event.key.toLowerCase() === 'r') {
            reiniciarJuego();
        } else if (event.key.toLowerCase() === 'n') {
            volverANiveles();
        }
    });
}

function reiniciarJuego() {
    // Detener temporizador
    if (temporizador) {
        clearInterval(temporizador);
    }
    
    // Resetear estado
    cartasVolteadas = [];
    paresEncontrados = 0;
    puedeVoltear = true;

     const aciertosElement = document.getElementById('aciertosContador');
    if (aciertosElement) {
        aciertosElement.textContent = '0';
    }
    
    // Recargar juego
    const config = JSON.parse(sessionStorage.getItem('configuracionJuego'));
    crearTablero(config);
    iniciarTemporizador(config.tiempo);
    
}

function volverANiveles() {
    if (confirm('¿Volver a la selección de nivel? Se perderá el progreso actual.')) {
        // Detener temporizador
        if (temporizador) {
            clearInterval(temporizador);
        }
        window.location.href = 'bienvenida.html';
    }
}

export const ServiceJuego = {
    inicializarJuego:inicializarJuego
}