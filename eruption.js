/* ============================================================
   ERUPTION & TRANSITION MAP — Interactive Dentition Forecaster
   ForcepsGuide © 2026 Dr. Mohammed Al-Farzdaq Mohammed
   ============================================================ */

// Eruption data: ages in months. F=female offset (-6 months typically)
var PRIMARY_TEETH = [
  // Upper Right
  {fdi:"55",quad:"UR",type:"E",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:25,eruptMax:33,shedMin:120,shedMax:144},
  {fdi:"54",quad:"UR",type:"D",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:13,eruptMax:19,shedMin:108,shedMax:132},
  {fdi:"53",quad:"UR",type:"C",name:"Canine",nameAr:"الناب",eruptMin:16,eruptMax:22,shedMin:120,shedMax:144},
  {fdi:"52",quad:"UR",type:"B",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:9,eruptMax:13,shedMin:84,shedMax:96},
  {fdi:"51",quad:"UR",type:"A",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:8,eruptMax:12,shedMin:72,shedMax:84},
  // Upper Left
  {fdi:"61",quad:"UL",type:"A",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:8,eruptMax:12,shedMin:72,shedMax:84},
  {fdi:"62",quad:"UL",type:"B",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:9,eruptMax:13,shedMin:84,shedMax:96},
  {fdi:"63",quad:"UL",type:"C",name:"Canine",nameAr:"الناب",eruptMin:16,eruptMax:22,shedMin:120,shedMax:144},
  {fdi:"64",quad:"UL",type:"D",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:13,eruptMax:19,shedMin:108,shedMax:132},
  {fdi:"65",quad:"UL",type:"E",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:25,eruptMax:33,shedMin:120,shedMax:144},
  // Lower Left
  {fdi:"75",quad:"LL",type:"E",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:23,eruptMax:31,shedMin:120,shedMax:144},
  {fdi:"74",quad:"LL",type:"D",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:14,eruptMax:18,shedMin:108,shedMax:132},
  {fdi:"73",quad:"LL",type:"C",name:"Canine",nameAr:"الناب",eruptMin:17,eruptMax:23,shedMin:108,shedMax:144},
  {fdi:"72",quad:"LL",type:"B",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:10,eruptMax:16,shedMin:84,shedMax:96},
  {fdi:"71",quad:"LL",type:"A",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:6,eruptMax:10,shedMin:72,shedMax:84},
  // Lower Right
  {fdi:"81",quad:"LR",type:"A",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:6,eruptMax:10,shedMin:72,shedMax:84},
  {fdi:"82",quad:"LR",type:"B",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:10,eruptMax:16,shedMin:84,shedMax:96},
  {fdi:"83",quad:"LR",type:"C",name:"Canine",nameAr:"الناب",eruptMin:17,eruptMax:23,shedMin:108,shedMax:144},
  {fdi:"84",quad:"LR",type:"D",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:14,eruptMax:18,shedMin:108,shedMax:132},
  {fdi:"85",quad:"LR",type:"E",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:23,eruptMax:31,shedMin:120,shedMax:144}
];

var PERMANENT_TEETH = [
  // Upper Right
  {fdi:"18",quad:"UR",name:"3rd Molar",nameAr:"ضرس العقل",eruptMin:204,eruptMax:300,replaces:null},
  {fdi:"17",quad:"UR",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:144,eruptMax:156,replaces:null},
  {fdi:"16",quad:"UR",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:72,eruptMax:84,replaces:null},
  {fdi:"15",quad:"UR",name:"2nd Premolar",nameAr:"الضاحكة الثانية",eruptMin:120,eruptMax:144,replaces:"55"},
  {fdi:"14",quad:"UR",name:"1st Premolar",nameAr:"الضاحكة الأولى",eruptMin:120,eruptMax:132,replaces:"54"},
  {fdi:"13",quad:"UR",name:"Canine",nameAr:"الناب",eruptMin:132,eruptMax:144,replaces:"53"},
  {fdi:"12",quad:"UR",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:96,eruptMax:108,replaces:"52"},
  {fdi:"11",quad:"UR",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:84,eruptMax:96,replaces:"51"},
  // Upper Left
  {fdi:"21",quad:"UL",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:84,eruptMax:96,replaces:"61"},
  {fdi:"22",quad:"UL",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:96,eruptMax:108,replaces:"62"},
  {fdi:"23",quad:"UL",name:"Canine",nameAr:"الناب",eruptMin:132,eruptMax:144,replaces:"63"},
  {fdi:"24",quad:"UL",name:"1st Premolar",nameAr:"الضاحكة الأولى",eruptMin:120,eruptMax:132,replaces:"64"},
  {fdi:"25",quad:"UL",name:"2nd Premolar",nameAr:"الضاحكة الثانية",eruptMin:120,eruptMax:144,replaces:"65"},
  {fdi:"26",quad:"UL",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:72,eruptMax:84,replaces:null},
  {fdi:"27",quad:"UL",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:144,eruptMax:156,replaces:null},
  {fdi:"28",quad:"UL",name:"3rd Molar",nameAr:"ضرس العقل",eruptMin:204,eruptMax:300,replaces:null},
  // Lower Left
  {fdi:"38",quad:"LL",name:"3rd Molar",nameAr:"ضرس العقل",eruptMin:204,eruptMax:300,replaces:null},
  {fdi:"37",quad:"LL",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:132,eruptMax:156,replaces:null},
  {fdi:"36",quad:"LL",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:72,eruptMax:84,replaces:null},
  {fdi:"35",quad:"LL",name:"2nd Premolar",nameAr:"الضاحكة الثانية",eruptMin:132,eruptMax:144,replaces:"75"},
  {fdi:"34",quad:"LL",name:"1st Premolar",nameAr:"الضاحكة الأولى",eruptMin:120,eruptMax:144,replaces:"74"},
  {fdi:"33",quad:"LL",name:"Canine",nameAr:"الناب",eruptMin:108,eruptMax:120,replaces:"73"},
  {fdi:"32",quad:"LL",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:84,eruptMax:96,replaces:"72"},
  {fdi:"31",quad:"LL",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:72,eruptMax:84,replaces:"71"},
  // Lower Right
  {fdi:"41",quad:"LR",name:"Central Incisor",nameAr:"الثنية المركزية",eruptMin:72,eruptMax:84,replaces:"81"},
  {fdi:"42",quad:"LR",name:"Lateral Incisor",nameAr:"الثنية الجانبية",eruptMin:84,eruptMax:96,replaces:"82"},
  {fdi:"43",quad:"LR",name:"Canine",nameAr:"الناب",eruptMin:108,eruptMax:120,replaces:"83"},
  {fdi:"44",quad:"LR",name:"1st Premolar",nameAr:"الضاحكة الأولى",eruptMin:120,eruptMax:144,replaces:"84"},
  {fdi:"45",quad:"LR",name:"2nd Premolar",nameAr:"الضاحكة الثانية",eruptMin:132,eruptMax:144,replaces:"85"},
  {fdi:"46",quad:"LR",name:"1st Molar",nameAr:"الطاحنة الأولى",eruptMin:72,eruptMax:84,replaces:null},
  {fdi:"47",quad:"LR",name:"2nd Molar",nameAr:"الطاحنة الثانية",eruptMin:132,eruptMax:156,replaces:null},
  {fdi:"48",quad:"LR",name:"3rd Molar",nameAr:"ضرس العقل",eruptMin:204,eruptMax:300,replaces:null}
];

var eruptionAge = 84; // default 7 years in months
var eruptionSex = "male";

function getToothStatus(ageMonths, sex) {
  var offset = sex === "female" ? -6 : 0;
  var adj = ageMonths - offset;
  var result = { primary: [], permanent: [], alerts: [] };

  PRIMARY_TEETH.forEach(function(t) {
    var eruptMid = (t.eruptMin + t.eruptMax) / 2;
    var shedMid = (t.shedMin + t.shedMax) / 2;
    var status;
    if (adj < eruptMid) status = "unerupted";
    else if (adj >= eruptMid && adj < shedMid) status = "present";
    else status = "shed";
    result.primary.push({ fdi: t.fdi, quad: t.quad, type: t.type, name: t.name, nameAr: t.nameAr, status: status, shedAge: shedMid });
  });

  PERMANENT_TEETH.forEach(function(t) {
    var eruptMid = (t.eruptMin + t.eruptMax) / 2;
    var status;
    if (adj < t.eruptMin) status = "unerupted";
    else if (adj >= t.eruptMin && adj < eruptMid) status = "erupting";
    else if (adj >= eruptMid) status = "erupted";
    else status = "unerupted";
    result.permanent.push({ fdi: t.fdi, quad: t.quad, name: t.name, nameAr: t.nameAr, status: status, eruptAge: eruptMid, replaces: t.replaces });
  });

  // Clinical alerts
  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");

  // Check for delayed eruption
  PERMANENT_TEETH.forEach(function(t) {
    var eruptMid = (t.eruptMin + t.eruptMax) / 2;
    if (adj > eruptMid + 18 && adj < eruptMid + 60) {
      var tName = isAr ? t.nameAr : t.name;
      result.alerts.push({
        type: "red",
        icon: "🚨",
        text: isAr
          ? "تأخر بزوغ: " + tName + " (#" + t.fdi + ") كان متوقعاً بزوغه. يُنصح بطلب صورة OPG لاستبعاد الأسنان الزائدة أو الانحشار."
          : "Delayed eruption: " + tName + " (#" + t.fdi + ") expected to have erupted by now. Consider OPG to rule out supernumerary teeth or impaction."
      });
    }
  });

  // Space maintainer alerts for premature loss of primary molars
  PRIMARY_TEETH.forEach(function(t) {
    if ((t.type === "D" || t.type === "E") && adj < (t.shedMin + t.shedMax) / 2 - 12) {
      // The primary molar hasn't reached its expected shedding time yet
      // If it would be lost prematurely (we check if successor hasn't erupted)
      var successor = PERMANENT_TEETH.filter(function(p) { return p.replaces === t.fdi; })[0];
      if (successor) {
        var succMid = (successor.eruptMin + successor.eruptMax) / 2;
        if (adj < succMid - 12) {
          var tName = isAr ? t.nameAr : t.name;
          result.alerts.push({
            type: "orange",
            icon: "⚠️",
            text: isAr
              ? "تنبيه حافظ المسافة: في حال فقد السن اللبني " + tName + " (#" + t.fdi + ") مبكراً، يُوصى بحافظ مسافة لمنع انحشار " + (isAr ? successor.nameAr : successor.name) + "."
              : "Space Maintainer Alert: If primary " + tName + " (#" + t.fdi + ") is lost prematurely, a space maintainer is recommended to prevent impaction of " + successor.name + " (#" + successor.fdi + ")."
          });
        }
      }
    }
  });

  // Mixed dentition period alert
  if (adj >= 72 && adj <= 156) {
    result.alerts.push({
      type: "blue",
      icon: "ℹ️",
      text: isAr
        ? "فترة الإطباق المختلط: المريض في مرحلة انتقالية بين الأسنان اللبنية والدائمة. المراقبة الدورية مطلوبة."
        : "Mixed Dentition Period: Patient is in transitional phase between primary and permanent teeth. Regular monitoring recommended."
    });
  }

  return result;
}

function renderEruptionChart() {
  var ageY = parseInt(document.getElementById("eruptYear").value) || 0;
  var ageM = parseInt(document.getElementById("eruptMonth").value) || 0;
  eruptionAge = ageY * 12 + ageM;
  eruptionSex = document.getElementById("eruptSex").value;

  var data = getToothStatus(eruptionAge, eruptionSex);
  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");

  // Update age display
  var dispY = Math.floor(eruptionAge / 12);
  var dispM = eruptionAge % 12;
  document.getElementById("eruptAgeDisplay").textContent = isAr
    ? dispY + " سنة " + (dispM > 0 ? "و " + dispM + " شهر" : "")
    : dispY + " yr" + (dispY !== 1 ? "s" : "") + (dispM > 0 ? " " + dispM + " mo" : "");

  // Update sex icon & badge
  document.getElementById("eruptSexIcon").textContent = eruptionSex === "female" ? "♀" : "♂";
  var sexBadge = document.getElementById("eruptSexBadge");
  if (sexBadge) {
    sexBadge.className = "erupt-sex-badge " + eruptionSex;
  }

  // Build odontogram
  var wrap = document.getElementById("eruptOdontogram");
  wrap.innerHTML = "";

  // Upper arch
  var upperLabel = document.createElement("div");
  upperLabel.className = "odon-arch-label";
  upperLabel.textContent = isAr ? "الفك العلوي — Maxillary" : "MAXILLARY — Upper Jaw";
  wrap.appendChild(upperLabel);

  var upperRight = data.primary.filter(function(t) { return t.quad === "UR"; });
  var upperLeft = data.primary.filter(function(t) { return t.quad === "UL"; });
  var permUpperRight = data.permanent.filter(function(t) { return t.quad === "UR"; });
  var permUpperLeft = data.permanent.filter(function(t) { return t.quad === "UL"; });

  // Permanent upper row
  var permUpperRow = document.createElement("div");
  permUpperRow.className = "odon-row";
  permUpperRight.forEach(function(t) { permUpperRow.appendChild(makeToothEl(t, "permanent")); });
  var permMidU = document.createElement("div"); permMidU.className = "odon-midline";
  permUpperRow.appendChild(permMidU);
  permUpperLeft.forEach(function(t) { permUpperRow.appendChild(makeToothEl(t, "permanent")); });
  wrap.appendChild(permUpperRow);

  // Primary upper row
  var upperRow = document.createElement("div");
  upperRow.className = "odon-row";
  upperRow.style.marginTop = "-100px"; // Nest perfectly inside permanent arch
  upperRight.forEach(function(t) { upperRow.appendChild(makeToothEl(t, "primary")); });
  var midU = document.createElement("div"); midU.className = "odon-midline";
  upperRow.appendChild(midU);
  upperLeft.forEach(function(t) { upperRow.appendChild(makeToothEl(t, "primary")); });
  wrap.appendChild(upperRow);

  // Separator
  var sep = document.createElement("div"); sep.className = "odon-separator";
  sep.style.marginTop = "25px";
  sep.style.marginBottom = "25px";
  sep.innerHTML = "<span>" + (isAr ? "يمين" : "RIGHT") + "</span><div class='odon-sep-line'></div><span>" + (isAr ? "يسار" : "LEFT") + "</span>";
  wrap.appendChild(sep);

  // Lower arch
  var lowerLeft = data.primary.filter(function(t) { return t.quad === "LL"; });
  var lowerRight = data.primary.filter(function(t) { return t.quad === "LR"; });
  var permLowerLeft = data.permanent.filter(function(t) { return t.quad === "LL"; });
  var permLowerRight = data.permanent.filter(function(t) { return t.quad === "LR"; });

  // Primary lower row
  var lowerRow = document.createElement("div");
  lowerRow.className = "odon-row";
  lowerRight.forEach(function(t) { lowerRow.appendChild(makeToothEl(t, "primary")); });
  var midL = document.createElement("div"); midL.className = "odon-midline";
  lowerRow.appendChild(midL);
  lowerLeft.forEach(function(t) { lowerRow.appendChild(makeToothEl(t, "primary")); });
  wrap.appendChild(lowerRow);

  // Permanent lower row
  var permLowerRow = document.createElement("div");
  permLowerRow.className = "odon-row";
  permLowerRow.style.marginTop = "-100px"; // Nest perfectly inside primary arch
  permLowerRight.forEach(function(t) { permLowerRow.appendChild(makeToothEl(t, "permanent")); });
  var permMidL = document.createElement("div"); permMidL.className = "odon-midline";
  permLowerRow.appendChild(permMidL);
  permLowerLeft.forEach(function(t) { permLowerRow.appendChild(makeToothEl(t, "permanent")); });
  wrap.appendChild(permLowerRow);

  var lowerLabel = document.createElement("div");
  lowerLabel.className = "odon-arch-label";
  lowerLabel.textContent = isAr ? "الفك السفلي — Mandibular" : "MANDIBULAR — Lower Jaw";
  wrap.appendChild(lowerLabel);

  // Render alerts
  var alertsWrap = document.getElementById("eruptAlerts");
  alertsWrap.innerHTML = "";
  if (data.alerts.length === 0) {
    alertsWrap.innerHTML = "<div class='erupt-no-alert'>" + (isAr ? "✅ لا توجد تنبيهات سريرية" : "✅ No clinical alerts at this age") + "</div>";
  } else {
    data.alerts.forEach(function(a) {
      var cls = a.type === "red" ? "alert-red" : a.type === "orange" ? "alert-orange" : "alert-blue";
      var el = document.createElement("div");
      el.className = "med-alert " + cls;
      el.innerHTML = "<span>" + a.icon + "</span><span>" + a.text + "</span>";
      alertsWrap.appendChild(el);
    });
  }

  // Summary stats
  var primaryPresent = data.primary.filter(function(t) { return t.status === "present"; }).length;
  var permErupted = data.permanent.filter(function(t) { return t.status === "erupted" || t.status === "erupting"; }).length;
  var permUnerupted = data.permanent.filter(function(t) { return t.status === "unerupted"; }).length;
  var statsEl = document.getElementById("eruptStats");
  if (isAr) {
    statsEl.innerHTML = "<span class='stat-chip stat-primary'>🦷 لبنية: " + primaryPresent + "/20</span>" +
      "<span class='stat-chip stat-perm'>🔵 دائمة: " + permErupted + "/32</span>" +
      "<span class='stat-chip stat-wait'>⏳ لم تبزغ: " + permUnerupted + "</span>";
  } else {
    statsEl.innerHTML = "<span class='stat-chip stat-primary'>🦷 Primary: " + primaryPresent + "/20</span>" +
      "<span class='stat-chip stat-perm'>🔵 Permanent: " + permErupted + "/32</span>" +
      "<span class='stat-chip stat-wait'>⏳ Unerupted: " + permUnerupted + "</span>";
  }
}

function makeToothEl(t, dentition) {
  var el = document.createElement("div");
  var statusCls = "";
  if (dentition === "primary") {
    statusCls = t.status === "present" ? "tooth-primary" : t.status === "shed" ? "tooth-shed" : "tooth-hide";
  } else {
    statusCls = t.status === "erupted" ? "tooth-perm" : t.status === "erupting" ? "tooth-erupting" : "tooth-hide";
  }
  el.className = "odon-tooth " + statusCls;
  
  // Arch Curve Logic
  var index = parseInt(t.fdi.charAt(1));
  var isUpper = t.quad.charAt(0) === 'U';
  var curveUpper = [0, 45, 40, 28, 15, 2, -10, -22, -35];
  var curveLower = [0, -45, -40, -28, -15, -2, 10, 22, 35];
  var yOffset = isUpper ? curveUpper[index] : curveLower[index];
  
  if (dentition === "primary") {
    yOffset = isUpper ? yOffset - 15 : yOffset + 15; // Shift inner arch inwards
  }
  
  el.style.transform = "translateY(" + yOffset + "px)";
  el.innerHTML = "<div class='ot-num'>" + t.fdi + "</div><div class='ot-icon'>" +
    (dentition === "primary" ? (t.status === "shed" ? "○" : "🦷") :
    (t.status === "erupted" ? "🦷" : t.status === "erupting" ? "↑" : "·")) + "</div>";

  var isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
  el.title = (isAr ? (t.nameAr || t.name) : t.name) + " #" + t.fdi;
  return el;
}

function adjustAge(months) {
  var ageY = parseInt(document.getElementById("eruptYear").value) || 0;
  var ageM = parseInt(document.getElementById("eruptMonth").value) || 0;
  var total = ageY * 12 + ageM + months;
  if (total < 0) total = 0;
  if (total > 360) total = 360;
  document.getElementById("eruptYear").value = Math.floor(total / 12);
  document.getElementById("eruptMonth").value = total % 12;
  renderEruptionChart();
}

function setFullPermanent() {
  document.getElementById("eruptYear").value = 25;
  document.getElementById("eruptMonth").value = 0;
  renderEruptionChart();
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function() {
  var page = document.getElementById("page-eruption");
  if (page) {
    document.getElementById("eruptYear").value = 7;
    document.getElementById("eruptMonth").value = 0;
    renderEruptionChart();
  }
});
