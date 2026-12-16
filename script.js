const room = document.querySelector("#room");
const defaults = { weather: "clear", lamp: false, plant: true, mode: "night", spread: "sage", bed: "right" };
let settings = { ...defaults };
try { settings = { ...defaults, ...JSON.parse(localStorage.getItem("pixelroom.v1") || "{}") }; } catch {}
function save() { try { localStorage.setItem("pixelroom.v1", JSON.stringify(settings)); } catch { alert("Room settings could not be saved in this browser."); } }
function render() {
  room.classList.toggle("lit", settings.lamp);
  room.classList.toggle("night", settings.mode === "night");
  room.classList.toggle("cloudy", settings.weather === "cloudy");
  room.classList.toggle("rainy", settings.weather === "rain");
  room.classList.toggle("bed-left", settings.bed === "left");
  document.querySelector("#lampButton").textContent = settings.lamp ? "Turn lamp off" : "Turn lamp on";
  document.querySelector("#lampButton").setAttribute("aria-pressed", String(settings.lamp));
  document.querySelector("#plantButton").textContent = `Plant: ${settings.plant ? "here" : "away"}`;
  document.querySelector("#plantButton").setAttribute("aria-pressed", String(settings.plant));
  document.querySelector("#plant").hidden = !settings.plant;
  document.querySelector("#modeButton").textContent = settings.mode === "night" ? "☼ DAY MODE" : "☾ NIGHT MODE";
  document.querySelector("#modeButton").setAttribute("aria-pressed", String(settings.mode === "night"));
  document.querySelector("#spread").value = settings.spread;
  document.querySelector("#bedPosition").value = settings.bed;
  document.documentElement.style.setProperty("--spread", { sage: "#819d83", plum: "#a47785", blue: "#6689a3", ochre: "#c79656" }[settings.spread] || "#819d83");
  document.querySelectorAll("[data-weather]").forEach(button => button.classList.toggle("selected", button.dataset.weather === settings.weather));
  const weatherName = { clear: "CLEAR SKIES", cloudy: "CLOUDY", rain: "RAINING" }[settings.weather];
  document.querySelector("#weatherLabel").textContent = `${weatherName} · ${settings.mode === "day" ? "LATE AFTERNOON" : "AFTER DARK"}`;
}
document.querySelectorAll("[data-weather]").forEach(button => button.addEventListener("click", () => { settings.weather = button.dataset.weather; save(); render(); }));
document.querySelector("#lampButton").addEventListener("click", () => { settings.lamp = !settings.lamp; save(); render(); });
document.querySelector("#plantButton").addEventListener("click", () => { settings.plant = !settings.plant; save(); render(); });
document.querySelector("#modeButton").addEventListener("click", () => { settings.mode = settings.mode === "night" ? "day" : "night"; save(); render(); });
document.querySelector("#spread").addEventListener("change", event => { settings.spread = event.target.value; save(); render(); });
document.querySelector("#bedPosition").addEventListener("change", event => { settings.bed = event.target.value; save(); render(); });
document.querySelector("#reset").addEventListener("click", () => { settings = { ...defaults }; save(); render(); });
render();
