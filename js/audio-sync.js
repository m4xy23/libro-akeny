window.AkenyBook = window.AkenyBook || {};

document.addEventListener("DOMContentLoaded", () => {
  const app = window.AkenyBook;
  const audio = document.getElementById("backgroundMusic");
  const musicButton = document.getElementById("musicBtn");
  const timeLabel = document.getElementById("songTime");
  const progress = document.getElementById("songProgress");

  app.audio = audio;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${rest}`;
  };

  const updateButton = () => {
    if (!musicButton || !audio) return;
    musicButton.textContent = audio.paused ? "▶" : "Ⅱ";
    musicButton.setAttribute(
      "aria-label",
      audio.paused ? "Reproducir música" : "Pausar música"
    );
  };

  app.startMusic = async () => {
    if (!audio) return false;

    try {
      await audio.play();
      updateButton();
      return true;
    } catch (error) {
      console.warn("El navegador bloqueó el audio hasta que el usuario interactúe.", error);
      updateButton();
      return false;
    }
  };

  musicButton?.addEventListener("click", async () => {
    if (!audio) return;

    if (audio.paused) {
      await app.startMusic();
    } else {
      audio.pause();
      updateButton();
    }
  });

  audio?.addEventListener("loadedmetadata", () => {
    if (progress) {
      progress.max = Number.isFinite(audio.duration) ? audio.duration : 100;
    }
    if (timeLabel) {
      timeLabel.textContent = `0:00 / ${formatTime(audio.duration)}`;
    }
  });

  audio?.addEventListener("timeupdate", () => {
    if (progress && !progress.matches(":active")) {
      progress.value = audio.currentTime;
    }
    if (timeLabel) {
      timeLabel.textContent =
        `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    }
  });

  audio?.addEventListener("play", updateButton);
  audio?.addEventListener("pause", updateButton);
  audio?.addEventListener("ended", updateButton);

  progress?.addEventListener("input", () => {
    if (audio) audio.currentTime = Number(progress.value);
  });

  updateButton();
});
