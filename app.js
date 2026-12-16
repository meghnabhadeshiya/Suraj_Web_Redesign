/* ==========================================================================
   Ilse Marlow — Lighttable Portfolio
   ========================================================================== */

const PROJECTS = [
  {
    series: "Figures",
    index: "01",
    aspect: "4 / 5",
    width: 270,
    x: 180,
    y: 140,
    src: "images/extra_01.jpg",
    caption: "Figures, 01"
  },
  {
    series: "Still Water",
    index: "01",
    aspect: "4 / 5",
    width: 270,
    x: 560,
    y: 120,
    src: "images/home_09.jpg",
    caption: "Still Water, 01"
  },
  {
    series: "City",
    index: "01",
    aspect: "3 / 2",
    width: 340,
    x: 960,
    y: 160,
    src: "images/home_10.jpg",
    caption: "City, 01"
  },
  {
    series: "Alentejo",
    index: "01",
    aspect: "4 / 5",
    width: 260,
    x: 1420,
    y: 130,
    src: "images/home_11.jpg",
    caption: "Alentejo, 01"
  },
  {
    series: "Figures",
    index: "02",
    aspect: "4 / 5",
    width: 270,
    x: 240,
    y: 580,
    src: "images/home_12.jpg",
    caption: "Figures, 02"
  },
  {
    series: "Still Water",
    index: "02",
    aspect: "3 / 2",
    width: 340,
    x: 640,
    y: 540,
    src: "images/home_13.jpg",
    caption: "Still Water, 02"
  },
  {
    series: "Figures",
    index: "03",
    aspect: "4 / 5",
    width: 260,
    x: 1100,
    y: 580,
    src: "images/home_14.jpg",
    caption: "Figures, 03"
  },
  {
    series: "Alentejo",
    index: "02",
    aspect: "4 / 5",
    width: 270,
    x: 1480,
    y: 540,
    src: "images/home_15.jpg",
    caption: "Alentejo, 02"
  },
  {
    series: "Still Water",
    index: "03",
    aspect: "4 / 5",
    width: 270,
    x: 200,
    y: 1020,
    src: "images/home_16.jpg",
    caption: "Still Water, 03"
  },
  {
    series: "Figures",
    index: "04",
    aspect: "3 / 2",
    width: 330,
    x: 600,
    y: 980,
    src: "images/home_17.jpg",
    caption: "Figures, 04"
  },
  {
    series: "Alentejo",
    index: "03",
    aspect: "4 / 5",
    width: 270,
    x: 1060,
    y: 1040,
    src: "images/home_18.jpg",
    caption: "Alentejo, 03"
  },
  {
    series: "Still Water",
    index: "04",
    aspect: "4 / 5",
    width: 270,
    x: 1450,
    y: 1000,
    src: "images/home_19.jpg",
    caption: "Still Water, 04"
  },
  {
    series: "City",
    index: "02",
    aspect: "3 / 2",
    width: 340,
    x: 1850,
    y: 150,
    src: "images/extra_02.jpg",
    caption: "City, 02"
  },
  {
    series: "Figures",
    index: "05",
    aspect: "4 / 5",
    width: 270,
    x: 1860,
    y: 560,
    src: "images/extra_03.jpg",
    caption: "Figures, 05"
  },
  {
    series: "Alentejo",
    index: "04",
    aspect: "3 / 2",
    width: 330,
    x: 1840,
    y: 1020,
    src: "images/extra_04.jpg",
    caption: "Alentejo, 04"
  },
  {
    series: "Still Water",
    index: "05",
    aspect: "4 / 5",
    width: 270,
    x: 360,
    y: 1380,
    src: "images/extra_05.jpg",
    caption: "Still Water, 05"
  },
  {
    series: "Figures",
    index: "06",
    aspect: "4 / 5",
    width: 270,
    x: 860,
    y: 1360,
    src: "images/extra_06.jpg",
    caption: "Figures, 06"
  }
];

// DOM Elements
const canvasViewport = document.getElementById("canvas-view");
const canvasStage = document.getElementById("canvas-stage");
const listView = document.getElementById("list-view");
const listGrid = document.getElementById("list-grid");
const btnCanvas = document.getElementById("btn-canvas");
const btnList = document.getElementById("btn-list");
const brandHome = document.getElementById("brand-home");

const contactTrigger = document.getElementById("contact-trigger");
const contactDialog = document.getElementById("contact-dialog");
const contactClose = document.getElementById("contact-close");

const infoDialog = document.getElementById("info-dialog");
const infoClose = document.getElementById("info-close");

const projectDialog = document.getElementById("project-dialog");
const projectClose = document.getElementById("project-close");
const projectDialogTitle = document.getElementById("project-dialog-title");
const projectDialogIndex = document.getElementById("project-dialog-index");
const projectDialogImg = document.getElementById("project-dialog-img");
const projectDialogCaption = document.getElementById("project-dialog-caption");

const loupe = document.getElementById("loupe");
const loupeImg = document.getElementById("loupe-img");
const LOUPE_SIZE = 160;
const LOUPE_ZOOM = 1.65;
let isHoveringPhoto = false;

// Canvas Panning State with Inertia
const STAGE_WIDTH = 2200;
const STAGE_HEIGHT = 1600;
let panX = -80;
let panY = -40;
let velocityX = 0;
let velocityY = 0;
let lastPointerX = 0;
let lastPointerY = 0;
let inertiaFrame = null;
let isDragging = false;
let hasDragged = false;
let startPointerX = 0;
let startPointerY = 0;
let startPanX = 0;
let startPanY = 0;

function stopInertia() {
  if (inertiaFrame !== null) {
    cancelAnimationFrame(inertiaFrame);
    inertiaFrame = null;
  }
}

function runInertia() {
  if (Math.abs(velocityX) < 0.2 && Math.abs(velocityY) < 0.2) {
    inertiaFrame = null;
    return;
  }
  panX += velocityX;
  panY += velocityY;
  velocityX *= 0.92;
  velocityY *= 0.92;
  applyPan();
  inertiaFrame = requestAnimationFrame(runInertia);
}

function clampPan() {
  const minX = Math.min(0, window.innerWidth - STAGE_WIDTH);
  const minY = Math.min(0, window.innerHeight - STAGE_HEIGHT);
  panX = Math.max(minX, Math.min(0, panX));
  panY = Math.max(minY, Math.min(0, panY));
}

function applyPan() {
  clampPan();
  canvasStage.style.transform = `translate3d(${panX}px, ${panY}px, 0)`;
}

function createPhotoCard(item, isCanvas) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo-card";
  button.setAttribute("aria-label", `${item.series} ${item.index}`);

  if (isCanvas) {
    button.style.left = `${item.x}px`;
    button.style.top = `${item.y}px`;
    button.style.width = `${item.width}px`;
  }

  const frame = document.createElement("div");
  frame.className = "photo-frame";
  frame.style.aspectRatio = item.aspect;

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = `${item.series} ${item.index}`;
  img.loading = "lazy";
  img.decoding = "async";
  img.draggable = false;

  frame.appendChild(img);

  frame.addEventListener("pointerenter", () => {
    if (isDragging) return;
    isHoveringPhoto = true;
    loupeImg.src = item.src;
    loupe.classList.add("is-active");
  });

  frame.addEventListener("pointermove", (e) => {
    if (isDragging) {
      loupe.classList.remove("is-active");
      return;
    }
    const rect = frame.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const loupeX = e.clientX - LOUPE_SIZE / 2;
    const loupeY = e.clientY - LOUPE_SIZE / 2;
    loupe.style.transform = `translate3d(${loupeX}px, ${loupeY}px, 0) scale(1)`;

    loupeImg.style.width = `${rect.width * LOUPE_ZOOM}px`;
    loupeImg.style.height = `${rect.height * LOUPE_ZOOM}px`;
    const imgX = LOUPE_SIZE / 2 - relX * LOUPE_ZOOM;
    const imgY = LOUPE_SIZE / 2 - relY * LOUPE_ZOOM;
    loupeImg.style.transform = `translate3d(${imgX}px, ${imgY}px, 0)`;
  });

  frame.addEventListener("pointerleave", () => {
    isHoveringPhoto = false;
    loupe.classList.remove("is-active");
  });

  const meta = document.createElement("div");
  meta.className = "photo-meta";

  const title = document.createElement("span");
  title.className = "photo-title";
  title.textContent = item.series;

  const index = document.createElement("span");
  index.className = "photo-index";
  index.textContent = item.index;

  meta.appendChild(title);
  meta.appendChild(index);

  button.appendChild(frame);
  button.appendChild(meta);

  button.addEventListener("click", () => {
    if (hasDragged) return;
    openProjectDialog(item);
  });

  return button;
}

function renderGalleries() {
  const canvasFrag = document.createDocumentFragment();
  const listFrag = document.createDocumentFragment();

  PROJECTS.forEach((item) => {
    canvasFrag.appendChild(createPhotoCard(item, true));
    listFrag.appendChild(createPhotoCard(item, false));
  });

  canvasStage.appendChild(canvasFrag);
  listGrid.appendChild(listFrag);

  requestAnimationFrame(() => {
    document.querySelectorAll(".photo-card").forEach((card) => {
      card.classList.add("is-visible");
    });
  });
}

// View Mode Switching
function setViewMode(mode) {
  const isCanvas = mode === "canvas";
  document.body.classList.toggle("mode-canvas", isCanvas);
  document.body.classList.toggle("mode-list", !isCanvas);

  canvasViewport.hidden = !isCanvas;
  listView.hidden = isCanvas;

  btnCanvas.classList.toggle("is-active", isCanvas);
  btnCanvas.setAttribute("aria-pressed", String(isCanvas));

  btnList.classList.toggle("is-active", !isCanvas);
  btnList.setAttribute("aria-pressed", String(!isCanvas));

  if (!isCanvas) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

btnCanvas.addEventListener("click", () => setViewMode("canvas"));
btnList.addEventListener("click", () => setViewMode("list"));

brandHome.addEventListener("click", (e) => {
  e.preventDefault();
  setViewMode("canvas");
  panX = -80;
  panY = -40;
  applyPan();
});

document.querySelector('[data-nav="projects"]').addEventListener("click", (e) => {
  e.preventDefault();
  setViewMode("list");
});

document.querySelector('[data-nav="info"]').addEventListener("click", (e) => {
  e.preventDefault();
  infoDialog.showModal();
});

// Pointer Dragging on Canvas
canvasViewport.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  stopInertia();
  isDragging = true;
  hasDragged = false;
  startPointerX = e.clientX;
  startPointerY = e.clientY;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  velocityX = 0;
  velocityY = 0;
  startPanX = panX;
  startPanY = panY;
  canvasViewport.classList.add("is-dragging");
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const dx = e.clientX - startPointerX;
  const dy = e.clientY - startPointerY;
  if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
    hasDragged = true;
  }
  velocityX = e.clientX - lastPointerX;
  velocityY = e.clientY - lastPointerY;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  panX = startPanX + dx;
  panY = startPanY + dy;
  applyPan();
});

window.addEventListener("pointerup", () => {
  if (!isDragging) return;
  isDragging = false;
  canvasViewport.classList.remove("is-dragging");
  if (hasDragged) {
    runInertia();
  }
  setTimeout(() => {
    hasDragged = false;
  }, 40);
});

// 2D Wheel / Trackpad Scrolling on Canvas
canvasViewport.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    panX -= e.deltaX;
    panY -= e.deltaY;
    applyPan();
  },
  { passive: false }
);

// Arrow Key Navigation on Canvas
canvasViewport.addEventListener("keydown", (e) => {
  const step = 80;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    panX += step;
    applyPan();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    panX -= step;
    applyPan();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    panY += step;
    applyPan();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    panY -= step;
    applyPan();
  }
});

// Dialogs
contactTrigger.addEventListener("click", () => contactDialog.showModal());
contactClose.addEventListener("click", () => contactDialog.close());
infoClose.addEventListener("click", () => infoDialog.close());
projectClose.addEventListener("click", () => projectDialog.close());

[contactDialog, infoDialog, projectDialog].forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
});

function openProjectDialog(item) {
  projectDialogTitle.textContent = item.series;
  projectDialogIndex.textContent = item.index;
  projectDialogImg.src = item.src;
  projectDialogImg.alt = `${item.series} ${item.index}`;
  projectDialogCaption.textContent = item.caption;
  projectDialog.showModal();
}

window.addEventListener("resize", applyPan);

// Initialize
renderGalleries();
applyPan();

// Subtle ambient drift on Canvas when idle
function ambientDrift() {
  if (
    document.body.classList.contains("mode-canvas") &&
    !isDragging &&
    !isHoveringPhoto &&
    inertiaFrame === null
  ) {
    panX -= 0.18;
    panY -= 0.06;
    const minX = Math.min(0, window.innerWidth - STAGE_WIDTH);
    const minY = Math.min(0, window.innerHeight - STAGE_HEIGHT);
    if (panX <= minX) panX = 0;
    if (panY <= minY) panY = 0;
    applyPan();
  }
  requestAnimationFrame(ambientDrift);
}
requestAnimationFrame(ambientDrift);
