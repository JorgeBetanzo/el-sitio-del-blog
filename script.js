
const contactoMensaje = document.getElementById("mensaje");
const mensajeConfirmacion = document.getElementById("Mensajealerta");

if (contactoMensaje && mensajeConfirmacion) {
    const modalMensaje = new bootstrap.Modal(mensajeConfirmacion);
    const botonEnviar = contactoMensaje.querySelector('[type="submit"]');

    contactoMensaje.addEventListener("submit", function(event) {
        event.preventDefault();
        modalMensaje.show();
        contactoMensaje.reset();
    });

    mensajeConfirmacion.addEventListener("hide.bs.modal", function() {
        if (mensajeConfirmacion.contains(document.activeElement)) {
            document.activeElement.blur();
        }
    });

    mensajeConfirmacion.addEventListener("hidden.bs.modal", function() {
        botonEnviar.focus();
    });
}
