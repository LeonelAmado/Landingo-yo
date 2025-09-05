window.addEventListener("DOMContentLoaded", async function () {
  try {
    const footerContainer = document.getElementById("footer");
    if (footerContainer) {
      // Ajusta la ruta según la ubicación de tu footer.html
      const res = await fetch("/Footer/footer.html");
      const html = await res.text();
      footerContainer.innerHTML = html;
    }
  } catch (error) {
    console.error("Error cargando el footer:", error);
  }
});
