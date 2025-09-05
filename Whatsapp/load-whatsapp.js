window.addEventListener("DOMContentLoaded", async function () {
  try {
    const container = document.getElementById("whatsapp");
    if (container) {
      const res = await fetch("/Whatsapp/whatsapp.html");
      const html = await res.text();
      container.innerHTML = html;
    }
  } catch (error) {
    console.error("Error cargando el botón de WhatsApp:", error);
  }
});
