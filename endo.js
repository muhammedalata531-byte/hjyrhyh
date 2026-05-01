/* ============================================================
   SMART ENDO DIAGNOSTIC WIZARD & DYNAMIC ANATOMY ATLAS
   ForcepsGuide © 2026
   ============================================================ */

function calculateEndo() {
  var pain = document.getElementById("endoPain").value;
  var cold = document.getElementById("endoCold").value;
  var perc = document.getElementById("endoPerc").value;
  var rad = document.getElementById("endoRad").value;
  var swell = document.getElementById("endoSwell").value;

  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");

  var pulpal = "";
  var apical = "";
  var alerts = [];

  // Pulpal Diagnosis Logic (AAE Guidelines)
  if (cold === "no_response") {
    pulpal = isAr ? "تموت لبي (Necrotic Pulp)" : "Necrotic Pulp";
  } else if (cold === "lingering" || pain === "spontaneous") {
    pulpal = isAr ? "التهاب لب لا ردود عرضي (Symptomatic Irreversible Pulpitis)" : "Symptomatic Irreversible Pulpitis";
  } else if (cold === "exaggerated" || pain === "provoked") {
    pulpal = isAr ? "التهاب لب ردود (Reversible Pulpitis)" : "Reversible Pulpitis";
  } else {
    pulpal = isAr ? "لب طبيعي (Normal Pulp)" : "Normal Pulp";
  }

  // Apical Diagnosis Logic (AAE Guidelines)
  if (swell === "sinus_tract") {
    apical = isAr ? "خراج ذروي مزمن (Chronic Apical Abscess)" : "Chronic Apical Abscess";
  } else if (swell === "intraoral" || swell === "extraoral") {
    apical = isAr ? "خراج ذروي حاد (Acute Apical Abscess)" : "Acute Apical Abscess";
  } else if (perc === "positive") {
    apical = isAr ? "التهاب ما حول الذروة العرضي (Symptomatic Apical Periodontitis)" : "Symptomatic Apical Periodontitis";
  } else if (rad === "radiolucency" || rad === "widened_pdl") {
    apical = isAr ? "التهاب ما حول الذروة غير العرضي (Asymptomatic Apical Periodontitis)" : "Asymptomatic Apical Periodontitis";
  } else {
    apical = isAr ? "أنسجة ذروية طبيعية (Normal Apical Tissues)" : "Normal Apical Tissues";
  }

  // Clinical Alerts Logic
  if ((cold === "lingering" || pain === "spontaneous") && cold !== "no_response") {
    alerts.push({
      type: "alert-red",
      icon: "🔥",
      text: isAr ? 'تحذير "السن الساخن": نسبة فشل تخدير العصب السفلي مرتفعة جداً. يُنصح بتخدير إضافي (تخدير الرباط أو العظم) أو استخدام الآرتيكائين بالارتشاح.' : 'Hot Tooth Alert: High failure rate for standard block anesthesia. Consider supplemental anesthesia (PDL, intraosseous) or Articaine infiltration.'
    });
  }

  if (swell === "intraoral" || swell === "extraoral") {
    alerts.push({
      type: "alert-red",
      icon: "💊",
      text: isAr ? 'تنبيه مضادات حيوية: يوصى بوصف المضادات الحيوية مع وجود انتفاخ وتدخل جهازي. قد تحتاج لشق وتصريف (I&D).' : 'Antibiotic Alert: Consider prescribing antibiotics if systemic involvement or spreading is present. Incision and drainage (I&D) indicated.'
    });
  }

  if (swell === "extraoral") {
    alerts.push({
      type: "alert-orange",
      icon: "🚑",
      text: isAr ? 'طوارئ طبية محتملة: انتفاخ خارج الفم قد يمتد للمسافات اللفافية. راقب لتجنب انسداد المجرى الهوائي.' : 'Medical Alert: Extraoral swelling can progress to fascial spaces. Monitor closely for airway compromise.'
    });
  }

  if (swell === "sinus_tract") {
    alerts.push({
      type: "alert-blue",
      icon: "🦷",
      text: isAr ? 'نصيحة سريرية: تتبع مسار الناسور باستخدام قمع كتابركا ثم التقط صورة أشعة لتحديد السن المسبب بدقة.' : 'Clinical Tip: Trace the sinus tract with a gutta-percha point and take a radiograph to identify the source of infection.'
    });
  }

  if (cold === "no_response" && perc === "negative" && rad === "normal") {
    alerts.push({
      type: "alert-blue",
      icon: "⚠️",
      text: isAr ? 'ملاحظة: السن ذو اللب المتموت قد يكون بلا أعراض تماماً ولا يظهر تغيرات شعاعية مبكراً.' : 'Note: A necrotic pulp can be completely asymptomatic without immediate periapical radiographic changes.'
    });
  }

  // Render Output
  var outEl = document.getElementById("endoResults");
  if (!outEl) return;

  var html = "";
  html += "<div class='la-result-card' style='margin-top:0;'>";
  
  html += "<div class='la-big-row'>";
  html += "<div class='la-big-num' style='background:var(--surface2);'>";
  html += "<div class='la-big-label'>" + (isAr ? "التشخيص اللبي (Pulpal Diagnosis)" : "Pulpal Diagnosis") + "</div>";
  html += "<div class='la-big-val' style='font-size:1.3rem;margin-top:8px;color:var(--text);'>" + pulpal + "</div>";
  html += "</div>";

  html += "<div class='la-big-num' style='background:var(--surface2);'>";
  html += "<div class='la-big-label'>" + (isAr ? "التشخيص الذروي (Apical Diagnosis)" : "Apical Diagnosis") + "</div>";
  html += "<div class='la-big-val' style='font-size:1.3rem;margin-top:8px;color:var(--text);'>" + apical + "</div>";
  html += "</div>";
  html += "</div>"; // end la-big-row

  if (alerts.length > 0) {
    html += "<div class='la-warnings' style='margin-top:20px;'>";
    alerts.forEach(function(a) {
      html += "<div class='med-alert " + a.type + "'><span>" + a.icon + "</span><span>" + a.text + "</span></div>";
    });
    html += "</div>";
  }

  html += "</div>"; // end card
  outEl.innerHTML = html;
}

/* === Tab Switching === */
function switchEndoTab(tabId, btn) {
  document.querySelectorAll('.endo-tab-content').forEach(function(el) {
    el.classList.remove('active');
  });
  var content = document.getElementById('endo-content-' + tabId);
  if(content) content.classList.add('active');
  
  document.querySelectorAll('.endo-tab-btn').forEach(function(el) {
    el.classList.remove('active');
  });
  if(btn) btn.classList.add('active');
  
  if (tabId === 'atlas') {
    renderEndoOdontogram();
  }
}

/* === Universal Anatomy Database === */
var ENDO_TEMPLATES = {
  "max_incisor": {
    avgLength: 23.5, eruptionAge: 7.5,
    roots: 1, canals: "1", variations: "Triangular access. Very rarely 2 canals.", challenges: "Esthetic zone. Broad facial-lingual width.",
    svg: '<path d="M100 240 L300 240 L200 60 Z" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 200, cy: 180, label: "C", titleEn: "Central Canal", titleAr: "القناة المركزية", textEn: "Usually single and large. Straight path.", textAr: "عادة قناة مفردة وواسعة. مسار مستقيم." }
    ]
  },
  "max_canine": {
    avgLength: 26.5, eruptionAge: 11.5,
    roots: 1, canals: "1", variations: "Oval access. Longest tooth in the arch.", challenges: "Longest root, requires long instruments (25mm+).",
    svg: '<ellipse cx="200" cy="150" rx="60" ry="110" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 200, cy: 150, label: "C", titleEn: "Central Canal", titleAr: "القناة المركزية", textEn: "Large oval canal. Look for the incisal and lingual extension.", textAr: "قناة بيضاوية واسعة. انتبه للامتداد اللساني." }
    ]
  },
  "max_premolar": {
    avgLength: 21.5, eruptionAge: 10.5,
    roots: "1-2", canals: "1-2", variations: "1st Premolar: 2 canals (90%). 2nd Premolar: 1 canal (60%) or 2 canals (40%).", challenges: "Deep bifurcation, very thin roots prone to perforation.",
    svg: '<ellipse cx="200" cy="150" rx="100" ry="70" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 200, cy: 100, label: "B", titleEn: "Buccal Canal", titleAr: "القناة الدهليزية", textEn: "Orifice is under the buccal cusp tip.", textAr: "فتحة القناة تحت ذروة الحدبة الدهليزية." },
      { cx: 200, cy: 200, label: "P", titleEn: "Palatal Canal", titleAr: "القناة الحنكية", textEn: "Orifice is under the palatal cusp tip.", textAr: "فتحة القناة تحت ذروة الحدبة الحنكية." }
    ]
  },
  "max_molar": {
    avgLength: 21.0, eruptionAge: 6.5,
    roots: 3, canals: "3-4", variations: "MB2 present in >90% of 1st molars. Rhomboid access.", challenges: "Sinus proximity. MB2 location is critical.",
    svg: '<path d="M80 150 L200 60 L320 150 L200 240 Z" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 200, cy: 210, label: "P", titleEn: "Palatal Canal", titleAr: "القناة الحنكية", textEn: "Largest and straightest canal.", textAr: "أكبر القنوات وأكثرها استقامة." },
      { cx: 120, cy: 110, label: "MB1", titleEn: "MB1 Canal", titleAr: "قناة MB1", textEn: "Under the mesiobuccal cusp.", textAr: "تحت الحدبة الإنسية الدهليزية." },
      { cx: 280, cy: 110, label: "DB", titleEn: "DB Canal", titleAr: "قناة DB", textEn: "Under the distobuccal cusp.", textAr: "تحت الحدبة الوحشية الدهليزية." },
      { cx: 140, cy: 140, label: "MB2", titleEn: "MB2 Canal", titleAr: "قناة MB2", textEn: "Located along the groove between MB1 and Palatal.", textAr: "تقع على طول الميزاب بين MB1 والحنكية." }
    ]
  },
  "mand_incisor": {
    avgLength: 21.5, eruptionAge: 6.5,
    roots: 1, canals: "1-2", variations: "40% have 2 canals (Buccal/Lingual). Oval/Triangular access.", challenges: "Narrow mesio-distally. High risk of missing the lingual canal.",
    svg: '<ellipse cx="200" cy="150" rx="55" ry="110" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 200, cy: 90, label: "B", titleEn: "Buccal Canal", titleAr: "القناة الدهليزية", textEn: "Easiest to find.", textAr: "الأسهل في العثور عليها." },
      { cx: 200, cy: 210, label: "L", titleEn: "Lingual Canal", titleAr: "القناة اللسانية", textEn: "Often hidden under a lingual shoulder.", textAr: "غالباً ما تكون مخفية تحت الكتف اللساني." }
    ]
  },
  "mand_premolar": {
    avgLength: 22.0, eruptionAge: 10.5,
    bgPosX: "50%", bgPosY: "85%",
    roots: 1, canals: "1-2", variations: "Usually 1 canal. 2nd premolar rarely has 2.", challenges: "Mental foramen proximity. High lingual cusp can make access difficult.",
    svg: '<ellipse cx="200" cy="150" rx="80" ry="100" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 200, cy: 150, label: "C", titleEn: "Central Canal", titleAr: "القناة المركزية", textEn: "Usually single and central.", textAr: "عادة قناة مفردة ومركزية." }
    ]
  },
  "mand_molar": {
    avgLength: 21.5, eruptionAge: 6.5,
    bgPosX: "95%", bgPosY: "85%",
    roots: 2, canals: "3-4", variations: "Trapezoidal/Rectangular access. C-shaped canals common in 2nd molars.", challenges: "Mesial canals often very curved. MB/ML orifices can be very close.",
    svg: '<rect x="80" y="80" width="240" height="140" rx="20" fill="#444" stroke="#666" stroke-width="2"/>',
    hotspots: [
      { cx: 120, cy: 110, label: "MB", titleEn: "Mesiobuccal", titleAr: "دهليزية إنسية", textEn: "Under MB cusp. Often has severe curvature.", textAr: "تحت الحدبة الدهليزية الإنسية. غالباً منحنية بشدة." },
      { cx: 120, cy: 190, label: "ML", titleEn: "Mesiolingual", titleAr: "لسانية إنسية", textEn: "Under ML cusp.", textAr: "تحت الحدبة اللسانية الإنسية." },
      { cx: 280, cy: 150, label: "D", titleEn: "Distal", titleAr: "الوحشية", textEn: "Large canal, can be split into DB/DL.", textAr: "قناة واسعة، قد تنقسم لقناتين." }
    ]
  }
};

function getToothTemplate(q) {
  var n = parseInt(q);
  if (isNaN(n)) return null;
  if (n === 11 || n === 12 || n === 21 || n === 22) return "max_incisor";
  if (n === 13 || n === 23) return "max_canine";
  if (n === 14 || n === 15 || n === 24 || n === 25) return "max_premolar";
  if (n === 16 || n === 17 || n === 18 || n === 26 || n === 27 || n === 28) return "max_molar";
  if (n === 31 || n === 32 || n === 33 || n === 41 || n === 42 || n === 43) return "mand_incisor";
  if (n === 34 || n === 35 || n === 44 || n === 45) return "mand_premolar";
  if (n === 36 || n === 37 || n === 38 || n === 46 || n === 47 || n === 48) return "mand_molar";
  return null;
}

function getToothName(q, isAr) {
  var quad = parseInt(q.charAt(0));
  var num = parseInt(q.charAt(1));
  var side = "", arch = "", name = "";
  if (isAr) {
    side = (quad === 1 || quad === 4) ? "الأيمن" : "الأيسر";
    arch = (quad <= 2) ? "الفك العلوي" : "الفك السفلي";
    var names = ["", "الثنية المركزية", "الثنية الجانبية", "الناب", "الضاحكة الأولى", "الضاحكة الثانية", "الطاحنة الأولى", "الطاحنة الثانية", "ضرس العقل"];
    name = names[num] || "";
    return name + " — " + arch + " " + side;
  } else {
    side = (quad === 1 || quad === 4) ? "Right" : "Left";
    arch = (quad <= 2) ? "Maxillary" : "Mandibular";
    var names = ["", "Central Incisor", "Lateral Incisor", "Canine", "1st Premolar", "2nd Premolar", "1st Molar", "2nd Molar", "3rd Molar"];
    name = names[num] || "";
    return side + " " + arch + " " + name;
  }
}

function searchEndoTooth() {
  var q = document.getElementById("endoToothSearch").value;
  var resEl = document.getElementById("endoToothResults"), emptyMsg = document.getElementById("atlasEmptyMsg"), mainCard = document.getElementById("atlasMainCard");
  var svgEl = document.getElementById("atlasSvg"), hotspotsEl = document.getElementById("atlasHotspots"), devArea = document.getElementById("endoDevArea");
  if(!resEl) return;
  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
  document.querySelectorAll('.endo-tbtn').forEach(function(b){ b.classList.toggle('active', b.querySelector('.tn').textContent === q); });
  var templateKey = getToothTemplate(q);
  if (!q || !templateKey) {
    resEl.innerHTML = "";
    if(emptyMsg) emptyMsg.style.display = "block";
    if(mainCard) mainCard.style.display = "none";
    if(devArea) devArea.style.display = "none";
    return;
  }
  if(emptyMsg) emptyMsg.style.display = "none";
  if(mainCard) mainCard.style.display = "block";
  if(devArea) devArea.style.display = "block";
  var data = ENDO_TEMPLATES[templateKey], age = parseFloat(document.getElementById("endoPatientAge").value) || 0;
  var t = TRANSLATIONS[currentLang], devStatusText = (age < data.eruptionAge) ? t.devStatusUnerupted : (age < data.eruptionAge + 3) ? t.devStatusOpenApex : t.devStatusFullyFormed;
  document.getElementById("valEndoDevStatus").textContent = devStatusText;
  document.getElementById("valEndoAvgLength").textContent = data.avgLength + " mm";
  var isUpper = parseInt(q.charAt(0)) <= 2;
  document.getElementById("atlasLabelTop").textContent = isAr ? "دهليزي" : "BUCCAL";
  document.getElementById("atlasLabelBottom").textContent = isUpper ? (isAr ? "حنكي" : "PALATAL") : (isAr ? "لساني" : "LINGUAL");
  document.getElementById("atlasLabelLeft").textContent = isAr ? "إنسي" : "MESIAL";
  document.getElementById("atlasLabelRight").textContent = isAr ? "وحشي" : "DISTAL";
  var html = "<div class='la-result-title' style='color:var(--primary); font-size:1.1rem; margin-bottom:10px; border-bottom:1px solid var(--border); padding-bottom:5px;'>" + getToothName(q, isAr) + " (#" + q + ")</div>";
  html += "<div class='la-detail-grid' style='margin-top:10px;'><div class='la-detail'><span class='la-dt'>" + (isAr ? "عدد الجذور" : "Roots") + "</span><span class='la-dd'>" + data.roots + "</span></div><div class='la-detail'><span class='la-dt'>" + (isAr ? "عدد القنوات" : "Canals") + "</span><span class='la-dd'>" + data.canals + "</span></div></div>";
  html += "<div class='la-notes'><strong>" + (isAr ? "التنوع المورفولوجي:" : "Variations:") + "</strong> " + data.variations + "</div>";
  html += "<div class='la-notes'><strong>" + (isAr ? "التحديات السريرية:" : "Clinical Challenges:") + "</strong> " + data.challenges + "</div>";
  resEl.innerHTML = html;
  if(svgEl) svgEl.innerHTML = data.svg;
  if(hotspotsEl) {
    hotspotsEl.innerHTML = "";
    data.hotspots.forEach(function(h) {
      var hs = document.createElement("div");
      hs.className = "hotspot";
      hs.style.left = (h.cx / 400 * 100) + "%";
      hs.style.top = (h.cy / 300 * 100) + "%";
      hs.innerHTML = "<span style='position:absolute;top:-20px;left:50%;transform:translateX(-50%);font-size:0.7rem;font-weight:bold;color:white;'>" + h.label + "</span>";
      hs.onclick = function(e) {
        e.stopPropagation();
        var tt = document.getElementById("atlasTooltip"), ttTitle = document.getElementById("atlasTipTitle"), ttText = document.getElementById("atlasTipText");
        if(!tt || !ttTitle || !ttText) return;
        ttTitle.textContent = isAr ? h.titleAr : h.titleEn;
        ttText.textContent = isAr ? h.textAr : h.textEn;
        tt.style.display = "block";
        tt.style.left = (h.cx > 200 ? "auto" : "20px");
        tt.style.right = (h.cx > 200 ? "20px" : "auto");
        tt.style.top = (h.cy > 150 ? "auto" : "20px");
        tt.style.bottom = (h.cy > 150 ? "20px" : "auto");
      };
      hotspotsEl.appendChild(hs);
    });
  }
}

function renderEndoOdontogram() {
  var wrap = document.getElementById("endoToothSelector");
  if (!wrap || wrap.children.length > 0) return;
  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
  if (typeof upperTeeth === "undefined" || typeof lowerTeeth === "undefined") return;
  function createArch(list, label) {
    var container = document.createElement("div");
    var lbl = document.createElement("div"); lbl.className = "endo-arch-label-small"; lbl.textContent = label; container.appendChild(lbl);
    var row = document.createElement("div"); row.className = "endo-arch-row";
    list.forEach(function(t, i) {
      if (i === 8) { var div = document.createElement("div"); div.className = "endo-arch-divider"; row.appendChild(div); }
      var btn = document.createElement("button"); btn.className = "endo-tbtn";
      btn.innerHTML = "<span class='ti'>🦷</span><span class='tn'>" + t.num + "</span><span class='tl'>" + t.side + "<br>" + t.label + "</span><span class='tr'>" + t.roots + "</span>";
      btn.onclick = function() { document.getElementById("endoToothSearch").value = t.num; searchEndoTooth(); };
      row.appendChild(btn);
    });
    container.appendChild(row);
    return container;
  }
  wrap.appendChild(createArch(upperTeeth, isAr ? "الفك العلوي — Maxillary" : "Maxillary Arch"));
  wrap.appendChild(createArch(lowerTeeth, isAr ? "الفك السفلي — Mandibular" : "Mandibular Arch"));
}

document.addEventListener('click', function() {
  var tt = document.getElementById("atlasTooltip");
  if (tt) tt.style.display = "none";
});

document.addEventListener("DOMContentLoaded", function() {
  if (document.getElementById("endo-content-atlas")) { renderEndoOdontogram(); }
});
