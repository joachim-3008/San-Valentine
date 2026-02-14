const input = document.getElementById('respuesta');
const seccionComandos = document.getElementById('seccion-comandos');
const pantallaCarga = document.getElementById('pantalla-carga');
const rellenoBarra = document.getElementById('relleno-barra');
const porcentajeTexto = document.getElementById('porcentaje');
const contenedorCorazon = document.getElementById('contenedor-corazon');
const terminalBox = document.getElementById('terminal-box');

input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const valor = input.value.toLowerCase();
        
        if (valor === 's') {
            input.disabled = true;
            seccionComandos.classList.add('oculto');
            pantallaCarga.classList.remove('oculto');
            iniciarCarga();
        } else {
            alert("Error: Entrada no válida. Por favor escribe 'S' para continuar.");
            input.value = '';
        }
    }
});

function iniciarCarga() {
    let ancho = 0;
    const intervalo = setInterval(() => {
        if (ancho >= 100) {
            clearInterval(intervalo);
            setTimeout(mostrarResultadoFinal, 500);
        } else {
            ancho++;
            rellenoBarra.style.width = ancho + '%';
            porcentajeTexto.innerText = ancho + '%';
        }
    }, 50); // 40ms * 100 = 4 segundos de carga total
}

function mostrarResultadoFinal() {
    pantallaCarga.classList.add('oculto');
    contenedorCorazon.classList.remove('oculto');
    
    // Cambiamos el brillo de la terminal a rojo romántico
    terminalBox.style.boxShadow = "0 0 50px rgba(255, 77, 77, 0.6)";
    terminalBox.style.borderColor = "#ff4d4d";
}