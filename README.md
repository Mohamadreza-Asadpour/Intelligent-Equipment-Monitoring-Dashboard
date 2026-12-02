<div align="center">

# ⚙️ VIRELIA

### A digital twin dashboard for real-time factory equipment monitoring.

See your entire production floor as a living, breathing map. Every machine glows with its health,
every fault pulses red, and one tap opens a full diagnostic report.
Zero dependencies. Zero build step. Pure SVG and vanilla JavaScript.

![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/Rendering-Pure_SVG-FFB13B?logo=svg&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-0-2ea44f)
![RTL](https://img.shields.io/badge/UI-Persian_%2F_RTL-00E1FF)
![Responsive](https://img.shields.io/badge/Layout-desktop_%26_mobile-7B61FF)

</div>

---

## Overview

**VIRELIA** is an industrial monitoring dashboard concept built around the idea of a *digital twin*: a live,
visual replica of a factory floor. On desktop, equipment is laid out on a blueprint-style floorplan around a central
hub, connected by animated data traces and scanned by a radar sweep. On mobile, the same data becomes a triage feed
sorted by severity, so the machines that need attention come first.

The interface is written in **Persian (Farsi) with full right-to-left layout and Persian numerals**. The whole project
is three static files and runs on any static host. Telemetry is simulated in the browser, so it works as a
self-contained demo and can be wired to a real data source with very little change.

---

## Highlights

- **Blueprint floorplan** – a pure-SVG map with minor and major grids, axis labels, glowing equipment nodes and a
  central hub. Positions come from simple grid coordinates.
- **Animated data traces** – flowing lines link the hub to every machine and take the colour of that machine's status.
- **Radar sweep & ambient effects** – a rotating sweep, hub ping animation, halo pulses on problem nodes, film grain
  and a vignette give it a control-room feel.
- **Boot sequence** – a branded start-up screen with a progress bar and a live log before the dashboard appears.
- **Three-level status system** – 🟢 healthy, 🟠 needs review, 🔴 critical, used consistently across the map,
  cards, gauges and verdicts.
- **Live summary bar** – total devices, active alerts, average temperature and average health, with the health tile
  turning green, amber or red by threshold.
- **Deep-dive side panel** – click any machine to open its report:
  - three ring gauges (health, temperature, power)
  - a temperature sparkline with a trend arrow
  - uptime, efficiency, vibration and total running hours
  - last and next service dates
  - the list of active alerts
  - a plain-language verdict with a recommended action
- **Simulated live telemetry** – temperature and power drift every few seconds. Machines in critical state fluctuate
  harder. The summary bar and any open panel refresh automatically.
- **Mobile triage feed** – on small screens the floorplan is replaced by cards grouped as *Critical*, *Needs review*
  and *Healthy*. Tapping a card opens the same detail panel.
- **Persian-first design** – RTL layout, Persian digits and the Vazirmatn typeface paired with JetBrains Mono for
  numeric readouts.
- **Print stylesheet included.**

---

## The demo factory

The sample dataset contains **12 machines** across 12 equipment categories:

| # | Equipment | Category | Status |
| --- | --- | --- | --- |
| 1 | CNC machine | Machining | 🟢 Healthy |
| 2 | Robotic assembly arm | Robotics | 🟢 Healthy |
| 3 | Main conveyor | Transport | 🟠 Needs review |
| 4 | Compressed-air compressor | Utilities | 🟢 Healthy |
| 5 | Central cooling unit | Cooling | 🔴 Critical |
| 6 | Backup generator | Emergency power | 🟢 Healthy |
| 7 | Smart parts warehouse | Storage | 🟢 Healthy |
| 8 | Welding robot, line 2 | Welding | 🟠 Needs review |
| 9 | Hydraulic press | Metal forming | 🟢 Healthy |
| 10 | Quality control station | Quality | 🟢 Healthy |
| 11 | Control-room server rack | Network infrastructure | 🟢 Healthy |
| 12 | Main power distribution panel | Power distribution | 🟠 Needs review |

Each machine carries: `status`, `temp`, `power`, `health`, `uptime`, `efficiency`, `vibration`, running `hours`,
`lastService`, `nextService` and a list of `alerts`.

---

## Getting started

There is no installation. Download the three files and open `index.html` in a browser.

```text
virelia/
├── index.html   # Markup: floorplan SVG, boot screen, top bar, side panel
├── style.css    # Design tokens, animations, responsive and print styles
└── script.js    # Data, SVG generation, panel rendering, live simulation
```

The script is a plain (non-module) file, so it works when opened directly from disk (`file://`) as well as from a
server. For local development you can also use:

```bash
python -m http.server 8080      # then open http://localhost:8080
# or
npx serve .
```

**Requirements:** any modern browser. An internet connection is only needed for the Google Fonts (Vazirmatn and
JetBrains Mono). Without it, the UI falls back to system fonts.

### Deploy

Upload the three files to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a plain
Apache/Nginx folder). Nothing else is needed.

---

## How it works

```text
 devices[] (data)
     │
     ├──► buildFloorplan()   SVG nodes, traces, hub, grid projection   ─► desktop
     ├──► buildMobileFeed()  severity-grouped cards                    ─► mobile
     ├──► renderStats()      device count, alerts, avg temp, avg health
     │
 click / tap a node or card
     └──► selectDevice(id) ─► renderPanel(device)  gauges, sparkline, metrics, verdict

 setInterval (every ~3 s)
     └──► jitter temp and power ─► update history ─► renderStats() ─► refresh open panel
```

- **Layout:** each device has a `grid: [x, y]` coordinate. `proj()` converts it to pixel positions on a 128 px grid
  centred on the hub, so rearranging the factory is a matter of editing numbers.
- **Rendering:** everything visual is generated as inline SVG (icons, gauges, sparklines, traces), so it stays sharp at
  any size and needs no image assets.
- **State:** a single `devices` array is the source of truth. Selection state lives in one variable and is mirrored
  as a CSS class on both desktop nodes and mobile cards.

---

## Customization

**Add or change a machine.** Add an object to the `devices` array in `script.js`:

```js
{
  id: "d13",
  name: "Packaging Line",
  type: "conveyor",       // must exist in ICON_DEFS and typeLabel()
  grid: [2, 1],           // position on the floorplan
  status: "ok",           // "ok" | "warn" | "crit"
  temp: 48,
  power: 7.5,
  health: 92,
  uptime: 98.6,
  efficiency: 94,
  vibration: 0.9,
  hours: 8200,
  lastService: "10 days ago",
  nextService: "20 days from now",
  alerts: [],
}
```

**Add a new equipment type.** Add an SVG icon to `ICON_DEFS` and a label to the map inside `typeLabel()`.

**Change the colours.** Theme colours are CSS variables at the top of `style.css`: `--bg`, `--accent` (cyan),
`--accent2` (violet), `--ok`, `--warn` and `--crit`. Status colours used by the SVG are in the `STATUS` object in
`script.js`.

**Tune the simulation.** The telemetry loop is the `setInterval` at the bottom of `script.js`. Change the interval,
or the `jitter()` spread values, to make the data calmer or more dramatic.

**Connect real data.** Replace the static `devices` array with data from your own source (REST polling, WebSocket,
MQTT bridge, OPC UA gateway) and call `renderStats()` and `renderPanel()` when new readings arrive. The rest of the UI
reacts to the same objects.

---

## Known limitations

- **All data is simulated.** Values are random drift around a base reading, not real measurements.
- **No persistence or backend.** Alerts and history reset on reload.
- **Persian-only interface.** Labels and messages are written in Persian. Translating means editing the strings in
  `script.js` and `index.html`.
- **Motion preferences.** The animations do not yet respect `prefers-reduced-motion`.
- **Portfolio back link.** The "Home" badge in the corner links to the author's portfolio (`../../index-fa.html`).
  Remove or change that `<a class="mmd-home-badge">` element when using the dashboard in your own project.

---

## Roadmap ideas

- [ ] Real data connector (WebSocket / MQTT / REST adapter)
- [ ] Alert history timeline and acknowledgement workflow
- [ ] English / multi-language switch
- [ ] Keyboard navigation and `prefers-reduced-motion` support
- [ ] Multi-floor or multi-plant views
- [ ] Predictive maintenance score based on vibration and temperature trends
- [ ] Exportable shift report (PDF)

---

## Credits

- Concept and design: **Mohammadreza Asadpour**
- Typography: [Vazirmatn](https://github.com/rastikerdar/vazirmatn) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) via Google Fonts

<div align="center">

**Know the state of every machine before it tells you.** 🏭

</div>
