(function () {
  if (window.__teletalkAutoFillInjected) return;
  window.__teletalkAutoFillInjected = true;

  const api = typeof browser !== "undefined" ? browser : chrome;

  function setInputValue(selectors, value) {
    if (value === undefined || value === null || value === "") return;
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) {
        el.value = value;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
        return;
      }
    }
  }

  function setSelectValue(selectors, value) {
    if (value === undefined || value === null || value === "") return;
    const target = String(value).toLowerCase().trim();
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.tagName === "SELECT") {
        for (const opt of el.options) {
          const optVal = opt.value.toLowerCase().trim();
          const optText = opt.text.toLowerCase().trim();
          if (
            optVal === target ||
            optText === target ||
            (target.length > 2 && optText.includes(target))
          ) {
            el.value = opt.value;
            el.dispatchEvent(new Event("change", { bubbles: true }));
            return true;
          }
        }
      }
    }
    return false;
  }

  // Convert Base64 DataURL to File and inject into <input type="file">
  function injectFileInput(selectors, base64Data, fileName) {
    if (!base64Data) return;
    try {
      const arr = base64Data.split(",");
      const mime = arr[0].match(/:(.*?);/)[1] || "image/jpeg";
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      const file = new File([u8arr], fileName, { type: mime });
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);

      for (const sel of selectors) {
        const input = document.querySelector(sel);
        if (input && input.type === "file") {
          input.files = dataTransfer.files;
          input.dispatchEvent(new Event("change", { bubbles: true }));
          break;
        }
      }
    } catch (e) {
      console.error("File injection error:", e);
    }
  }

  function fillForm(p) {
    // Basic Info
    setInputValue(["#name", "input[name='name']", "input[name='applicant_name']"], p.name);
    setInputValue(["#name_bn", "input[name='name_bn']", "input[name='applicant_name_bn']"], p.name_bn);
    setInputValue(["#father", "input[name='father']", "input[name='father_name']"], p.father);
    setInputValue(["#father_bn", "input[name='father_bn']", "input[name='father_name_bn']"], p.father_bn);
    setInputValue(["#mother", "input[name='mother']", "input[name='mother_name']"], p.mother);
    setInputValue(["#mother_bn", "input[name='mother_bn']", "input[name='mother_name_bn']"], p.mother_bn);

    setInputValue(["#dob", "input[name='dob']", "input[name='date_of_birth']"], p.dob);
    setSelectValue(["#gender", "select[name='gender']"], p.gender);
    setSelectValue(["#religion", "select[name='religion']"], p.religion);
    setSelectValue(["#marital", "select[name='marital_status']", "select[name='marital']"], p.marital);

    // National ID (Yes / No)
    if (p.nid && p.nid !== "No") {
      setSelectValue(["#nid", "select[name='nid']"], "Yes");
      setTimeout(() => {
        setInputValue(["#nid_no", "input[name='nid_no']", "input[name='national_id']"], p.nid);
      }, 200);
    } else {
      setSelectValue(["#nid", "select[name='nid']"], "No");
    }

    // Birth Registration (Yes / No)
    if (p.breg && p.breg !== "No") {
      setSelectValue(["#breg", "select[name='breg']"], "Yes");
      setTimeout(() => {
        setInputValue(["#breg_no", "input[name='breg_no']", "input[name='birth_reg']"], p.breg);
      }, 200);
    } else {
      setSelectValue(["#breg", "select[name='breg']"], "No");
    }

    // Passport ID (Yes / No)
    if (p.passport_no) {
      setSelectValue(["#passport", "select[name='passport']"], "Yes");
      setTimeout(() => {
        setInputValue(["#passport_no", "input[name='passport_no']"], p.passport_no);
      }, 200);
    } else {
      setSelectValue(["#passport", "select[name='passport']"], p.passport || "No");
    }

    setInputValue(["#mobile", "input[name='mobile']", "input[name='mobile_no']"], p.mobile);
    setInputValue(["#confirm_mobile", "input[name='confirm_mobile']"], p.mobile);
    setInputValue(["#email", "input[name='email']"], p.email);

    // Quota
    const quotaVal = p.quota || "Not Applicable";
    if (!setSelectValue(["#quota", "select[name='quota']"], quotaVal)) {
      if (quotaVal === "Non Quota") {
        setSelectValue(["#quota", "select[name='quota']"], "Not Applicable");
      } else if (quotaVal === "Not Applicable") {
        setSelectValue(["#quota", "select[name='quota']"], "Non Quota");
      }
    }

    // Departmental Status
    setSelectValue(
      ["#dep_status", "select[name='dep_status']", "select[name='departmental_status']"],
      p.dep_status || "Not Applicable"
    );

    // Present Address
    setInputValue(["#present_careof", "input[name='present_careof']"], p.pres_care);
    setInputValue(["#present_village", "input[name='present_village']"], p.pres_vill);
    setSelectValue(["#present_district", "select[name='present_district']"], p.pres_dist);
    setTimeout(() => {
      setSelectValue(["#present_upazila", "select[name='present_upazila']"], p.pres_upazila);
    }, 450);
    setInputValue(["#present_post", "input[name='present_post']"], p.pres_po);
    setInputValue(["#present_postcode", "input[name='present_postcode']"], p.pres_pc);

    // Permanent Address
    setInputValue(["#permanent_careof", "input[name='permanent_careof']"], p.perm_care);
    setInputValue(["#permanent_village", "input[name='permanent_village']"], p.perm_vill);
    setSelectValue(["#permanent_district", "select[name='permanent_district']"], p.perm_dist);
    setTimeout(() => {
      setSelectValue(["#permanent_upazila", "select[name='permanent_upazila']"], p.perm_upazila);
    }, 450);
    setInputValue(["#permanent_post", "input[name='permanent_post']"], p.perm_po);
    setInputValue(["#permanent_postcode", "input[name='permanent_postcode']"], p.perm_pc);

    // SSC
    setSelectValue(["#ssc_exam", "select[name='ssc_exam']"], p.ssc_exam);
    setSelectValue(["#ssc_board", "select[name='ssc_board']"], p.ssc_board);
    setInputValue(["#ssc_roll", "input[name='ssc_roll']"], p.ssc_roll);
    setSelectValue(["#ssc_group", "select[name='ssc_group']"], p.ssc_group);
    setSelectValue(["#ssc_year", "select[name='ssc_year']"], p.ssc_year);

    if (p.ssc_gpa) {
      const resType = p.ssc_result_type || "GPA(out of 5)";
      if (!setSelectValue(["#ssc_result_type", "select[name='ssc_result_type']", "#ssc_result", "select[name='ssc_result']"], resType)) {
        setSelectValue(["#ssc_result_type", "select[name='ssc_result_type']", "#ssc_result", "select[name='ssc_result']"], "GPA");
      }
      setTimeout(() => {
        setInputValue(["#ssc_result", "input[name='ssc_result']", "#ssc_gpa", "input[name='ssc_gpa']"], p.ssc_gpa);
      }, 300);
    }

    // HSC
    if (p.hsc_exam || p.hsc_roll) {
      const hscCheck = document.querySelector("#if_applicable_hsc, input[name='if_applicable_hsc']");
      if (hscCheck && !hscCheck.checked) hscCheck.click();
      setTimeout(() => {
        setSelectValue(["#hsc_exam", "select[name='hsc_exam']"], p.hsc_exam);
        setSelectValue(["#hsc_board", "select[name='hsc_board']"], p.hsc_board);
        setInputValue(["#hsc_roll", "input[name='hsc_roll']"], p.hsc_roll);
        setSelectValue(["#hsc_group", "select[name='hsc_group']"], p.hsc_group);
        setSelectValue(["#hsc_year", "select[name='hsc_year']"], p.hsc_year);

        if (p.hsc_gpa) {
          const resType = p.hsc_result_type || "GPA(out of 5)";
          if (!setSelectValue(["#hsc_result_type", "select[name='hsc_result_type']", "#hsc_result", "select[name='hsc_result']"], resType)) {
            setSelectValue(["#hsc_result_type", "select[name='hsc_result_type']", "#hsc_result", "select[name='hsc_result']"], "GPA");
          }
          setTimeout(() => {
            setInputValue(["#hsc_result", "input[name='hsc_result']", "#hsc_gpa", "input[name='hsc_gpa']"], p.hsc_gpa);
          }, 300);
        }
      }, 200);
    }

    // Inject Photo & Signature into File Inputs
    injectFileInput(["#photo", "input[name='photo']", "input[id*='photo']"], p.photoBase64, "photo.jpg");
    injectFileInput(["#signature", "input[name='signature']", "input[id*='sign']"], p.signatureBase64, "signature.jpg");

    // Check Declaration
    const decl = document.querySelector("#declaration, input[name='declaration'], input[type='checkbox'][required]");
    if (decl && !decl.checked) decl.click();
  }

  api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "FILL_TELETALK_FORM" && msg.profile) {
      fillForm(msg.profile);
      sendResponse({ status: "ok" });
    }
  });
})();
