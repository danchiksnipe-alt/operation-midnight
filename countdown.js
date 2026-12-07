"use strict";

const timer = document.querySelector(".countdown-grid");
const heading = document.querySelector("#countdown-title");
const result = document.querySelector(".countdown-result");
const startsAt = Date.parse(document.querySelector(".countdown-date time").dateTime);
const units = [
  ["days", 86400],
  ["hours", 3600],
  ["minutes", 60],
  ["seconds", 1],
].map(([unit, seconds]) => [timer.querySelector(`[data-unit="${unit}"]`), seconds]);

let timeout;

function updateCountdown() {
  clearTimeout(timeout);
  const remainingMs = startsAt - Date.now();
  if (remainingMs <= 0) {
    timer.hidden = true;
    heading.hidden = true;
    result.textContent = "Операция „Полночь“ началась!";
    return;
  }

  let remaining = Math.ceil(remainingMs / 1000);
  for (const [element, seconds] of units) {
    element.textContent = String(Math.floor(remaining / seconds)).padStart(2, "0");
    remaining %= seconds;
  }
  timer.hidden = false;
  timeout = setTimeout(updateCountdown, remainingMs % 1000 || 1000);
}

updateCountdown();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !heading.hidden) updateCountdown();
});
