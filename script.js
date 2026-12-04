const contactoMensaje = document.getElementById("mensaje");
const mensajeConfirmacion = document.getElementById("Mensajealerta");

if (contactoMensaje && mensajeConfirmacion) {
    contactoMensaje.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        // Muestra la alerta quitando la clase d-none
        mensajeConfirmacion.classList.remove('d-none'); 
        contactoMensaje.reset();

        // Oculta la alerta nuevamente después de 4 segundos
        setTimeout(() => {
            mensajeConfirmacion.classList.add('d-none');
        }, 4000);
    });
}
