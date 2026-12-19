const api = typeof browser !== "undefined" ? browser : chrome;
const isFirefox =
  typeof browser !== "undefined" || /Firefox/i.test(navigator.userAgent);

// Apply full-tab wide layout when opened in a browser tab
const urlParams = new URLSearchParams(window.location.search);
const isFullTab =
  urlParams.get("fulltab") === "1" || window.innerWidth > 520;
const shouldPromptImport = urlParams.get("import") === "1";

if (isFullTab) {
  document.body.classList.add("full-tab");
}

const SUPPORT_EMAIL = "salimshohan@proton.me";
const MAX_PINNED = 3;
const MAX_RECENT = 2;
const APP_VERSION =
  api.runtime && typeof api.runtime.getManifest === "function"
    ? api.runtime.getManifest().version
    : "1.2.0";

let profiles = [];
let currentPhotoBase64 = "";
let currentSignBase64 = "";

// Default User Avatar SVG DataURL (used when no photo is uploaded)
const DEFAULT_AVATAR_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#dbeafe"/>
        </linearGradient>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <linearGradient id="head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="url(#bg)"/>
      <circle cx="150" cy="114" r="92" fill="#ffffff" opacity="0.45"/>
      <path d="M52 300 C54 226, 94 186, 150 186 C206 186, 246 226, 248 300 Z" fill="url(#body)"/>
      <path d="M120 186 L150 260 L180 186 Z" fill="#f8fafc"/>
      <path d="M145 196 L155 196 L154 204 L146 204 Z" fill="#4f46e5"/>
      <path d="M146 204 L154 204 L159 234 L150 248 L141 234 Z" fill="#4f46e5" opacity="0.92"/>
      <rect x="135" y="150" width="30" height="42" rx="14" fill="url(#head)"/>
      <circle cx="150" cy="114" r="46" fill="url(#head)"/>
    </svg>`
  );

// Default Signature SVG DataURL (used when no signature is uploaded)
const DEFAULT_SIGN_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 80">
      <rect width="300" height="80" fill="#f8fafc"/>
      <path d="M52 46 C60 22, 72 18, 76 38 C79 50, 88 34, 96 32 C104 30, 108 44, 118 41 C128 38, 134 26, 142 38 C148 46, 158 43, 170 40 C184 37, 200 40, 214 39" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
      <line x1="36" y1="54" x2="264" y2="54" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4"/>
      <g transform="translate(226, 18)" fill="none" stroke="#4f46e5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.7">
        <path d="M16 4 L22 10 L9 23 L3 25 L5 19 Z"/>
        <path d="M13 7 L19 13"/>
      </g>
      <text x="150" y="70" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#64748b" text-anchor="middle" letter-spacing="1.2">SIGNATURE</text>
    </svg>`
  );

// Cropper state
let cropMode = "photo"; // "photo" (300x300) or "sign" (300x80)
let rawImg = new Image();
let imgX = 0, imgY = 0, imgScale = 1;
let isDragging = false, startX = 0, startY = 0;

// Drag-reorder state
let dragState = null;

const $ = (id) => document.getElementById(id);

function isSafeImageDataUrl(val) {
  return typeof val === "string" && val.startsWith("data:image/");
}

function createDragHandleIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const dots = [
    [9, 5], [15, 5],
    [9, 12], [15, 12],
    [9, 19], [15, 19]
  ];
  dots.forEach(([cx, cy]) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", String(cx));
    c.setAttribute("cy", String(cy));
    c.setAttribute("r", "1.9");
    svg.appendChild(c);
  });
  return svg;
}

function createTrashIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute(
    "d",
    "M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3H9zm2 4h2v10h-2V7zm-4 0h2v10H7V7zm8 0h2v10h-2V7z"
  );
  svg.appendChild(path);
  return svg;
}

function createPinIcon(isPinned) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", isPinned ? "currentColor" : "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const line = document.createElementNS(ns, "path");
  line.setAttribute("d", "M12 17v5");
  const body = document.createElementNS(ns, "path");
  body.setAttribute(
    "d",
    "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"
  );

  svg.appendChild(line);
  svg.appendChild(body);
  return svg;
}

function resetDeleteButton(btn) {
  btn.classList.remove("confirming");
  btn.textContent = "";
  btn.appendChild(createTrashIcon());
}

function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2500);
}

// Dynamic version sync
if ($("footerVersion")) $("footerVersion").textContent = `v${APP_VERSION}`;
if ($("aboutVersion")) $("aboutVersion").textContent = `v${APP_VERSION}`;

// Show Import JSON banner when redirected from Firefox popup
if (shouldPromptImport) {
  $("importBanner").classList.remove("hidden");
  if (window.history && typeof window.history.replaceState === "function") {
    window.history.replaceState({}, "", window.location.pathname + "?fulltab=1");
  }
}

// How to Use & Developer Info Modal
function switchInfoTab(tabName) {
  const isGuide = tabName === "guide";
  $("tabGuide").classList.toggle("hidden", !isGuide);
  $("tabAbout").classList.toggle("hidden", isGuide);
  document.querySelectorAll(".info-tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
}

function openInfoModal(tabName = "guide") {
  switchInfoTab(tabName);
  $("infoModal").classList.remove("hidden");
}

function closeInfoModal() {
  $("infoModal").classList.add("hidden");
}

$("btnOpenInfo").addEventListener("click", () => openInfoModal("guide"));
$("btnFooterAbout").addEventListener("click", () => openInfoModal("about"));
$("btnCloseInfo").addEventListener("click", closeInfoModal);
$("infoModal").addEventListener("click", (e) => {
  if (e.target === $("infoModal")) closeInfoModal();
});
document.querySelectorAll(".info-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchInfoTab(btn.dataset.tab));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("infoModal").classList.contains("hidden")) {
    closeInfoModal();
  }
});

$("btnCopySupportEmail").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SUPPORT_EMAIL);
    showToast("Support email copied!");
  } catch (err) {
    showToast("Could not copy email");
  }
});

// Populate District, Upazila & Passing Year Dropdowns
function initDropdowns() {
  const districts = typeof BD_LOCATIONS !== "undefined" ? Object.keys(BD_LOCATIONS).sort() : [];

  ["f_pres_dist", "f_perm_dist"].forEach((distId) => {
    const sel = $(distId);
    if (!sel) return;
    districts.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      sel.appendChild(opt);
    });
  });

  $("f_pres_dist").addEventListener("change", (e) => {
    populateUpazila("f_pres_upazila", e.target.value);
    autoSaveForm();
  });

  $("f_perm_dist").addEventListener("change", (e) => {
    populateUpazila("f_perm_upazila", e.target.value);
    autoSaveForm();
  });

  // Populate Passing Years (1990 to current year + 4)
  const maxYear = new Date().getFullYear() + 4;
  ["f_ssc_year", "f_hsc_year"].forEach((yrId) => {
    const sel = $(yrId);
    if (!sel) return;
    for (let y = maxYear; y >= 1990; y--) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      sel.appendChild(opt);
    }
  });
}

function populateUpazila(upazilaSelectId, districtName, selectedUpazila = "") {
  const sel = $(upazilaSelectId);
  if (!sel) return;
  sel.textContent = "";
  const placeholderOpt = document.createElement("option");
  placeholderOpt.value = "";
  placeholderOpt.textContent = "Select Upazila";
  sel.appendChild(placeholderOpt);

  if (!districtName || typeof BD_LOCATIONS === "undefined") return;

  const matchedDistrictKey = Object.keys(BD_LOCATIONS).find(
    (k) => k.toLowerCase().trim() === districtName.toLowerCase().trim()
  );

  const upazilas = matchedDistrictKey ? BD_LOCATIONS[matchedDistrictKey] : [];
  upazilas.forEach((u) => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    sel.appendChild(opt);
  });

  if (selectedUpazila) {
    const matchedOpt = Array.from(sel.options).find(
      (o) => o.value.toLowerCase().trim() === selectedUpazila.toLowerCase().trim()
    );
    if (matchedOpt) {
      sel.value = matchedOpt.value;
    } else {
      const customOpt = document.createElement("option");
      customOpt.value = selectedUpazila;
      customOpt.textContent = selectedUpazila;
      sel.appendChild(customOpt);
      sel.value = selectedUpazila;
    }
  }
}

// Convert old JSON schema fields to new schema seamlessly
function normalizeProfile(raw) {
  const p = { ...raw };

  // NID & Birth Reg mapping
  if (p.nid_no !== undefined) {
    p.nid = p.nid_no;
  } else if (p.nid === "Yes" || p.nid === "No") {
    p.nid = "";
  }

  if (p.breg_no !== undefined) {
    p.breg = p.breg_no;
  } else if (p.breg === "Yes" || p.breg === "No") {
    p.breg = "";
  }

  // Marital Status
  if (!p.marital && p.marital_status) {
    p.marital = p.marital_status;
  }

  // Quota ("Non Quota" -> "Not Applicable")
  if (!p.quota || p.quota === "Non Quota") {
    p.quota = "Not Applicable";
  }

  // Departmental Status & Passport defaults
  if (!p.dep_status) p.dep_status = "Not Applicable";
  if (!p.passport) p.passport = "No";

  // Present Address
  if (!p.pres_care && p.present_careof) p.pres_care = p.present_careof;
  if (!p.pres_vill && p.present_village) p.pres_vill = p.present_village;
  if (!p.pres_dist && p.present_district) p.pres_dist = p.present_district;
  if (!p.pres_upazila && p.present_upazila) p.pres_upazila = p.present_upazila;
  if (!p.pres_po && p.present_post) p.pres_po = p.present_post;
  if (!p.pres_pc && p.present_postcode) p.pres_pc = p.present_postcode;

  // Permanent Address
  if (!p.perm_care && p.permanent_careof) p.perm_care = p.permanent_careof;
  if (!p.perm_vill && p.permanent_village) p.perm_vill = p.permanent_village;
  if (!p.perm_dist && p.permanent_district) p.perm_dist = p.permanent_district;
  if (!p.perm_upazila && p.permanent_upazila) p.perm_upazila = p.permanent_upazila;
  if (!p.perm_po && p.permanent_post) p.perm_po = p.permanent_post;
  if (!p.perm_pc && p.permanent_postcode) p.perm_pc = p.permanent_postcode;

  // SSC & HSC GPA + Result Type
  if (!p.ssc_gpa && p.ssc_result) p.ssc_gpa = p.ssc_result;
  if (!p.hsc_gpa && p.hsc_result) p.hsc_gpa = p.hsc_result;
  if (!p.ssc_result_type) p.ssc_result_type = "GPA(out of 5)";
  if (!p.hsc_result_type) p.hsc_result_type = "GPA(out of 5)";

  // Pin & Recent metadata
  p.pinned = Boolean(raw.pinned);
  p.pinnedAt = typeof raw.pinnedAt === "number" ? raw.pinnedAt : 0;
  p.lastUsedAt = typeof raw.lastUsedAt === "number" ? raw.lastUsedAt : 0;

  if (!p.id) {
    p.id = "cand_" + Math.random().toString(36).slice(2, 9);
  }

  return p;
}

// Check if profile has enough basic info + photo + sign to show CV button
function isCvEligible(p) {
  return Boolean(
    p.name && p.name.trim() &&
    p.mobile && p.mobile.trim() &&
    (p.email || p.pres_dist) &&
    p.ssc_exam && p.ssc_year &&
    p.photoBase64 &&
    p.signatureBase64
  );
}

async function loadProfiles() {
  const res = await api.storage.local.get("teletalk_profiles");
  profiles = (res.teletalk_profiles || []).map(normalizeProfile);
  renderList();
}

async function saveProfilesToStorage() {
  await api.storage.local.set({ teletalk_profiles: profiles });
}

function buildSectionLabel(text) {
  const label = document.createElement("div");
  label.className = "list-section-label";
  label.textContent = text;
  return label;
}

function buildProfileCard(p, options = {}) {
  const card = document.createElement("div");
  card.className = options.isPinnedSection ? "profile-card is-pinned" : "profile-card";
  card.dataset.id = p.id;
  card.dataset.group = options.group || "all";

  // Card top
  const cardTop = document.createElement("div");
  cardTop.className = "card-top";

  const dragBtn = document.createElement("button");
  dragBtn.type = "button";
  dragBtn.className = options.canDrag ? "drag-handle" : "drag-handle disabled";
  dragBtn.dataset.action = "drag";
  dragBtn.title = options.canDrag ? "Drag to reorder" : "Reordering unavailable";
  dragBtn.setAttribute("aria-label", dragBtn.title);
  dragBtn.appendChild(createDragHandleIcon());

  const avatar = document.createElement("img");
  avatar.src = isSafeImageDataUrl(p.photoBase64) ? p.photoBase64 : DEFAULT_AVATAR_SVG;
  avatar.className = "avatar-thumb";
  avatar.alt = "Avatar";

  const cardInfo = document.createElement("div");
  cardInfo.className = "card-info";

  const nameHeading = document.createElement("h3");
  nameHeading.textContent = p.name || "Unnamed Candidate";

  const subText = document.createElement("p");
  subText.textContent = `📱 ${p.mobile || "N/A"} | SSC: ${p.ssc_roll || "N/A"}`;

  const badgeRow = document.createElement("div");
  badgeRow.className = "badge-row";

  if (p.photoBase64) {
    const photoBadge = document.createElement("span");
    photoBadge.className = "badge";
    photoBadge.textContent = "📷 Photo";
    badgeRow.appendChild(photoBadge);
  }
  if (p.signatureBase64) {
    const signBadge = document.createElement("span");
    signBadge.className = "badge";
    signBadge.textContent = "✍️ Sign";
    badgeRow.appendChild(signBadge);
  }
  if (options.isRecentSection) {
    const recentBadge = document.createElement("span");
    recentBadge.className = "badge badge-recent";
    recentBadge.textContent = "🕒 Recent";
    badgeRow.appendChild(recentBadge);
  }

  cardInfo.appendChild(nameHeading);
  cardInfo.appendChild(subText);
  cardInfo.appendChild(badgeRow);

  const isPinnedState = Boolean(p.pinned);
  const pinBtn = document.createElement("button");
  pinBtn.type = "button";
  pinBtn.className = isPinnedState ? "btn-pin pinned" : "btn-pin";
  pinBtn.dataset.action = "pin";
  pinBtn.dataset.id = p.id;
  pinBtn.title = isPinnedState ? "Unpin Candidate" : `Pin Candidate (Max ${MAX_PINNED})`;
  pinBtn.setAttribute("aria-label", pinBtn.title);
  pinBtn.setAttribute("aria-pressed", String(isPinnedState));
  pinBtn.appendChild(createPinIcon(isPinnedState));

  cardTop.appendChild(dragBtn);
  cardTop.appendChild(avatar);
  cardTop.appendChild(cardInfo);
  cardTop.appendChild(pinBtn);

  // Card actions
  const cardActions = document.createElement("div");
  cardActions.className = "card-actions";

  const fillBtn = document.createElement("button");
  fillBtn.type = "button";
  fillBtn.className = "btn btn-fill";
  fillBtn.dataset.action = "fill";
  fillBtn.dataset.id = p.id;
  fillBtn.textContent = "⚡ Auto-Fill";
  cardActions.appendChild(fillBtn);

  if (isCvEligible(p)) {
    const cvBtn = document.createElement("button");
    cvBtn.type = "button";
    cvBtn.className = "btn btn-cv";
    cvBtn.dataset.action = "cv";
    cvBtn.dataset.id = p.id;
    cvBtn.title = "Download Professional PDF CV";
    cvBtn.textContent = "📄 CV";
    cardActions.appendChild(cvBtn);
  }

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn btn-edit";
  editBtn.dataset.action = "edit";
  editBtn.dataset.id = p.id;
  editBtn.textContent = "✏️ Edit";
  cardActions.appendChild(editBtn);

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "btn btn-del";
  delBtn.dataset.action = "delete";
  delBtn.dataset.id = p.id;
  delBtn.title = "Delete Candidate";
  delBtn.setAttribute("aria-label", "Delete Candidate");
  delBtn.appendChild(createTrashIcon());
  cardActions.appendChild(delBtn);

  card.appendChild(cardTop);
  card.appendChild(cardActions);
  return card;
}

function renderList(filter = "") {
  const container = $("profileList");
  container.textContent = "";
  const q = filter.toLowerCase().trim();

  const filtered = profiles.filter((p) =>
    (p.name || "").toLowerCase().includes(q) ||
    (p.mobile || "").includes(q) ||
    (p.ssc_roll || "").includes(q)
  );

  if (filtered.length === 0) {
    const emptyWrap = document.createElement("div");
    emptyWrap.style.textAlign = "center";
    emptyWrap.style.color = "#64748b";
    emptyWrap.style.fontSize = "12.5px";
    emptyWrap.style.marginTop = "24px";

    const msg = document.createElement("p");
    msg.appendChild(document.createTextNode("No candidate profiles found. Click "));
    const boldAdd = document.createElement("b");
    boldAdd.textContent = "+ Add Candidate";
    msg.appendChild(boldAdd);
    msg.appendChild(document.createTextNode(" to create one."));

    const guideBtn = document.createElement("button");
    guideBtn.type = "button";
    guideBtn.id = "btnEmptyGuide";
    guideBtn.className = "link-btn";
    guideBtn.style.marginTop = "8px";
    guideBtn.textContent = "How to use this extension?";

    emptyWrap.appendChild(msg);
    emptyWrap.appendChild(guideBtn);
    container.appendChild(emptyWrap);
    return;
  }

  // Up to 3 pinned candidates first, then 2 most recently used non-pinned, then the rest
  const pinnedCandidates = filtered
    .filter((p) => p.pinned)
    .sort((a, b) => (a.pinnedAt || 0) - (b.pinnedAt || 0))
    .slice(0, MAX_PINNED);
  const pinnedIds = new Set(pinnedCandidates.map((p) => p.id));

  const recentCandidates = filtered
    .filter((p) => !pinnedIds.has(p.id) && (p.lastUsedAt || 0) > 0)
    .sort((a, b) => (b.lastUsedAt || 0) - (a.lastUsedAt || 0))
    .slice(0, MAX_RECENT);
  const recentIds = new Set(recentCandidates.map((p) => p.id));

  const otherCandidates = filtered.filter(
    (p) => !pinnedIds.has(p.id) && !recentIds.has(p.id)
  );

  const showSections = pinnedCandidates.length > 0 || recentCandidates.length > 0;
  const allowDrag = q === "";

  if (showSections && pinnedCandidates.length > 0) {
    const labelText = q ? "📌 Pinned" : `📌 Pinned (${pinnedCandidates.length}/${MAX_PINNED})`;
    container.appendChild(buildSectionLabel(labelText));
  }
  pinnedCandidates.forEach((p) => {
    container.appendChild(
      buildProfileCard(p, {
        isPinnedSection: true,
        group: "pinned",
        canDrag: allowDrag && pinnedCandidates.length > 1
      })
    );
  });

  if (showSections && recentCandidates.length > 0) {
    container.appendChild(buildSectionLabel("🕒 Recent"));
  }
  recentCandidates.forEach((p) => {
    container.appendChild(
      buildProfileCard(p, {
        isRecentSection: true,
        group: "recent",
        canDrag: allowDrag && recentCandidates.length > 1
      })
    );
  });

  if (showSections && otherCandidates.length > 0) {
    container.appendChild(buildSectionLabel("All Candidates"));
  }
  otherCandidates.forEach((p) => {
    container.appendChild(
      buildProfileCard(p, {
        group: "all",
        canDrag: allowDrag && otherCandidates.length > 1
      })
    );
  });
}

// ==========================================
// DRAG & DROP REORDERING (Mouse & Touch)
// ==========================================
function reorderIdArray(ids, draggedId, targetId, placeAfter) {
  const next = ids.filter((id) => id !== draggedId);
  const targetIdx = next.indexOf(targetId);
  if (targetIdx === -1) return ids;
  next.splice(placeAfter ? targetIdx + 1 : targetIdx, 0, draggedId);
  return next;
}

async function applyCandidateReorder(group, draggedId, targetId, placeAfter) {
  if (group === "pinned") {
    const pinnedList = profiles
      .filter((p) => p.pinned)
      .sort((a, b) => (a.pinnedAt || 0) - (b.pinnedAt || 0))
      .slice(0, MAX_PINNED);
    const reorderedIds = reorderIdArray(
      pinnedList.map((p) => p.id),
      draggedId,
      targetId,
      placeAfter
    );
    const baseTime = Date.now() - 1000;
    reorderedIds.forEach((id, idx) => {
      const p = profiles.find((item) => item.id === id);
      if (p) p.pinnedAt = baseTime + idx;
    });
  } else if (group === "recent") {
    const pinnedIds = new Set(
      profiles
        .filter((p) => p.pinned)
        .sort((a, b) => (a.pinnedAt || 0) - (b.pinnedAt || 0))
        .slice(0, MAX_PINNED)
        .map((p) => p.id)
    );
    const recentList = profiles
      .filter((p) => !pinnedIds.has(p.id) && (p.lastUsedAt || 0) > 0)
      .sort((a, b) => (b.lastUsedAt || 0) - (a.lastUsedAt || 0))
      .slice(0, MAX_RECENT);

    const descTimes = recentList.map((p) => p.lastUsedAt || Date.now());
    for (let i = 1; i < descTimes.length; i++) {
      if (descTimes[i] >= descTimes[i - 1]) {
        descTimes[i] = descTimes[i - 1] - 1;
      }
    }

    const reorderedIds = reorderIdArray(
      recentList.map((p) => p.id),
      draggedId,
      targetId,
      placeAfter
    );
    reorderedIds.forEach((id, idx) => {
      const p = profiles.find((item) => item.id === id);
      if (p) p.lastUsedAt = descTimes[idx];
    });
  } else {
    const draggedIdx = profiles.findIndex((p) => p.id === draggedId);
    if (draggedIdx === -1) return;
    const [draggedItem] = profiles.splice(draggedIdx, 1);
    const targetIdx = profiles.findIndex((p) => p.id === targetId);
    if (targetIdx === -1) {
      profiles.splice(draggedIdx, 0, draggedItem);
      return;
    }
    profiles.splice(placeAfter ? targetIdx + 1 : targetIdx, 0, draggedItem);
  }

  await saveProfilesToStorage();
  renderList($("searchInput").value);
}

function clearDropIndicators() {
  document
    .querySelectorAll(".profile-card.drop-before, .profile-card.drop-after")
    .forEach((el) => {
      el.classList.remove("drop-before", "drop-after");
    });
}

function getDropTarget(group, draggedCard, clientY) {
  const candidates = Array.from(
    $("profileList").querySelectorAll(`.profile-card[data-group="${group}"]`)
  ).filter((el) => el !== draggedCard);

  if (candidates.length === 0) return null;

  let closest = null;
  let closestDist = Infinity;
  let placeAfter = false;

  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    const dist = Math.abs(clientY - midY);
    if (dist < closestDist) {
      closestDist = dist;
      closest = el;
      placeAfter = clientY > midY;
    }
  }

  return closest
    ? { element: closest, targetId: closest.dataset.id, placeAfter }
    : null;
}

$("profileList").addEventListener("pointerdown", (e) => {
  const handleBtn = e.target.closest(".drag-handle");
  if (!handleBtn || handleBtn.classList.contains("disabled")) return;
  if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
  if ($("searchInput").value.trim() !== "") return;

  const card = handleBtn.closest(".profile-card");
  if (!card) return;

  const group = card.dataset.group;
  const sameGroupCards = $("profileList").querySelectorAll(
    `.profile-card[data-group="${group}"]`
  );
  if (sameGroupCards.length < 2) return;

  e.preventDefault();
  try {
    handleBtn.setPointerCapture(e.pointerId);
  } catch (_) {}

  dragState = {
    pointerId: e.pointerId,
    handleBtn,
    card,
    draggedId: card.dataset.id,
    group,
    startY: e.clientY,
    startScrollY: window.scrollY,
    dropTarget: null
  };

  card.classList.add("is-dragging");
  document.body.classList.add("is-reordering");
});

document.addEventListener("pointermove", (e) => {
  if (!dragState || e.pointerId !== dragState.pointerId) return;
  e.preventDefault();

  const edge = 60;
  if (e.clientY < edge) {
    window.scrollBy(0, -8);
  } else if (e.clientY > window.innerHeight - edge) {
    window.scrollBy(0, 8);
  }

  const dy = e.clientY - dragState.startY + (window.scrollY - dragState.startScrollY);
  dragState.card.style.transform = `translateY(${dy}px) scale(1.015)`;

  clearDropIndicators();
  const target = getDropTarget(dragState.group, dragState.card, e.clientY);
  dragState.dropTarget = target;
  if (target) {
    target.element.classList.add(target.placeAfter ? "drop-after" : "drop-before");
  }
});

async function finishCardDrag(e, cancelled = false) {
  if (!dragState || (e.pointerId !== undefined && e.pointerId !== dragState.pointerId)) return;

  const { card, handleBtn, draggedId, group, dropTarget, pointerId } = dragState;
  dragState = null;

  try {
    if (handleBtn.hasPointerCapture && handleBtn.hasPointerCapture(pointerId)) {
      handleBtn.releasePointerCapture(pointerId);
    }
  } catch (_) {}

  card.style.transform = "";
  card.classList.remove("is-dragging");
  document.body.classList.remove("is-reordering");
  clearDropIndicators();

  if (!cancelled && dropTarget && dropTarget.targetId && dropTarget.targetId !== draggedId) {
    await applyCandidateReorder(group, draggedId, dropTarget.targetId, dropTarget.placeAfter);
  }
}

document.addEventListener("pointerup", (e) => finishCardDrag(e, false));
document.addEventListener("pointercancel", (e) => finishCardDrag(e, true));

// List card button delegation
let deleteConfirmTimer = null;

$("profileList").addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.id === "btnEmptyGuide") {
    openInfoModal("guide");
    return;
  }

  const action = btn.dataset.action;
  if (!action || action === "drag") return;

  const id = btn.dataset.id;
  const profile = profiles.find((p) => p.id === id);
  if (!profile) return;

  if (action === "pin") {
    if (profile.pinned) {
      profile.pinned = false;
      profile.pinnedAt = 0;
      await saveProfilesToStorage();
      renderList($("searchInput").value);
      showToast(`Unpinned "${profile.name || "Candidate"}"`);
    } else {
      const pinnedCount = profiles.filter((item) => item.pinned).length;
      if (pinnedCount >= MAX_PINNED) {
        showToast(`Maximum ${MAX_PINNED} candidates can be pinned!`);
        return;
      }
      profile.pinned = true;
      profile.pinnedAt = Date.now();
      await saveProfilesToStorage();
      renderList($("searchInput").value);
      showToast(`Pinned "${profile.name || "Candidate"}"`);
    }
  } else if (action === "fill") {
    await triggerAutoFill(profile);
  } else if (action === "cv") {
    profile.lastUsedAt = Date.now();
    await saveProfilesToStorage();
    renderList($("searchInput").value);
    await api.storage.local.set({ active_cv_profile: profile });
    api.tabs.create({ url: api.runtime.getURL("cv.html") });
  } else if (action === "edit") {
    openForm(profile);
  } else if (action === "delete") {
    if (!btn.classList.contains("confirming")) {
      document.querySelectorAll(".btn-del.confirming").forEach((b) => {
        resetDeleteButton(b);
      });
      clearTimeout(deleteConfirmTimer);

      btn.classList.add("confirming");
      btn.textContent = "Confirm?";
      deleteConfirmTimer = setTimeout(() => {
        if (btn) resetDeleteButton(btn);
      }, 3000);
    } else {
      clearTimeout(deleteConfirmTimer);
      profiles = profiles.filter((item) => item.id !== id);
      await saveProfilesToStorage();
      renderList($("searchInput").value);
      showToast(`Deleted "${profile.name}"`);
    }
  }
});

async function triggerAutoFill(profile) {
  try {
    const tabs = await api.tabs.query({ active: true, currentWindow: true });
    if (!tabs || !tabs[0]) {
      showToast("No active tab found");
      return;
    }
    const activeTab = tabs[0];
    const extBaseUrl = api.runtime.getURL("");
    if (isFullTab || (activeTab.url && activeTab.url.startsWith(extBaseUrl))) {
      showToast("Use the toolbar popup on a Teletalk tab to Auto-Fill");
      return;
    }
    await api.scripting.executeScript({
      target: { tabId: activeTab.id },
      files: ["content.js"]
    });
    await api.tabs.sendMessage(activeTab.id, {
      action: "FILL_TELETALK_FORM",
      profile: profile
    });
    profile.lastUsedAt = Date.now();
    await saveProfilesToStorage();
    renderList($("searchInput").value);
    showToast("Form & Media Filled!");
  } catch (err) {
    console.error(err);
    showToast(
      isFullTab
        ? "Use the toolbar popup on a Teletalk tab to Auto-Fill"
        : "Open a Teletalk form page first!"
    );
  }
}

// Form Handling & Auto-Save
const FIELD_KEYS = [
  "name", "name_bn", "father", "father_bn", "mother", "mother_bn",
  "dob", "gender", "religion", "marital", "nid", "breg", "mobile", "email", "quota", "dep_status",
  "pres_care", "pres_vill", "pres_dist", "pres_upazila", "pres_po", "pres_pc",
  "perm_care", "perm_vill", "perm_dist", "perm_upazila", "perm_po", "perm_pc",
  "ssc_exam", "ssc_board", "ssc_roll", "ssc_result_type", "ssc_gpa", "ssc_group", "ssc_year",
  "hsc_exam", "hsc_board", "hsc_roll", "hsc_result_type", "hsc_gpa", "hsc_group", "hsc_year",
  "objective"
];

let autoSaveTimeout = null;

function autoSaveForm() {
  if ($("formView").classList.contains("hidden")) return;

  const statusEl = $("autoSaveStatus");
  if (statusEl) statusEl.textContent = "Saving...";

  clearTimeout(autoSaveTimeout);
  autoSaveTimeout = setTimeout(async () => {
    const name = $("f_name").value.trim();
    const hasAnyValue = FIELD_KEYS.some((k) => $("f_" + k) && $("f_" + k).value.trim() !== "") ||
      currentPhotoBase64 || currentSignBase64;

    if (!hasAnyValue) {
      if (statusEl) statusEl.textContent = "✓ Auto-Save";
      return;
    }

    let editId = $("editId").value;
    if (!editId) {
      editId = "cand_" + Date.now();
      $("editId").value = editId;
    }

    const existing = profiles.find((p) => p.id === editId);
    const data = {
      ...(existing || {}),
      id: editId,
      photoBase64: currentPhotoBase64,
      signatureBase64: currentSignBase64
    };

    FIELD_KEYS.forEach((k) => {
      data[k] = $("f_" + k) ? $("f_" + k).value.trim() : "";
    });
    if (!data.name) data.name = name || "Unnamed Candidate";

    const idx = profiles.findIndex((p) => p.id === editId);
    if (idx !== -1) {
      profiles[idx] = data;
    } else {
      profiles.unshift(data);
    }

    await saveProfilesToStorage();
    if (statusEl) statusEl.textContent = "✓ Saved";
  }, 250);
}

function bindAutoSaveListeners() {
  FIELD_KEYS.forEach((k) => {
    const el = $("f_" + k);
    if (!el) return;
    el.addEventListener("input", autoSaveForm);
    el.addEventListener("change", autoSaveForm);
  });
}

function setSelectCaseInsensitive(el, val) {
  if (!el || !val) return;
  const target = String(val).toLowerCase().trim();
  const matched = Array.from(el.options).find(
    (o) => o.value.toLowerCase().trim() === target || o.text.toLowerCase().trim() === target
  );
  if (matched) {
    el.value = matched.value;
  } else {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = val;
    el.appendChild(opt);
    el.value = val;
  }
}

function openForm(profile = null) {
  $("listView").classList.add("hidden");
  $("formView").classList.remove("hidden");
  $("autoSaveStatus").textContent = "✓ Auto-Save";

  if (profile) {
    const normalized = normalizeProfile(profile);
    $("formHeading").textContent = "Edit Candidate";
    $("editId").value = normalized.id;

    FIELD_KEYS.forEach((k) => {
      const el = $("f_" + k);
      if (!el) return;
      if (el.tagName === "SELECT") {
        setSelectCaseInsensitive(el, normalized[k] || "");
      } else {
        el.value = normalized[k] === "Unnamed Candidate" ? "" : (normalized[k] || "");
      }
    });

    populateUpazila("f_pres_upazila", $("f_pres_dist").value, normalized.pres_upazila || "");
    populateUpazila("f_perm_upazila", $("f_perm_dist").value, normalized.perm_upazila || "");

    currentPhotoBase64 = normalized.photoBase64 || "";
    currentSignBase64 = normalized.signatureBase64 || "";
  } else {
    $("formHeading").textContent = "Add Candidate";
    $("editId").value = "";
    FIELD_KEYS.forEach((k) => {
      const el = $("f_" + k);
      if (!el) return;
      if (k === "gender") el.value = "Male";
      else if (k === "religion") el.value = "Islam";
      else if (k === "marital") el.value = "Single";
      else if (k === "quota" || k === "dep_status") el.value = "Not Applicable";
      else if (k === "ssc_result_type" || k === "hsc_result_type") el.value = "GPA(out of 5)";
      else el.value = "";
    });
    populateUpazila("f_pres_upazila", "");
    populateUpazila("f_perm_upazila", "");
    currentPhotoBase64 = "";
    currentSignBase64 = "";
  }

  $("previewPhoto").src = isSafeImageDataUrl(currentPhotoBase64) ? currentPhotoBase64 : DEFAULT_AVATAR_SVG;
  $("previewSign").src = isSafeImageDataUrl(currentSignBase64) ? currentSignBase64 : DEFAULT_SIGN_SVG;
}

$("btnShowAdd").addEventListener("click", () => openForm(null));
$("btnBack").addEventListener("click", () => {
  renderList($("searchInput").value);
  $("formView").classList.add("hidden");
  $("listView").classList.remove("hidden");
});

// Full Tab Button
$("btnFullTab").addEventListener("click", () => {
  api.tabs.create({ url: api.runtime.getURL("popup.html?fulltab=1") });
});

// Search
$("searchInput").addEventListener("input", (e) => {
  renderList(e.target.value);
});

// JSON Export & Import (Supports both old & new JSON formats + Firefox fix + duplicate prevention)
function normText(val) {
  return String(val || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function normIdValue(val) {
  return String(val || "").trim().toLowerCase().replace(/[\s-]+/g, "");
}

function normMobile(val) {
  const digits = String(val || "").replace(/\D/g, "");
  if (digits.length === 13 && digits.startsWith("880")) {
    return digits.slice(2);
  }
  if (digits.length === 10 && digits.startsWith("1")) {
    return "0" + digits;
  }
  return digits;
}

function isDuplicateProfile(candidate, existingList, rawHasId) {
  const cName = normText(candidate.name);
  const cFather = normText(candidate.father);
  const cDob = normText(candidate.dob);
  const cMobile = normMobile(candidate.mobile);
  const cNid = normIdValue(candidate.nid);
  const cBreg = normIdValue(candidate.breg);
  const cSscRoll = normIdValue(candidate.ssc_roll);
  const cSscBoard = normText(candidate.ssc_board);
  const cSscYear = normIdValue(candidate.ssc_year);

  return existingList.some((p) => {
    if (rawHasId && p.id && candidate.id && p.id === candidate.id) {
      return true;
    }

    const pNid = normIdValue(p.nid);
    if (cNid.length >= 6 && pNid.length >= 6 && cNid === pNid) {
      return true;
    }

    const pBreg = normIdValue(p.breg);
    if (cBreg.length >= 6 && pBreg.length >= 6 && cBreg === pBreg) {
      return true;
    }

    const pSscRoll = normIdValue(p.ssc_roll);
    const pSscBoard = normText(p.ssc_board);
    const pSscYear = normIdValue(p.ssc_year);
    const pName = normText(p.name);
    if (cSscRoll && cSscYear && pSscRoll && pSscYear && cSscRoll === pSscRoll && cSscYear === pSscYear) {
      if (cSscBoard && pSscBoard) {
        if (cSscBoard === pSscBoard) return true;
      } else if (cName && cName !== "unnamed candidate" && cName === pName) {
        return true;
      }
    }

    const pMobile = normMobile(p.mobile);
    if (
      cName &&
      cName !== "unnamed candidate" &&
      cMobile.length >= 8 &&
      cName === pName &&
      cMobile === pMobile
    ) {
      return true;
    }

    const pFather = normText(p.father);
    const pDob = normText(p.dob);
    if (
      cName &&
      cName !== "unnamed candidate" &&
      cDob &&
      cFather &&
      cName === pName &&
      cDob === pDob &&
      cFather === pFather
    ) {
      return true;
    }

    return false;
  });
}

$("btnExportJson").addEventListener("click", () => {
  if (profiles.length === 0) {
    showToast("No profiles to export!");
    return;
  }
  const blob = new Blob([JSON.stringify(profiles, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `teletalk_profiles_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported with photos & signatures!");
});

$("btnImportJson").addEventListener("click", () => {
  if (isFirefox && !isFullTab) {
    api.tabs.create({ url: api.runtime.getURL("popup.html?fulltab=1&import=1") });
    return;
  }
  $("jsonFileInput").click();
});

$("btnBannerSelectJson").addEventListener("click", () => $("jsonFileInput").click());
$("btnDismissImportBanner").addEventListener("click", () => {
  $("importBanner").classList.add("hidden");
});

$("jsonFileInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      const list = Array.isArray(imported) ? imported : [imported];
      let addedCount = 0;
      let skippedCount = 0;

      list.forEach((rawItem) => {
        if (!rawItem || typeof rawItem !== "object" || Array.isArray(rawItem)) {
          return;
        }
        const rawHasId = Boolean(rawItem.id && String(rawItem.id).trim());
        const item = normalizeProfile(rawItem);
        if (isDuplicateProfile(item, profiles, rawHasId)) {
          skippedCount++;
          return;
        }
        profiles.push(item);
        addedCount++;
      });

      if (addedCount > 0) {
        await saveProfilesToStorage();
        renderList($("searchInput").value);
      }
      $("importBanner").classList.add("hidden");

      if (addedCount > 0 && skippedCount > 0) {
        showToast(`Imported ${addedCount} new, skipped ${skippedCount} duplicate(s)!`);
      } else if (addedCount > 0) {
        showToast(`Imported ${addedCount} profile(s)!`);
      } else if (skippedCount > 0) {
        showToast(`Skipped ${skippedCount} duplicate profile(s)!`);
      } else {
        showToast("No profiles found in JSON file!");
      }
    } catch (err) {
      showToast("Invalid JSON file!");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// ==========================================
// INTERACTIVE CROPPER (300x300 & 300x80)
// ==========================================
$("btnSelectPhoto").addEventListener("click", () => $("inputPhoto").click());
$("btnSelectSign").addEventListener("click", () => $("inputSign").click());

$("inputPhoto").addEventListener("change", (e) => initCropper(e.target.files[0], "photo"));
$("inputSign").addEventListener("change", (e) => initCropper(e.target.files[0], "sign"));

function initCropper(file, mode) {
  if (!file) return;
  cropMode = mode;
  const reader = new FileReader();
  reader.onload = (ev) => {
    rawImg = new Image();
    rawImg.onload = () => {
      const targetW = 300;
      const targetH = mode === "photo" ? 300 : 80;
      const stage = $("cropStage");
      const canvas = $("cropCanvas");

      stage.style.width = targetW + "px";
      stage.style.height = targetH + "px";
      canvas.width = targetW;
      canvas.height = targetH;

      $("cropTitle").textContent = mode === "photo" ? "Crop Photo (300×300 px)" : "Crop Signature (300×80 px)";

      // Fit image initially
      const scaleX = targetW / rawImg.width;
      const scaleY = targetH / rawImg.height;
      imgScale = Math.max(scaleX, scaleY);
      $("cropZoom").value = imgScale.toFixed(2);

      imgX = (targetW - rawImg.width * imgScale) / 2;
      imgY = (targetH - rawImg.height * imgScale) / 2;

      drawCropCanvas();
      $("cropModal").classList.remove("hidden");
    };
    rawImg.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function drawCropCanvas() {
  const canvas = $("cropCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (cropMode === "sign") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(rawImg, imgX, imgY, rawImg.width * imgScale, rawImg.height * imgScale);
}

$("cropZoom").addEventListener("input", (e) => {
  const canvas = $("cropCanvas");
  const prevScale = imgScale;
  imgScale = parseFloat(e.target.value);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  imgX = cx - ((cx - imgX) / prevScale) * imgScale;
  imgY = cy - ((cy - imgY) / prevScale) * imgScale;
  drawCropCanvas();
});

const cropStage = $("cropStage");
cropStage.addEventListener("pointerdown", (e) => {
  isDragging = true;
  startX = e.clientX - imgX;
  startY = e.clientY - imgY;
  cropStage.setPointerCapture(e.pointerId);
});

cropStage.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  imgX = e.clientX - startX;
  imgY = e.clientY - startY;
  drawCropCanvas();
});

cropStage.addEventListener("pointerup", () => {
  isDragging = false;
});

$("btnCancelCrop").addEventListener("click", () => {
  $("cropModal").classList.add("hidden");
  $("inputPhoto").value = "";
  $("inputSign").value = "";
});

// Helper: Calculate exact byte size of Base64 DataURL
function getBase64ByteSize(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const padding = (base64.match(/=+$/) || [""])[0].length;
  return Math.floor((base64.length * 3) / 4) - padding;
}

// Helper: Ensure Photo stays under 100 KB for Teletalk
function compressPhotoToLimit(canvas) {
  const MAX_BYTES = 98 * 1024;
  let quality = 0.9;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  let size = getBase64ByteSize(dataUrl);

  while (size > MAX_BYTES && quality > 0.3) {
    quality -= 0.08;
    dataUrl = canvas.toDataURL("image/jpeg", quality);
    size = getBase64ByteSize(dataUrl);
  }

  return dataUrl;
}

// Helper: Ensure Signature stays strictly within 3 KB - 60 KB for Teletalk
function compressSignatureToRange(canvas) {
  const MIN_BYTES = 3.2 * 1024;
  const MAX_BYTES = 58 * 1024;

  let quality = 0.85;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  let size = getBase64ByteSize(dataUrl);

  while (size > MAX_BYTES && quality > 0.15) {
    quality -= 0.08;
    dataUrl = canvas.toDataURL("image/jpeg", quality);
    size = getBase64ByteSize(dataUrl);
  }

  if (size < MIN_BYTES) {
    dataUrl = canvas.toDataURL("image/jpeg", 1.0);
    size = getBase64ByteSize(dataUrl);

    if (size < MIN_BYTES) {
      const base64Data = dataUrl.split(",")[1];
      const binaryStr = atob(base64Data);
      const needed = Math.ceil(MIN_BYTES - binaryStr.length) + 128;
      const paddedBinary = binaryStr + "\0".repeat(needed);
      dataUrl = "data:image/jpeg;base64," + btoa(paddedBinary);
    }
  }

  return dataUrl;
}

$("btnApplyCrop").addEventListener("click", () => {
  const canvas = $("cropCanvas");

  if (cropMode === "photo") {
    const dataUrl = compressPhotoToLimit(canvas);
    const kb = (getBase64ByteSize(dataUrl) / 1024).toFixed(1);
    currentPhotoBase64 = dataUrl;
    $("previewPhoto").src = dataUrl;
    showToast(`Photo saved (${kb} KB)!`);
  } else {
    const dataUrl = compressSignatureToRange(canvas);
    const kb = (getBase64ByteSize(dataUrl) / 1024).toFixed(1);
    currentSignBase64 = dataUrl;
    $("previewSign").src = dataUrl;
    showToast(`Signature saved (${kb} KB)!`);
  }

  autoSaveForm();
  $("cropModal").classList.add("hidden");
  $("inputPhoto").value = "";
  $("inputSign").value = "";
});

initDropdowns();
bindAutoSaveListeners();
loadProfiles();
