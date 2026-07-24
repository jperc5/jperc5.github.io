const calculator = document.querySelector("#energy-calculator");
const result = document.querySelector("#calculator-result");

const numberFormat = new Intl.NumberFormat("en-CA", {
  maximumFractionDigits: 3,
});

function formatNumber(value) {
  return numberFormat.format(value);
}

calculator?.addEventListener("submit", (event) => {
  event.preventDefault();

  const powerInput = document.querySelector("#power");
  const timeInput = document.querySelector("#time");
  const powerUnit = document.querySelector("#power-unit");
  const timeUnit = document.querySelector("#time-unit");

  const power = Number(powerInput.value);
  const time = Number(timeInput.value);

  if (powerInput.value.trim() === "" || !Number.isFinite(power) || power < 0) {
    result.innerHTML =
      '<p class="calculator-error">Enter a power value of zero or more.</p>';
    return;
  }

  if (timeInput.value.trim() === "" || !Number.isFinite(time) || time < 0) {
    result.innerHTML =
      '<p class="calculator-error">Enter a time value of zero or more.</p>';
    return;
  }

  const watts = powerUnit.value === "kW" ? power * 1000 : power;
  const hours = timeUnit.value === "min" ? time / 60 : time;
  const wattHours = watts * hours;
  const timeLabel = timeUnit.value === "h" ? "hours" : "minutes";

  result.innerHTML = `
    <p class="calculator-result-label">Energy used</p>
    <strong>${formatNumber(wattHours / 1000)} kWh</strong>
    <span>${formatNumber(wattHours)} Wh</span>
    <small>${formatNumber(power)} ${powerUnit.value} × ${formatNumber(time)} ${timeLabel}</small>
  `;
});
