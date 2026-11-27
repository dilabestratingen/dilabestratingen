document.getElementById("year").textContent = new Date().getFullYear();

const photoDialog = document.querySelector(".photo-dialog");
const dialogImage = photoDialog.querySelector(".dialog-image");
const photoTitle = document.getElementById("photo-title");

document.querySelectorAll(".project").forEach((project) => {
  project.addEventListener("click", () => {
    dialogImage.src = project.dataset.image;
    dialogImage.alt = project.querySelector("img").alt;
    photoTitle.textContent = project.dataset.caption;
    photoDialog.showModal();
  });
});

photoDialog.querySelector(".close-dialog").addEventListener("click", () => {
  photoDialog.close();
});

photoDialog.addEventListener("click", (event) => {
  const bounds = photoDialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  ) {
    photoDialog.close();
  }
});

const gallery = document.querySelector(".projects");
const slider = gallery.querySelector(".project-slider");
const track = gallery.querySelector(".project-grid");
const photos = [...track.querySelectorAll(".project")];
const controls = gallery.querySelector(".gallery-controls");
const pageLabel = controls.querySelector(".gallery-page");
const pauseButton = controls.querySelector(".gallery-pause");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let page = 0;
let paused = reducedMotion.matches;
let pointerInside = false;

function showPage(nextPage) {
  page = (nextPage + 2) % 2;
  track.dataset.page = String(page);
  photos.forEach((photo, index) => {
    const visible = Math.floor(index / 3) === page;
    photo.inert = !visible;
    photo.setAttribute("aria-hidden", String(!visible));
  });
  pageLabel.textContent = `${page + 1} / 2`;
  pageLabel.setAttribute("aria-label", `Fotogroep ${page + 1} van 2`);
}

function updatePauseButton() {
  pauseButton.textContent = paused ? "Afspelen" : "Pauze";
  pauseButton.setAttribute(
    "aria-label",
    paused ? "Automatisch wisselen starten" : "Automatisch wisselen pauzeren",
  );
}

controls.querySelector(".gallery-previous").addEventListener("click", () => showPage(page - 1));
controls.querySelector(".gallery-next").addEventListener("click", () => showPage(page + 1));
pauseButton.addEventListener("click", () => {
  paused = !paused;
  updatePauseButton();
});
gallery.addEventListener("pointerenter", () => { pointerInside = true; });
gallery.addEventListener("pointerleave", () => { pointerInside = false; });
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) {
    paused = true;
    updatePauseButton();
  }
});

showPage(0);
updatePauseButton();
slider.classList.add("is-ready");
controls.hidden = false;

window.setInterval(() => {
  if (!paused && !pointerInside && !document.hidden && !photoDialog.open && !gallery.matches(":focus-within")) {
    showPage(page + 1);
  }
}, 6000);

const christmasEnds = new Date(2026, 11, 27);
const snowfall = document.querySelector(".snowfall");
const snowToggle = document.querySelector(".snow-toggle");
const snowToggleLabel = snowToggle.querySelector(".snow-toggle-label");
const christmasSnowman = document.querySelector(".christmas-snowman");

if (new Date() < christmasEnds) {
  let snowEnabled = true;
  const flakeCount = window.matchMedia("(max-width: 480px)").matches ? 14 : 24;

  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
    flake.style.setProperty("--snow-size", `${10 + Math.random() * 12}px`);
    flake.style.setProperty("--snow-duration", `${12 + Math.random() * 12}s`);
    flake.style.setProperty("--snow-delay", `${-Math.random() * 24}s`);
    flake.style.setProperty("--snow-drift", `${Math.random() * 100 - 50}px`);
    snowfall.append(flake);
  }

  function updateSnow() {
    const christmasActive = new Date() < christmasEnds;
    const available = christmasActive && !reducedMotion.matches;
    christmasSnowman.hidden = !christmasActive;
    snowfall.hidden = !available || !snowEnabled;
    snowToggle.hidden = !available;
    snowToggle.setAttribute("aria-pressed", String(snowEnabled));
    snowToggleLabel.textContent = snowEnabled ? "Sneeuw uit" : "Sneeuw aan";
  }

  snowToggle.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    updateSnow();
  });
  reducedMotion.addEventListener("change", updateSnow);
  document.addEventListener("visibilitychange", () => {
    snowfall.classList.toggle("is-paused", document.hidden);
  });
  snowfall.classList.toggle("is-paused", document.hidden);
  updateSnow();

  const expiryTimer = window.setInterval(() => {
    updateSnow();
    if (new Date() >= christmasEnds) {
      window.clearInterval(expiryTimer);
    }
  }, 60000);
}
