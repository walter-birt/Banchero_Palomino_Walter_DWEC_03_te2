function seleccionarNivel(nivel) {
        // Obtener configuración del nivel
        const configuracion = this.obtenerConfiguracionNivel(nivel);
        
        //Guardar en sessionStorage 
        sessionStorage.setItem('nivelSeleccionado', nivel);
        sessionStorage.setItem('configuracionJuego', JSON.stringify(configuracion));
        
        //Redirigir a la página del juego
        window.location.href = 'juego.html';
    }
    
function obtenerConfiguracionNivel(nivel) {
        // Configuraciones para cada nivel
        const configuraciones = {
            principiante: { 
                filas: 4, 
                columnas: 4, 
                tiempo: 30,
                pares: 8,
            },
            intermedio: { 
                filas: 8, 
                columnas: 8, 
                tiempo: 120,
                pares: 32,
            },
            avanzado: { 
                filas: 16, 
                columnas: 16, 
                tiempo: 300,
                pares: 128,
            }
        };
        
        return configuraciones[nivel];
    }
    
export const ServiceBienvenida = {
    seleccionarNivel:seleccionarNivel,
    obtenerConfiguracionNivel:obtenerConfiguracionNivel
}