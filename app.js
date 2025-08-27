const ui = document.getElementById("ui");
const out = document.getElementById("out");

ui.innerHTML =
  '<input id="month" type="month" value="2025-08" />' +
  '<textarea id="busy">2025-08-03\n2025-08-08\n2025-08-14\n2025-08-23</textarea>' +
  '<button id="build">Build Calendar</button>' +
  '<div id="calendar" class="calendar"></div>';

const calendarEl = document.getElementById("calendar");

function run() {
  const [year, month] = document
    .getElementById("month")
    .value.split("-")
    .map(Number);
  const busySet = new Set(
    document
      .getElementById("busy")
      .value.split("\n")
      .map((x) => x.trim())
      .filter(Boolean)
  );

  const first = new Date(Date.UTC(year, month - 1, 1));
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const startWeekday = first.getUTCDay();

  calendarEl.innerHTML = "";
  for (let i = 0; i < startWeekday; i++) {
    const blank = document.createElement("div");
    blank.className = "day";
    blank.style.opacity = "0.35";
    calendarEl.appendChild(blank);
  }

  let busyCount = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const day = document.createElement("div");
    day.className = "day";
    if (busySet.has(iso)) {
      day.classList.add("busy");
      busyCount++;
    }
    day.textContent = `${d}${busySet.has(iso) ? "\nBusy" : "\nOpen"}`;
    calendarEl.appendChild(day);
  }

  out.textContent = `Month: ${year}-${String(month).padStart(2, "0")}\nBusy days: ${busyCount}\nOpen days: ${daysInMonth - busyCount}`;
}

ui.addEventListener("click", (e) => {
  if (e.target.id === "build") run();
});

run();
