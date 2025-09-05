// Carrusel de imágenes con transición horizontal
document.addEventListener("DOMContentLoaded", function () {
  const carouselImages = document.querySelector(".carousel-images");
  const images = document.querySelectorAll(".carousel-image");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let currentIndex = 0;

  function updateCarousel() {
    carouselImages.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  // Inicializar estilos
  carouselImages.style.display = "flex";
  carouselImages.style.transition =
    "transform 0.5s cubic-bezier(0.77,0,0.18,1)";
  images.forEach((img) => {
    img.style.minWidth = "100%";
    img.style.maxWidth = "100%";
    img.style.objectFit = "contain";
    img.style.display = "block";
  });

  updateCarousel();

  prevBtn.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % images.length;
    updateCarousel();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".profile-img").forEach(function (img) {
    img.addEventListener("click", function (e) {
      e.stopPropagation();
      // Alterna la clase enlarged
      if (!img.classList.contains("enlarged")) {
        // Quita enlarged de cualquier otra imagen
        document
          .querySelectorAll(".profile-img.enlarged")
          .forEach(function (other) {
            other.classList.remove("enlarged");
          });
        img.classList.add("enlarged");
        // Agrega listener para cerrar al hacer clic fuera
        setTimeout(function () {
          document.addEventListener("click", closeEnlarged, { once: true });
        }, 10);
      } else {
        img.classList.remove("enlarged");
      }
    });
  });
  function closeEnlarged(e) {
    document.querySelectorAll(".profile-img.enlarged").forEach(function (img) {
      img.classList.remove("enlarged");
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  // Menús desplegables tipo dropdown (multi)
  document.querySelectorAll(".dropdown").forEach(function (dropdown) {
    var dropbtn = dropdown.querySelector(".nav-btn-landingo");
    if (!dropbtn) return;
    dropbtn.addEventListener("click", function (e) {
      e.stopPropagation();
      // Cerrar otros menús
      document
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
    document
      .querySelectorAll(".dropdown.open")
      .forEach(function (openDropdown) {
        if (!openDropdown.contains(e.target)) {
          openDropdown.classList.remove("open");
        }
      });
  });
});
