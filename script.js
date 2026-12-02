    (function () {
      "use strict";

      /* ================= DATA ================= */
      const STATUS = {
        ok: { color: 0x33f0ac, hex: "#33F0AC", label: "سالم" },
        warn: { color: 0xffb93e, hex: "#FFB93E", label: "نیاز به بررسی" },
        crit: { color: 0xff4569, hex: "#FF4569", label: "بحرانی" },
      };

      const devices = [
        {
          id: "d1",
          name: "دستگاه CNC شماره ۱",
          type: "cnc",
          grid: [-2, -1],
          status: "ok",
          temp: 52,
          power: 18.4,
          health: 94,
          uptime: 99.2,
          efficiency: 96,
          vibration: 0.8,
          hours: 14320,
          lastService: "۱۲ روز پیش",
          nextService: "۱۸ روز دیگر",
          alerts: [],
        },
        {
          id: "d2",
          name: "بازوی رباتیک مونتاژ",
          type: "arm",
          grid: [-1, -1],
          status: "ok",
          temp: 47,
          power: 9.2,
          health: 97,
          uptime: 99.7,
          efficiency: 98,
          vibration: 0.4,
          hours: 9860,
          lastService: "۵ روز پیش",
          nextService: "۲۵ روز دیگر",
          alerts: [],
        },
        {
          id: "d3",
          name: "نوار نقاله اصلی",
          type: "conveyor",
          grid: [0, -1],
          status: "warn",
          temp: 63,
          power: 6.1,
          health: 71,
          uptime: 92.4,
          efficiency: 81,
          vibration: 3.1,
          hours: 21040,
          lastService: "۴۸ روز پیش",
          nextService: "۴ روز دیگر",
          alerts: ["لرزش غیرعادی در غلتک شماره ۳", "فاصله سرویس بعدی: ۴ روز"],
        },
        {
          id: "d4",
          name: "کمپرسور هوای فشرده",
          type: "compressor",
          grid: [1, -1],
          status: "ok",
          temp: 58,
          power: 22.7,
          health: 90,
          uptime: 98.1,
          efficiency: 93,
          vibration: 1.1,
          hours: 17650,
          lastService: "۲۰ روز پیش",
          nextService: "۱۰ روز دیگر",
          alerts: [],
        },
        {
          id: "d5",
          name: "واحد خنک‌کننده مرکزی",
          type: "cooling",
          grid: [2, -1],
          status: "crit",
          temp: 81,
          power: 31.5,
          health: 38,
          uptime: 74.6,
          efficiency: 52,
          vibration: 4.7,
          hours: 26980,
          lastService: "۹۰ روز پیش",
          nextService: "فوری",
          alerts: [
            "دمای خروجی از آستانه مجاز عبور کرد",
            "افت فشار مایع خنک‌کننده",
            "هشدار: احتمال توقف اضطراری",
          ],
        },
        {
          id: "d6",
          name: "ژنراتور پشتیبان",
          type: "generator",
          grid: [-2, 1],
          status: "ok",
          temp: 44,
          power: 2.3,
          health: 99,
          uptime: 99.9,
          efficiency: 99,
          vibration: 0.2,
          hours: 3210,
          lastService: "۳ روز پیش",
          nextService: "۵۷ روز دیگر",
          alerts: [],
        },
        {
          id: "d7",
          name: "انبار هوشمند قطعات",
          type: "storage",
          grid: [-1, 1],
          status: "ok",
          temp: 29,
          power: 3.4,
          health: 96,
          uptime: 99.8,
          efficiency: 97,
          vibration: 0.1,
          hours: 12040,
          lastService: "۱۵ روز پیش",
          nextService: "۴۵ روز دیگر",
          alerts: [],
        },
        {
          id: "d8",
          name: "ربات جوشکاری خط ۲",
          type: "welder",
          grid: [0, 1],
          status: "warn",
          temp: 69,
          power: 14.8,
          health: 66,
          uptime: 89.3,
          efficiency: 78,
          vibration: 2.6,
          hours: 19870,
          lastService: "۳۵ روز پیش",
          nextService: "۶ روز دیگر",
          alerts: ["سایش نوک الکترود", "دقت جوش ۲٪ کاهش یافته"],
        },
        {
          id: "d9",
          name: "پرس هیدرولیک",
          type: "press",
          grid: [1, 1],
          status: "ok",
          temp: 55,
          power: 19.9,
          health: 88,
          uptime: 97.5,
          efficiency: 91,
          vibration: 1.4,
          hours: 15420,
          lastService: "۲۲ روز پیش",
          nextService: "۸ روز دیگر",
          alerts: [],
        },
        {
          id: "d10",
          name: "ایستگاه کنترل کیفیت",
          type: "qc",
          grid: [2, 1],
          status: "ok",
          temp: 31,
          power: 1.6,
          health: 100,
          uptime: 100,
          efficiency: 100,
          vibration: 0.0,
          hours: 6110,
          lastService: "۲ روز پیش",
          nextService: "۵۸ روز دیگر",
          alerts: [],
        },
        {
          id: "d11",
          name: "رک سرور اتاق کنترل",
          type: "server",
          grid: [-2, -3],
          status: "ok",
          temp: 38,
          power: 5.7,
          health: 95,
          uptime: 99.95,
          efficiency: 99,
          vibration: 0.0,
          hours: 31200,
          lastService: "۱۰ روز پیش",
          nextService: "۲۰ روز دیگر",
          alerts: [],
        },
        {
          id: "d12",
          name: "پنل توزیع برق اصلی",
          type: "power",
          grid: [2, -3],
          status: "warn",
          temp: 57,
          power: 44.2,
          health: 73,
          uptime: 95.8,
          efficiency: 85,
          vibration: 1.9,
          hours: 24500,
          lastService: "۴۰ روز پیش",
          nextService: "۹ روز دیگر",
          alerts: ["نوسان ولتاژ فاز B"],
        },
      ];

      devices.forEach((d) => {
        d.tempHist = new Array(10)
          .fill(d.temp)
          .map((v) => v + (Math.random() - 0.5) * 2);
        d.powerHist = new Array(10)
          .fill(d.power)
          .map((v) => Math.max(0, v + (Math.random() - 0.5) * 1.2));
      });

      /* ================= 2D FLOORPLAN PROJECTION (desktop) ================= */
      const CELLPX = 128;
      const ORIGIN = { x: 470, y: 470 };
      const HUB = { x: ORIGIN.x, y: ORIGIN.y };
      function proj(gx, gy) {
        return { x: ORIGIN.x + gx * CELLPX, y: ORIGIN.y + gy * CELLPX };
      }
      devices.forEach((d) => {
        d.p = proj(d.grid[0], d.grid[1]);
      });

      const ICON_DEFS = {
        cnc: '<rect x="-6" y="-6" width="12" height="12" rx="2"/><circle r="2.6"/><line x1="0" y1="-9" x2="0" y2="-6"/><line x1="0" y1="6" x2="0" y2="9"/>',
        arm: '<circle cx="-6" cy="7" r="1.6"/><line x1="-6" y1="5.5" x2="-2" y2="-2"/><circle cx="-2" cy="-2" r="1.4"/><line x1="-2" y1="-2" x2="6" y2="-5"/><circle cx="6" cy="-5" r="1.4"/>',
        conveyor:
          '<line x1="-8" y1="0" x2="8" y2="0"/><circle cx="-5" cy="0" r="1.8"/><circle cx="0" cy="0" r="1.8"/><circle cx="5" cy="0" r="1.8"/><path d="M3 -3l3 3-3 3"/>',
        compressor:
          '<rect x="-3.5" y="-8" width="7" height="16" rx="3.5"/><line x1="0" y1="-8" x2="0" y2="-10"/><line x1="-6" y1="2" x2="-3.5" y2="2"/>',
        cooling:
          '<line x1="0" y1="-8" x2="0" y2="8"/><line x1="-8" y1="0" x2="8" y2="0"/><line x1="-5.6" y1="-5.6" x2="5.6" y2="5.6"/><line x1="5.6" y1="-5.6" x2="-5.6" y2="5.6"/><circle r="1.6"/>',
        generator:
          '<circle r="8"/><path d="M1 -5 -3 1h3l-1 5 5 -7h-3z" fill="currentColor" stroke="none"/>',
        storage:
          '<rect x="-8" y="-8" width="6.5" height="6.5"/><rect x="1.5" y="-8" width="6.5" height="6.5"/><rect x="-8" y="1.5" width="6.5" height="6.5"/><rect x="1.5" y="1.5" width="6.5" height="6.5"/>',
        welder:
          '<circle r="1.4" fill="currentColor" stroke="none"/><path d="M-6 8 -1 -6M2 -6l5 12M-4 2h9"/>',
        press:
          '<line x1="-8" y1="-6" x2="8" y2="-6"/><line x1="-8" y1="6" x2="8" y2="6"/><line x1="0" y1="-6" x2="0" y2="-2"/><path d="M-3 -2h6l-3 4z"/>',
        qc: '<circle cx="-1.5" cy="-1.5" r="5.5"/><line x1="2.6" y1="2.6" x2="8" y2="8"/><path d="M-4 -1.5l1.7 1.7L1 -3.5"/>',
        server:
          '<rect x="-8" y="-9" width="16" height="4.5" rx="1"/><rect x="-8" y="-2.2" width="16" height="4.5" rx="1"/><rect x="-8" y="4.6" width="16" height="4" rx="1"/><circle cx="-5" cy="-6.7" r="0.6" fill="currentColor" stroke="none"/><circle cx="-5" cy="0" r="0.6" fill="currentColor" stroke="none"/>',
        power:
          '<path d="M2 -9 -4 1h4l-1 8 7 -10h-4z" fill="currentColor" stroke="none"/>',
      };
      function deviceIcon(type) {
        return (
          '<g class="glyph" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
          (ICON_DEFS[type] || ICON_DEFS.cnc) +
          "</g>"
        );
      }
      function traceColor(status) {
        if (status === "crit") return "rgba(255,69,105,0.55)";
        if (status === "warn") return "rgba(255,185,62,0.45)";
        return "rgba(0,225,255,0.3)";
      }

      function buildFloorplan() {
        const tracesHtml = devices
          .map((d, i) => {
            const p = d.p;
            const path =
              "M " +
              HUB.x +
              " " +
              HUB.y +
              " L " +
              HUB.x +
              " " +
              p.y +
              " L " +
              p.x +
              " " +
              p.y;
            return (
              '<path class="trace" d="' +
              path +
              '" style="--i:' +
              i +
              "; --tcolor:" +
              traceColor(d.status) +
              '"></path>'
            );
          })
          .join("");
        document.getElementById("traces").innerHTML = tracesHtml;

        const nodesHtml = devices
          .map((d, i) => {
            const s = STATUS[d.status];
            const p = d.p;
            const refNum = String(i + 1).padStart(2, "0");
            return (
              '<g class="node status-' +
              d.status +
              '" data-id="' +
              d.id +
              '" style="--s-color:' +
              s.hex +
              '" transform="translate(' +
              p.x +
              "," +
              p.y +
              ')">' +
              '<g class="node-anim" style="--i:' +
              i +
              '">' +
              '<text class="ref-tag" y="-32">U' +
              refNum +
              "</text>" +
              '<circle class="halo" r="26"></circle>' +
              '<polygon class="pad" points="0,-26 22,-13 22,13 0,26 -22,13 -22,-13"></polygon>' +
              deviceIcon(d.type) +
              '<circle class="statusdot" r="3.6" cx="19" cy="-19"></circle>' +
              '<text class="node-label" y="42">' +
              d.name +
              "</text>" +
              "</g>" +
              "</g>"
            );
          })
          .join("");
        document.getElementById("nodes").innerHTML = nodesHtml;

        document.querySelectorAll(".node").forEach((el) => {
          el.addEventListener("click", () => selectDevice(el.dataset.id));
        });

        // radar sweep sector, rotating around the hub
        const R = 340,
          half = (15 * Math.PI) / 180;
        const x1 = HUB.x + R * Math.cos(-half),
          y1 = HUB.y + R * Math.sin(-half);
        const x2 = HUB.x + R * Math.cos(half),
          y2 = HUB.y + R * Math.sin(half);
        const sweep = document.getElementById("sweep");
        sweep.setAttribute(
          "d",
          "M" +
            HUB.x +
            "," +
            HUB.y +
            " L" +
            x1 +
            "," +
            y1 +
            " A" +
            R +
            " " +
            R +
            " 0 0 1 " +
            x2 +
            "," +
            y2 +
            " Z",
        );
        sweep.style.transformOrigin = HUB.x + "px " + HUB.y + "px";

        document.getElementById("poolGlow").setAttribute("cx", HUB.x);
        document.getElementById("poolGlow").setAttribute("cy", HUB.y);

        // reference-grid axis labels (blueprint column/row markers)
        const cols = ["A", "B", "C", "D", "E"],
          rows = ["۱", "۲", "۳", "۴", "۵"];
        let axisHtml = "";
        for (let gx = -2; gx <= 2; gx++) {
          const p = proj(gx, -1.55);
          axisHtml +=
            '<text class="axis-label" x="' +
            p.x +
            '" y="18" text-anchor="middle">' +
            cols[gx + 2] +
            "</text>";
        }
        for (let gy = -3; gy <= 1; gy++) {
          const p = proj(-2.55, gy);
          axisHtml +=
            '<text class="axis-label" x="26" y="' +
            (p.y + 3) +
            '" text-anchor="start">' +
            rows[gy + 3] +
            "</text>";
        }
        document.getElementById("axisLabels").innerHTML = axisHtml;

        document
          .getElementById("hubGroup")
          .setAttribute(
            "transform",
            "translate(" + HUB.x + "," + HUB.y + ")",
          );
      }

      /* ================= MOBILE CARD FEED ================= */
      function buildMobileFeed() {
        const groups = [
          { key: "crit", label: "بحرانی — نیازمند اقدام فوری", list: [] },
          { key: "warn", label: "نیاز به بررسی", list: [] },
          { key: "ok", label: "وضعیت سالم", list: [] },
        ];
        devices.forEach((d) =>
          groups.find((g) => g.key === d.status).list.push(d),
        );

        let i = 0;
        const heroHtml = `
  <div class="feed-hero">


  </div>`;

        const sectionsHtml = groups
          .filter((g) => g.list.length)
          .map((g) => {
            const s = STATUS[g.key];
            const cardsHtml = g.list
              .map((d) => {
                const refNum = String(devices.indexOf(d) + 1).padStart(
                  2,
                  "0",
                );
                const alertBadge = d.alerts.length
                  ? '<span class="card-alert">' +
                    fa(d.alerts.length) +
                    "</span>"
                  : "";
                const tempColor =
                  d.temp > 75
                    ? "var(--crit)"
                    : d.temp > 60
                      ? "var(--warn)"
                      : "var(--text)";
                const html = `
      <div class="dcard" data-id="${d.id}" style="--s-color:${s.hex}; --i:${i}">
        ${alertBadge}
        <div class="dcard-top">
          <div class="dcard-icon"><svg viewBox="-14 -14 28 28">${deviceIcon(d.type)}</svg></div>
          <div class="dcard-info">
            <div class="dcard-ref">U${refNum} · ${typeLabel(d.type)}</div>
            <div class="dcard-name">${d.name}</div>
          </div>
          <div class="dcard-badge" style="color:${s.hex}; background:${s.hex}14; border:1px solid ${s.hex}45;">
            <span class="dot"></span>${s.label}
          </div>
        </div>
        <div class="dcard-metrics">
          <div class="dcard-metric"><span class="dm-lbl">دما</span><span class="dm-val" style="color:${tempColor}">${fa(Math.round(d.temp))}°</span></div>
          <div class="dcard-metric"><span class="dm-lbl">سلامت</span><span class="dm-val">${fa(Math.round(d.health))}٪</span></div>
          <div class="dcard-spark">${sparkSvg(d.tempHist, d.temp > 75 ? "#FF4569" : d.temp > 60 ? "#FFB93E" : "#00E1FF")}</div>
        </div>
      </div>`;
                i++;
                return html;
              })
              .join("");
            return (
              '<div class="feed-section">' +
              '<div class="feed-section-head" style="--s-color:' +
              s.hex +
              '">' +
              '<span class="fsh-dot"></span>' +
              g.label +
              '<span class="fsh-count">' +
              fa(g.list.length) +
              "</span>" +
              "</div>" +
              '<div class="feed-cards">' +
              cardsHtml +
              "</div>" +
              "</div>"
            );
          })
          .join("");

        const feed = document.getElementById("mobileFeed");
        feed.innerHTML = heroHtml + sectionsHtml;
        feed.querySelectorAll(".dcard").forEach((el) => {
          el.addEventListener("click", () => selectDevice(el.dataset.id));
        });
      }

      /* ================= BOOT SEQUENCE ================= */
      const bootEl = document.getElementById("boot");
      const bootFill = document.getElementById("bootFill");
      const bootLog = document.getElementById("bootLog");
      const bootMsgs = [
        "در حال اتصال به حسگرهای IoT…",
        "همگام‌سازی نقشه فنی سالن…",
        "دریافت جریان داده زنده…",
        "کالیبراسیون مدل دیجیتال‌توئین…",
        "آماده‌سازی رابط کاربری…",
        "اتصال برقرار شد ✓",
      ];
      let bootStep = 0;
      function tickBoot() {
        bootStep++;
        const pct = Math.min(
          100,
          Math.round((bootStep / bootMsgs.length) * 100),
        );
        bootFill.style.width = pct + "%";
        bootLog.textContent =
          bootMsgs[Math.min(bootStep - 1, bootMsgs.length - 1)];
        if (bootStep < bootMsgs.length) {
          setTimeout(tickBoot, 260 + Math.random() * 260);
        } else {
          setTimeout(() => {
            bootEl.classList.add("hide");
            document.getElementById("floorplanWrap").classList.add("ready");
          }, 380);
        }
      }
      setTimeout(tickBoot, 350);

      /* ================= PANEL ================= */
      let selectedId = null;
      const panel = document.getElementById("panel");
      const panelContent = document.getElementById("panelContent");
      document
        .getElementById("panelClose")
        .addEventListener("click", () => selectDevice(null));

      function fa(n) {
        const num = Number(n);
        if (Number.isInteger(num)) return num.toLocaleString("en-US");
        return num.toLocaleString("en-US", {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        });
      }

      function gaugeSvg(pct, color) {
        const r = 33,
          c = 2 * Math.PI * r;
        const off = c - (Math.max(0, Math.min(100, pct)) / 100) * c;
        return (
          '<svg viewBox="0 0 78 78">' +
          '<circle cx="39" cy="39" r="' +
          r +
          '" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6.5"/>' +
          '<circle cx="39" cy="39" r="' +
          r +
          '" fill="none" stroke="' +
          color +
          '" stroke-width="6.5" stroke-linecap="round" ' +
          'stroke-dasharray="' +
          c +
          '" stroke-dashoffset="' +
          off +
          '" transform="rotate(-90 39 39)" style="transition:stroke-dashoffset .6s ease"/>' +
          "</svg>"
        );
      }

      function sparkSvg(arr, color) {
        const w = 300,
          h = 40,
          pad = 4;
        const min = Math.min(...arr),
          max = Math.max(...arr);
        const range = max - min || 1;
        const pts = arr
          .map((v, i) => {
            const x = pad + (i / (arr.length - 1)) * (w - pad * 2);
            const y = h - pad - ((v - min) / range) * (h - pad * 2);
            return x + "," + y;
          })
          .join(" ");
        const lastX = pad + (w - pad * 2);
        const lastPt = arr[arr.length - 1];
        const lastY = h - pad - ((lastPt - min) / range) * (h - pad * 2);
        return (
          '<svg viewBox="0 0 ' +
          w +
          " " +
          h +
          '" preserveAspectRatio="none">' +
          '<polyline points="' +
          pts +
          '" fill="none" stroke="' +
          color +
          '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="' +
          lastX +
          '" cy="' +
          lastY +
          '" r="3.2" fill="' +
          color +
          '"/>' +
          "</svg>"
        );
      }

      function trendArrow(arr) {
        const d = arr[arr.length - 1] - arr[arr.length - 2];
        if (Math.abs(d) < 0.15)
          return '<span style="color:var(--muted)">◆</span>';
        return d > 0
          ? '<span style="color:var(--crit)">▲</span>'
          : '<span style="color:var(--ok)">▼</span>';
      }

      function verdictText(d) {
        if (d.status === "ok")
          return {
            title: "وضعیت مطلوب",
            body: "دستگاه در محدوده ایمن کار می‌کند و نیاز به اقدام فوری ندارد.",
          };
        if (d.status === "warn")
          return {
            title: "نیاز به بررسی",
            body: "برخی شاخص‌ها از حالت عادی فاصله گرفته‌اند. پیشنهاد می‌شود سرویس‌کار در اولین فرصت بازدید کند.",
          };
        return {
          title: "وضعیت بحرانی",
          body: "دستگاه خارج از محدوده ایمن کار می‌کند. اقدام فوری برای جلوگیری از توقف یا آسیب توصیه می‌شود.",
        };
      }

      function typeLabel(t) {
        const map = {
          cnc: "ماشین‌آلات CNC",
          arm: "رباتیک",
          conveyor: "حمل و نقل",
          compressor: "تأسیسات",
          cooling: "خنک‌سازی",
          generator: "برق اضطراری",
          storage: "انبارداری",
          welder: "جوشکاری",
          press: "شکل‌دهی فلز",
          qc: "کنترل کیفیت",
          server: "زیرساخت شبکه",
          power: "توزیع برق",
        };
        return map[t] || "تجهیزات";
      }

      function renderPanel(d) {
        const s = STATUS[d.status];
        const v = verdictText(d);
        const alertsHtml = d.alerts.length
          ? '<div class="alerts-list">' +
            d.alerts
              .map(
                (a) =>
                  '<div class="alert-item ' +
                  (d.status === "warn" ? "warn" : "") +
                  '">⚠️ <span>' +
                  a +
                  "</span></div>",
              )
              .join("") +
            "</div>"
          : '<div class="no-alerts">✓ بدون هشدار فعال</div>';

        panelContent.innerHTML = `
  <div class="p-topbar" style="background:linear-gradient(90deg, ${s.hex}, transparent)"></div>
  <div class="p-type">${typeLabel(d.type)}</div>
  <div class="p-name">${d.name}</div>
  <div class="p-badge" style="border-color:${s.hex}55; color:${s.hex}; background:${s.hex}14;">
    <span class="dot" style="background:${s.hex}; color:${s.hex};"></span> ${s.label}
  </div>

  <div class="gauges">
    <div class="gauge"><div class="gauge-ring">${gaugeSvg(d.health, s.hex)}<div class="gval">${fa(Math.round(d.health))}%</div></div><div class="glbl">سلامت<br>دستگاه</div></div>
    <div class="gauge"><div class="gauge-ring">${gaugeSvg(Math.min(100, d.temp), d.temp > 75 ? "#FF4569" : d.temp > 60 ? "#FFB93E" : "#00E1FF")}<div class="gval">${fa(Math.round(d.temp))}°</div></div><div class="glbl">دما</div></div>
    <div class="gauge"><div class="gauge-ring">${gaugeSvg(Math.min(100, d.power * 2.2), "#33F0AC")}<div class="gval">${fa(d.power)}</div></div><div class="glbl">مصرف<br>(kW)</div></div>
  </div>

  <div class="spark-box">
    <div class="sk-head"><span>روند دما (۳۰ دقیقه اخیر)</span><span>${trendArrow(d.tempHist)} ${fa(Math.round(d.temp))}°C</span></div>
    ${sparkSvg(d.tempHist, d.temp > 75 ? "#FF4569" : d.temp > 60 ? "#FFB93E" : "#00E1FF")}
  </div>

  <div class="metrics">
    <div class="metric-row"><span class="m-lbl">وضعیت عملیاتی</span><span class="m-val" style="color:${s.hex}">${s.label}</span></div>
    <div class="metric-row"><span class="m-lbl">مصرف برق فعلی</span><span class="m-val mono">${trendArrow(d.powerHist)} ${fa(d.power)} kW</span></div>
    <div class="metric-row"><span class="m-lbl">شاخص سلامت</span><span class="m-val mono">${fa(Math.round(d.health))}%</span></div>
  </div>

  <div class="section-title">شاخص‌های عملکرد</div>
  <div class="metrics">
    <div class="metric-row"><span class="m-lbl">زمان کارکرد بی‌وقفه</span><span class="m-val mono">${fa(d.uptime)}%</span></div>
    <div class="metric-row"><span class="m-lbl">بازده عملکرد</span><span class="m-val mono">${fa(d.efficiency)}%</span></div>
    <div class="metric-row"><span class="m-lbl">لرزش</span><span class="m-val mono" style="color:${d.vibration > 3 ? s.hex : "var(--text)"}">${fa(d.vibration)} mm/s</span></div>
    <div class="metric-row"><span class="m-lbl">کل ساعات کارکرد</span><span class="m-val mono">${fa(d.hours)} h</span></div>
  </div>

  <div class="section-title">سرویس و نگهداری</div>
  <div class="metrics">
    <div class="metric-row"><span class="m-lbl">آخرین سرویس</span><span class="m-val">${d.lastService}</span></div>
    <div class="metric-row"><span class="m-lbl">سرویس بعدی</span><span class="m-val" style="color:${d.nextService === "فوری" ? "var(--crit)" : "var(--text)"}">${d.nextService}</span></div>
  </div>

  <div class="section-title">هشدارهای فعال (${fa(d.alerts.length)})</div>
  ${alertsHtml}

  <div class="verdict">
    <b style="color:${s.hex}">${v.title}</b>
    ${v.body}
  </div>

  <div class="meta-foot">
    <span>ID: ${d.id.toUpperCase()}</span>
    <span>SYNC: LIVE</span>
  </div>
`;
      }

      function selectDevice(id) {
        selectedId = id;
        document.querySelectorAll(".node, .dcard").forEach((el) => {
          el.classList.toggle("selected", el.dataset.id === id);
        });
        if (!id) {
          panel.classList.remove("open");
          return;
        }
        const d = devices.find((x) => x.id === id);
        renderPanel(d);
        panel.classList.add("open");
      }

      /* ================= STATS ================= */
      const ICONS = {
        cube: '<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
        bell: '<path d="M12 3a6 6 0 0 0-6 6v3.4L4.3 15a1 1 0 0 0 .7 1.7h14a1 1 0 0 0 .7-1.7L18 12.4V9a6 6 0 0 0-6-6Z"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0"/>',
        therm:
          '<path d="M12 3a1.6 1.6 0 0 0-1.6 1.6v8.2a3.4 3.4 0 1 0 3.2 0V4.6A1.6 1.6 0 0 0 12 3Z"/><circle cx="12" cy="17" r="1.6" fill="currentColor" stroke="none"/>',
        pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
      };
      function icon(name) {
        return (
          '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
          ICONS[name] +
          "</svg>"
        );
      }

      const statsEl = document.getElementById("stats");
      function computeStats() {
        const total = devices.length;
        const alerts = devices.reduce((s, d) => s + d.alerts.length, 0);
        const avgTemp = devices.reduce((s, d) => s + d.temp, 0) / total;
        const avgHealth = devices.reduce((s, d) => s + d.health, 0) / total;
        return { total, alerts, avgTemp, avgHealth };
      }
      function renderStats() {
        const s = computeStats();
        statsEl.innerHTML = `
  <div class="stat">${icon("cube")}<div class="txt"><span class="val">${fa(s.total)}</span><span class="lbl">دستگاه</span></div></div>
  <div class="stat ${s.alerts > 0 ? "warn" : "ok"}">${icon("bell")}<div class="txt"><span class="val">${fa(s.alerts)}</span><span class="lbl">هشدار</span></div></div>
  <div class="stat">${icon("therm")}<div class="txt"><span class="val">${fa(Math.round(s.avgTemp))}°</span><span class="lbl">دمای میانگین</span></div></div>
  <div class="stat ${s.avgHealth > 85 ? "ok" : s.avgHealth > 60 ? "warn" : "crit"}">${icon("pulse")}<div class="txt"><span class="val">${fa(Math.round(s.avgHealth))}٪</span><span class="lbl">سلامت کلی</span></div></div>
`;
      }

      /* ================= INIT ================= */
      buildFloorplan();
      buildMobileFeed();
      renderStats();

      /* ================= LIVE TELEMETRY SIMULATION ================= */
      setInterval(() => {
        devices.forEach((d) => {
          const jitter = (base, spread) =>
            Math.max(0, base + (Math.random() - 0.5) * spread);
          d.temp = Math.round(jitter(d.temp, d.status === "crit" ? 3 : 1.2));
          d.power = Math.round(jitter(d.power, 1.5) * 10) / 10;
          d.tempHist.push(d.temp);
          d.tempHist.shift();
          d.powerHist.push(d.power);
          d.powerHist.shift();
        });
        renderStats();
        if (selectedId) {
          const d = devices.find((x) => x.id === selectedId);
          if (d) renderPanel(d);
        }
      }, 3200);
    })();
