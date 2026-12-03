// Application state & UI controller for What Is Wrong With My Cookie?

const state = {
  category: "all",
  selectedDessert: null,
  multiplier: 1,
  diet: "classic",
  availableIngredients: new Set(),
  cameraStream: null,
  hasUploadedImage: false,
  lastCapturedFrame: null,
};

// DOM Elements
const views = {
  select: document.getElementById("view-select"),
  configure: document.getElementById("view-configure"),
  bake: document.getElementById("view-bake"),
};

const navPills = {
  select: document.getElementById("nav-select"),
  configure: document.getElementById("nav-configure"),
  bake: document.getElementById("nav-bake"),
};

const dessertGrid = document.getElementById("dessert-grid");
const tabButtons = document.querySelectorAll(".tab-btn");

// Step 2 elements
const selectedDessertName = document.getElementById("selected-dessert-name");
const quantityPresets = document.getElementById("quantity-presets");
const qtyMultiplierInput = document.getElementById("qty-multiplier");
const qtyYieldLabel = document.getElementById("qty-yield-label");
const dietOptions = document.getElementById("diet-options");
const pantryChecklist = document.getElementById("pantry-checklist");
const swapPreview = document.getElementById("swap-preview");
const swapList = document.getElementById("swap-list");

// Step 3 elements
const recipeTitle = document.getElementById("recipe-title");
const recipeModeBadge = document.getElementById("recipe-mode-badge");
const recipeYieldBadge = document.getElementById("recipe-yield-badge");
const recipeSummary = document.getElementById("recipe-summary");
const recipeStepsList = document.getElementById("recipe-steps-list");
const scaledIngredientsList = document.getElementById("scaled-ingredients-list");

// Scanner elements
const cameraVideo = document.getElementById("camera-video");
const previewImage = document.getElementById("preview-image");
const captureCanvas = document.getElementById("capture-canvas");
const cameraPlaceholder = document.getElementById("camera-placeholder");
const scanOverlay = document.getElementById("scan-overlay");
const btnStartCamera = document.getElementById("btn-start-camera");
const btnStopCamera = document.getElementById("btn-stop-camera");
const btnUploadPhoto = document.getElementById("btn-upload-photo");
const btnClearPhoto = document.getElementById("btn-clear-photo");
const btnScanNow = document.getElementById("btn-scan-now");
const btnDemoScan = document.getElementById("btn-demo-scan");
const photoUpload = document.getElementById("photo-upload");
const scanStageSelect = document.getElementById("scan-stage-select");
const diagnosisCard = document.getElementById("diagnosis-card");

// ---------- Navigation ----------
function showView(stepKey) {
  if (stepKey !== "bake" && state.cameraStream) {
    stopCamera();
  }
  Object.entries(views).forEach(([key, el]) => {
    const isTarget = key === stepKey;
    el.hidden = !isTarget;
    el.classList.toggle("active", isTarget);
    navPills[key].classList.toggle("active", isTarget);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navPills.select.addEventListener("click", () => showView("select"));
navPills.configure.addEventListener("click", () => {
  if (!state.selectedDessert) {
    selectDessert(DESSERTS[0]);
    return;
  }
  showView("configure");
});
navPills.bake.addEventListener("click", () => {
  if (!state.selectedDessert) {
    state.selectedDessert = DESSERTS[0];
    state.multiplier = 1;
    state.availableIngredients = new Set();
    selectedDessertName.textContent = state.selectedDessert.name;
    renderQuantityControls();
    renderPantryChecklist();
  }
  generateRecipeView();
  showView("bake");
});

document.getElementById("btn-back-select").addEventListener("click", () => showView("select"));
document.getElementById("btn-back-config").addEventListener("click", () => showView("configure"));

// ---------- Step 1: Dessert Tabs & Grid ----------
function renderDesserts() {
  const filtered =
    state.category === "all"
      ? DESSERTS
      : DESSERTS.filter((d) => d.category === state.category);

  dessertGrid.innerHTML = filtered
    .map(
      (d) => `
      <button type="button" class="dessert-card" data-id="${d.id}" role="listitem">
        <div class="watercolor-frame">
          <img
            class="watercolor-img"
            src="${d.image}"
            alt="Watercolor painting of ${d.name}"
            loading="lazy"
            onerror="this.hidden=true; this.nextElementSibling.hidden=false;"
          />
          <span class="watercolor-fallback" aria-hidden="true" hidden>${d.emoji}</span>
        </div>
        <h3>${d.name}</h3>
        <p>${d.description}</p>
        <div class="dessert-meta">
          <span>${d.baseYield} ${d.unit}</span>
          <span>⏱ ${d.prepTime}</span>
        </div>
      </button>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    state.category = btn.dataset.category;
    renderDesserts();
  });
});

dessertGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".dessert-card");
  if (!card) return;
  const dessert = DESSERTS.find((d) => d.id === card.dataset.id);
  if (!dessert) return;
  selectDessert(dessert);
});

// ---------- Step 2: Configure Quantity, Diet & Pantry ----------
function selectDessert(dessert) {
  state.selectedDessert = dessert;
  state.multiplier = 1;
  // Unchecked by default — user checks what they have
  state.availableIngredients = new Set();

  navPills.configure.disabled = false;
  navPills.bake.disabled = false;

  selectedDessertName.textContent = `${dessert.name}`;
  const configArt = document.getElementById("config-dessert-art");
  if (configArt) {
    configArt.src = dessert.image;
    configArt.alt = `Watercolor painting of ${dessert.name}`;
    configArt.hidden = false;
  }
  renderQuantityControls();
  renderPantryChecklist();
  updateSwapPreview();
  const toggleBtn = document.getElementById("btn-toggle-all-ingredients");
  if (toggleBtn) toggleBtn.textContent = "Check all";
  showView("configure");
}

function renderQuantityControls() {
  const d = state.selectedDessert;
  qtyMultiplierInput.value = state.multiplier;
  updateYieldLabel();

  quantityPresets.innerHTML = d.presets
    .map(
      (p) => `
      <button type="button" class="preset-btn ${p.mult === state.multiplier ? "active" : ""}" data-mult="${p.mult}">
        ${p.label}
      </button>
    `
    )
    .join("");
}

function updateYieldLabel() {
  const d = state.selectedDessert;
  const count = Math.max(1, Math.round(d.baseYield * state.multiplier));
  qtyYieldLabel.textContent = `${count} ${d.unit}`;
}

quantityPresets.addEventListener("click", (e) => {
  const btn = e.target.closest(".preset-btn");
  if (!btn) return;
  state.multiplier = parseFloat(btn.dataset.mult);
  renderQuantityControls();
});

document.getElementById("qty-minus").addEventListener("click", () => {
  state.multiplier = Math.max(0.5, +(state.multiplier - 0.5).toFixed(1));
  renderQuantityControls();
});

document.getElementById("qty-plus").addEventListener("click", () => {
  state.multiplier = Math.min(4, +(state.multiplier + 0.5).toFixed(1));
  renderQuantityControls();
});

qtyMultiplierInput.addEventListener("change", () => {
  const val = parseFloat(qtyMultiplierInput.value) || 1;
  state.multiplier = Math.min(4, Math.max(0.5, val));
  renderQuantityControls();
});

// Dietary radio cards
dietOptions.addEventListener("change", (e) => {
  if (e.target.name !== "diet") return;
  state.diet = e.target.value;
  dietOptions.querySelectorAll(".diet-card").forEach((card) => {
    card.classList.toggle("selected", card.querySelector("input").checked);
  });
  if (state.selectedDessert) {
    // Prune checked items that do not exist in the new dietary mode (e.g. egg in eggless/vegan)
    const validIds = new Set(getPantryGroups(state.selectedDessert, state.diet).flatMap((g) => g.items.map((i) => i.id)));
    state.availableIngredients = new Set([...state.availableIngredients].filter((id) => validIds.has(id)));
    renderPantryChecklist();
    updateSwapPreview();
    syncToggleAllButton();
  }
});

// Step-wise grouped pantry checklist
function renderPantryChecklist() {
  const d = state.selectedDessert;
  const groups = getPantryGroups(d, state.diet);
  pantryChecklist.innerHTML = groups
    .map(
      (grp) => `
      <div class="pantry-group">
        <h4 class="pantry-group-title">${grp.title}</h4>
        <ul class="ingredient-checklist">
          ${grp.items
            .map((ing) => {
              const checked = state.availableIngredients.has(ing.id) ? "checked" : "";
              return `
                <li class="pantry-item">
                  <label>
                    <input type="checkbox" data-ing-id="${ing.id}" ${checked} />
                    <span>${ing.name}</span>
                  </label>
                </li>
              `;
            })
            .join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

function syncToggleAllButton() {
  const toggleBtn = document.getElementById("btn-toggle-all-ingredients");
  if (!toggleBtn || !state.selectedDessert) return;
  const allItems = getPantryGroups(state.selectedDessert, state.diet).flatMap((g) => g.items);
  const allChecked = allItems.length > 0 && allItems.every((i) => state.availableIngredients.has(i.id));
  toggleBtn.textContent = allChecked ? "Uncheck all" : "Check all";
}

pantryChecklist.addEventListener("change", (e) => {
  const cb = e.target;
  if (!cb.dataset.ingId) return;
  if (cb.checked) {
    state.availableIngredients.add(cb.dataset.ingId);
  } else {
    state.availableIngredients.delete(cb.dataset.ingId);
  }
  syncToggleAllButton();
  updateSwapPreview();
});

document.getElementById("btn-toggle-all-ingredients").addEventListener("click", (e) => {
  const d = state.selectedDessert;
  const allItems = getPantryGroups(d, state.diet).flatMap((g) => g.items);
  const allChecked = allItems.every((i) => state.availableIngredients.has(i.id));
  if (allChecked) {
    state.availableIngredients.clear();
    e.target.textContent = "Check all";
  } else {
    allItems.forEach((i) => state.availableIngredients.add(i.id));
    e.target.textContent = "Uncheck all";
  }
  renderPantryChecklist();
  updateSwapPreview();
});

function updateSwapPreview() {
  const d = state.selectedDessert;
  const allItems = getPantryGroups(d, state.diet).flatMap((g) => g.items);
  if (state.availableIngredients.size === 0) {
    swapPreview.hidden = true;
    swapList.innerHTML = "";
    return;
  }

  // Warn only for missing core families (fat / sugar / binder / flour)
  const checkedItems = allItems.filter((i) => state.availableIngredients.has(i.id));
  const checkedFamilies = new Set(checkedItems.map((i) => i.family));
  const missingCore = [];

  for (const baseIng of d.ingredients) {
    const transformed = DIET_RULES[state.diet].transformIngredient(baseIng);
    if (FAT_IDS.has(baseIng.id) && !checkedFamilies.has("fat")) {
      missingCore.push(`<strong>Need a Fat:</strong> Check Butter, Ghee, or Oil (${transformed.swap})`);
    } else if (SUGAR_IDS.has(baseIng.id) && !checkedFamilies.has("sugar") && !missingCore.some((m) => m.includes("Sweetener"))) {
      missingCore.push(`<strong>Need a Sweetener:</strong> Check Sugar, Monk Fruit, Jaggery, or Sugar-Free`);
    } else if (baseIng.role === "binder" && !checkedFamilies.has("binder")) {
      missingCore.push(`<strong>Need a Binder:</strong> Check ${transformed.name} or an alternative (${transformed.swap})`);
    }
  }

  if (missingCore.length === 0) {
    swapPreview.hidden = true;
    swapList.innerHTML = "";
    return;
  }
  swapPreview.hidden = false;
  swapList.innerHTML = missingCore.map((m) => `<li>${m}</li>`).join("");
}

// ---------- Step 3: Recipe Generation ----------
document.getElementById("btn-generate-recipe").addEventListener("click", () => {
  generateRecipeView();
  navPills.bake.disabled = false;
  showView("bake");
});

function formatAmount(num) {
  const rounded = Math.round(num * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function generateRecipeView() {
  const d = state.selectedDessert;
  const dietRule = DIET_RULES[state.diet];
  const yieldCount = Math.max(1, Math.round(d.baseYield * state.multiplier));

  recipeTitle.textContent = `${d.name}`;
  const bakeArt = document.getElementById("bake-dessert-art");
  if (bakeArt) {
    bakeArt.src = d.image;
    bakeArt.alt = `Watercolor painting of ${d.name}`;
    bakeArt.hidden = false;
  }
  recipeModeBadge.textContent = dietRule.label;
  recipeYieldBadge.textContent = `${yieldCount} ${d.unit}`;
  recipeSummary.textContent = `${dietRule.note} Scan your bowl or tray anytime for instant CV feedback.`;

  // Build recipe from user's checked ingredients (in step-wise mixing order),
  // or fall back to standard diet-adapted recipe if nothing was checked
  const allItems = getPantryGroups(d, state.diet).flatMap((g) => g.items);
  const checkedItems = allItems.filter((i) => state.availableIngredients.has(i.id));
  const selectedList =
    checkedItems.length > 0
      ? checkedItems
      : d.ingredients.map((raw) => ({ ...dietRule.transformIngredient(raw) }));

  const adaptedIngredients = selectedList.map((ing) => ({
    ...ing,
    scaledAmount: formatAmount(ing.amount * state.multiplier),
    missingSwap: null,
  }));

  scaledIngredientsList.innerHTML = adaptedIngredients
    .map(
      (ing) => `
      <li>
        <div>
          <strong>${ing.name}</strong>
          ${ing.swapNote ? `<div class="ing-swap">✨ ${ing.swapNote}</div>` : ""}
          ${ing.missingSwap ? `<div class="ing-swap">🔁 Pantry swap: ${ing.missingSwap}</div>` : ""}
        </div>
        <span><strong>${ing.scaledAmount}</strong> ${ing.unit}</span>
      </li>
    `
    )
    .join("");

  // Render steps
  recipeStepsList.innerHTML = d.steps
    .map(
      (step, idx) => `
      <li class="recipe-step-item">
        <input type="checkbox" class="step-check" id="step-${idx}" />
        <label class="step-body" for="step-${idx}">
          <strong>Step ${idx + 1}: ${step.title}</strong>
          <p>${step.text}</p>
          <span class="visual-cue">${step.cue}</span>
        </label>
      </li>
    `
    )
    .join("");

  recipeStepsList.querySelectorAll(".step-check").forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".recipe-step-item").classList.toggle("done", cb.checked);
    });
  });

  diagnosisCard.hidden = true;
}

// Recipe subtabs (Steps vs Ingredients)
document.querySelectorAll(".subtab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".subtab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const target = btn.dataset.subtab;
    document.getElementById("subtab-steps").hidden = target !== "steps";
    document.getElementById("subtab-ingredients").hidden = target !== "ingredients";
  });
});

// ---------- Camera & CV Mistake Scanner ----------
async function startCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Camera API is unavailable here. Use localhost/HTTPS or upload a photo instead.");
    return;
  }

  try {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
    } catch {
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }

    state.cameraStream = stream;
    state.hasUploadedImage = false;
    photoUpload.value = "";
    previewImage.hidden = true;
    btnClearPhoto.hidden = true;
    cameraPlaceholder.hidden = true;
    cameraVideo.srcObject = stream;
    cameraVideo.hidden = false;
    await new Promise((resolve) => {
      if (cameraVideo.readyState >= 1) return resolve();
      cameraVideo.onloadedmetadata = () => resolve();
    });
    await cameraVideo.play().catch(() => {});
    btnStopCamera.hidden = false;
    btnScanNow.disabled = false;
  } catch (err) {
    alert(
      "Could not access camera (" +
        err.message +
        "). You can still upload a photo or use 'Simulate Mistake Scan'."
    );
  }
}

function stopCamera() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((t) => t.stop());
    state.cameraStream = null;
  }
  cameraVideo.srcObject = null;
  cameraVideo.hidden = true;
  btnStopCamera.hidden = true;
  if (!state.hasUploadedImage) {
    cameraPlaceholder.hidden = false;
    btnScanNow.disabled = true;
  }
}

function clearUploadedPhoto() {
  if (previewImage.src.startsWith("blob:")) {
    URL.revokeObjectURL(previewImage.src);
  }
  previewImage.removeAttribute("src");
  previewImage.hidden = true;
  state.hasUploadedImage = false;
  photoUpload.value = "";
  btnClearPhoto.hidden = true;
  if (!state.cameraStream) {
    cameraPlaceholder.hidden = false;
    btnScanNow.disabled = true;
  }
}

btnStartCamera.addEventListener("click", startCamera);
btnStopCamera.addEventListener("click", stopCamera);
btnClearPhoto.addEventListener("click", clearUploadedPhoto);
btnUploadPhoto?.addEventListener("click", () => photoUpload.click());

photoUpload.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  stopCamera();
  if (previewImage.src.startsWith("blob:")) {
    URL.revokeObjectURL(previewImage.src);
  }
  const url = URL.createObjectURL(file);
  previewImage.onload = () => {
    previewImage.hidden = false;
    cameraPlaceholder.hidden = true;
    state.hasUploadedImage = true;
    btnClearPhoto.hidden = false;
    btnScanNow.disabled = false;
  };
  previewImage.src = url;
});

function captureCurrentFrame() {
  const ctx = captureCanvas.getContext("2d");
  if (state.cameraStream && !cameraVideo.hidden) {
    if (!cameraVideo.videoWidth || !cameraVideo.videoHeight) return null;
    captureCanvas.width = cameraVideo.videoWidth;
    captureCanvas.height = cameraVideo.videoHeight;
    ctx.drawImage(cameraVideo, 0, 0, captureCanvas.width, captureCanvas.height);
    return captureCanvas.toDataURL("image/jpeg", 0.85);
  }
  if (state.hasUploadedImage && !previewImage.hidden) {
    if (!previewImage.naturalWidth || !previewImage.naturalHeight) return null;
    captureCanvas.width = previewImage.naturalWidth;
    captureCanvas.height = previewImage.naturalHeight;
    ctx.drawImage(previewImage, 0, 0, captureCanvas.width, captureCanvas.height);
    return captureCanvas.toDataURL("image/jpeg", 0.85);
  }
  return null;
}

/**
 * CV Model Integration Hook
 * Calls POST /api/analyze on the FastAPI backend when a camera/upload frame
 * is available, and falls back to simulated diagnostics if running statically.
 */
async function analyzeDessertFrame(imageDataUrl, context) {
  const dessert = context.dessert;
  const stage = context.stage;

  if (imageDataUrl) {
    const missingIngredients = dessert.ingredients
      .filter((i) => !state.availableIngredients.has(i.id))
      .map((i) => i.id);

    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: imageDataUrl,
        dessertId: dessert.id,
        stage,
        diet: context.diet,
        missingIngredients,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => res.statusText);
      throw new Error(`Vision API failed (${res.status}): ${errText}`);
    }
    const data = await res.json();
    return { ...data, analyzedFrame: true };
  }

  // Simulated fallback when using "Simulate Mistake Scan" or static server
  await new Promise((resolve) => setTimeout(resolve, 900));
  const diag = dessert.diagnostics[stage] || dessert.diagnostics.batter;

  const extraReminders = [...diag.reminders];
  if (!state.availableIngredients.has("white_sugar") && !extraReminders.some((r) => r.toLowerCase().includes("sugar"))) {
    extraReminders.unshift("Did you add your sugar substitute?");
  }

  return {
    ...diag,
    reminders: extraReminders,
    analyzedFrame: Boolean(imageDataUrl),
  };
}

async function runScan(isDemo = false) {
  if (!state.selectedDessert) return;
  const frame = isDemo ? null : captureCurrentFrame();
  state.lastCapturedFrame = frame;
  const stage = scanStageSelect.value;

  scanOverlay.hidden = false;
  btnScanNow.disabled = true;
  btnDemoScan.disabled = true;

  try {
    const result = await analyzeDessertFrame(frame, {
      dessert: state.selectedDessert,
      stage,
      diet: state.diet,
    });
    renderDiagnosis(result);
  } catch (err) {
    alert("Live Vision Oracle error: " + err.message + "\n\nMake sure uvicorn backend.server:app is running on port 8000.");
  } finally {
    scanOverlay.hidden = true;
    btnDemoScan.disabled = false;
    btnScanNow.disabled = !(state.cameraStream || state.hasUploadedImage);
  }
}

function renderDiagnosis(result) {
  diagnosisCard.hidden = false;

  const sevEl = document.getElementById("diagnosis-severity");
  sevEl.className = "severity-badge";
  if (result.severity === "ok") {
    sevEl.classList.add("ok");
    sevEl.textContent = "Looks Good";
  } else if (result.severity === "critical") {
    sevEl.classList.add("critical");
    sevEl.textContent = "Needs Immediate Fix";
  } else {
    sevEl.textContent = "Potential Mistake";
  }

  const confText = result.source === "live_cv"
    ? `${result.confidence} certainty • Live CV (${result.predictedClass})`
    : `${result.confidence} certainty • Simulated Demo`;
  document.getElementById("diagnosis-confidence").textContent = confText;
  document.getElementById("diagnosis-title").textContent = result.title;
  document.getElementById("diagnosis-detail").textContent = result.detail;
  document.getElementById("metric-texture").textContent = result.texture;
  document.getElementById("metric-colour").textContent = result.colour;
  document.getElementById("metric-consistency").textContent = result.consistency;
  document.getElementById("diagnosis-correction").textContent = result.correction;

  const chipsEl = document.getElementById("reminder-chips");
  chipsEl.innerHTML = result.reminders
    .map(
      (text) => `<button type="button" class="reminder-chip">☐ ${text}</button>`
    )
    .join("");

  chipsEl.querySelectorAll(".reminder-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const checked = chip.classList.toggle("checked");
      const raw = chip.textContent.replace(/^[☐☑]\s*/, "");
      chip.textContent = `${checked ? "☑" : "☐"} ${raw}`;
    });
  });

  const feedbackBox = document.getElementById("feedback-box");
  if (feedbackBox) {
    feedbackBox.hidden = !result.analyzedFrame;
    feedbackBox.querySelectorAll(".feedback-btn").forEach((b) => {
      b.disabled = false;
    });
    refreshRetrainStatus();
  }
}

async function refreshRetrainStatus() {
  const statusEl = document.getElementById("retrain-status-text");
  if (!statusEl) return;
  try {
    const res = await fetch("/api/retrain-status");
    if (!res.ok) return;
    const data = await res.json();
    statusEl.textContent = data.isTraining
      ? "Retraining model in background…"
      : `${data.newImages}/${data.threshold} new scans queued`;
  } catch {
    // Ignore when running without FastAPI backend
  }
}

document.getElementById("feedback-box")?.addEventListener("click", async (e) => {
  const btn = e.target.closest(".feedback-btn");
  if (!btn || !state.lastCapturedFrame || !state.selectedDessert) return;

  const condition = btn.dataset.cond;
  const statusEl = document.getElementById("retrain-status-text");
  document.querySelectorAll(".feedback-btn").forEach((b) => (b.disabled = true));

  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: state.lastCapturedFrame,
        dessertId: state.selectedDessert.id,
        stage: scanStageSelect.value,
        condition,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (statusEl) {
        statusEl.textContent = data.retrainTriggered
          ? "Threshold reached — retraining started!"
          : `Saved (${data.newImages}/${data.threshold} until auto-retrain)`;
      }
    }
  } catch {
    if (statusEl) statusEl.textContent = "Backend offline";
  }
});

btnScanNow.addEventListener("click", () => runScan(false));
btnDemoScan.addEventListener("click", () => runScan(true));
scanStageSelect.addEventListener("change", () => {
  diagnosisCard.hidden = true;
});

// Initialize
renderDesserts();
