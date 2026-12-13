document.addEventListener('DOMContentLoaded', () => {
  const listView = document.getElementById('listView');
  const formView = document.getElementById('formView');
  const candidateList = document.getElementById('candidateList');
  const statusDiv = document.getElementById('status');
  const searchInput = document.getElementById('searchInput');
  const fileInput = document.getElementById('fileInput');
  const formModeText = document.getElementById('formModeText');
  const saveBtnText = document.getElementById('saveBtnText');

  const presDistSelect = document.getElementById('f_present_district');
  const presUpaSelect = document.getElementById('f_present_upazila');
  const permDistSelect = document.getElementById('f_permanent_district');
  const permUpaSelect = document.getElementById('f_permanent_upazila');

  let profiles = [];

  // Helper to create FontAwesome-style SVG icons safely without innerHTML
  function createFaIcon(pathD) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'fa');
    svg.setAttribute('viewBox', '0 0 512 512');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathD);
    svg.appendChild(path);
    return svg;
  }

  const ICONS = {
    user: 'M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z',
    bolt: 'M349.4 44.6c5.9-13.7 1.5-29.7-10.6-38.5s-28.6-8-39.9 1.8l-256 224c-10 8.8-13.6 22.9-8.9 35.3S50.7 288 64 288H175.5L98.6 467.4c-5.9 13.7-1.5 29.7 10.6 38.5s28.6 8 39.9-1.8l256-224c10-8.8 13.6-22.9 8.9-35.3s-16.6-20.7-30-20.7H272.5L349.4 44.6z',
    edit: 'M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L362.3 51.7l97.9 97.9 30.1-30.1c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L437.7 172.3 339.7 74.3 172.4 241.7zM96 64C43 64 0 107 0 160V416c0 53 43 96 96 96H352c53 0 96-43 96-96V320c0-17.7-14.3-32-32-32s-32 14.3-32 32v96c0 17.7-14.3 32-32 32H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32h96c17.7 0 32-14.3 32-32s-14.3-32-32-32H96z',
    trash: 'M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z'
  };

  function setStatus(msg, type = '') {
    statusDiv.textContent = msg;
    statusDiv.className = 'status ' + type;
  }

  function initDistricts() {
    const districts = Object.keys(BD_LOCATIONS).sort();
    [presDistSelect, permDistSelect].forEach(sel => {
      districts.forEach(dist => {
        const opt = document.createElement('option');
        opt.value = dist;
        opt.textContent = dist;
        sel.appendChild(opt);
      });
    });
  }

  function updateUpazilas(district, upazilaSelect, selectedUpazila = '') {
    upazilaSelect.textContent = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = district ? '-- Select Upazila --' : '-- Select District First --';
    upazilaSelect.appendChild(defaultOpt);

    if (district && BD_LOCATIONS[district]) {
      BD_LOCATIONS[district].forEach(upa => {
        const opt = document.createElement('option');
        opt.value = upa;
        opt.textContent = upa;
        upazilaSelect.appendChild(opt);
      });
      if (selectedUpazila) {
        const match = BD_LOCATIONS[district].find(u => u.toLowerCase() === selectedUpazila.toLowerCase());
        upazilaSelect.value = match || selectedUpazila;
      }
    }
  }

  presDistSelect.addEventListener('change', () => updateUpazilas(presDistSelect.value, presUpaSelect));
  permDistSelect.addEventListener('change', () => updateUpazilas(permDistSelect.value, permUpaSelect));

  document.getElementById('sameAddressCheck').addEventListener('change', (e) => {
    if (e.target.checked) {
      document.getElementById('f_permanent_careof').value = document.getElementById('f_present_careof').value;
      document.getElementById('f_permanent_village').value = document.getElementById('f_present_village').value;
      permDistSelect.value = presDistSelect.value;
      updateUpazilas(permDistSelect.value, permUpaSelect, presUpaSelect.value);
      document.getElementById('f_permanent_post').value = document.getElementById('f_present_post').value;
      document.getElementById('f_permanent_postcode').value = document.getElementById('f_present_postcode').value;
    }
  });

  function saveProfilesToStorage(callback) {
    chrome.storage.local.set({ teletalk_profiles: profiles }, () => {
      renderList();
      if (callback) callback();
    });
  }

  function renderList(filter = '') {
    candidateList.textContent = '';
    const q = filter.toLowerCase();
    const filtered = profiles.filter(p =>
      (p.name || '').toLowerCase().includes(q) || (p.mobile || '').includes(q)
    );

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.style.cssText = 'text-align:center;font-size:12px;color:#64748b;padding:18px 5px;';
      empty.textContent = 'No profiles saved. Click "+ Add Profile" or "Import JSON".';
      candidateList.appendChild(empty);
      return;
    }

    filtered.forEach((profile) => {
      const card = document.createElement('div');
      card.className = 'card';

      const info = document.createElement('div');
      info.className = 'card-info';

      const nameEl = document.createElement('div');
      nameEl.className = 'card-name';
      nameEl.appendChild(createFaIcon(ICONS.user));
      nameEl.appendChild(document.createTextNode(profile.name));

      const subEl = document.createElement('div');
      subEl.className = 'card-sub';
      subEl.textContent = `${profile.mobile || 'No Mobile'} • ${profile.present_district || 'No District'}`;

      info.appendChild(nameEl);
      info.appendChild(subEl);

      const actions = document.createElement('div');
      actions.className = 'card-actions';

      const fillBtn = document.createElement('button');
      fillBtn.className = 'fill-btn';
      fillBtn.title = 'Auto-fill active Teletalk form';
      fillBtn.appendChild(createFaIcon(ICONS.bolt));
      fillBtn.appendChild(document.createTextNode('Fill'));
      fillBtn.addEventListener('click', () => triggerAutoFill(profile));

      const editBtn = document.createElement('button');
      editBtn.className = 'edit-btn';
      editBtn.title = 'Edit Profile';
      editBtn.appendChild(createFaIcon(ICONS.edit));
      editBtn.appendChild(document.createTextNode('Edit'));
      editBtn.addEventListener('click', () => openFormForEdit(profile));

      const delBtn = document.createElement('button');
      delBtn.className = 'del-btn icon-only';
      delBtn.title = 'Delete Profile';
      delBtn.appendChild(createFaIcon(ICONS.trash));
      delBtn.addEventListener('click', () => {
        profiles = profiles.filter(p => p.id !== profile.id);
        saveProfilesToStorage(() => setStatus(`Deleted ${profile.name}`, 'error'));
      });

      actions.appendChild(fillBtn);
      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      card.appendChild(info);
      card.appendChild(actions);
      candidateList.appendChild(card);
    });
  }

  async function triggerAutoFill(profileData) {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab || !tab.url || !tab.url.includes('teletalk.com.bd')) {
        setStatus('Open a Teletalk application page first!', 'error');
        return;
      }
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      });
      chrome.tabs.sendMessage(tab.id, { action: 'FILL_FORM', data: profileData });
      setStatus(`✓ Filled form for ${profileData.name}`, 'success');
    } catch (err) {
      setStatus('Failed to inject script on this page.', 'error');
    }
  }

  function resetForm() {
    document.getElementById('edit_id').value = '';
    formModeText.textContent = 'Add New Candidate Profile';
    saveBtnText.textContent = 'Save Profile';
    document.querySelectorAll('#formView input[type="text"], #formView input[type="email"], #formView input[type="date"]').forEach(el => el.value = '');
    document.getElementById('sameAddressCheck').checked = false;
    presDistSelect.value = '';
    updateUpazilas('', presUpaSelect);
    permDistSelect.value = '';
    updateUpazilas('', permUpaSelect);
  }

  function openFormForEdit(p) {
    if (window.innerWidth < 450) {
      chrome.tabs.create({ url: chrome.runtime.getURL(`popup.html?edit=${encodeURIComponent(p.id)}`) });
      window.close();
      return;
    }
    resetForm();
    document.getElementById('edit_id').value = p.id;
    formModeText.textContent = `Edit Profile: ${p.name}`;
    saveBtnText.textContent = 'Update Profile';

    const fields = [
      'name', 'name_bn', 'father', 'father_bn', 'mother', 'mother_bn', 'dob',
      'gender', 'religion', 'marital_status', 'spouse_name',
      'nid', 'nid_no', 'breg', 'breg_no', 'passport', 'passport_no',
      'mobile', 'email', 'quota', 'quota_details', 'dep_status',
      'present_careof', 'present_village', 'present_post', 'present_postcode',
      'permanent_careof', 'permanent_village', 'permanent_post', 'permanent_postcode',
      'ssc_exam', 'ssc_board', 'ssc_roll', 'ssc_result_type', 'ssc_result', 'ssc_group', 'ssc_year',
      'hsc_exam', 'hsc_board', 'hsc_roll', 'hsc_result_type', 'hsc_result', 'hsc_group', 'hsc_year',
      'gra_exam', 'gra_institute', 'gra_subject', 'gra_duration', 'gra_result_type', 'gra_result', 'gra_year'
    ];
    fields.forEach(key => {
      const el = document.getElementById('f_' + key);
      if (el && p[key] !== undefined) el.value = p[key];
    });

    if (p.present_district) {
      const distMatch = Object.keys(BD_LOCATIONS).find(d => d.toLowerCase() === p.present_district.toLowerCase());
      presDistSelect.value = distMatch || p.present_district;
      updateUpazilas(presDistSelect.value, presUpaSelect, p.present_upazila);
    }
    if (p.permanent_district) {
      const distMatch = Object.keys(BD_LOCATIONS).find(d => d.toLowerCase() === p.permanent_district.toLowerCase());
      permDistSelect.value = distMatch || p.permanent_district;
      updateUpazilas(permDistSelect.value, permUpaSelect, p.permanent_upazila);
    }

    listView.style.display = 'none';
    formView.style.display = 'block';
    setStatus(`Editing profile: ${p.name}`);
  }

  document.getElementById('openAddBtn').addEventListener('click', () => {
    if (window.innerWidth < 450) {
      chrome.tabs.create({ url: chrome.runtime.getURL('popup.html?add=1') });
      window.close();
      return;
    }
    resetForm();
    listView.style.display = 'none';
    formView.style.display = 'block';
    setStatus('Fill candidate details and click Save Profile');
  });

  document.getElementById('cancelAddBtn').addEventListener('click', () => {
    formView.style.display = 'none';
    listView.style.display = 'block';
    setStatus('Ready');
  });

  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    const name = document.getElementById('f_name').value.trim();
    if (!name) {
      setStatus('Applicant Name is required!', 'error');
      return;
    }

    const editId = document.getElementById('edit_id').value;
    const profileObj = {
      id: editId || Date.now().toString(),
      name: name,
      name_bn: document.getElementById('f_name_bn').value.trim(),
      father: document.getElementById('f_father').value.trim(),
      father_bn: document.getElementById('f_father_bn').value.trim(),
      mother: document.getElementById('f_mother').value.trim(),
      mother_bn: document.getElementById('f_mother_bn').value.trim(),
      dob: document.getElementById('f_dob').value.trim(),
      religion: document.getElementById('f_religion').value,
      gender: document.getElementById('f_gender').value,
      marital_status: document.getElementById('f_marital_status').value,
      spouse_name: document.getElementById('f_spouse_name').value.trim(),
      nid: document.getElementById('f_nid').value,
      nid_no: document.getElementById('f_nid_no').value.trim(),
      breg: document.getElementById('f_breg').value,
      breg_no: document.getElementById('f_breg_no').value.trim(),
      passport: document.getElementById('f_passport').value,
      passport_no: document.getElementById('f_passport_no').value.trim(),
      mobile: document.getElementById('f_mobile').value.trim(),
      email: document.getElementById('f_email').value.trim(),
      quota: document.getElementById('f_quota').value,
      quota_details: document.getElementById('f_quota_details').value.trim(),
      dep_status: document.getElementById('f_dep_status').value,
      present_careof: document.getElementById('f_present_careof').value.trim(),
      present_village: document.getElementById('f_present_village').value.trim(),
      present_district: presDistSelect.value,
      present_upazila: presUpaSelect.value,
      present_post: document.getElementById('f_present_post').value.trim(),
      present_postcode: document.getElementById('f_present_postcode').value.trim(),
      permanent_careof: document.getElementById('f_permanent_careof').value.trim(),
      permanent_village: document.getElementById('f_permanent_village').value.trim(),
      permanent_district: permDistSelect.value,
      permanent_upazila: permUpaSelect.value,
      permanent_post: document.getElementById('f_permanent_post').value.trim(),
      permanent_postcode: document.getElementById('f_permanent_postcode').value.trim(),
      ssc_exam: document.getElementById('f_ssc_exam').value,
      ssc_board: document.getElementById('f_ssc_board').value,
      ssc_roll: document.getElementById('f_ssc_roll').value.trim(),
      ssc_result_type: document.getElementById('f_ssc_result_type').value,
      ssc_result: document.getElementById('f_ssc_result').value.trim(),
      ssc_group: document.getElementById('f_ssc_group').value,
      ssc_year: document.getElementById('f_ssc_year').value.trim(),
      hsc_exam: document.getElementById('f_hsc_exam').value,
      hsc_board: document.getElementById('f_hsc_board').value,
      hsc_roll: document.getElementById('f_hsc_roll').value.trim(),
      hsc_result_type: document.getElementById('f_hsc_result_type').value,
      hsc_result: document.getElementById('f_hsc_result').value.trim(),
      hsc_group: document.getElementById('f_hsc_group').value,
      hsc_year: document.getElementById('f_hsc_year').value.trim(),
      gra_exam: document.getElementById('f_gra_exam').value,
      gra_institute: document.getElementById('f_gra_institute').value.trim(),
      gra_subject: document.getElementById('f_gra_subject').value.trim(),
      gra_duration: document.getElementById('f_gra_duration').value,
      gra_result_type: document.getElementById('f_gra_result_type').value,
      gra_result: document.getElementById('f_gra_result').value.trim(),
      gra_year: document.getElementById('f_gra_year').value.trim()
    };

    if (editId) {
      const idx = profiles.findIndex(p => p.id === editId);
      if (idx !== -1) profiles[idx] = profileObj;
    } else {
      profiles.push(profileObj);
    }

    saveProfilesToStorage(() => {
      formView.style.display = 'none';
      listView.style.display = 'block';
      setStatus(editId ? `✓ Updated profile: ${name}` : `✓ Saved profile: ${name}`, 'success');
    });
  });

  document.getElementById('importBtn').addEventListener('click', () => {
    if (window.innerWidth < 450) {
      chrome.tabs.create({ url: chrome.runtime.getURL('popup.html?import=1') });
      window.close();
      return;
    }
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    let importedCount = 0;
    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          const items = Array.isArray(parsed) ? parsed : [parsed];
          items.forEach(item => {
            if (item.name) {
              item.id = Date.now().toString() + Math.random().toString(36).slice(2, 6);
              profiles.push(item);
              importedCount++;
            }
          });
          if (idx === files.length - 1) {
            saveProfilesToStorage(() => setStatus(`✓ Imported ${importedCount} profile(s)`, 'success'));
          }
        } catch (err) {
          setStatus(`Invalid JSON in ${file.name}`, 'error');
        }
      };
      reader.readAsText(file);
    });
    fileInput.value = '';
  });

  document.getElementById('exportBtn').addEventListener('click', () => {
    if (profiles.length === 0) {
      setStatus('No profiles to export', 'error');
      return;
    }
    const blob = new Blob([JSON.stringify(profiles, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teletalk-profiles-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatus('✓ Exported backup JSON', 'success');
  });

  searchInput.addEventListener('input', (e) => renderList(e.target.value));

  initDistricts();
  chrome.storage.local.get(['teletalk_profiles'], (res) => {
    profiles = res.teletalk_profiles || [];
    renderList();

    const params = new URLSearchParams(window.location.search);
    if (params.get('add') === '1') {
      resetForm();
      listView.style.display = 'none';
      formView.style.display = 'block';
      setStatus('Fill candidate details and click Save Profile');
    } else if (params.get('import') === '1') {
      setStatus('Click "Import JSON" above to select your .json files');
    } else if (params.get('edit')) {
      const target = profiles.find(p => p.id === params.get('edit'));
      if (target) openFormForEdit(target);
    }
  });
});
