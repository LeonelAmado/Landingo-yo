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
    event.preventDefault();

    // Simulación de envío exitoso
    formMessage.textContent =
      "Mensaje enviado. En breve nos pondremos en contacto contigo.";
    formMessage.style.color = "var(--color-primary)";
    contactForm.reset();
  });
});
