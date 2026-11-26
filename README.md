# Trifecta Fear Gauge — Free JSON Feed

The **Trifecta Fear Gauge** is a 0–100 market-sentiment gauge published by
[Trifecta Signals](https://trifectasignals.com). It reads U.S. market
conditions once a day, after the close, and expresses them as a single
number and zone:

| Zone | Reading |
| --- | --- |
| Extreme Fear | the lowest band |
| Fear | below neutral |
| Neutral | middle band |
| Greed | above neutral |
| Extreme Greed | the highest band |

The gauge page — with the chart, history, and an embeddable widget — is at
**https://trifectasignals.com/fear-gauge**.

## The feed

```
GET https://trifectasignals.com/fear-gauge.json
```

Plain JSON over HTTPS, no key, no signup. It is updated after each U.S.
market close (the reading is based on the daily close, so it does not
change intraday).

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
    ["2020-01-03", 78.62],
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

Want the gauge on your own page instead? There is a free embed:
**https://trifectasignals.com/embed/fear-gauge**

## Terms

The feed is free to read and display with a visible link back to
https://trifectasignals.com/fear-gauge. The data is provided as-is, without
warranty, and is not financial advice. The Trifecta Signals name and logo
are not licensed by this repository.

The example code in this repository is licensed under the MIT License —
see [LICENSE](LICENSE). The MIT License covers the code only, not the feed
data.
