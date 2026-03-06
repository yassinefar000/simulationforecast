const months = [
  "Jan", "Fev", "Mar", "Avr", "Mai", "Jun",
  "Jul", "Aou", "Sep", "Oct", "Nov", "Dec"
];

const els = {
  year: document.getElementById("year"),
  lastActualMonth: document.getElementById("lastActualMonth"),
  baseRevenue: document.getElementById("baseRevenue"),
  forecastGrowth: document.getElementById("forecastGrowth"),
  ebitdaMargin: document.getElementById("ebitdaMargin"),
  opexRate: document.getElementById("opexRate"),
  runBtn: document.getElementById("runBtn"),
  resetBtn: document.getElementById("resetBtn"),
  tbody: document.querySelector("#resultTable tbody"),
  totalRevenue: document.getElementById("totalRevenue"),
  totalEbitda: document.getElementById("totalEbitda"),
  totalOpex: document.getElementById("totalOpex")
};

function seedMonths() {
  els.lastActualMonth.innerHTML = months
    .map((m, idx) => `<option value="${idx}">${m}</option>`)
    .join("");
  els.lastActualMonth.value = "7";
}

function format(v) {
  return Number(v).toLocaleString("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

function buildScenario() {
  const baseRevenue = Number(els.baseRevenue.value || 0);
  const forecastGrowthPct = Number(els.forecastGrowth.value || 0) / 100;
  const ebitdaMarginPct = Number(els.ebitdaMargin.value || 0) / 100;
  const opexRatePct = Number(els.opexRate.value || 0) / 100;
  const lastActual = clamp(Number(els.lastActualMonth.value || 0), 0, 11);

  const rows = [];
  let prevRevenue = baseRevenue;

  for (let i = 0; i < months.length; i += 1) {
    const actual = i <= lastActual;

    // Fictif: actual avec une saisonnalite legere et forecast sur croissance lineaire.
    const seasonal = 1 + Math.sin((i / 12) * Math.PI * 2) * 0.08;
    const revenue = actual
      ? baseRevenue * seasonal
      : prevRevenue * (1 + forecastGrowthPct);

    const ebitda = revenue * ebitdaMarginPct;
    const opex = revenue * opexRatePct;

    rows.push({
      month: months[i],
      type: actual ? "Actual" : "Forecast",
      revenue,
      ebitda,
      opex
    });

    prevRevenue = revenue;
  }

  return rows;
}

function render() {
  const rows = buildScenario();
  let totalRevenue = 0;
  let totalEbitda = 0;
  let totalOpex = 0;

  els.tbody.innerHTML = rows
    .map((r) => {
      totalRevenue += r.revenue;
      totalEbitda += r.ebitda;
      totalOpex += r.opex;
      const tagClass = r.type === "Actual" ? "tag-actual" : "tag-forecast";
      return `
        <tr>
          <td>${r.month} ${els.year.value}</td>
          <td class="${tagClass}">${r.type}</td>
          <td>${format(r.revenue)}</td>
          <td>${format(r.ebitda)}</td>
          <td>${format(r.opex)}</td>
        </tr>
      `;
    })
    .join("");

  els.totalRevenue.textContent = format(totalRevenue);
  els.totalEbitda.textContent = format(totalEbitda);
  els.totalOpex.textContent = format(totalOpex);
}

function resetFictive() {
  els.year.value = "2026";
  els.lastActualMonth.value = "7";
  els.baseRevenue.value = "1200";
  els.forecastGrowth.value = "3";
  els.ebitdaMargin.value = "18";
  els.opexRate.value = "9";
  render();
}

els.runBtn.addEventListener("click", render);
els.resetBtn.addEventListener("click", resetFictive);

seedMonths();
render();
