/* =================================
   SWEETS - FORMULARIO DE CONTACTO
================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitButton = document.getElementById("submitButton");

// Servicio externo que recibe los mensajes del formulario.
const formSubmitUrl = "https://formsubmit.co/ajax/tobiasflores53@hotmail.com";

// Valida los campos antes de enviar.
function validateContactForm() {
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const asunto = document.getElementById("asunto");
    const mensaje = document.getElementById("mensaje");

    let isValid = true;

    [nombre, email, asunto, mensaje].forEach((field) => {
        field.classList.remove("is-invalid");
        field.classList.remove("is-valid");
    });

    // Validación del nombre.
    if (nombre.value.trim().length < 3) {
        nombre.classList.add("is-invalid");
        isValid = false;
    } else {
        nombre.classList.add("is-valid");
    }

    // Validación del correo electrónico.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(email.value.trim())) {
        email.classList.add("is-invalid");
        isValid = false;
    } else {
        email.classList.add("is-valid");
    }

    // Validación del asunto.
    if (!asunto.value) {
        asunto.classList.add("is-invalid");
        isValid = false;
    } else {
        asunto.classList.add("is-valid");
    }

    // Validación del mensaje.
    if (mensaje.value.trim().length < 10) {
        mensaje.classList.add("is-invalid");
        isValid = false;
    } else {
        mensaje.classList.add("is-valid");
    }

    return isValid;
}

// Limpia los mensajes de error cuando el usuario corrige un campo.
contactForm.querySelectorAll("input, select, textarea").forEach((field) => {

    field.addEventListener("input", () => {
        field.classList.remove("is-invalid");
        formStatus.textContent = "";
        formStatus.className = "contact-status";
    });

    field.addEventListener("change", () => {
        field.classList.remove("is-invalid");
        formStatus.textContent = "";
        formStatus.className = "contact-status";
    });

});

// Evento de envío del formulario.
contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    formStatus.textContent = "";
    formStatus.className = "contact-status";

    // Si hay errores, no permite continuar.
    if (!validateContactForm()) {
        formStatus.textContent = "Revisá los campos señalados antes de enviar el formulario.";
        formStatus.classList.add("status-error");

        const firstInvalidField = contactForm.querySelector(".is-invalid");

        if (firstInvalidField) {
            firstInvalidField.focus();
        }

        return;
    }

    // Campo trampa para reducir envíos automáticos de spam.
    if (contactForm.elements["_honey"].value !== "") {
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";
    formStatus.textContent = "Estamos enviando tu mensaje...";

    try {

        const response = await fetch(formSubmitUrl, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify(
                Object.fromEntries(new FormData(contactForm).entries())
            )
        });

        const result = await response.json();

        if (
            !response.ok ||
            result.success === "false" ||
            result.success === false
        ) {
            throw new Error(result.message || "No se pudo enviar el mensaje.");
        }

        // Limpia el formulario después del envío exitoso.
        contactForm.reset();

        contactForm.querySelectorAll(".is-valid, .is-invalid").forEach((field) => {
            field.classList.remove("is-valid", "is-invalid");
        });

        formStatus.textContent = "¡Gracias por escribirnos! Tu mensaje fue enviado correctamente.";
        formStatus.classList.add("status-success");

    } catch (error) {

        formStatus.textContent = "No pudimos enviar tu mensaje. Comprobá tu conexión e intentá nuevamente.";
        formStatus.classList.add("status-error");

        console.error("Error al enviar el formulario:", error);

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Enviar mensaje";

    }

});