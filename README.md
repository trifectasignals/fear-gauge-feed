# Trifecta Fear Gauge — Free JSON Feed

The **Trifecta Fear Gauge** is a 0–100 market-sentiment gauge published by
[Trifecta Signals](https://trifectasignals.com). It reads U.S. market
conditions once a day, after the close, and expresses them as a single
number and zone. The gauge page — with the chart, history, and an
embeddable widget — is at **https://trifectasignals.com/fear-gauge**.

![Trifecta Fear Gauge — current reading card](preview.png)

## What the gauge is

Think of it as a thermometer for the U.S. stock market's mood. A reading
near 0 means investors are behaving fearfully; a reading near 100 means
they are behaving greedily; the middle is neutral ground.

The gauge is built from six areas of market behavior. Each area is
published in the feed as its own 0–100 reading, oriented the same way as
the gauge itself — low is fearful and high is greedy for that area:

| Component | What it reflects |
| --- | --- |
| Momentum | The market's recent price trend — whether prices have been rising or falling into the close. |
| Volatility | The size of the market's price swings — how jumpy trading has been. |
| Safe-Haven Demand | Whether money has been moving toward defensive assets such as Treasury bonds and gold, or away from them. |
| Junk Bond Demand | Appetite for lower-rated corporate bonds — a window into how much risk bond buyers are willing to take. |
| Breadth | How broadly stocks are participating — whether a move is carried by most stocks or only a few. |
| Strength | The balance between stocks reaching new highs and stocks reaching new lows. |

## How to read it

| Zone | Band |
| --- | --- |
| Extreme Fear | 0 – 25 |
| Fear | 25 – 45 |
| Neutral | 45 – 55 |
| Greed | 55 – 75 |
| Extreme Greed | 75 – 100 |

Each band starts at its lower bound: a reading of exactly 25 is Fear, and
exactly 75 is Extreme Greed.

The gauge is **close-based by design**. It takes one reading per trading
day, from the daily close, and it does not react to intraday moves — the
reading in the morning is the prior close's reading until the next close
is published. That makes it a slow, deliberate measure: a daily snapshot
of sentiment rather than a tick-by-tick one.

## The record so far

The feed's `series` carries every daily reading back to **January 2,
2020** — 1,735 readings through November 25, 2026. Across that span the
gauge has spent 657 days in Greed and 238 in Extreme Greed, against 184
days in Extreme Fear. Notable extremes from the series:

| When | Reading | What it was |
| --- | --- | --- |
| Mar 16, 2020 | 0.90 | The lowest reading in the series, during the COVID-19 crash. The gauge printed below 5 on 12 trading days that March, and its longest Extreme Fear stretch ran 33 trading days into early April 2020. |
| Apr 4, 2025 | 5.09 | The lowest reading since 2020, during the April 2025 selloff. |
| Jun 13, 2023 | 92.06 | The highest reading in the series. It printed 90.51 the following day. |
| Nov 7, 2024 | 90.44 | The highest reading of 2024, in the days right after the U.S. election. |

## The feed

```
GET https://trifectasignals.com/fear-gauge.json
```

Plain JSON over HTTPS, no key, no signup. It is updated after each U.S.
market close (the reading is based on the daily close, so it does not
change intraday). An RSS version of the same reading is published at
https://trifectasignals.com/fear-gauge.xml.

### Fields

| Field | Type | Description |
| --- | --- | --- |
| `gauge` | string | Feed name: `"Trifecta Fear Gauge"`. |
| `basis` | string | How the reading is computed: `"daily close"`. |
| `value` | number | Current gauge reading, 0–100, one decimal. |
| `zone` | string | Zone for the current reading (see table above). |
| `asOf` | string | Date of the current reading (`YYYY-MM-DD`). |
| `prevValue` | number | Reading at the previous close. |
| `prevDate` | string | Date of the previous close. |
| `prevZone` | string | Zone at the previous close. |
| `change` | number | `value` minus `prevValue`. |
| `components` | object | The gauge's published component readings (each 0–100), keyed by component id: `momentum`, `volatility`, `safeHaven`, `junk`, `breadth`, `strength`. |
| `componentLabels` | object | Human-readable label for each component id, e.g. `safeHaven` → `"Safe-Haven Demand"`. |
| `recent` | array | The most recent readings, each `{date, value, zone}`. |
| `history` | array | A longer run of recent readings, each `{date, value, zone}`. |
| `bands` | object | Day counts by zone over several windows (all history, last 5 / 21 / 252 trading days, year to date, and per calendar year). |
| `page` | string | URL of the gauge page: `"https://trifectasignals.com/fear-gauge"`. |
| `feed` | string | URL of the RSS version: `"https://trifectasignals.com/fear-gauge.xml"`. |
| `series` | array | The full history as `[date, value]` pairs, back to January 2020. |

### Sample (live values, trimmed)

```json
{
  "gauge": "Trifecta Fear Gauge",
  "basis": "daily close",
  "value": 13.86,
  "zone": "Extreme Fear",
  "asOf": "2026-11-25",
  "prevValue": 14.85,
  "prevDate": "2026-11-24",
  "prevZone": "Extreme Fear",
  "change": -0.99,
  "components": {
    "momentum": 4.86,
    "volatility": 3.27,
    "safeHaven": 2.68,
    "junk": 50.69,
    "breadth": 2.08,
    "strength": 19.54
  },
  "componentLabels": {
    "momentum": "Momentum",
    "volatility": "Volatility",
    "safeHaven": "Safe-Haven Demand",
    "junk": "Junk Bond Demand",
    "breadth": "Breadth",
    "strength": "Strength"
  },
  "recent": [
    { "date": "2026-11-23", "value": 15.97, "zone": "Extreme Fear" },
    { "date": "2026-11-24", "value": 14.85, "zone": "Extreme Fear" },
    { "date": "2026-11-25", "value": 13.86, "zone": "Extreme Fear" }
  ],
  "series": [
    ["2020-01-02", 78.77],
    ["2020-01-03", 62.10],
    "… 1,735 daily points in total …",
    ["2026-11-25", 13.86]
  ]
}
```

## Use it

Ready-to-run examples live in this repository:

- **Python** (standard library only): [`examples/python/fear_gauge.py`](examples/python/fear_gauge.py)
- **JavaScript** (Node 18+, built-in `fetch`): [`examples/javascript/fear_gauge.mjs`](examples/javascript/fear_gauge.mjs)

Each fetches the feed and prints the current value, zone, change versus the
previous close, and the component readings.

## Ways people use it

- **Sentiment context for research.** Reading the gauge alongside other
  research shows whether a stock's move is happening in a fearful tape or
  a greedy one.
- **Journaling market mood.** Recording the reading next to a day's notes
  gives a consistent, dated record of what the market felt like — and the
  full series makes it easy to look back at past episodes.
- **A sentiment widget.** Newsletters and market blogs embed the gauge
  (see below) so readers see the current reading without leaving the page.
- **Dashboards and scripts.** A single request drops the current reading,
  the components, and the full history into a spreadsheet, a dashboard,
  or a chat bot.

## Embed it

The gauge is free to embed on your own site:

```html
<iframe src="https://trifectasignals.com/embed/fear-gauge"
        style="width:100%; max-width:520px; height:230px; border:0;"
        loading="lazy" title="Trifecta Fear Gauge"></iframe>
<p><a href="https://trifectasignals.com/fear-gauge">Fear Gauge by Trifecta Signals</a></p>
```

Keep the credit link visible — a visible link back to
https://trifectasignals.com/fear-gauge is required wherever the gauge or
the feed is displayed (see Terms).

## FAQ

- **How often does it update?** Once per trading day, after the U.S.
  market close. It is close-based, so it never changes intraday.
- **How much history is included?** The full daily series from January 2,
  2020 — 1,735 readings as of November 25, 2026 — plus the component
  readings for the current day and the last 30 readings in `history`.
- **What does it cost?** Nothing. No key, no signup.
- **Can I display it on my site or in my app?** Yes — see Terms below.
  The embed above is the easiest route; the JSON feed suits dashboards
  and scripts.
- **Is this financial advice?** No. The gauge is a sentiment measure
  published for information. See Terms.

## Terms

The feed is free to read and display with a visible credit —
"Fear Gauge by Trifecta Signals" — linking back to
https://trifectasignals.com/fear-gauge. The data is provided as-is, without
warranty, and is not financial advice. The Trifecta Signals name and logo
are not licensed by this repository.

The example code in this repository is licensed under the MIT License —
see [LICENSE](LICENSE). The MIT License covers the code only, not the feed
data.

## More from Trifecta Signals

More free market tools, trackers, and research from Trifecta Signals are
collected on the [Resources page](https://trifectasignals.com/resources).
