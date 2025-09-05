window.addEventListener("DOMContentLoaded", function () {
  var headerContainer = document.getElementById("header");
  if (headerContainer) {
    fetch("/header.html")
      .then(function (response) {
        return response.text();
      })
      .then(function (html) {
        headerContainer.innerHTML = html;
        // Funcionalidades del header (menú desplegable y perfil)
        // Menús desplegables tipo dropdown (multi)
        headerContainer
          .querySelectorAll(".dropdown")
          .forEach(function (dropdown) {
            var dropbtn = dropdown.querySelector(".nav-btn-landingo");
            if (!dropbtn) return;
            dropbtn.addEventListener("click", function (e) {
              e.stopPropagation();
              // Cerrar otros menús
              headerContainer
                .querySelectorAll(".dropdown.open")
                .forEach(function (openDropdown) {
                  if (openDropdown !== dropdown) {
                    openDropdown.classList.remove("open");
                  }
                });
              // Alternar el menú actual
              dropdown.classList.toggle("open");
            });
            // Accesibilidad: cerrar con Escape
            dropbtn.addEventListener("keydown", function (e) {
              if (e.key === "Escape") {
                dropdown.classList.remove("open");
              }
            });
          });
        // Cerrar el menú al hacer clic fuera
        document.addEventListener("click", function (e) {
          headerContainer
            .querySelectorAll(".dropdown.open")
            .forEach(function (openDropdown) {
              if (!openDropdown.contains(e.target)) {
                openDropdown.classList.remove("open");
              }
            });
        });
        // Efecto de imagen de perfil (si existe en el header)
        headerContainer
          .querySelectorAll(".profile-img")
          .forEach(function (img) {
            img.addEventListener("click", function (e) {
              e.stopPropagation();
              if (!img.classList.contains("enlarged")) {
                headerContainer
                  .querySelectorAll(".profile-img.enlarged")
                  .forEach(function (other) {
                    other.classList.remove("enlarged");
                  });
                img.classList.add("enlarged");
                setTimeout(function () {
                  document.addEventListener("click", closeEnlarged, {
                    once: true,
                  });
                }, 10);
              } else {
                img.classList.remove("enlarged");
              }
            });
          });
        function closeEnlarged(e) {
          headerContainer
            .querySelectorAll(".profile-img.enlarged")
            .forEach(function (img) {
              img.classList.remove("enlarged");
            });
        }
      });
  }
});
