const contactoMensaje = document.getElementById("mensaje")
const mensajeConfirmacion = document.getElementById("Mensajealerta")

if (contactoMensaje && mensajeConfirmacion) {
    contactoMensaje.addEventListener('submit', function(event) {
        event.preventDefault(); 
        mensajeConfirmacion.style.display = 'block'; 
        contactoMensaje.reset();

        // Oculta la alerta automáticamente después de 4 segundos
        setTimeout(() => {
            mensajeConfirmacion.style.display = 'none';
        }, 4000);
    });
}