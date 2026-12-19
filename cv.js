const api = typeof browser !== "undefined" ? browser : chrome;

function isSafeImageDataUrl(val) {
  return typeof val === "string" && val.startsWith("data:image/");
}

function formatExamResult(resultType, gpa) {
  const type = (resultType || "").trim();
  const val = (gpa || "").trim();
  if (type && type.toLowerCase().includes("division")) {
    return type;
  }
  if (type && type.toLowerCase().includes("gpa")) {
    const scaleMatch = type.match(/out of\s*(\d+)/i);
    if (val && scaleMatch) {
      return `GPA ${val} (out of ${scaleMatch[1]})`;
    }
    return val ? `GPA ${val}` : type;
  }
  return val ? `GPA ${val}` : (type || "-");
}

function createContactLine(label, value) {
  const p = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;
  p.appendChild(strong);
  p.appendChild(document.createTextNode(value || ""));
  return p;
}

function createSection(titleText) {
  const section = document.createElement("div");
  section.className = "cv-section";
  const title = document.createElement("div");
  title.className = "cv-section-title";
  title.textContent = titleText;
  section.appendChild(title);
  return section;
}

function createEduRow(exam, group, board, result, year) {
  const tr = document.createElement("tr");
  [exam, group, board, result, year].forEach((val) => {
    const td = document.createElement("td");
    td.textContent = val || "-";
    tr.appendChild(td);
  });
  return tr;
}

function createInfoRow(label, value) {
  const tr = document.createElement("tr");
  const tdLabel = document.createElement("td");
  tdLabel.textContent = label;
  const tdValue = document.createElement("td");
  tdValue.textContent = `: ${value || ""}`;
  tr.appendChild(tdLabel);
  tr.appendChild(tdValue);
  return tr;
}

async function renderCV() {
  const res = await api.storage.local.get("active_cv_profile");
  const p = res.active_cv_profile;
  const container = document.getElementById("cvContainer");
  container.textContent = "";

  if (!p) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No candidate selected for CV generation.";
    container.appendChild(emptyMsg);
    return;
  }

  document.title = `CV_${(p.name || "Candidate").replace(/\s+/g, "_")}`;

  const objective =
    p.objective ||
    "To build a challenging and rewarding career in a reputable organization where I can utilize my academic knowledge, analytical abilities, and dedication to contribute effectively to organizational growth.";

  const presentAddr = [p.pres_vill, p.pres_po, p.pres_upazila, p.pres_dist, p.pres_pc].filter(Boolean).join(", ");
  const permAddr = [p.perm_vill, p.perm_po, p.perm_upazila, p.perm_dist, p.perm_pc].filter(Boolean).join(", ");

  // Header
  const header = document.createElement("div");
  header.className = "cv-header";

  const headerLeft = document.createElement("div");
  headerLeft.className = "cv-header-left";

  const nameEl = document.createElement("h1");
  nameEl.textContent = p.name || "";
  headerLeft.appendChild(nameEl);
  headerLeft.appendChild(createContactLine("Address", presentAddr || permAddr));
  headerLeft.appendChild(createContactLine("Mobile", p.mobile || ""));
  headerLeft.appendChild(createContactLine("Email", p.email || ""));
  header.appendChild(headerLeft);

  if (isSafeImageDataUrl(p.photoBase64)) {
    const photo = document.createElement("img");
    photo.src = p.photoBase64;
    photo.className = "cv-photo";
    photo.alt = "Candidate Photo";
    header.appendChild(photo);
  }
  container.appendChild(header);

  // Career Objective
  const objSection = createSection("Career Objective");
  const objText = document.createElement("p");
  objText.className = "objective-text";
  objText.textContent = objective;
  objSection.appendChild(objText);
  container.appendChild(objSection);

  // Academic Qualification
  const eduSection = createSection("Academic Qualification");
  const eduTable = document.createElement("table");
  eduTable.className = "edu-table";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["Exam / Degree", "Group / Subject", "Board / University", "Result", "Passing Year"].forEach((col) => {
    const th = document.createElement("th");
    th.textContent = col;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  eduTable.appendChild(thead);

  const tbody = document.createElement("tbody");
  if (p.hsc_exam || p.hsc_roll) {
    tbody.appendChild(
      createEduRow(
        p.hsc_exam || "H.S.C",
        p.hsc_group || "-",
        p.hsc_board || "-",
        formatExamResult(p.hsc_result_type, p.hsc_gpa),
        p.hsc_year || "-"
      )
    );
  }
  if (p.ssc_exam || p.ssc_roll) {
    tbody.appendChild(
      createEduRow(
        p.ssc_exam || "S.S.C",
        p.ssc_group || "-",
        p.ssc_board || "-",
        formatExamResult(p.ssc_result_type, p.ssc_gpa),
        p.ssc_year || "-"
      )
    );
  }
  eduTable.appendChild(tbody);
  eduSection.appendChild(eduTable);
  container.appendChild(eduSection);

  // Personal Details
  const infoSection = createSection("Personal Details");
  const infoTable = document.createElement("table");
  infoTable.className = "info-table";

  infoTable.appendChild(createInfoRow("Full Name", p.name || ""));
  if (p.father) infoTable.appendChild(createInfoRow("Father's Name", p.father));
  if (p.mother) infoTable.appendChild(createInfoRow("Mother's Name", p.mother));
  if (p.dob) infoTable.appendChild(createInfoRow("Date of Birth", p.dob));
  if (p.gender) infoTable.appendChild(createInfoRow("Gender", p.gender));
  if (p.religion) infoTable.appendChild(createInfoRow("Religion", p.religion));
  if (p.marital) infoTable.appendChild(createInfoRow("Marital Status", p.marital));
  if (p.nid && p.nid !== "No") infoTable.appendChild(createInfoRow("National ID (NID)", p.nid));
  if (p.breg && p.breg !== "No") infoTable.appendChild(createInfoRow("Birth Registration", p.breg));
  infoTable.appendChild(createInfoRow("Nationality", "Bangladeshi (by birth)"));
  if (presentAddr) infoTable.appendChild(createInfoRow("Present Address", presentAddr));
  if (permAddr) infoTable.appendChild(createInfoRow("Permanent Address", permAddr));

  infoSection.appendChild(infoTable);
  container.appendChild(infoSection);

  // Declaration
  const declSection = createSection("Declaration");
  const declText = document.createElement("p");
  declText.className = "objective-text";
  declText.textContent =
    "I hereby declare that all the information stated above is true and complete to the best of my knowledge and belief.";
  declSection.appendChild(declText);
  container.appendChild(declSection);

  // Footer
  const footer = document.createElement("div");
  footer.className = "cv-footer";

  const dateBox = document.createElement("div");
  dateBox.style.fontSize = "12px";
  const dateLabel = document.createElement("strong");
  dateLabel.textContent = "Date: ";
  dateBox.appendChild(dateLabel);
  dateBox.appendChild(document.createTextNode(new Date().toLocaleDateString("en-GB")));
  footer.appendChild(dateBox);

  const signBox = document.createElement("div");
  signBox.className = "sign-box";
  if (isSafeImageDataUrl(p.signatureBase64)) {
    const signImg = document.createElement("img");
    signImg.src = p.signatureBase64;
    signImg.alt = "Signature";
    signBox.appendChild(signImg);
  }
  const signLine = document.createElement("div");
  signLine.className = "sign-line";
  signLine.textContent = "Signature";
  signBox.appendChild(signLine);
  footer.appendChild(signBox);

  container.appendChild(footer);
}

document.getElementById("btnDownloadPdf").addEventListener("click", () => {
  window.print();
});

renderCV();