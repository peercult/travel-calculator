const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
let mode = "standard";

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    mode = tab.dataset.mode;
    tabs.forEach((t) => t.classList.toggle("active", t === tab));
    panels.forEach((p) => p.classList.toggle("hidden", p.id !== mode));
    document.getElementById("result").innerHTML = "";
  });
});

const num = (id) => parseFloat(document.getElementById(id).value) || 0;
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

document.getElementById("calc").addEventListener("click", () => {
  let base = 0;

  if (mode === "standard") base = num("s-base") * num("s-people");
  if (mode === "hotels") base = num("h-rate") * num("h-rooms") * num("h-nights");
  if (mode === "transport") base = num("t-rate") * num("t-days");

  const markup = base * (num("markup") / 100);
  const total = base + markup;

  document.getElementById("result").innerHTML = `
    <div>Base cost: ${rupees(base)}</div>
    <div>Markup: ${rupees(markup)}</div>
    <div class="total">Total: ${rupees(total)}</div>
  `;
});
