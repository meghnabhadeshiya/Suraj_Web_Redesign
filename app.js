/* ==========================================================================
   Ilse Marlow — Lighttable Portfolio
   ========================================================================== */

const PROJECTS = [
  {
    series: "Figures",
    index: "01",
    aspect: "4 / 5",
    width: 350,
    x: 60,
    y: 80,
    src: "images/extra_01.jpg",
    caption: "Figures, 01"
  },
  {
    series: "Still Water",
    index: "01",
    aspect: "4 / 5",
    width: 350,
    x: 450,
    y: 70,
    src: "images/home_09.jpg",
    caption: "Still Water, 01"
  },
  {
    series: "City",
    index: "01",
    aspect: "3 / 2",
    width: 440,
    x: 840,
    y: 90,
    src: "images/home_10.jpg",
    caption: "City, 01"
  },
  {
    series: "Alentejo",
    index: "01",
    aspect: "4 / 5",
    width: 340,
    x: 1320,
    y: 75,
    src: "images/home_11.jpg",
    caption: "Alentejo, 01"
  },
  {
    series: "Figures",
    index: "02",
    aspect: "4 / 5",
    width: 350,
    x: 90,
    y: 560,
    src: "images/home_12.jpg",
    caption: "Figures, 02"
  },
  {
    series: "Still Water",
    index: "02",
    aspect: "3 / 2",
    width: 440,
    x: 480,
    y: 540,
    src: "images/home_13.jpg",
    caption: "Still Water, 02"
  },
  {
    series: "Figures",
    index: "03",
    aspect: "4 / 5",
    width: 340,
    x: 960,
    y: 440,
    src: "images/home_14.jpg",
    caption: "Figures, 03"
  },
  {
    series: "Alentejo",
    index: "02",
    aspect: "4 / 5",
    width: 350,
    x: 1340,
    y: 540,
    src: "images/home_15.jpg",
    caption: "Alentejo, 02"
  },
  {
    series: "Still Water",
    index: "03",
    aspect: "4 / 5",
    width: 350,
    x: 70,
    y: 1040,
    src: "images/home_16.jpg",
    caption: "Still Water, 03"
  },
  {
    series: "Figures",
    index: "04",
    aspect: "3 / 2",
    width: 430,
    x: 460,
    y: 900,
    src: "images/home_17.jpg",
    caption: "Figures, 04"
  },
  {
    series: "Alentejo",
    index: "03",
    aspect: "4 / 5",
    width: 350,
    x: 930,
    y: 920,
    src: "images/home_18.jpg",
    caption: "Alentejo, 03"
  },
  {
    series: "Still Water",
    index: "04",
    aspect: "4 / 5",
    width: 350,
    x: 1320,
    y: 1020,
    src: "images/home_19.jpg",
    caption: "Still Water, 04"
  },
  {
    series: "City",
    index: "02",
    aspect: "3 / 2",
    width: 440,
    x: 1710,
    y: 80,
    src: "images/extra_02.jpg",
    caption: "City, 02"
  },
  {
    series: "Figures",
    index: "05",
    aspect: "4 / 5",
    width: 350,
    x: 1730,
    y: 440,
    src: "images/extra_03.jpg",
    caption: "Figures, 05"
  },
  {
    series: "Alentejo",
    index: "04",
    aspect: "3 / 2",
    width: 430,
    x: 1710,
    y: 920,
    src: "images/extra_04.jpg",
    caption: "Alentejo, 04"
  },
  {
    series: "Still Water",
    index: "05",
    aspect: "4 / 5",
    width: 350,
    x: 480,
    y: 1260,
    src: "images/extra_05.jpg",
    caption: "Still Water, 05"
  },
  {
    series: "Figures",
    index: "06",
    aspect: "4 / 5",
    width: 350,
    x: 900,
    y: 1390,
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

// Canvas Panning State with Seamless Per-Card Infinite Wrap & Inertia
let STAGE_WIDTH = 2250;
let STAGE_HEIGHT = 2200;
let panX = 0;
let panY = 0;
const canvasCards = [];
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

function wrapCard(val, size, pad) {
  return ((((val + pad) % size) + size) % size) - pad;
}

const colTotalHeights = [1800, 1800, 1800, 1800, 1800];

function applyPan() {
  canvasCards.forEach(({ el, x, y, col }) => {
    const wx = wrapCard(x + panX, STAGE_WIDTH, 440);
    const colH = colTotalHeights[col] || STAGE_HEIGHT;
    const wy = wrapCard(y + panY, colH, 560);
    el.style.transform = `translate3d(${wx}px, ${wy}px, 0)`;
  });
}

function createPhotoCard(item, isCanvas) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo-card";
  button.setAttribute("aria-label", `${item.series} ${item.index}`);

  if (isCanvas) {
    button.style.left = "0px";
    button.style.top = "0px";
    button.style.width = `${item.width}px`;
    canvasCards.push({ el: button, x: item.x, y: item.y, col: item.col || 0 });
  }

  const frame = document.createElement("div");
  frame.className = "photo-frame";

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

function layoutCanvasColumns() {
  const isMobile = window.innerWidth <= 768;
  const colOffsets = isMobile ? [16, 48, 24] : [20, 60, 10, 50, 30];
  const colHeights = [...colOffsets];
  const colCount = isMobile ? 3 : 5;
  const cardWidth = isMobile ? 240 : 420;
  const colWidth = isMobile ? 264 : 450;
  const rowGap = isMobile ? 24 : 36;

  STAGE_WIDTH = colCount * colWidth;

  canvasCards.forEach((card, idx) => {
    const col = idx % colCount;
    card.col = col;
    card.x = 16 + col * colWidth;
    card.y = colHeights[col];
    card.el.style.width = `${cardWidth}px`;
    const h = card.el.offsetHeight || (isMobile ? 320 : 520);
    colHeights[col] += h + rowGap;
  });

  colHeights.forEach((h, i) => {
    colTotalHeights[i] = Math.max(h, 900);
  });
  STAGE_HEIGHT = Math.max(...colHeights, 1400);
  applyPan();
}

function renderGalleries() {
  const canvasFrag = document.createDocumentFragment();
  const listFrag = document.createDocumentFragment();

  PROJECTS.forEach((item, idx) => {
    const cardItem = {
      ...item,
      x: 20 + (idx % 5) * 450,
      y: 20 + Math.floor(idx / 5) * 560,
      width: 420
    };
    canvasFrag.appendChild(createPhotoCard(cardItem, true));
    listFrag.appendChild(createPhotoCard(item, false));
  });

  canvasStage.appendChild(canvasFrag);
  listGrid.appendChild(listFrag);

  // Reflow columns once images load so tall portraits never overlap and landscape cards have tight vertical gaps
  canvasStage.querySelectorAll("img").forEach((img) => {
    if (img.complete) {
      layoutCanvasColumns();
    } else {
      img.addEventListener("load", layoutCanvasColumns, { once: true });
    }
  });
  layoutCanvasColumns();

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

// Info link navigates directly to info.html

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

window.addEventListener("resize", layoutCanvasColumns);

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
