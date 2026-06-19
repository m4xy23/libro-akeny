window.AkenyBook = window.AkenyBook || {};

document.addEventListener("DOMContentLoaded", () => {
  const app = window.AkenyBook;
  const intro = document.getElementById("intro");
  const bookApp = document.getElementById("bookApp");
  const openBookButton = document.getElementById("openBookBtn");

  openBookButton?.addEventListener("click", async () => {
    intro?.classList.add("hidden");
    bookApp?.classList.remove("hidden");
    app.showPage?.(0);
    await app.startMusic?.();
  });

  const counter = document.getElementById("loveCounter");
  if (counter) {
    const start = new Date("2025-12-08T00:00:00");
    const now = new Date();
    const difference = now.getTime() - start.getTime();

    if (difference < 0) {
      counter.textContent = "Nuestra historia comenzó el 8 de diciembre de 2025 ♡";
    } else {
      const days = Math.floor(difference / 86_400_000);
      counter.textContent = `Llevamos ${days} días escribiendo nuestra historia ♡`;
    }
  }

  // Helpful error messages for missing local files.
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.alt = `No se encontró la imagen: ${image.getAttribute("src")}`;
      image.classList.add("broken-image");
      console.error("Imagen no encontrada:", image.getAttribute("src"));
    });
  });
});
