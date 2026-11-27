document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const form = document.getElementById("reserva-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const personas = document.getElementById("personas").value;
      const modal = document.getElementById("modalidad").value;
      const platillo = document.getElementById("platillo").value.trim();

      const msg = [
        "Hola, me gustaría contactar a *Cenaduría Selecta* en Mexicali.",
        `• *Nombre:* ${nombre}`,
        `• *Personas:* ${personas}`,
        `• *Modalidad:* ${modal}`,
        platillo ? `• *Interés / platillo:* ${platillo}` : ""
      ].filter(Boolean).join("\n");

      window.open(`https://wa.me/526865524047?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }
});
