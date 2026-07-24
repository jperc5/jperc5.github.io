"use client";

import { useState } from "react";

type Calculation = {
  kilowattHours: number;
  wattHours: number;
  summary: string;
};

const numberFormat = new Intl.NumberFormat("en-CA", {
  maximumFractionDigits: 3,
});

function formatNumber(value: number) {
  return numberFormat.format(value);
}

export default function EnergyCalculator() {
  const [power, setPower] = useState("");
  const [powerUnit, setPowerUnit] = useState("W");
  const [time, setTime] = useState("");
  const [timeUnit, setTimeUnit] = useState("h");
  const [result, setResult] = useState<Calculation | null>(null);
  const [error, setError] = useState("");

  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const powerValue = Number(power);
    const timeValue = Number(time);

    if (power.trim() === "" || !Number.isFinite(powerValue) || powerValue < 0) {
      setResult(null);
      setError("Enter a power value of zero or more.");
      return;
    }

    if (time.trim() === "" || !Number.isFinite(timeValue) || timeValue < 0) {
      setResult(null);
      setError("Enter a time value of zero or more.");
      return;
    }

    const watts = powerUnit === "kW" ? powerValue * 1000 : powerValue;
    const hours = timeUnit === "min" ? timeValue / 60 : timeValue;
    const wattHours = watts * hours;

    setError("");
    setResult({
      wattHours,
      kilowattHours: wattHours / 1000,
      summary: `${formatNumber(powerValue)} ${powerUnit} × ${formatNumber(timeValue)} ${
        timeUnit === "h" ? "hours" : "minutes"
      }`,
    });
  }

  return (
    <form className="calculator-card" onSubmit={calculate}>
      <div className="calculator-fields">
        <div className="calculator-field">
          <label htmlFor="power">Power</label>
          <div className="calculator-input-row">
            <input
              id="power"
              inputMode="decimal"
              min="0"
              onChange={(event) => setPower(event.target.value)}
              placeholder="e.g. 1000"
              step="any"
              type="number"
              value={power}
            />
            <select
              aria-label="Power unit"
              onChange={(event) => setPowerUnit(event.target.value)}
              value={powerUnit}
            >
              <option value="W">W</option>
              <option value="kW">kW</option>
            </select>
          </div>
        </div>

        <span className="calculator-operator" aria-hidden="true">
          ×
        </span>

        <div className="calculator-field">
          <label htmlFor="time">Time</label>
          <div className="calculator-input-row">
            <input
              id="time"
              inputMode="decimal"
              min="0"
              onChange={(event) => setTime(event.target.value)}
              placeholder="e.g. 3"
              step="any"
              type="number"
              value={time}
            />
            <select
              aria-label="Time unit"
              onChange={(event) => setTimeUnit(event.target.value)}
              value={timeUnit}
            >
              <option value="h">hours</option>
              <option value="min">minutes</option>
            </select>
          </div>
        </div>
      </div>

      <button className="calculator-button" type="submit">
        Calculate energy <span aria-hidden="true">→</span>
      </button>

      <div className="calculator-result" aria-live="polite">
        {error ? (
          <p className="calculator-error">{error}</p>
        ) : result ? (
          <>
            <p className="calculator-result-label">Energy used</p>
            <strong>{formatNumber(result.kilowattHours)} kWh</strong>
            <span>{formatNumber(result.wattHours)} Wh</span>
            <small>{result.summary}</small>
          </>
        ) : (
          <>
            <p className="calculator-result-label">Energy used</p>
            <strong>— kWh</strong>
            <span>Enter power and time to begin.</span>
          </>
        )}
      </div>

      <p className="calculator-formula">
        Formula <code>E = P × t</code> · watts × hours = watt-hours
      </p>
    </form>
  );
}
