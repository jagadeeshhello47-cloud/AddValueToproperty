/* ---------- Data: cities & areas (sample avg price per sqft + multiplier + avgRent) ---------- */
const cityData = {
  vijayawada: {
    name: "Vijayawada",
    places: {
      "Benz Circle": { avgPricePerSqft: 6200, locationMultiplier: 1.15, avgRent: { "1BHK": 7000, "2BHK": 12000 } },
      "Governorpet": { avgPricePerSqft: 4800, locationMultiplier: 1.0, avgRent: { "1BHK": 6000, "2BHK": 10000 } },
      "Autonagar": { avgPricePerSqft: 4200, locationMultiplier: 0.95, avgRent: { "1BHK": 5000, "2BHK": 8500 } },
      "Kanuru": { avgPricePerSqft: 3900, locationMultiplier: 0.9, avgRent: { "1BHK": 4500, "2BHK": 8000 } },
      "Gannavaram": { avgPricePerSqft: 3500, locationMultiplier: 0.85, avgRent: { "1BHK": 4000, "2BHK": 7000 } }
    }
  },
  hyderabad: {
    name: "Hyderabad",
    places: {
      "Kondapur": { avgPricePerSqft: 8200, locationMultiplier: 1.2, avgRent: { "1BHK": 14000, "2BHK": 26000 } },
      "Madhapur": { avgPricePerSqft: 9200, locationMultiplier: 1.28, avgRent: { "1BHK": 15000, "2BHK": 28000 } },
      "Secunderabad": { avgPricePerSqft: 6200, locationMultiplier: 1.05, avgRent: { "1BHK": 11000, "2BHK": 20000 } },
      "Barkatpura": { avgPricePerSqft: 5600, locationMultiplier: 1.0, avgRent: { "1BHK": 9000, "2BHK": 16000 } },
      "Gachibowli": { avgPricePerSqft: 9800, locationMultiplier: 1.3, avgRent: { "1BHK": 16000, "2BHK": 32000 } }
    }
  },
  chennai: {
    name: "Chennai",
    places: {
      "Anna Nagar": { avgPricePerSqft: 11200, locationMultiplier: 1.22, avgRent: { "1BHK": 15000, "2BHK": 26000 } },
      "T. Nagar": { avgPricePerSqft: 12500, locationMultiplier: 1.35, avgRent: { "1BHK": 16000, "2BHK": 30000 } },
      "Velachery": { avgPricePerSqft: 7600, locationMultiplier: 1.05, avgRent: { "1BHK": 12000, "2BHK": 22000 } },
      "Adyar": { avgPricePerSqft: 11800, locationMultiplier: 1.27, avgRent: { "1BHK": 17000, "2BHK": 32000 } },
      "Tambaram": { avgPricePerSqft: 5800, locationMultiplier: 0.95, avgRent: { "1BHK": 9000, "2BHK": 16000 } }
    }
  },
  bengaluru: {
    name: "Bengaluru",
    places: {
      "Indiranagar": { avgPricePerSqft: 13500, locationMultiplier: 1.32, avgRent: { "1BHK": 22000, "2BHK": 40000 } },
      "Whitefield": { avgPricePerSqft: 9800, locationMultiplier: 1.1, avgRent: { "1BHK": 14000, "2BHK": 26000 } },
      "Koramangala": { avgPricePerSqft: 14000, locationMultiplier: 1.35, avgRent: { "1BHK": 29000, "2BHK": 42000 } },
      "Jayanagar": { avgPricePerSqft: 9200, locationMultiplier: 1.05, avgRent: { "1BHK": 12000, "2BHK": 24000 } },
      "Electronic City": { avgPricePerSqft: 7200, locationMultiplier: 0.95, avgRent: { "1BHK": 9000, "2BHK": 16000 } }
    }
  },
  pune: {
    name: "Pune",
    places: {
      "Koregaon Park": { avgPricePerSqft: 14200, locationMultiplier: 1.4, avgRent: { "1BHK": 16000, "2BHK": 30000 } },
      "Viman Nagar": { avgPricePerSqft: 9800, locationMultiplier: 1.05, avgRent: { "1BHK": 12000, "2BHK": 22000 } },
      "Kharadi": { avgPricePerSqft: 7600, locationMultiplier: 0.95, avgRent: { "1BHK": 10000, "2BHK": 18000 } },
      "Hinjewadi": { avgPricePerSqft: 6400, locationMultiplier: 0.9, avgRent: { "1BHK": 9000, "2BHK": 16000 } },
      "Baner": { avgPricePerSqft: 12000, locationMultiplier: 1.2, avgRent: { "1BHK": 14000, "2BHK": 26000 } }
    }
  }
};

/* ---------- DOM refs ---------- */
const citySelect = document.getElementById("city");
const placeSelect = document.getElementById("place");
const form = document.getElementById("property-form");
const output = document.getElementById("output");
const saveBtn = document.getElementById("saveReport");
const printBtn = document.getElementById("printReport");
const savedBtn = document.getElementById("savedBtn");
const savedSection = document.getElementById("savedReports");
const savedList = document.getElementById("savedList");
const closeSaved = document.getElementById("closeSaved");
const lastSavedCount = document.getElementById("lastSavedCount");
const themeToggle = document.getElementById("themeToggle");
const sampleBtn = document.getElementById("sampleBtn");
const filterCheckbox = document.getElementById("filterWithinBudget");
const maxSuggestionsInput = document.getElementById("maxSuggestions");
const downloadPdfBtn = document.getElementById("downloadPdf");
const downloadJsonBtn = document.getElementById("downloadJson");
const downloadHtmlBtn = document.getElementById("downloadHtml");
const estRentInput = document.getElementById("estRent");

const suggestBtn = document.getElementById("suggestBtn");
const suggestPanel = document.getElementById("suggestPanel");
const closeSuggest = document.getElementById("closeSuggest");
const submitSuggest = document.getElementById("submitSuggest");
const s_city = document.getElementById("s_city");
const s_place = document.getElementById("s_place");
const s_price = document.getElementById("s_price");
const s_1bhk = document.getElementById("s_1bhk");
const s_2bhk = document.getElementById("s_2bhk");
const csvFile = document.getElementById("csvFile");
const uploadCsv = document.getElementById("uploadCsv");
const pendingList = document.getElementById("pendingList");
const applyAllBtn = document.getElementById("applyAll");
const clearPendingBtn = document.getElementById("clearPending");

/* ---------- Init ---------- */
populatePlaceOptions();
restoreForm();
updateSavedCount();
attachEvents();
attachRentPreviewEvents();
loadPendingSuggestions();
applyCustomDataIfAny();

/* ---------- Helpers ---------- */
function populatePlaceOptions() {
  citySelect.addEventListener("change", () => {
    const cityKey = citySelect.value;
    placeSelect.innerHTML = '<option value="">Select area</option>';
    if (!cityKey) {
      updateRentPreview(); return;
    }
    const places = getMergedPlacesForCity(cityKey);
    Object.keys(places).forEach(p => {
      const opt = document.createElement("option");
      const price = places[p].avgPricePerSqft || (places[p].avgPrice ? places[p].avgPrice : "N/A");
      opt.value = p;
      opt.textContent = `${p} (₹${price}/sqft)`;
      placeSelect.appendChild(opt);
    });
    updateRentPreview();
  });
}

// merge base cityData with custom data stored in localStorage
function getMergedPlacesForCity(cityKey) {
  const base = (cityData[cityKey] && cityData[cityKey].places) ? JSON.parse(JSON.stringify(cityData[cityKey].places)) : {};
  const custom = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  custom.forEach(item => {
    if (item.city !== cityKey) return;
    base[item.neighbourhood] = {
      avgPricePerSqft: item.avgPricePerSqft || (base[item.neighbourhood] && base[item.neighbourhood].avgPricePerSqft),
      locationMultiplier: base[item.neighbourhood] ? (base[item.neighbourhood].locationMultiplier || 1) : 1,
      avgRent: { "1BHK": item.rent1 || (base[item.neighbourhood] && base[item.neighbourhood].avgRent && base[item.neighbourhood].avgRent["1BHK"]), "2BHK": item.rent2 || (base[item.neighbourhood] && base[item.neighbourhood].avgRent && base[item.neighbourhood].avgRent["2BHK"]) }
    };
  });
  return base;
}

// apply custom data into runtime cityData copy (non-persistent - base copy)
function applyCustomDataIfAny() {
  const custom = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  if (!custom || custom.length === 0) return;
  custom.forEach(item => {
    if (!cityData[item.city]) cityData[item.city] = { name: item.city, places: {} };
    cityData[item.city].places[item.neighbourhood] = {
      avgPricePerSqft: item.avgPricePerSqft,
      locationMultiplier: 1,
      avgRent: { "1BHK": item.rent1 || 0, "2BHK": item.rent2 || 0 }
    };
  });
}

/* ---------- Form persistence ---------- */
function restoreForm() {
  try {
    const saved = JSON.parse(localStorage.getItem("fedfps22.form") || "{}");
    if (saved) {
      if (saved.city) citySelect.value = saved.city;
      if (saved.city) {
        const ev = new Event('change');
        citySelect.dispatchEvent(ev);
        setTimeout(() => {
          if (saved.place) placeSelect.value = saved.place;
          updateRentPreview();
        }, 10);
      }
      ["type","area","age","budget","goal"].forEach(k => {
        if (saved[k]) document.getElementById(k).value = saved[k];
      });
    }
  } catch (e) { console.warn("restore failed", e); }
}

["city","place","type","area","age","budget","goal"].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("input", () => {
    const obj = getFormData();
    localStorage.setItem("fedfps22.form", JSON.stringify(obj));
  });
});

function getFormData() {
  return {
    city: citySelect.value,
    place: placeSelect.value,
    type: document.getElementById("type").value,
    area: document.getElementById("area").value,
    age: document.getElementById("age").value,
    budget: document.getElementById("budget").value,
    goal: document.getElementById("goal").value
  };
}

/* ---------- Rent preview ---------- */
function attachRentPreviewEvents() {
  [citySelect, placeSelect, document.getElementById("type")].forEach(el => {
    if (!el) return;
    el.addEventListener("change", updateRentPreview);
    el.addEventListener("input", updateRentPreview);
  });
  updateRentPreview();
}

function updateRentPreview() {
  const cityKey = citySelect.value;
  const place = placeSelect.value;
  const type = (document.getElementById("type") && document.getElementById("type").value) || "";
  if (!cityKey || !place) {
    if (estRentInput) estRentInput.value = "Select city & area";
    return;
  }
  const places = getMergedPlacesForCity(cityKey);
  const placeInfo = places[place];
  if (!placeInfo || !placeInfo.avgRent) {
    if (estRentInput) estRentInput.value = "No rent data";
    return;
  }
  let base = 0;
  if (type && type.startsWith("2")) base = placeInfo.avgRent["2BHK"] || Math.round(placeInfo.avgRent["1BHK"] * 1.6);
  else if (type && type.startsWith("3")) base = placeInfo.avgRent["2BHK"] ? Math.round(placeInfo.avgRent["2BHK"] * 1.4) : Math.round(placeInfo.avgRent["1BHK"] * 1.8);
  else base = placeInfo.avgRent["1BHK"] || 0;
  if (estRentInput) estRentInput.value = "₹" + numberWithCommas(base) + " / month";
}

/* ---------- Recommendation engine (same as before) ---------- */
function generateRecommendations({ type, age, budget, area, placeInfo, goal }) {
  const templates = [
    { id: "paint", title: "Repaint interior with neutral shades", costPerSqft: 18, upliftPct: 2.4, complexity: "Low" },
    { id: "kitchen", title: "Kitchen refinish: cabinet repaint + new handles", baseCost: 15000, upliftPct: 3.2, complexity: "Medium" },
    { id: "bath", title: "Bathroom refresh: fixtures, anti-leak & grout", baseCost: 10000, upliftPct: 2.1, complexity: "Medium" },
    { id: "lighting", title: "Lighting upgrade: LEDs + focused task lights", costPerSqft: 9, upliftPct: 1.3, complexity: "Low" },
    { id: "storage", title: "Modular storage & space optimization", baseCost: 9000, upliftPct: 1.9, complexity: "Medium" },
    { id: "floor", title: "Polish/replace flooring (selective)", baseCost: 18000, upliftPct: 2.7, complexity: "High" },
    { id: "curb", title: "Entrance makeover: door paint, plants, nameplate", baseCost: 4200, upliftPct: 0.9, complexity: "Low" },
    { id: "vent", title: "Improved ventilation & exhaust (kitchen/bath)", baseCost: 6000, upliftPct: 1.0, complexity: "Low" },
    { id: "security", title: "Basic security: CCTV/Smart lock", baseCost: 7000, upliftPct: 0.6, complexity: "Low" }
  ];

  let chosenIds = [];
  if (age >= 8) chosenIds = ["paint","bath","kitchen","lighting","storage"];
  else chosenIds = ["paint","lighting","storage","curb","vent"];

  if (goal === "rent") chosenIds = ["paint","lighting","bath","storage","security"];
  else if (goal === "comfort") chosenIds = ["lighting","storage","vent","curb","paint"];

  if (budget >= 25000 && !chosenIds.includes("floor")) chosenIds.splice(2,0,"floor");

  const placeMultiplier = placeInfo.locationMultiplier || 1;
  const suggestions = chosenIds.map(id => {
    const t = templates.find(x => x.id === id);
    let estimatedCost = 0;
    if (t.costPerSqft) estimatedCost = Math.round(t.costPerSqft * area * placeMultiplier);
    else if (t.baseCost) estimatedCost = Math.round(t.baseCost * placeMultiplier);
    const upliftValue = Math.round(((t.upliftPct || 0) / 100) * (placeInfo.avgPricePerSqft * area));
    const withinBudget = estimatedCost <= budget;
    return { ...t, estimatedCost, upliftValue, withinBudget };
  });

  const baseMonthlyRent = (function() {
    if (!placeInfo || !placeInfo.avgRent) return 0;
    if (type && type.startsWith("2")) return placeInfo.avgRent["2BHK"] || Math.round(placeInfo.avgRent["1BHK"] * 1.6);
    if (type && type.startsWith("3")) return placeInfo.avgRent["2BHK"] ? Math.round(placeInfo.avgRent["2BHK"] * 1.4) : (placeInfo.avgRent["2BHK"] || Math.round(placeInfo.avgRent["1BHK"] * 1.8));
    return placeInfo.avgRent["1BHK"] || 7000;
  })();

  const monthlyUpliftFromSuggestions = suggestions.reduce((acc, s) => {
    const upliftRatio = (s.upliftPct || 0) / 100;
    const mUplift = Math.round(baseMonthlyRent * upliftRatio * 0.6);
    s.estimatedMonthlyRentUplift = mUplift;
    return acc + mUplift;
  }, 0);

  return { suggestions, baseMonthlyRent, monthlyUpliftFromSuggestions };
}

/* ---------- UI display & actions (same as previous) ---------- */
function clearOutput() { output.innerHTML = ""; }
function showEmpty() { output.innerHTML = `<div class="empty-state"><p>No recommendations yet — fill the form to generate a plan.</p></div>`; }

function displayRecommendations({ place, marketValue, suggestions, area, cityName, input, baseMonthlyRent, monthlyUpliftFromSuggestions }) {
  clearOutput();
  const summary = document.createElement("div");
  summary.className = "recommendation-card summary-card";
  summary.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div>
        <div class="rec-title">${cityName} • ${place}</div>
        <div class="rec-meta">Market value (@ ₹${numberWithCommas(Math.round(marketValue/area))}/sqft): <span class="price-badge">₹${numberWithCommas(marketValue)}</span></div>
        <div class="rec-meta">Area: ${area} sqft • Goal: ${input.goal} • Age: ${input.age} years</div>
        <div class="rec-meta">Estimated base monthly rent: <span class="price-badge">₹${numberWithCommas(baseMonthlyRent)}</span></div>
        <div class="rec-meta">Projected monthly rent uplift (after suggested upgrades): <span class="price-badge">₹${numberWithCommas(monthlyUpliftFromSuggestions)}</span></div>
        <div class="rec-meta">Projected new monthly rent (approx): <span class="price-badge">₹${numberWithCommas(baseMonthlyRent + monthlyUpliftFromSuggestions)}</span></div>
        <div class="rec-meta">Approx. rental yield: <span class="price-badge">${(( ((baseMonthlyRent+monthlyUpliftFromSuggestions)*12) / (marketValue || 1) ) * 100).toFixed(2)}%</span></div>
      </div>
      <div style="text-align:right">
        <div style="font-weight:800;color:#0b5">${suggestions.filter(s=>s.withinBudget).length}/${suggestions.length} within budget</div>
        <small class="rec-meta">Budget: ₹${numberWithCommas(parseInt(input.budget||0))}</small>
      </div>
    </div>
  `;
  output.appendChild(summary);

  const maxSuggestions = Math.max(1, Math.min(8, parseInt(maxSuggestionsInput.value || 5)));
  const showWithinBudgetOnly = filterCheckbox.checked;
  let toShow = suggestions;
  if (showWithinBudgetOnly) toShow = suggestions.filter(s => s.withinBudget);
  toShow = toShow.slice(0, maxSuggestions);

  toShow.forEach(s => {
    const card = document.createElement("div");
    card.className = "recommendation-card";
    card.innerHTML = `
      <div class="rec-title">${s.title}</div>
      <div class="rec-meta">Estimated cost: <strong>₹${numberWithCommas(s.estimatedCost)}</strong> • ${s.withinBudget ? '<span style="color:green">Within budget</span>' : '<span style="color:#b36">Consider phased</span>'}</div>
      <div class="rec-meta">Expected uplift: ${s.upliftPct}% (~₹${numberWithCommas(s.upliftValue)}) • Complexity: ${s.complexity}</div>
      <div class="rec-meta">Estimated monthly rent uplift (approx): <strong>₹${numberWithCommas(s.estimatedMonthlyRentUplift || 0)}</strong></div>
      <div style="margin-top:8px;display:flex;gap:8px">
        <button class="btn-outline small copy-btn">Copy</button>
        <button class="btn-ghost small" onclick="highlightCard(this)">Details</button>
      </div>
    `;
    card.querySelector(".copy-btn").addEventListener("click", () => {
      const txt = `${s.title} — Cost ₹${s.estimatedCost}, Expected uplift ₹${s.upliftValue}, Rent uplift ₹${s.estimatedMonthlyRentUplift}`;
      navigator.clipboard?.writeText(txt).then(()=>alert("Copied summary to clipboard"));
    });
    output.appendChild(card);
  });

  const totalsCost = suggestions.reduce((a,b)=>a+b.estimatedCost,0);
  const totalsUplift = suggestions.reduce((a,b)=>a+b.upliftValue,0);
  const totalsCard = document.createElement("div");
  totalsCard.className = "recommendation-card";
  totalsCard.innerHTML = `
    <div class="rec-title">Totals & Notes</div>
    <div class="rec-meta">Sum of suggested costs (approx): <span class="price-badge">₹${numberWithCommas(totalsCost)}</span></div>
    <div class="rec-meta">Combined estimated uplift (approx): <span class="price-badge">₹${numberWithCommas(totalsUplift)}</span></div>
    <div class="rec-meta">Estimated monthly rent uplift (sum): <span class="price-badge">₹${numberWithCommas(monthlyUpliftFromSuggestions)}</span></div>
    <div class="rec-meta">Note: Estimates are indicative and city-adjusted. Always get contractor quotes before committing.</div>
  `;
  output.appendChild(totalsCard);

  window._lastReport = {
    place, marketValue, suggestions, area, cityName, input,
    totalsCost, totalsUplift, ts: Date.now(),
    baseMonthlyRent, monthlyUpliftFromSuggestions
  };
}

/* ---------- Utilities ---------- */
function numberWithCommas(x){ return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g,","); }

/* ---------- Events ---------- */
function attachEvents() {
  sampleBtn.addEventListener("click", () => {
    citySelect.value = "vijayawada";
    citySelect.dispatchEvent(new Event('change'));
    setTimeout(()=> {
      placeSelect.value = "Benz Circle";
      document.getElementById("type").value = "2BHK";
      document.getElementById("area").value = 850;
      document.getElementById("age").value = 9;
      document.getElementById("budget").value = 40000;
      document.getElementById("goal").value = "resale";
      updateRentPreview();
    }, 10);
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const cityKey = citySelect.value;
    const place = placeSelect.value;
    const type = document.getElementById("type").value;
    const area = parseInt(document.getElementById("area").value || 0,10);
    const age = parseInt(document.getElementById("age").value || 0,10);
    const budget = parseInt(document.getElementById("budget").value || 0,10);
    const goal = document.getElementById("goal").value;

    if (!cityKey || !place || !type || !area || isNaN(age) || isNaN(budget)) {
      alert("Please fill all required fields correctly.");
      return;
    }
    const places = getMergedPlacesForCity(cityKey);
    const placeInfo = places[place];
    const marketValue = Math.round((placeInfo.avgPricePerSqft || 0) * area);
    const recResult = generateRecommendations({ type, age, budget, area, placeInfo, goal });
    displayRecommendations({ place, marketValue, suggestions: recResult.suggestions, area, cityName: cityData[cityKey].name, input: {cityKey, place, type, area, age, budget, goal}, baseMonthlyRent: recResult.baseMonthlyRent, monthlyUpliftFromSuggestions: recResult.monthlyUpliftFromSuggestions });
  });

  saveBtn.addEventListener("click", () => {
    if (!window._lastReport) return alert("No report generated yet.");
    const saved = JSON.parse(localStorage.getItem("fedfps22.saved") || "[]");
    saved.unshift(window._lastReport);
    localStorage.setItem("fedfps22.saved", JSON.stringify(saved.slice(0,20)));
    updateSavedCount();
    alert("Report saved locally. Open Saved Reports to view.");
  });

  printBtn.addEventListener("click", () => {
    if (!window._lastReport) return alert("Generate a report first.");
    window.print();
  });

  downloadPdfBtn.addEventListener("click", downloadPDF);
  downloadJsonBtn.addEventListener("click", downloadJSON);
  downloadHtmlBtn.addEventListener("click", downloadHTML);

  savedBtn.addEventListener("click", openSaved);
  closeSaved.addEventListener("click", () => savedSection.style.display = "none");

  themeToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
  });

  savedList.addEventListener("click", (e) => {
    const t = e.target;
    if (t.matches(".load-report")) {
      const id = t.dataset.id;
      loadSavedReport(id);
    } else if (t.matches(".del-report")) {
      const id = t.dataset.id;
      deleteSavedReport(id);
    }
  });

  // Suggest panel events
  suggestBtn.addEventListener("click", ()=>{ openSuggestPanel(); });
  closeSuggest.addEventListener("click", ()=>{ closeSuggestPanel(); });
  submitSuggest.addEventListener("click", handleSingleSuggestion);
  uploadCsv.addEventListener("click", handleCsvUpload);
  applyAllBtn.addEventListener("click", applyAllPending);
  clearPendingBtn.addEventListener("click", clearPendingSuggestions);
}

/* ---------- Suggest panel open/close helpers ---------- */
function openSuggestPanel() {
  suggestPanel.style.display = "flex";
  // prevent background scroll
  document.body.classList.add("no-scroll");
  loadPendingSuggestions();
}
function closeSuggestPanel() {
  suggestPanel.style.display = "none";
  document.body.classList.remove("no-scroll");
}

/* ---------- Saved reports ---------- */
function updateSavedCount() {
  const saved = JSON.parse(localStorage.getItem("fedfps22.saved") || "[]");
  lastSavedCount.textContent = saved.length;
}
function openSaved() {
  const saved = JSON.parse(localStorage.getItem("fedfps22.saved") || "[]");
  savedSection.style.display = "block";
  renderSavedList(saved);
}
function renderSavedList(list) {
  if (!list || list.length === 0) {
    savedList.innerHTML = `<div class="empty-state"><p>No saved reports yet.</p></div>`;
    return;
  }
  savedList.innerHTML = "";
  list.forEach((r, idx) => {
    const item = document.createElement("div");
    item.className = "recommendation-card";
    item.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-weight:800">${r.cityName} • ${r.place}</div>
          <div class="rec-meta">Area ${r.area} sqft • Generated ${new Date(r.ts).toLocaleString()}</div>
        </div>
        <div style="text-align:right">
          <div class="rec-meta">Uplift est: <strong>₹${numberWithCommas(r.totalsUplift)}</strong></div>
          <div style="margin-top:8px">
            <button class="btn-outline load-report small" data-id="${idx}">Load</button>
            <button class="btn-ghost del-report small" data-id="${idx}">Delete</button>
          </div>
        </div>
      </div>
    `;
    savedList.appendChild(item);
  });
}
function loadSavedReport(index) {
  const saved = JSON.parse(localStorage.getItem("fedfps22.saved") || "[]");
  const r = saved[index];
  if (!r) return alert("Report not found.");
  displayRecommendations({ place: r.place, marketValue: r.marketValue || Math.round((r.suggestions[0]?.upliftValue||0) + r.totalsCost), suggestions: r.suggestions, area: r.area, cityName: r.cityName, input: r.input, baseMonthlyRent: r.baseMonthlyRent || 0, monthlyUpliftFromSuggestions: r.monthlyUpliftFromSuggestions || 0 });
  savedSection.style.display = "none";
}
function deleteSavedReport(index) {
  let saved = JSON.parse(localStorage.getItem("fedfps22.saved") || "[]");
  saved.splice(index,1);
  localStorage.setItem("fedfps22.saved", JSON.stringify(saved));
  updateSavedCount();
  renderSavedList(saved);
}

/* ---------- Download helpers ---------- */
async function downloadPDF() {
  if (!window._lastReport) return alert("Generate a report first.");
  const el = document.getElementById("recommendations");
  const stamp = document.createElement("div");
  stamp.style.fontSize = "11px";
  stamp.style.color = "#666";
  stamp.style.marginBottom = "8px";
  stamp.textContent = `Exported: ${new Date().toLocaleString()}`;
  el.insertBefore(stamp, el.firstChild);
  try {
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: null });
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`property-report-${Date.now()}.pdf`);
  } catch (err) {
    console.error("PDF export failed", err);
    alert("Failed to create PDF. Try printing instead.");
  } finally {
    if (stamp && stamp.parentNode) stamp.parentNode.removeChild(stamp);
  }
}
function downloadJSON() {
  if (!window._lastReport) return alert("Generate a report first.");
  const dataStr = JSON.stringify(window._lastReport, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `property-report-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function downloadHTML() {
  if (!window._lastReport) return alert("Generate a report first.");
  const r = window._lastReport;
  const htmlContent = `
  <!doctype html>
  <html>
    <head>
      <meta charset="utf-8" />
      <title>Property Report</title>
      <style>
        body{font-family:Arial,Helvetica,sans-serif;padding:18px;color:#111}
        .card{border-left:6px solid #1565c0;padding:12px;margin-bottom:10px;border-radius:6px;background:#fff}
        .title{font-weight:800;margin-bottom:6px}
        .meta{color:#444;margin-bottom:6px}
      </style>
    </head>
    <body>
      <h2>Property Report</h2>
      <div>Generated: ${new Date(r.ts).toLocaleString()}</div>
      <h3>${r.cityName} • ${r.place}</h3>
      <div>Area: ${r.area} sqft</div>
      <div>Estimated market value: ₹${numberWithCommas(r.marketValue || 0)}</div>
      <div>Base monthly rent: ₹${numberWithCommas(r.baseMonthlyRent || 0)}</div>
      <div>Projected monthly rent uplift: ₹${numberWithCommas(r.monthlyUpliftFromSuggestions || 0)}</div>
      <hr/>
      ${r.suggestions.map(s => `
        <div class="card">
          <div class="title">${s.title}</div>
          <div class="meta">Estimated cost: ₹${numberWithCommas(s.estimatedCost)} • Expected uplift: ₹${numberWithCommas(s.upliftValue)}</div>
          <div class="meta">Estimated monthly rent uplift: ₹${numberWithCommas(s.estimatedMonthlyRentUplift || 0)}</div>
        </div>
      `).join("")}
      <hr/>
      <div><strong>Total suggested cost:</strong> ₹${numberWithCommas(r.totalsCost)}</div>
      <div><strong>Estimated combined uplift:</strong> ₹${numberWithCommas(r.totalsUplift)}</div>
    </body>
  </html>
  `;
  const blob = new Blob([htmlContent], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `property-report-${Date.now()}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ---------- Suggest / Upload handlers (same as before) ---------- */
function handleSingleSuggestion(e) {
  e.preventDefault();
  const city = s_city.value;
  const neighbourhood = s_place.value && s_place.value.trim();
  const avgPricePerSqft = parseInt(s_price.value || 0, 10);
  const rent1 = parseInt(s_1bhk.value || 0, 10);
  const rent2 = parseInt(s_2bhk.value || 0, 10);
  if (!city || !neighbourhood || (!avgPricePerSqft && !rent1 && !rent2)) {
    return alert("Provide city, neighbourhood, and at least one numeric value (price or rent).");
  }
  const pending = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  pending.unshift({ city, neighbourhood, avgPricePerSqft, rent1, rent2, ts: Date.now() });
  localStorage.setItem("fedfps22.customData", JSON.stringify(pending));
  clearSuggestForm();
  loadPendingSuggestions();
  alert("Suggestion saved to pending list. Click 'Apply All Pending' to merge into app data.");
}

function clearSuggestForm() { s_city.value=""; s_place.value=""; s_price.value=""; s_1bhk.value=""; s_2bhk.value=""; }

function handleCsvUpload() {
  const file = csvFile.files && csvFile.files[0];
  if (!file) return alert("Select a CSV file first.");
  const reader = new FileReader();
  reader.onload = function(ev) {
    const text = ev.target.result;
    const rows = text.split(/\r?\n/).map(r => r.trim()).filter(r => r.length>0);
    const parsed = [];
    rows.forEach((row, idx) => {
      const cols = row.split(",").map(c=>c.trim());
      if (idx===0 && /city/i.test(cols[0]) && /neighbourhood/i.test(cols[1])) return;
      const [city, neighbourhood, avgPricePerSqft, rent1, rent2] = cols;
      if (!city || !neighbourhood) return;
      parsed.push({ city: city.toLowerCase(), neighbourhood, avgPricePerSqft: parseInt(avgPricePerSqft||0,10) || 0, rent1: parseInt(rent1||0,10) || 0, rent2: parseInt(rent2||0,10) || 0, ts: Date.now() });
    });
    if (parsed.length===0) return alert("No valid rows found in CSV.");
    const pending = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
    const merged = parsed.concat(pending);
    localStorage.setItem("fedfps22.customData", JSON.stringify(merged));
    loadPendingSuggestions();
    alert(`Parsed ${parsed.length} rows and added to pending suggestions.`);
  };
  reader.readAsText(file);
}

function loadPendingSuggestions() {
  const pending = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  if (!pending || pending.length===0) {
    pendingList.innerHTML = `<div class="small">No pending suggestions.</div>`; return;
  }
  pendingList.innerHTML = "";
  pending.forEach((p, idx) => {
    const el = document.createElement("div");
    el.className = "pending-item";
    el.innerHTML = `<div><strong>${p.city} • ${p.neighbourhood}</strong><div class="meta">Price: ${p.avgPricePerSqft||"-"} • 1BHK: ${p.rent1||"-"} • 2BHK: ${p.rent2||"-"}</div></div>
      <div style="display:flex;gap:6px">
        <button class="btn-outline apply-one" data-idx="${idx}">Apply</button>
        <button class="btn-ghost del-one" data-idx="${idx}">Delete</button>
      </div>`;
    pendingList.appendChild(el);
  });

  pendingList.querySelectorAll(".apply-one").forEach(b => {
    b.addEventListener("click", (ev) => {
      const i = parseInt(ev.target.dataset.idx,10);
      applyPendingAtIndex(i);
    });
  });
  pendingList.querySelectorAll(".del-one").forEach(b => {
    b.addEventListener("click", (ev) => {
      const i = parseInt(ev.target.dataset.idx,10);
      deletePendingAtIndex(i);
    });
  });
}

function applyPendingAtIndex(i) {
  const pending = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  const item = pending.splice(i,1)[0];
  if (!item) return;
  if (!cityData[item.city]) cityData[item.city] = { name: item.city, places: {} };
  cityData[item.city].places[item.neighbourhood] = {
    avgPricePerSqft: item.avgPricePerSqft || (cityData[item.city].places[item.neighbourhood] && cityData[item.city].places[item.neighbourhood].avgPricePerSqft) || 0,
    locationMultiplier: 1,
    avgRent: { "1BHK": item.rent1 || 0, "2BHK": item.rent2 || 0 }
  };
  localStorage.setItem("fedfps22.customData", JSON.stringify(pending));
  loadPendingSuggestions();
  alert(`Applied suggestion for ${item.city} • ${item.neighbourhood}.`);
  const ev = new Event('change');
  citySelect.dispatchEvent(ev);
}

function deletePendingAtIndex(i) {
  const pending = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  const item = pending.splice(i,1)[0];
  localStorage.setItem("fedfps22.customData", JSON.stringify(pending));
  loadPendingSuggestions();
  alert(`Deleted pending suggestion.`);
}

function applyAllPending() {
  const pending = JSON.parse(localStorage.getItem("fedfps22.customData") || "[]");
  if (!pending || pending.length===0) return alert("No pending suggestions.");
  pending.forEach(item => {
    if (!cityData[item.city]) cityData[item.city] = { name: item.city, places: {} };
    cityData[item.city].places[item.neighbourhood] = {
      avgPricePerSqft: item.avgPricePerSqft || 0,
      locationMultiplier: 1,
      avgRent: { "1BHK": item.rent1 || 0, "2BHK": item.rent2 || 0 }
    };
  });
  localStorage.removeItem("fedfps22.customData");
  loadPendingSuggestions();
  alert("All pending suggestions applied to app data.");
  const ev = new Event('change');
  citySelect.dispatchEvent(ev);
}

function clearPendingSuggestions() {
  if (!confirm("Clear all pending suggestions?")) return;
  localStorage.removeItem("fedfps22.customData");
  loadPendingSuggestions();
}

/* ---------- small helpers ---------- */
function highlightCard(btn) {
  const card = btn.closest(".recommendation-card");
  if (!card) return;
  card.style.boxShadow = "0 18px 44px rgba(2,6,23,0.12)";
  setTimeout(()=>card.style.boxShadow="",900);
}
