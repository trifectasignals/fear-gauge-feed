// Read the Trifecta Fear Gauge feed and print the current reading.
//
// The Trifecta Fear Gauge is a 0-100 market-sentiment gauge published by
// Trifecta Signals after each U.S. market close. The feed is free to read
// and display with attribution — see the repository README for terms.
//
// Feed: https://trifectasignals.com/fear-gauge.json
// Page: https://trifectasignals.com/fear-gauge
//
// Run with Node 18+:  node fear_gauge.mjs

const FEED_URL = "https://trifectasignals.com/fear-gauge.json";

const res = await fetch(FEED_URL);
if (!res.ok) throw new Error(`Feed request failed: ${res.status}`);
const feed = await res.json();

console.log(`${feed.gauge} — as of ${feed.asOf} (${feed.basis})`);
console.log(`Value: ${feed.value.toFixed(2)}  Zone: ${feed.zone}`);
console.log(
  `Previous close (${feed.prevDate}): ${feed.prevValue.toFixed(2)} ` +
    `(${feed.prevZone})  Change: ${feed.change >= 0 ? "+" : ""}${feed.change.toFixed(2)}`
);
console.log("Components:");
const labels = feed.componentLabels ?? {};
for (const [key, reading] of Object.entries(feed.components ?? {})) {
  console.log(`  ${labels[key] ?? key}: ${reading.toFixed(2)}`);
}
