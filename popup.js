document.addEventListener('DOMContentLoaded', () => {
  const listView = document.getElementById('listView');
  const formView = document.getElementById('formView');
  const candidateList = document.getElementById('candidateList');
  const statusDiv = document.getElementById('status');
  const searchInput = document.getElementById('searchInput');
  const fileInput = document.getElementById('fileInput');

  let profiles = [];

  function setStatus(msg, type = '') {
    statusDiv.textContent = msg;
    statusDiv.className = 'status ' + type;
  }

  function loadProfiles() {
    chrome.storage.local.get(['teletalk_profiles'], (res) => {
      profiles = res.teletalk_profiles || [];
      renderList();
    });
  }

  function saveProfilesToStorage(callback) {
    chrome.storage.local.set({ teletalk_profiles: profiles }, () => {
      renderList();
      if (callback) callback();
    });
  }

  function renderList(filter = '') {
    candidateList.textContent = '';
    const filtered = profiles.filter(p =>
      (p.name || '').toLowerCase().includes(filter.toLowerCase())
    );

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.style.cssText = 'text-align:center;font-size:12px;color:#64748b;padding:15px 5px;';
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
      nameEl.textContent = profile.name;

      const subEl = document.createElement('div');
      subEl.className = 'card-sub';
      subEl.textContent = `${profile.mobile || 'No Mobile'} • ${profile.ssc_board || ''}`;

      info.appendChild(nameEl);
      info.appendChild(subEl);

      const actions = document.createElement('div');
      actions.className = 'card-actions';

      const fillBtn = document.createElement('button');
      fillBtn.className = 'fill-btn';
      fillBtn.textContent = 'Fill ➔';
      fillBtn.addEventListener('click', () => triggerAutoFill(profile));

      const delBtn = document.createElement('button');
      delBtn.className = 'del-btn';
      delBtn.textContent = '✕';
      delBtn.title = 'Delete Profile';
      delBtn.addEventListener('click', () => {
        profiles = profiles.filter(p => p.id !== profile.id);
        saveProfilesToStorage(() => setStatus(`Deleted ${profile.name}`, 'error'));
      });

      actions.appendChild(fillBtn);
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

  // Toggle Views
  document.getElementById('openAddBtn').addEventListener('click', () => {
    listView.style.display = 'none';
    formView.style.display = 'block';
    setStatus('Enter candidate details');
  });

  document.getElementById('cancelAddBtn').addEventListener('click', () => {
    formView.style.display = 'none';
    listView.style.display = 'block';
    setStatus('Ready');
  });

  // Save Manual Form
  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    const name = document.getElementById('f_name').value.trim();
    if (!name) {
      setStatus('Applicant Name is required!', 'error');
      return;
    }
    const nidNo = document.getElementById('f_nid_no').value.trim();
    const bregNo = document.getElementById('f_breg_no').value.trim();

    const newProfile = {
      id: Date.now().toString(),
      name: name,
      name_bn: document.getElementById('f_name_bn').value.trim(),
      father: document.getElementById('f_father').value.trim(),
      father_bn: document.getElementById('f_father_bn').value.trim(),
      mother: document.getElementById('f_mother').value.trim(),
      mother_bn: document.getElementById('f_mother_bn').value.trim(),
      dob: document.getElementById('f_dob').value.trim(),
      religion: document.getElementById('f_religion').value,
      gender: document.getElementById('f_gender').value,
      nid: nidNo ? 'Yes' : 'No',
      nid_no: nidNo,
      breg: bregNo ? 'Yes' : 'No',
      breg_no: bregNo,
      passport: 'No',
      passport_no: '',
      marital_status: 'Single',
      spouse_name: '',
      mobile: document.getElementById('f_mobile').value.trim(),
      email: document.getElementById('f_email').value.trim(),
      quota: 'Not Applicable',
      quota_details: '',
      dep_status: 'Not Applicable',
      present_careof: document.getElementById('f_careof').value.trim(),
      present_village: document.getElementById('f_village').value.trim(),
      present_district: document.getElementById('f_district').value.trim(),
      present_upazila: document.getElementById('f_upazila').value.trim(),
      present_post: document.getElementById('f_post').value.trim(),
      present_postcode: document.getElementById('f_postcode').value.trim(),
      permanent_careof: document.getElementById('f_careof').value.trim(),
      permanent_village: document.getElementById('f_village').value.trim(),
      permanent_district: document.getElementById('f_district').value.trim(),
      permanent_upazila: document.getElementById('f_upazila').value.trim(),
      permanent_post: document.getElementById('f_post').value.trim(),
      permanent_postcode: document.getElementById('f_postcode').value.trim(),
      ssc_exam: document.getElementById('f_ssc_exam').value.trim(),
      ssc_board: document.getElementById('f_ssc_board').value.trim(),
      ssc_roll: document.getElementById('f_ssc_roll').value.trim(),
      ssc_result_type: 'GPA(out of 5)',
      ssc_result: document.getElementById('f_ssc_result').value.trim(),
      ssc_group: document.getElementById('f_ssc_group').value.trim(),
      ssc_year: document.getElementById('f_ssc_year').value.trim(),
      hsc_exam: document.getElementById('f_hsc_exam').value.trim(),
      hsc_board: document.getElementById('f_hsc_board').value.trim(),
      hsc_roll: document.getElementById('f_hsc_roll').value.trim(),
      hsc_result_type: 'GPA(out of 5)',
      hsc_result: document.getElementById('f_hsc_result').value.trim(),
      hsc_group: document.getElementById('f_hsc_group').value.trim(),
      hsc_year: document.getElementById('f_hsc_year').value.trim()
    };

    profiles.push(newProfile);
    saveProfilesToStorage(() => {
      formView.style.display = 'none';
      listView.style.display = 'block';
      setStatus(`Saved ${name}`, 'success');
    });
  });

  // Import JSON (Supports single candidate JSON or array of candidates)
  document.getElementById('importBtn').addEventListener('click', () => fileInput.click());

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
            saveProfilesToStorage(() => setStatus(`Imported ${importedCount} profile(s)`, 'success'));
          }
        } catch (err) {
          setStatus(`Invalid JSON in ${file.name}`, 'error');
        }
      };
      reader.readAsText(file);
    });
    fileInput.value = '';
  });

  // Export All Profiles to JSON Backup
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
    setStatus('Exported backup JSON', 'success');
  });

  searchInput.addEventListener('input', (e) => renderList(e.target.value));
  loadProfiles();
});