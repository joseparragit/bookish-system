// 1. Inicializar EmailJS con tu Public Key
emailjs.init("RxlJHOVL7U7Y8i9LT"); // Reemplazá con tu Public Key de EmailJS
 console.log("EmailJS inicializado con Public Key");

// 2. Obtener referencias del formulario y botón
const formContacto = document.getElementById("form-contacto");
const btnEnviar = document.getElementById("btn-enviar");

// 3. Escuchar el evento submit
if (formContacto) {
  formContacto.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita que se recargue la página

    // Guardar el contenido original del botón y mostrar spinner de carga
    const contenidoOriginal = btnEnviar.innerHTML;
    btnEnviar.disabled = true;
    btnEnviar.innerHTML = `
      <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
      Enviando consulta...
    `;

    // Tus IDs de EmailJS
    const serviceID = "service_89q5lk3";     // Ej: "service_xxxxxxx"
    const templateID = "template_2ocdp9q";   // Ej: "template_xxxxxxx"

    // Enviar los campos del formulario usando el contexto del form (this)
    emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
        alert("¡Muchas gracias! Tu consulta fue enviada con éxito.");
        formContacto.reset(); // Limpia los campos del formulario
      })
      .catch((error) => {
        console.error("Error al enviar el formulario:", error);
        alert("Ocurrió un error al enviar el mensaje. Por favor, intentá nuevamente.");
      })
      .finally(() => {
        // Restaurar el botón a su estado normal
        btnEnviar.disabled = false;
        btnEnviar.innerHTML = contenidoOriginal;
      });
  });
}
