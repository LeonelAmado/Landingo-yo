// filepath: c:\Users\PC\Desktop\Programacion\Landingo\Landingo\load_subir.js
console.log("holaaaaaaaa 1");

window.addEventListener("DOMContentLoaded", async function () {
  try {
    const res = await fetch("/Boton-subir/subir.html");
    const html = await res.text();
    document.querySelector(".boton-subir").innerHTML = html;
    // Funcionalidad de scroll al hacer clic
    const btn = document.getElementById("btn-subir");
    if (btn) {
      btn.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      );
    }
  } catch (error) {
    console.error("Error cargando el botón subir:", error);
  }
});
