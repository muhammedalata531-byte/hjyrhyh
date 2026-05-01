/* ============================================================
   LOCAL ANESTHESIA DOSAGE CALCULATOR
   ForcepsGuide © 2026 Dr. Mohammed Al-Farzdaq Mohammed
   ============================================================ */

var LA_AGENTS = [
  {
    id:"lido_epi",
    name:"Lidocaine 2% + Epinephrine",
    nameAr:"ليدوكائين 2% + أدرينالين",
    concentration:2, // percent
    mgPerCart:36,     // mg per 1.8mL cartridge
    maxDoseKg:7,    // mg/kg  (with vasoconstrictor)
    maxDoseAbsAdult:500,
    maxDoseAbsChild:500,
    epiRatio:"1:80,000",
    epiPerCart:0.0225, // mg epinephrine per cartridge
    onset:"2–3 min",
    duration:"60–90 min (pulpal), up to 3–5 hrs (soft tissue)",
    durationAr:"60-90 دقيقة (لبّي)، حتى 3-5 ساعات (أنسجة رخوة)",
    notes:"Most commonly used dental LA. Gold standard.",
    notesAr:"التخدير الموضعي الأكثر شيوعاً في طب الأسنان."
  },
  {
    id:"lido_plain",
    name:"Lidocaine 2% Plain (No Epi)",
    nameAr:"ليدوكائين 2% بدون أدرينالين",
    concentration:2,
    mgPerCart:36,
    maxDoseKg:4.4,
    maxDoseAbsAdult:300,
    maxDoseAbsChild:300,
    epiRatio:null,
    epiPerCart:0,
    onset:"2–4 min",
    duration:"10–20 min (pulpal), 1–2 hrs (soft tissue)",
    durationAr:"10-20 دقيقة (لبّي)، 1-2 ساعة (أنسجة رخوة)",
    notes:"Shorter duration. Use when vasoconstrictor is contraindicated.",
    notesAr:"مدة أقصر. يُستخدم عند وجود موانع لاستخدام المضيّق الوعائي."
  },
  {
    id:"artic_epi100",
    name:"Articaine 4% + Epi 1:100,000",
    nameAr:"آرتيكائين 4% + أدرينالين 1:100,000",
    concentration:4,
    mgPerCart:72,
    maxDoseKg:7,
    maxDoseAbsAdult:500,
    maxDoseAbsChild:500,
    epiRatio:"1:100,000",
    epiPerCart:0.018,
    onset:"1–2 min",
    duration:"60–75 min (pulpal), 3–4 hrs (soft tissue)",
    durationAr:"60-75 دقيقة (لبّي)، 3-4 ساعات (أنسجة رخوة)",
    notes:"Superior bone diffusion. Excellent for infiltration in posterior mandible. Avoid in children <4 years.",
    notesAr:"انتشار عظمي ممتاز. فعّال للتخدير الارتشاحي في الفك السفلي الخلفي. يُتجنب للأطفال أقل من 4 سنوات."
  },
  {
    id:"artic_epi200",
    name:"Articaine 4% + Epi 1:200,000",
    nameAr:"آرتيكائين 4% + أدرينالين 1:200,000",
    concentration:4,
    mgPerCart:72,
    maxDoseKg:7,
    maxDoseAbsAdult:500,
    maxDoseAbsChild:500,
    epiRatio:"1:200,000",
    epiPerCart:0.009,
    onset:"1–2 min",
    duration:"45–60 min (pulpal), 2–3 hrs (soft tissue)",
    durationAr:"45-60 دقيقة (لبّي)، 2-3 ساعات (أنسجة رخوة)",
    notes:"Lower epinephrine dose. Better for cardiac-compromised patients needing articaine.",
    notesAr:"جرعة أدرينالين أقل. أفضل للمرضى ذوي المشاكل القلبية."
  },
  {
    id:"mepi_plain",
    name:"Mepivacaine 3% Plain",
    nameAr:"ميبيفاكائين 3% بدون مضيّق",
    concentration:3,
    mgPerCart:54,
    maxDoseKg:6.6,
    maxDoseAbsAdult:400,
    maxDoseAbsChild:400,
    epiRatio:null,
    epiPerCart:0,
    onset:"1.5–2 min",
    duration:"20–40 min (pulpal), 2–3 hrs (soft tissue)",
    durationAr:"20-40 دقيقة (لبّي)، 2-3 ساعات (أنسجة رخوة)",
    notes:"Best plain LA for dental use. Mild intrinsic vasoconstriction. Preferred when epi is contraindicated.",
    notesAr:"أفضل تخدير موضعي بدون مضيّق وعائي. تضيّق وعائي ذاتي خفيف."
  },
  {
    id:"mepi_levo",
    name:"Mepivacaine 2% + Levonordefrin",
    nameAr:"ميبيفاكائين 2% + ليفونورديفرين",
    concentration:2,
    mgPerCart:36,
    maxDoseKg:6.6,
    maxDoseAbsAdult:400,
    maxDoseAbsChild:400,
    epiRatio:"1:20,000 Levo",
    epiPerCart:0.09,
    onset:"1.5–2 min",
    duration:"60 min (pulpal), 3–5 hrs (soft tissue)",
    durationAr:"60 دقيقة (لبّي)، 3-5 ساعات (أنسجة رخوة)",
    notes:"Uses levonordefrin instead of epinephrine. Similar duration to lidocaine with epi.",
    notesAr:"يستخدم ليفونورديفرين بدلاً من الأدرينالين. مدة مشابهة لليدوكائين مع أدرينالين."
  },
  {
    id:"bupi_epi",
    name:"Bupivacaine 0.5% + Epi 1:200,000",
    nameAr:"بوبيفاكائين 0.5% + أدرينالين 1:200,000",
    concentration:0.5,
    mgPerCart:9,
    maxDoseKg:2,
    maxDoseAbsAdult:90,
    maxDoseAbsChild:90,
    epiRatio:"1:200,000",
    epiPerCart:0.009,
    onset:"6–10 min",
    duration:"90–180 min (pulpal), 4–12 hrs (soft tissue)",
    durationAr:"90-180 دقيقة (لبّي)، 4-12 ساعة (أنسجة رخوة)",
    notes:"Longest acting dental LA. Ideal for post-surgical pain management. NOT recommended for children.",
    notesAr:"أطول تخدير موضعي فعالية. مثالي لتسكين الألم بعد الجراحة. لا يُنصح به للأطفال."
  },
  {
    id:"prilo_plain",
    name:"Prilocaine 4% Plain",
    nameAr:"بريلوكائين 4% بدون مضيّق",
    concentration:4,
    mgPerCart:72,
    maxDoseKg:6,
    maxDoseAbsAdult:400,
    maxDoseAbsChild:400,
    epiRatio:null,
    epiPerCart:0,
    onset:"2–4 min",
    duration:"10–15 min infiltration (pulpal), 2–3 hrs (soft tissue)",
    durationAr:"10-15 دقيقة ارتشاحي (لبّي)، 2-3 ساعات (أنسجة رخوة)",
    notes:"Risk of methemoglobinemia at high doses. Contraindicated in patients with methemoglobinemia or G6PD deficiency.",
    notesAr:"خطر الميتهيموغلوبينيميا بالجرعات العالية. ممنوع في مرضى نقص G6PD."
  }
];

// Epinephrine limits
var EPI_LIMITS = {
  healthy: { max: 0.2, label: "Healthy Adult", labelAr: "بالغ سليم" },
  cardiac: { max: 0.04, label: "Cardiac Patient", labelAr: "مريض قلبي" }
};

function calculateDosage() {
  var weight = parseFloat(document.getElementById("laWeight").value) || 0;
  var age = parseFloat(document.getElementById("laAge").value) || 0;
  var unit = document.getElementById("laWeightUnit").value;
  var patientType = document.getElementById("laPatientType").value;
  var agentId = document.getElementById("laAgent").value;
  var cardiac = document.getElementById("laCardiac").checked;

  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");

  if (unit === "lbs" && weight > 0) weight = weight * 0.4536;

  var estimatedWeight = false;

  // If weight is 0 but age is provided, estimate weight (APLS formula)
  if (weight === 0 && age > 0) {
    estimatedWeight = true;
    if (age <= 5) weight = (age * 2) + 8;
    else if (age <= 14) weight = (age * 3) + 7;
    else weight = 60; // Fallback average weight
  }

  // Validate
  if (weight <= 0 || weight > 200) {
    document.getElementById("laResults").innerHTML = "<div class='la-error'>" +
      (isAr ? "⚠️ الرجاء إدخال وزن أو عمر صحيح" : "⚠️ Please enter a valid weight or age") + "</div>";
    return;
  }

  var agent = LA_AGENTS.filter(function(a) { return a.id === agentId; })[0];
  if (!agent) return;

  // Calculate max dose
  var maxDoseByWeight = agent.maxDoseKg * weight;
  var maxDoseAbs = patientType === "child" ? agent.maxDoseAbsChild : agent.maxDoseAbsAdult;
  var effectiveMaxDose = Math.min(maxDoseByWeight, maxDoseAbs);
  var maxCartridges = Math.floor(effectiveMaxDose / agent.mgPerCart * 10) / 10;

  // Epinephrine calculation
  var epiLimit = cardiac ? EPI_LIMITS.cardiac : EPI_LIMITS.healthy;
  var epiMaxCarts = agent.epiPerCart > 0 ? Math.floor(epiLimit.max / agent.epiPerCart * 10) / 10 : Infinity;

  // Final limiting factor
  var finalMaxCarts = Math.min(maxCartridges, epiMaxCarts);
  var limitingFactor = "";
  if (epiMaxCarts < maxCartridges && agent.epiPerCart > 0) {
    limitingFactor = isAr ? "المحدد: جرعة الأدرينالين القصوى" : "Limiting factor: Epinephrine dose";
  } else {
    limitingFactor = isAr ? "المحدد: جرعة التخدير القصوى" : "Limiting factor: Anesthetic dose";
  }

  // Build results
  var wrap = document.getElementById("laResults");
  var agentName = isAr ? agent.nameAr : agent.name;
  var durationText = isAr ? agent.durationAr : agent.duration;
  var notesText = isAr ? agent.notesAr : agent.notes;

  var html = "";

  // Main result card
  html += "<div class='la-result-card'>";
  html += "<div class='la-result-header'>";
  html += "<div class='la-result-title'>" + agentName + "</div>";
  html += "<div class='la-result-conc'>" + agent.concentration + "%" + (agent.epiRatio ? " + " + agent.epiRatio : "") + "</div>";
  html += "</div>";

  // Big number
  html += "<div class='la-big-row'>";
  html += "<div class='la-big-num'>";
  html += "<div class='la-big-val'>" + Math.floor(finalMaxCarts) + "</div>";
  html += "<div class='la-big-label'>" + (isAr ? "الحد الأقصى من الكاربولات" : "Max Cartridges") + "</div>";
  html += "</div>";
  html += "<div class='la-big-num'>";
  html += "<div class='la-big-val'>" + Math.round(effectiveMaxDose) + "<small>mg</small></div>";
  html += "<div class='la-big-label'>" + (isAr ? "الجرعة القصوى" : "Max Dose") + "</div>";
  html += "</div>";
  html += "</div>";

  // Detail grid
  html += "<div class='la-detail-grid'>";
  if (estimatedWeight) {
    html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "الوزن (مُقدّر بالعمر)" : "Weight (Est. by Age)") + "</span><span class='la-dd'>" + Math.round(weight) + " kg</span></div>";
  } else {
    html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "الوزن" : "Weight") + "</span><span class='la-dd'>" + Math.round(weight) + " kg</span></div>";
  }
  html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "الجرعة/كغ" : "Dose/kg") + "</span><span class='la-dd'>" + agent.maxDoseKg + " mg/kg</span></div>";
  html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "الجرعة بحسب الوزن" : "By Weight") + "</span><span class='la-dd'>" + Math.round(maxDoseByWeight) + " mg</span></div>";
  html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "الحد الأقصى المطلق" : "Absolute Max") + "</span><span class='la-dd'>" + maxDoseAbs + " mg</span></div>";
  html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "ملغ/كاربولة" : "mg/Cartridge") + "</span><span class='la-dd'>" + agent.mgPerCart + " mg / 1.8 mL</span></div>";
  html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "بداية التأثير" : "Onset") + "</span><span class='la-dd'>" + agent.onset + "</span></div>";
  html += "</div>";

  // Duration
  html += "<div class='la-duration'><span>⏱ </span>" + durationText + "</div>";

  // Epinephrine section
  if (agent.epiPerCart > 0) {
    var epiLabelText = isAr ? epiLimit.labelAr : epiLimit.label;
    html += "<div class='la-epi-box" + (cardiac ? " la-epi-cardiac" : "") + "'>";
    html += "<div class='la-epi-title'>" + (isAr ? "💉 حساب الأدرينالين" : "💉 Epinephrine Calculation") + "</div>";
    html += "<div class='la-detail-grid'>";
    html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "التركيز" : "Concentration") + "</span><span class='la-dd'>" + agent.epiRatio + "</span></div>";
    html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "أدرينالين/كاربولة" : "Epi/Cartridge") + "</span><span class='la-dd'>" + agent.epiPerCart + " mg</span></div>";
    html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "الحد الأقصى" : "Max Epi") + " (" + epiLabelText + ")</span><span class='la-dd'>" + epiLimit.max + " mg</span></div>";
    html += "<div class='la-detail'><span class='la-dt'>" + (isAr ? "حد الكاربولات (أدرينالين)" : "Cart. Limit (Epi)") + "</span><span class='la-dd'>" + epiMaxCarts + "</span></div>";
    html += "</div>";
    html += "</div>";
  }

  // Limiting factor
  html += "<div class='la-limiting'>" + limitingFactor + "</div>";

  // Notes
  html += "<div class='la-notes'><strong>" + (isAr ? "ملاحظات سريرية:" : "Clinical Notes:") + "</strong> " + notesText + "</div>";
  html += "</div>";

  // Warnings
  html += "<div class='la-warnings' id='laWarnings'>";
  
  if (patientType === "child") {
    if (estimatedWeight) {
      html += "<div class='med-alert alert-red'><span>⚠️</span><span style='font-weight:bold'>" +
        (isAr ? "تنبيه هام: تم تقدير الوزن بناءً على العمر. بالنسبة للأطفال، يُفضل بشدة حساب الجرعة القصوى باستخدام الوزن الفعلي الدقيق وليس العمر." : "IMPORTANT: Weight was estimated from age. For children, it is HIGHLY PREFERRED to calculate the max dose using EXACT body weight, not age.") +
        "</span></div>";
    }
    if (agentId === "bupi_epi") {
      html += "<div class='med-alert alert-red'><span>🚫</span><span>" +
        (isAr ? "بوبيفاكائين غير مُوصى به للأطفال بسبب المدة الطويلة جداً وخطر إصابة الأنسجة الرخوة بالعض الذاتي." : "Bupivacaine is NOT recommended for children due to prolonged duration and risk of self-inflicted soft tissue injury from biting.") +
        "</span></div>";
    }
    if (agentId.indexOf("artic") === 0) {
      html += "<div class='med-alert alert-orange'><span>⚠️</span><span>" +
        (isAr ? "آرتيكائين: يُتجنب للأطفال أقل من 4 سنوات. استخدم بحذر في الأطفال الأكبر." : "Articaine: Avoid in children under 4 years old. Use with caution in older children.") +
        "</span></div>";
    }
    html += "<div class='med-alert alert-orange'><span>⚠️</span><span>" +
      (isAr ? "تنبيه أطفال: احسب الجرعة بدقة حسب وزن الطفل الفعلي. خطر الجرعة الزائدة أعلى بكثير." : "Pediatric Alert: Calculate dose precisely based on actual body weight. Risk of overdose is significantly higher in children.") +
      "</span></div>";
    html += "<div class='med-alert alert-blue'><span>ℹ️</span><span>" +
      (isAr ? "نصيحة: حذّر الوالدين من خطر عض الطفل لشفته أو خده المخدّر." : "Tip: Warn parents about the risk of the child biting their numb lip or cheek post-procedure.") +
      "</span></div>";
  }

  if (cardiac) {
    html += "<div class='med-alert alert-red'><span>🫀</span><span>" +
      (isAr ? "مريض قلبي: الحد الأقصى للأدرينالين = 0.04 ملغ (كاربولتان من 1:80,000). تجنّب الحقن داخل الأوعية." : "Cardiac Patient: Max epinephrine = 0.04 mg (2 cartridges of 1:80,000). Avoid intravascular injection. Aspirate before injecting.") +
      "</span></div>";
  }

  if (weight < 15) {
    html += "<div class='med-alert alert-red'><span>👶</span><span>" +
      (isAr ? "المريض أقل من 15 كغ — خطر جرعة زائدة عالٍ جداً. استشر طبيب أطفال." : "Patient under 15 kg — very high overdose risk. Consult pediatric specialist.") +
      "</span></div>";
  }

  html += "</div>";

  wrap.innerHTML = html;
}

function populateAgentSelect() {
  var sel = document.getElementById("laAgent");
  if (!sel) return;
  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
  sel.innerHTML = "";
  LA_AGENTS.forEach(function(a) {
    var opt = document.createElement("option");
    opt.value = a.id;
    opt.textContent = isAr ? a.nameAr : a.name;
    sel.appendChild(opt);
  });
}

function laToggleUnit() {
  var unitEl = document.getElementById("laWeightUnit");
  if (unitEl.value === "kg") {
    unitEl.value = "lbs";
  } else {
    unitEl.value = "kg";
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", function() {
  populateAgentSelect();
});
