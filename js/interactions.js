window.AkenyBook =
  window.AkenyBook || {};

document.addEventListener(
  "DOMContentLoaded",
  () => {
    const app = window.AkenyBook;

    const get = (id) =>
      document.getElementById(id);

    const reveal = (id) => {
      const element = get(id);

      if (element) {
        element.classList.remove("hidden");
      }
    };

    const toggle = (id) => {
      const element = get(id);

      if (element) {
        element.classList.toggle("hidden");
      }
    };

    /* ==========================================
       CORAZONES FLOTANTES
       ========================================== */

    app.createHearts = (
      amount = 24,
      celebration = true
    ) => {
      const layer = get(
        celebration
          ? "celebrationLayer"
          : "ambientHearts"
      );

      if (!layer) {
        return;
      }

      const symbols = celebration
        ? ["💖", "💕", "♡", "✨"]
        : ["♡", "♥"];

      for (
        let index = 0;
        index < amount;
        index += 1
      ) {
        const heart =
          document.createElement("span");

        heart.className =
          celebration
            ? "celebration-heart"
            : "ambient-heart";

        heart.textContent =
          symbols[
            Math.floor(
              Math.random() *
              symbols.length
            )
          ];

        heart.style.left =
          `${Math.random() * 100}vw`;

        heart.style.setProperty(
          "--drift",
          `${Math.random() * 180 - 90}px`
        );

        heart.style.fontSize =
          `${
            Math.random() * 18 +
            (celebration ? 18 : 10)
          }px`;

        heart.style.animationDuration =
          `${
            Math.random() *
              (celebration ? 2.5 : 5) +
            (celebration ? 3 : 7)
          }s`;

        heart.style.animationDelay =
          `${Math.random() * 1.2}s`;

        heart.style.color =
          celebration
            ? ""
            : "rgba(201, 79, 121, 0.48)";

        layer.appendChild(heart);

        window.setTimeout(
          () => {
            heart.remove();
          },
          celebration
            ? 7000
            : 13000
        );
      }
    };

    /* Corazones ambientales */

    const ambientTimer =
      window.setInterval(
        () => {
          if (!document.hidden) {
            app.createHearts(
              3,
              false
            );
          }
        },
        1500
      );

    app.createHearts(
      12,
      false
    );

    window.addEventListener(
      "beforeunload",
      () => {
        clearInterval(
          ambientTimer
        );
      }
    );

    /* ==========================================
       PÁGINA 2: TRABAJO
       ========================================== */

    get("workRevealBtn")
      ?.addEventListener(
        "click",
        () => {
          reveal(
            "workMessage"
          );

          app.createHearts(
            8
          );
        }
      );

    /* ==========================================
       PÁGINA 3: CORAZONES
       ========================================== */

    document
      .querySelectorAll(
        ".memory-heart"
      )
      .forEach(
        (button) => {
          button.addEventListener(
            "click",
            () => {
              document
                .querySelectorAll(
                  ".memory-heart"
                )
                .forEach(
                  (heart) => {
                    heart.classList.remove(
                      "active-heart"
                    );
                  }
                );

              button.classList.add(
                "active-heart"
              );

              const message =
                get(
                  "heartStackMessage"
                );

              if (message) {
                message.textContent =
                  button.dataset.message ||
                  "";
              }

              app.createHearts(
                6
              );
            }
          );
        }
      );

    /* ==========================================
       PÁGINA 4: SOBRE
       ========================================== */

    get("openEnvelopeBtn")
      ?.addEventListener(
        "click",
        () => {
          get("envelope")
            ?.classList.toggle(
              "open"
            );
        }
      );

    get("answerBtn")
      ?.addEventListener(
        "click",
        () => {
          reveal(
            "answerText"
          );

          app.createHearts(
            18
          );
        }
      );

    /* ==========================================
       PÁGINA 5: PEDIDA
       ========================================== */

    document
      .querySelectorAll(
        ".proposal-item"
      )
      .forEach(
        (button) => {
          button.addEventListener(
            "click",
            () => {
              const caption =
                get(
                  "proposalCaption"
                );

              if (caption) {
                caption.textContent =
                  button.dataset.caption ||
                  "";
              }
            }
          );
        }
      );

    get("ringBoxBtn")
      ?.addEventListener(
        "click",
        () => {
          toggle(
            "ringBox"
          );

          app.createHearts(
            22
          );
        }
      );

    /* ==========================================
       PÁGINA 6: LUNA
       ========================================== */

    get("moonBtn")
      ?.addEventListener(
        "click",
        () => {
          toggle(
            "nightMessage"
          );
        }
      );

    /* ==========================================
       PÁGINA 7: LADO DIVERTIDO
       ========================================== */

    const spinButton =
      get("spinBtn");

    const funMemory =
      get("funMemory");

    if (
      spinButton &&
      funMemory
    ) {
      spinButton.addEventListener(
        "click",
        () => {
          /*
           * Se elimina la clase primero para
           * permitir que la animación vuelva
           * a ejecutarse en cada clic.
           */

          spinButton.classList.remove(
            "spinning"
          );

          /*
           * Esta lectura fuerza al navegador
           * a reiniciar la animación CSS.
           */

          void spinButton.offsetWidth;

          spinButton.classList.add(
            "spinning"
          );

          funMemory.classList.remove(
            "hidden"
          );

          app.createHearts(
            10
          );

          window.setTimeout(
            () => {
              spinButton.classList.remove(
                "spinning"
              );
            },
            1300
          );
        }
      );
    }

    /* ==========================================
       PÁGINA 8: VISOR DE FOTOGRAFÍAS
       ========================================== */

    const portraits = [
      [
        "assets/fotos/foto-12.png",
        "Hermosa y única."
      ],
      [
        "assets/fotos/foto-13.png",
        "Hermosa incluso cuando haces tus caras más extrañas."
      ],
      [
        "assets/fotos/foto-14.png",
        "Mi lugar seguro."
      ],
      [
        "assets/fotos/foto-15.png",
        "La niña que alegra mis días."
      ],
      [
        "assets/fotos/foto-16.png",
        "La persona con quien quiero construir mi vida."
      ],
      [
        "assets/fotos/foto-17.png",
        "Mi amore precioso."
      ]
    ];

    get("eyeSlider")
      ?.addEventListener(
        "input",
        (event) => {
          const index =
            Number(
              event.target.value
            );

          const selected =
            portraits[index];

          const image =
            get("eyePortrait");

          const message =
            get("eyeMessage");

          if (
            image &&
            selected
          ) {
            image.src =
              selected[0];
          }

          if (
            message &&
            selected
          ) {
            message.textContent =
              selected[1];
          }
        }
      );

    /* ==========================================
       PÁGINA 9: FLORES
       ========================================== */

    document
      .querySelectorAll(
        ".flower"
      )
      .forEach(
        (flower) => {
          flower.addEventListener(
            "click",
            () => {
              document
                .querySelectorAll(
                  ".flower"
                )
                .forEach(
                  (item) => {
                    item.classList.remove(
                      "flower-open"
                    );
                  }
                );

              flower.classList.add(
                "flower-open"
              );

              const message =
                get(
                  "flowerMessage"
                );

              if (message) {
                message.textContent =
                  flower.dataset.quality ||
                  "";
              }

              app.createHearts(
                5
              );
            }
          );
        }
      );

    /* ==========================================
       PÁGINA 10: RECUERDOS
       ========================================== */

    get("explosionBtn")
      ?.addEventListener(
        "click",
        () => {
          toggle(
            "memoriesPanel"
          );

          app.createHearts(
            14
          );
        }
      );

    /* ==========================================
       PÁGINA 11: FUTURO
       ========================================== */

    get("futureSlider")
      ?.addEventListener(
        "input",
        (event) => {
          const value =
            Number(
              event.target.value
            );

          const maxMovement =
            31;

          const movement =
            (
              value /
              100
            ) *
            maxMovement;

          const first =
            get("personOne");

          const second =
            get("personTwo");

          if (first) {
            first.style.left =
              `${5 + movement}%`;
          }

          if (second) {
            second.style.right =
              `${5 + movement}%`;
          }

          if (
            value >= 92
          ) {
            reveal(
              "futureMessage"
            );

            if (
              !event
                .target
                .dataset
                .celebrated
            ) {
              event
                .target
                .dataset
                .celebrated =
                "true";

              app.createHearts(
                24
              );
            }
          } else {
            get(
              "futureMessage"
            )
              ?.classList
              .add(
                "hidden"
              );

            delete event
              .target
              .dataset
              .celebrated;
          }
        }
      );

    /* ==========================================
       PÁGINA 12: CARTA FINAL
       ========================================== */

    get("openLetterBtn")
      ?.addEventListener(
        "click",
        () => {
          toggle(
            "finalLetter"
          );
        }
      );

    get("yesBtn")
      ?.addEventListener(
        "click",
        () => {
          reveal(
            "finalMessage"
          );

          app.createHearts(
            55
          );
        }
      );
  }
);