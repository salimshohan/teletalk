chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'FILL_FORM') {
    fillTeletalkForm(request.data);
  }
});

function setFieldValue(idOrName, value) {
  if (value === undefined || value === null || value === '') return false;
  let el = document.getElementById(idOrName) || document.querySelector(`[name="${idOrName}"]`);
  if (!el) return false;

  if (el.tagName === 'SELECT') {
    let valStr = String(value).trim().toLowerCase();
    let matched = Array.from(el.options).find(
      opt => opt.value.trim().toLowerCase() === valStr || opt.text.trim().toLowerCase() === valStr
    );
    if (matched) {
      el.value = matched.value;
    } else {
      return false;
    }
  } else if (el.type === 'checkbox') {
    if (el.checked !== Boolean(value)) {
      el.click();
      el.checked = Boolean(value);
    }
  } else {
    el.value = value;
  }

  el.dispatchEvent(new Event('change', { bubbles: true }));
  el.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
}

async function waitAndSetSelect(idOrName, value, maxWaitMs = 5000) {
  if (!value) return;
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    let el = document.getElementById(idOrName) || document.querySelector(`[name="${idOrName}"]`);
    if (el && el.options.length > 1) {
      if (setFieldValue(idOrName, value)) return;
    }
    await new Promise(r => setTimeout(r, 200));
  }
}

async function fillTeletalkForm(data) {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  setFieldValue('name', data.name);
  setFieldValue('name_bn', data.name_bn);
  setFieldValue('father', data.father);
  setFieldValue('father_bn', data.father_bn);
  setFieldValue('mother', data.mother);
  setFieldValue('mother_bn', data.mother_bn);
  setFieldValue('dob', data.dob);
  setFieldValue('religion', data.religion);
  setFieldValue('gender', data.gender);

  setFieldValue('nid', data.nid);
  setFieldValue('breg', data.breg);
  setFieldValue('passport', data.passport);
  setFieldValue('marital_status', data.marital_status);

  await sleep(400);
  setFieldValue('nid_no', data.nid_no);
  setFieldValue('breg_no', data.breg_no);
  setFieldValue('passport_no', data.passport_no);
  setFieldValue('spouse_name', data.spouse_name);

  setFieldValue('mobile', data.mobile);
  setFieldValue('confirm_mobile', data.mobile);
  setFieldValue('email', data.email);
  setFieldValue('quota', data.quota);
  setFieldValue('dep_status', data.dep_status);

  await sleep(300);
  setFieldValue('quota_details', data.quota_details);

  setFieldValue('present_careof', data.present_careof);
  setFieldValue('present_village', data.present_village);
  setFieldValue('present_district', data.present_district);
  setFieldValue('present_post', data.present_post);
  setFieldValue('present_postcode', data.present_postcode);

  setFieldValue('permanent_careof', data.permanent_careof);
  setFieldValue('permanent_village', data.permanent_village);
  setFieldValue('permanent_district', data.permanent_district);
  setFieldValue('permanent_post', data.permanent_post);
  setFieldValue('permanent_postcode', data.permanent_postcode);

  waitAndSetSelect('present_upazila', data.present_upazila);
  waitAndSetSelect('permanent_upazila', data.permanent_upazila);

  setFieldValue('ssc_exam', data.ssc_exam);
  setFieldValue('ssc_board', data.ssc_board);
  setFieldValue('ssc_roll', data.ssc_roll);
  setFieldValue('ssc_group', data.ssc_group);
  setFieldValue('ssc_year', data.ssc_year);
  setFieldValue('ssc_result_type', data.ssc_result_type);

  if (data.hsc_exam) {
    setFieldValue('if_applicable_hsc', true);
    await sleep(300);
    setFieldValue('hsc_exam', data.hsc_exam);
    setFieldValue('hsc_board', data.hsc_board);
    setFieldValue('hsc_roll', data.hsc_roll);
    setFieldValue('hsc_group', data.hsc_group);
    setFieldValue('hsc_year', data.hsc_year);
    setFieldValue('hsc_result_type', data.hsc_result_type);
  }

  await sleep(500);
  setFieldValue('ssc_result', data.ssc_result);
  setFieldValue('hsc_result', data.hsc_result);

  if (data.gra_exam) {
    setFieldValue('if_applicable_gra', true);
    await sleep(300);
    setFieldValue('gra_exam', data.gra_exam);
    setFieldValue('gra_institute', data.gra_institute);
    setFieldValue('gra_year', data.gra_year);
    setFieldValue('gra_subject', data.gra_subject);
    setFieldValue('gra_duration', data.gra_duration);
    setFieldValue('gra_result_type', data.gra_result_type);
    await sleep(500);
    setFieldValue('gra_result', data.gra_result);
  }

  setFieldValue('agree', true);
}