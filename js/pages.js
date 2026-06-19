window.AkenyBook = window.AkenyBook || {};

document.addEventListener("DOMContentLoaded", () => {
  const app = window.AkenyBook;
  app.pages = Array.from(document.querySelectorAll(".page"));
  app.currentPage = 0;

  const previousButton = document.getElementById("prevBtn");
  const nextButton = document.getElementById("nextBtn");
  const indicator = document.getElementById("pageIndicator");

  app.showPage = (index) => {
    if (!app.pages.length) return;

    const safeIndex = Math.max(0, Math.min(index, app.pages.length - 1));
    app.currentPage = safeIndex;

    app.pages.forEach((page, position) => {
      page.classList.toggle("active", position === safeIndex);
    });

    if (indicator) {
      indicator.textContent = `Página ${safeIndex + 1} de ${app.pages.length}`;
    }

    if (previousButton) previousButton.disabled = safeIndex === 0;
    if (nextButton) nextButton.disabled = safeIndex === app.pages.length - 1;

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  previousButton?.addEventListener("click", () => {
    app.showPage(app.currentPage - 1);
  });

  nextButton?.addEventListener("click", () => {
    app.showPage(app.currentPage + 1);
  });

  document.querySelectorAll("[data-go-next]").forEach((button) => {
    button.addEventListener("click", () => {
      app.showPage(app.currentPage + 1);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (document.getElementById("bookApp")?.classList.contains("hidden")) return;

    if (event.key === "ArrowRight") app.showPage(app.currentPage + 1);
    if (event.key === "ArrowLeft") app.showPage(app.currentPage - 1);
  });

  app.showPage(0);
});
