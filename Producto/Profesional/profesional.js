document.addEventListener("DOMContentLoaded", () => {
  // Lógica para el menú hamburguesa
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const nav = document.querySelector(".nav");

  hamburgerMenu.addEventListener("click", () => {
    nav.classList.toggle("active");
    hamburgerMenu.classList.toggle("active");
  });

  // Cierra el menú al hacer clic en un enlace (en móvil)
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      hamburgerMenu.classList.remove("active");
    });
  });

  // Lógica para el formulario de contacto
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita el envío por defecto del formulario

    // Simulación de envío exitoso
    formMessage.textContent =
      "Mensaje enviado con éxito. ¡Gracias por contactarnos!";
    formMessage.style.color = "#28a745"; // Color verde para éxito
    contactForm.reset(); // Limpia los campos del formulario
  });
});
