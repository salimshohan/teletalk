const BD_LOCATIONS = {
  "Bagerhat": ["Bagerhat Sadar", "Chitalmari", "Fakirhat", "Kachua", "Mollahat", "Mongla", "Morrelganj", "Rampal", "Sarankhola"],
  "Bandarban": ["Alikadam", "Bandarban Sadar", "Lama", "Naikhongchhari", "Rowangchhari", "Ruma", "Thanchi"],
  "Barguna": ["Amtali", "Bamna", "Barguna Sadar", "Betagi", "Patharghata", "Taltali"],
  "Barishal": ["Agailjhara", "Babuganj", "Bakerganj", "Banaripara", "Barishal Sadar", "Gaurnadi", "Hizla", "Mehendiganj", "Muladi", "Wazirpur"],
  "Bhola": ["Bhola Sadar", "Burhanuddin", "Char Fasson", "Daulatkhan", "Lalmohan", "Manpura", "Tazumuddin"],
  "Bogura": ["Adamdighi", "Bogura Sadar", "Dhunat", "Dhupchanchia", "Gabtali", "Kahaloo", "Nandigram", "Sariakandi", "Shajahanpur", "Sherpur", "Shibganj", "Sonatala"],
  "Brahmanbaria": ["Akhaura", "Ashuganj", "Bancharampur", "Bijoynagar", "Brahmanbaria Sadar", "Kasba", "Nabinagar", "Nasirnagar", "Sarail"],
  "Chandpur": ["Chandpur Sadar", "Faridganj", "Haimchar", "Haziganj", "Kachua", "Matlab Dakshin", "Matlab Uttar", "Shahrasti"],
  "Chapainawabganj": ["Bholahat", "Chapainawabganj Sadar", "Gomastapur", "Nachole", "Shibganj"],
  "Chattogram": ["Anwara", "Banshkhali", "Boalkhali", "Chandanaish", "Fatikchhari", "Hathazari", "Karnaphuli", "Lohagara", "Mirsharai", "Patiya", "Rangunia", "Raozan", "Sandwip", "Satkania", "Sitakunda", "Chattogram Sadar"],
  "Chuadanga": ["Alamdanga", "Chuadanga Sadar", "Damurhuda", "Jibannagar"],
  "Cox's Bazar": ["Chakaria", "Cox's Bazar Sadar", "Eidgaon", "Kutubdia", "Maheshkhali", "Pekua", "Ramu", "Teknaf", "Ukhia"],
  "Cumilla": ["Barura", "Brahmanpara", "Burichang", "Chandina", "Chauddagram", "Cumilla Adarsha Sadar", "Cumilla Sadar Dakshin", "Daudkandi", "Debidwar", "Homna", "Laksam", "Lalmai", "Meghna", "Monohorgonj", "Muradnagar", "Nangalkot", "Titas"],
  "Dhaka": ["Dhamrai", "Dohar", "Keraniganj", "Nawabganj", "Savar", "Tejgaon", "Mirpur", "Dhanmondi", "Gulshan", "Uttara", "Mohammadpur", "Motijheel", "Pallabi", "Ramna", "Sabujbagh", "Demra", "Kotwali", "Lalbagh", "Sutrapur", "Cantonment", "Badda", "Kafrul", "Kamrangirchar", "Khilgaon", "Khilkhet", "Shyampur", "Turag", "Uttar Khan", "Dakkhin Khan", "Paltan", "New Market", "Shahbagh", "Hazaribagh", "Jatrabari", "Kadamtali", "Kalabagan", "Sher-e-Bangla Nagar", "Adabor", "Bimanbandar", "Darus Salam", "Gendaria", "Mugda", "Rampura", "Rupnagar", "Shah Ali", "Vatara", "Wari"],
  "Dinajpur": ["Birampur", "Birganj", "Biral", "Bochaganj", "Chirirbandar", "Dinajpur Sadar", "Fulbari", "Ghoraghat", "Hakimpur", "Kaharole", "Khansama", "Nawabganj", "Parbatipur"],
  "Faridpur": ["Alfadanga", "Bhanga", "Boalmari", "Charbhadrasan", "Faridpur Sadar", "Madhukhali", "Nagarkanda", "Sadarpur", "Saltha"],
  "Feni": ["Chhagalnaiya", "Daganbhuiyan", "Feni Sadar", "Fulgazi", "Parshuram", "Sonagazi"],
  "Gaibandha": ["Fulchhari", "Gaibandha Sadar", "Gobindaganj", "Palashbari", "Sadullapur", "Saghata", "Sundarganj"],
  "Gazipur": ["Gazipur Sadar", "Kaliakair", "Kaliganj", "Kapasia", "Sreepur", "Tongi"],
  "Gopalganj": ["Gopalganj Sadar", "Kashiani", "Kotalipara", "Muksudpur", "Tungipara"],
  "Habiganj": ["Ajmiriganj", "Bahubal", "Baniyachong", "Chunarughat", "Habiganj Sadar", "Lakhai", "Madhabpur", "Nabiganj", "Shaistaganj"],
  "Jamalpur": ["Baksiganj", "Dewanganj", "Islampur", "Jamalpur Sadar", "Madarganj", "Melandaha", "Sarishabari"],
  "Jashore": ["Abhaynagar", "Bagherpara", "Chaugachha", "Jashore Sadar", "Jhikargachha", "Keshabpur", "Manirampur", "Sharsha"],
  "Jhalokati": ["Jhalokati Sadar", "Kathalia", "Nalchity", "Rajapur"],
  "Jhenaidah": ["Harinakunda", "Jhenaidah Sadar", "Kaliganj", "Kotchandpur", "Maheshpur", "Shailkupa"],
  "Joypurhat": ["Akkelpur", "Joypurhat Sadar", "Kalai", "Khetlal", "Panchbibi"],
  "Khagrachhari": ["Dighinala", "Guimara", "Khagrachhari Sadar", "Lakshmichhari", "Mahalchhari", "Manikchhari", "Matiranga", "Panchhari", "Ramgarh"],
  "Khulna": ["Batiaghata", "Dacope", "Dighalia", "Dumuria", "Koyra", "Paikgachha", "Phultala", "Rupsha", "Terokhada", "Khulna Sadar", "Sonadanga", "Khalishpur", "Daulatpur", "Khan Jahan Ali"],
  "Kishoreganj": ["Austagram", "Bajitpur", "Bhairab", "Hossainpur", "Itna", "Karimganj", "Katiadi", "Kishoreganj Sadar", "Kuliarchar", "Mithamain", "Nikli", "Pakundia", "Tarail"],
  "Kurigram": ["Bhurungamari", "Char Rajibpur", "Chilmari", "Kurigram Sadar", "Nageshwari", "Phulbari", "Rajarhat", "Raomari", "Ulipur"],
  "Kushtia": ["Bheramara", "Daulatpur", "Khoksa", "Kumarkhali", "Kushtia Sadar", "Mirpur"],
  "Lakshmipur": ["Kamalnagar", "Lakshmipur Sadar", "Raipur", "Ramganj", "Ramgati"],
  "Lalmonirhat": ["Aditmari", "Hatibandha", "Kaliganj", "Lalmonirhat Sadar", "Patgram"],
  "Madaripur": ["Dasar", "Kalkini", "Madaripur Sadar", "Rajoir", "Shibchar"],
  "Magura": ["Magura Sadar", "Mohammadpur", "Shalikha", "Sreepur"],
  "Manikganj": ["Daulatpur", "Ghior", "Harirampur", "Manikganj Sadar", "Saturia", "Shivalaya", "Singair"],
  "Meherpur": ["Gangni", "Meherpur Sadar", "Mujibnagar"],
  "Moulvibazar": ["Barlekha", "Juri", "Kamalganj", "Kulaura", "Moulvibazar Sadar", "Rajnagar", "Sreemangal"],
  "Munshiganj": ["Gazaria", "Lohajang", "Munshiganj Sadar", "Sirajdikhan", "Sreenagar", "Tongibari"],
  "Mymensingh": ["Bhaluka", "Dhobaura", "Fulbaria", "Gaffargaon", "Gauripur", "Haluaghat", "Ishwarganj", "Muktagachha", "Mymensingh Sadar", "Nandail", "Phulpur", "Tara Khanda", "Trishal"],
  "Naogaon": ["Atrai", "Badalgachhi", "Dhamoirhat", "Manda", "Mahadebpur", "Naogaon Sadar", "Niamatpur", "Patnitala", "Porsha", "Raninagar", "Sapahar"],
  "Narail": ["Kalia", "Lohagara", "Narail Sadar"],
  "Narayanganj": ["Araihazar", "Bandar", "Narayanganj Sadar", "Rupganj", "Sonargaon"],
  "Narsingdi": ["Belabo", "Monohardi", "Narsingdi Sadar", "Palash", "Raipura", "Shibpur"],
  "Natore": ["Bagatipara", "Baraigram", "Gurudaspur", "Lalpur", "Naldanga", "Natore Sadar", "Singra"],
  "Netrokona": ["Atpara", "Barhatta", "Durgapur", "Kalmakanda", "Kendua", "Khaliajuri", "Madan", "Mohanganj", "Netrokona Sadar", "Purbadhala"],
  "Nilphamari": ["Dimla", "Domar", "Jaldhaka", "Kishoreganj", "Nilphamari Sadar", "Saidpur"],
  "Noakhali": ["Begumganj", "Chatkhil", "Companiganj", "Hatiya", "Kabirhat", "Noakhali Sadar", "Senbagh", "Sonaimuri", "Subarnachar"],
  "Pabna": ["Atgharia", "Bera", "Bhangura", "Chatmohar", "Faridpur", "Ishwardi", "Pabna Sadar", "Santhia", "Sujanagar"],
  "Panchagarh": ["Atwari", "Boda", "Debiganj", "Panchagarh Sadar", "Tetulia"],
  "Patuakhali": ["Bauphal", "Dashmina", "Dumki", "Galachipa", "Kalapara", "Mirzaganj", "Patuakhali Sadar", "Rangabali"],
  "Pirojpur": ["Bhandaria", "Indurkani", "Kawkhali", "Mathbaria", "Nazirpur", "Nesarabad", "Pirojpur Sadar"],
  "Rajbari": ["Baliakandi", "Goalandaghat", "Kalukhali", "Pangsha", "Rajbari Sadar"],
  "Rajshahi": ["Bagha", "Bagmara", "Boalia", "Charghat", "Durgapur", "Godagari", "Matihar", "Mohanpur", "Paba", "Puthia", "Rajpara", "Shah Makhdum", "Tanore"],
  "Rangamati": ["Baghaichhari", "Barkal", "Belaichhari", "Juraichhari", "Kaptai", "Kawkhali", "Langadu", "Naniarchar", "Rajasthali", "Rangamati Sadar"],
  "Rangpur": ["Badarganj", "Gangachhara", "Kaunia", "Mitha Pukur", "Pirgachha", "Pirganj", "Rangpur Sadar", "Taraganj"],
  "Satkhira": ["Assasuni", "Debhata", "Kalaroa", "Kaliganj", "Satkhira Sadar", "Shyamnagar", "Tala"],
  "Shariatpur": ["Bhedarganj", "Damudya", "Gosairhat", "Naria", "Shariatpur Sadar", "Zajira"],
  "Sherpur": ["Jhenaigati", "Nakla", "Nalitabari", "Sherpur Sadar", "Sreebardi"],
  "Sirajganj": ["Belkuchi", "Chauhali", "Kamarkhanda", "Kazipur", "Raiganj", "Shahjadpur", "Sirajganj Sadar", "Tarash", "Ullahpara"],
  "Sunamganj": ["Bishwamvarpur", "Chhatak", "Derai", "Dharmapasha", "Dowarabazar", "Jagannathpur", "Jamalganj", "Madhyanagar", "Shalla", "Sunamganj Sadar", "Tahirpur"],
  "Sylhet": ["Balaganj", "Beanibazar", "Bishwanath", "Companiganj", "Dakshin Surma", "Fenchuganj", "Golapganj", "Gowainghat", "Jaintiapur", "Kanaighat", "Osmani Nagar", "Sylhet Sadar", "Zakiganj"],
  "Tangail": ["Basail", "Bhuapur", "Delduar", "Dhanbari", "Ghatail", "Gopalpur", "Kalihati", "Madhupur", "Mirzapur", "Nagarpur", "Sakhipur", "Tangail Sadar"],
  "Thakurgaon": ["Baliadangi", "Haripur", "Pirganj", "Ranisankail", "Thakurgaon Sadar"]
};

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

  const storageAPI = (typeof browser !== 'undefined' && browser.storage && browser.storage.local)
    ? browser.storage.local
    : (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local ? chrome.storage.local : null);

  function setStatus(msg, type = '') {
    statusDiv.textContent = msg;
    statusDiv.className = 'status ' + type;
  }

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

  function initDistricts() {
    const districts = Object.keys(BD_LOCATIONS).sort();
    [presDistSelect, permDistSelect].forEach(sel => {
      sel.textContent = '';
      const def = document.createElement('option');
      def.value = '';
      def.textContent = '-- Select District --';
      sel.appendChild(def);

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
        if (match) {
          upazilaSelect.value = match;
        } else {
          const customOpt = document.createElement('option');
          customOpt.value = selectedUpazila;
          customOpt.textContent = selectedUpazila;
          upazilaSelect.appendChild(customOpt);
          upazilaSelect.value = selectedUpazila;
        }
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

  async function readProfilesFromStorage() {
    let loaded = [];
    try {
      if (storageAPI) {
        const res = await new Promise((resolve) => {
          const maybePromise = storageAPI.get(['teletalk_profiles'], (data) => resolve(data));
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(resolve).catch(() => resolve({}));
          }
        });
        if (res && Array.isArray(res.teletalk_profiles) && res.teletalk_profiles.length > 0) {
          loaded = res.teletalk_profiles;
        }
      }
    } catch (e) {}

    if (loaded.length === 0) {
      try {
        const localBackup = localStorage.getItem('teletalk_profiles_backup');
        if (localBackup) loaded = JSON.parse(localBackup);
      } catch (e) {}
    }

    profiles = loaded.map((p, idx) => ({
      ...p,
      id: p.id ? String(p.id) : `${Date.now()}_${idx}`
    }));
  }

  async function saveProfilesToStorage(callback) {
    try {
      localStorage.setItem('teletalk_profiles_backup', JSON.stringify(profiles));
      if (storageAPI) {
        await new Promise((resolve) => {
          const maybePromise = storageAPI.set({ teletalk_profiles: profiles }, () => resolve());
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(resolve).catch(() => resolve());
          }
        });
      }
      renderList(searchInput.value);
      if (callback) callback();
    } catch (err) {
      setStatus('Error saving profile: ' + err.message, 'error');
    }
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
        profiles = profiles.filter(p => String(p.id) !== String(profile.id));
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
      const tabsAPI = (typeof browser !== 'undefined' && browser.tabs) ? browser.tabs : chrome.tabs;
      const scriptingAPI = (typeof browser !== 'undefined' && browser.scripting) ? browser.scripting : chrome.scripting;

      const tabs = await tabsAPI.query({ active: true, currentWindow: true });
      const tab = tabs && tabs[0];
      if (!tab || !tab.url || !tab.url.includes('teletalk.com.bd')) {
        setStatus('Open a Teletalk application page first!', 'error');
        return;
      }
      await scriptingAPI.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      });
      await tabsAPI.sendMessage(tab.id, { action: 'FILL_FORM', data: profileData });
      setStatus(`✓ Filled form for ${profileData.name}`, 'success');
    } catch (err) {
      setStatus('Failed to inject script. Refresh the Teletalk page and try again.', 'error');
    }
  }

  // Strictly clean blank form for new users (only neutral dropdown defaults)
  function resetForm() {
    document.getElementById('edit_id').value = '';
    formModeText.textContent = 'Add New Candidate Profile';
    saveBtnText.textContent = 'Save Profile';

    // Clear all text, email, date inputs completely
    document.querySelectorAll('#formView input[type="text"], #formView input[type="email"], #formView input[type="date"]').forEach(el => {
      el.value = '';
    });
    document.getElementById('sameAddressCheck').checked = false;

    // Reset all selects cleanly
    document.getElementById('f_gender').value = 'Male';
    document.getElementById('f_religion').value = 'Islam';
    document.getElementById('f_marital_status').value = 'Single';
    document.getElementById('f_nid').value = 'Yes';
    document.getElementById('f_breg').value = 'No';
    document.getElementById('f_passport').value = 'No';
    document.getElementById('f_quota').value = 'Not Applicable';
    document.getElementById('f_dep_status').value = 'Not Applicable';

    presDistSelect.value = '';
    updateUpazilas('', presUpaSelect);
    permDistSelect.value = '';
    updateUpazilas('', permUpaSelect);

    document.getElementById('f_ssc_exam').value = 'S.S.C';
    document.getElementById('f_ssc_board').value = '';
    document.getElementById('f_ssc_result_type').value = 'GPA(out of 5)';
    document.getElementById('f_ssc_group').value = '';

    document.getElementById('f_hsc_exam').value = '';
    document.getElementById('f_hsc_board').value = '';
    document.getElementById('f_hsc_result_type').value = 'GPA(out of 5)';
    document.getElementById('f_hsc_group').value = '';

    document.getElementById('f_gra_exam').value = '';
    document.getElementById('f_gra_duration').value = '';
    document.getElementById('f_gra_result_type').value = 'CGPA(out of 4)';
  }

  function setSelectCaseInsensitive(selectEl, val) {
    if (!selectEl || val === undefined || val === null) return;
    const strVal = String(val).trim();
    const match = Array.from(selectEl.options).find(
      opt => opt.value.toLowerCase() === strVal.toLowerCase() || opt.text.toLowerCase() === strVal.toLowerCase()
    );
    if (match) {
      selectEl.value = match.value;
    } else if (strVal !== '') {
      const opt = document.createElement('option');
      opt.value = strVal;
      opt.textContent = strVal;
      selectEl.appendChild(opt);
      selectEl.value = strVal;
    }
  }

  function populateFormForEdit(p) {
    resetForm();
    document.getElementById('edit_id').value = String(p.id);
    formModeText.textContent = `Edit Profile: ${p.name}`;
    saveBtnText.textContent = 'Update Profile';

    const textFields = [
      'name', 'name_bn', 'father', 'father_bn', 'mother', 'mother_bn', 'dob',
      'spouse_name', 'nid_no', 'breg_no', 'passport_no',
      'mobile', 'email', 'quota_details',
      'present_careof', 'present_village', 'present_post', 'present_postcode',
      'permanent_careof', 'permanent_village', 'permanent_post', 'permanent_postcode',
      'ssc_roll', 'ssc_result', 'ssc_year',
      'hsc_roll', 'hsc_result', 'hsc_year',
      'gra_institute', 'gra_subject', 'gra_result', 'gra_year'
    ];
    textFields.forEach(key => {
      const el = document.getElementById('f_' + key);
      if (el && p[key] !== undefined && p[key] !== null) el.value = p[key];
    });

    const selectFields = [
      'gender', 'religion', 'marital_status', 'nid', 'breg', 'passport',
      'quota', 'dep_status',
      'ssc_exam', 'ssc_board', 'ssc_result_type', 'ssc_group',
      'hsc_exam', 'hsc_board', 'hsc_result_type', 'hsc_group',
      'gra_exam', 'gra_duration', 'gra_result_type'
    ];
    selectFields.forEach(key => {
      const el = document.getElementById('f_' + key);
      if (el && p[key] !== undefined && p[key] !== null) {
        setSelectCaseInsensitive(el, p[key]);
      }
    });

    if (p.present_district) {
      const distMatch = Object.keys(BD_LOCATIONS).find(d => d.toLowerCase() === String(p.present_district).toLowerCase());
      presDistSelect.value = distMatch || p.present_district;
      updateUpazilas(presDistSelect.value, presUpaSelect, p.present_upazila);
    }
    if (p.permanent_district) {
      const distMatch = Object.keys(BD_LOCATIONS).find(d => d.toLowerCase() === String(p.permanent_district).toLowerCase());
      permDistSelect.value = distMatch || p.permanent_district;
      updateUpazilas(permDistSelect.value, permUpaSelect, p.permanent_upazila);
    }

    listView.style.display = 'none';
    formView.style.display = 'block';
    setStatus(`Editing profile: ${p.name}`);
  }

  function isSmallPopup() {
    const params = new URLSearchParams(window.location.search);
    return !params.has('tab') && window.innerWidth < 500;
  }

  function openInFullTab(queryStr) {
    const runtimeAPI = (typeof browser !== 'undefined' && browser.runtime) ? browser.runtime : chrome.runtime;
    const tabsAPI = (typeof browser !== 'undefined' && browser.tabs) ? browser.tabs : chrome.tabs;
    tabsAPI.create({ url: runtimeAPI.getURL(`popup.html?tab=1&${queryStr}`) });
    window.close();
  }

  function openFormForEdit(p) {
    if (isSmallPopup()) {
      openInFullTab(`edit=${encodeURIComponent(String(p.id))}`);
      return;
    }
    populateFormForEdit(p);
  }

  document.getElementById('openAddBtn').addEventListener('click', () => {
    if (isSmallPopup()) {
      openInFullTab('add=1');
      return;
    }
    resetForm();
    listView.style.display = 'none';
    formView.style.display = 'block';
    setStatus('Enter candidate details and click Save Profile');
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
      id: editId ? String(editId) : String(Date.now()),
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
      const idx = profiles.findIndex(p => String(p.id) === String(editId));
      if (idx !== -1) {
        profiles[idx] = profileObj;
      } else {
        profiles.push(profileObj);
      }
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
    if (isSmallPopup()) {
      openInFullTab('import=1');
      return;
    }
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    let importedCount = 0;
    let processed = 0;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          const items = Array.isArray(parsed) ? parsed : [parsed];
          items.forEach(item => {
            if (item && item.name) {
              item.id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
              profiles.push(item);
              importedCount++;
            }
          });
        } catch (err) {
          setStatus(`Invalid JSON in ${file.name}`, 'error');
        } finally {
          processed++;
          if (processed === files.length && importedCount > 0) {
            saveProfilesToStorage(() => setStatus(`✓ Imported ${importedCount} profile(s)`, 'success'));
          }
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

  async function initApp() {
    initDistricts();
    await readProfilesFromStorage();
    renderList();

    const params = new URLSearchParams(window.location.search);
    if (params.get('add') === '1') {
      resetForm();
      listView.style.display = 'none';
      formView.style.display = 'block';
      setStatus('Enter candidate details and click Save Profile');
    } else if (params.get('import') === '1') {
      setStatus('Click "Import JSON" button above to choose your .json files');
    } else if (params.has('edit')) {
      const editTargetId = params.get('edit');
      const target = profiles.find(p => String(p.id) === String(editTargetId));
      if (target) {
        populateFormForEdit(target);
      } else {
        setStatus('Profile not found for editing.', 'error');
      }
    }
  }

  initApp();
});
