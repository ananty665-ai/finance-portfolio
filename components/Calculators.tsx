"use client";
import { useState } from "react";

type V = Record<string, number>;
type Calc = { name: string; fields: [string, string, number][]; run: (v: V) => [string, number][]; note?: string };

function monteCarlo({ s, mu, sd, t }: V): [string, number][] {
  let seed = 42; // fixed seed: same inputs give the same result
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const m = mu / 100, q = sd / 100;
  const out = Array.from({ length: 10000 }, () => {
    const z = Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
    return s * Math.exp((m - q * q / 2) * t + q * Math.sqrt(t) * z);
  }).sort((a, b) => a - b);
  return [["5th percentile", out[500]], ["Median", out[5000]], ["95th percentile", out[9500]]];
}

const calcs: Calc[] = [
  { name: "DCF", note: "Five years of cash flow plus Gordon growth terminal value. Discount rate must exceed terminal growth.",
    fields: [["f", "Current free cash flow", 100], ["g", "Growth, years 1–5 (%)", 8], ["r", "Discount rate (%)", 12], ["tg", "Terminal growth (%)", 4]],
    run: ({ f, g, r, tg }) => {
      if (r <= tg) return [["Enterprise value", NaN]];
      let pv = 0, c = f;
      for (let y = 1; y <= 5; y++) { c *= 1 + g / 100; pv += c / (1 + r / 100) ** y; }
      const term = c * (1 + tg / 100) / ((r - tg) / 100) / (1 + r / 100) ** 5;
      return [["PV of cash flows", pv], ["PV of terminal value", term], ["Enterprise value", pv + term]];
    } },
  { name: "CAGR", fields: [["a", "Start value", 100], ["b", "End value", 180], ["n", "Years", 4]],
    run: ({ a, b, n }) => [["CAGR (%)", ((b / a) ** (1 / n) - 1) * 100]] },
  { name: "SIP", note: "Monthly instalments at the start of each month; rate is annual ÷ 12.",
    fields: [["p", "Monthly investment", 5000], ["r", "Expected annual return (%)", 12], ["n", "Years", 10]],
    run: ({ p, r, n }) => {
      const i = r / 1200, m = n * 12, fv = i ? p * (((1 + i) ** m - 1) / i) * (1 + i) : p * m;
      return [["Invested", p * m], ["Future value", fv]];
    } },
  { name: "Portfolio", fields: [["w", "Weight in asset A (%)", 60], ["ra", "Return A (%)", 12], ["rb", "Return B (%)", 7], ["sa", "Volatility A (%)", 18], ["sb", "Volatility B (%)", 6], ["c", "Correlation (−1 to 1)", 0.2]],
    run: ({ w, ra, rb, sa, sb, c }) => {
      const a = w / 100, b = 1 - a;
      return [["Expected return (%)", a * ra + b * rb], ["Volatility (%)", Math.sqrt((a * sa) ** 2 + (b * sb) ** 2 + 2 * a * b * sa * sb * c)]];
    } },
  { name: "Value at risk", note: "Parametric, 95% one-tailed, normal returns, zero mean, 252 trading days.",
    fields: [["p", "Portfolio value", 100000], ["sd", "Annual volatility (%)", 20], ["d", "Horizon (trading days)", 10]],
    run: ({ p, sd, d }) => [["95% VaR", 1.645 * p * (sd / 100) * Math.sqrt(d / 252)]] },
  { name: "Monte Carlo", note: "10,000 geometric Brownian motion paths of the ending price.",
    fields: [["s", "Starting price", 100], ["mu", "Annual drift (%)", 10], ["sd", "Annual volatility (%)", 20], ["t", "Years", 1]], run: monteCarlo },
];

function Panel({ calc }: { calc: Calc }) {
  const [raw, setRaw] = useState<Record<string, string>>(Object.fromEntries(calc.fields.map(([k, , d]) => [k, String(d)])));
  const valid = Object.values(raw).every(x => x.trim() !== "" && Number.isFinite(Number(x)));
  const out = calc.run(Object.fromEntries(Object.entries(raw).map(([k, x]) => [k, Number(x)])));
  return (
    <section className="row">
      <h2>{calc.name}</h2>
      <div>
        <div className="fields">{calc.fields.map(([k, label]) => (
          <label key={k}>{label}<input type="number" step="any" value={raw[k]} onChange={e => setRaw({ ...raw, [k]: e.target.value })} /></label>
        ))}</div>
        <dl aria-live="polite">{out.map(([label, n]) => (
          <div key={label}><dt>{label}</dt><dd>{valid && Number.isFinite(n) ? n.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : "Check inputs"}</dd></div>
        ))}</dl>
        {calc.note && <small>{calc.note}</small>}
      </div>
    </section>
  );
}
export default function Calculators() {
  return <>{calcs.map(c => <Panel key={c.name} calc={c} />)}</>;
}
