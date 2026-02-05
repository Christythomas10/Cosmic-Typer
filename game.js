export function renderText(text) {
  const container = document.getElementById("text");
  container.innerHTML = text.split("").map(c => `<span>${c}</span>`).join("");
}

export function updateWPM(wpm) {
  document.getElementById("wpm").textContent = `WPM: ${wpm}`;
}
