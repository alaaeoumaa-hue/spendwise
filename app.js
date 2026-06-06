// SpendWise — track expenses, visualize them in a canvas donut chart.
const STORAGE_KEY = "spendwise.expenses";

const CATEGORY_COLORS = {
  Food: "#2dd4bf",
  Transport: "#6c7bff",
  Shopping: "#ff9f43",
  Bills: "#ff5d73",
  Fun: "#a78bfa",
  Other: "#94a3b8",
};

const form = document.getElementById("expense-form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const listEl = document.getElementById("expense-list");
const totalEl = document.getElementById("total");
const legendEl = document.getElementById("legend");
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

let expenses = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function addExpense(desc, amount, category) {
  expenses.unshift({
    id: Date.now().toString(36),
    desc,
    amount,
    category,
  });
  save();
  render();
}

function remove(id) {
  expenses = expenses.filter((e) => e.id !== id);
  save();
  render();
}

function totalsByCategory() {
  const totals = {};
  for (const e of expenses) {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  }
  return totals;
}

function drawChart() {
  const totals = totalsByCategory();
  const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = 80;
  const inner = 50;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (grandTotal === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#1f262f";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = "#161b22";
    ctx.fill();
    legendEl.innerHTML = "";
    return;
  }

  let start = -Math.PI / 2;
  legendEl.innerHTML = "";

  for (const [cat, value] of Object.entries(totals)) {
    const slice = (value / grandTotal) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = CATEGORY_COLORS[cat] || "#94a3b8";
    ctx.fill();
    start += slice;

    const pct = Math.round((value / grandTotal) * 100);
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `<span class="dot" style="background:${CATEGORY_COLORS[cat]}"></span>${cat} · ${pct}%`;
    legendEl.appendChild(row);
  }

  // punch out the center for the donut hole
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#161b22";
  ctx.fill();
}

function render() {
  listEl.innerHTML = "";

  if (expenses.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "No expenses yet. Add one to get started.";
    listEl.appendChild(li);
  }

  for (const e of expenses) {
    const li = document.createElement("li");
    li.className = "expense";
    li.innerHTML = `
      <span class="cat">${e.category}</span>
      <span class="desc">${escapeHtml(e.desc)}</span>
      <span class="val">$${e.amount.toFixed(2)}</span>
      <button class="del" title="Delete">&times;</button>
    `;
    li.querySelector(".del").addEventListener("click", () => remove(e.id));
    listEl.appendChild(li);
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  totalEl.textContent = `$${total.toFixed(2)}`;
  drawChart();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  if (!desc || !(amount > 0)) return;
  addExpense(desc, amount, categoryInput.value);
  form.reset();
  descInput.focus();
});

render();
