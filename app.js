import { REFRIGERANTS } from "./data/refrigerants.js?v=20261225i";
import { CosmosEngine } from "./engine3d.js?v=20261225i";
import { soundEngine } from "./audio.js?v=20261225i";
import { generateBrandPoster } from "./poster.js?v=20261225i";

// --- Bilingual Dictionary ---
const I18N = {
  zh: {
    company: "浙江埃美泽新材料有限公司",
    subtitle: "267 制冷剂星穹图谱 · AMZ COSMOS",
    filterAll: "全部 267",
    filterFeatured: "明星主推",
    filterHfo: "第四代 HFO",
    filterLowGwp: "超低 GWP <150",
    filterA1: "A1 安全不燃",
    filterNatural: "自然工质",
    hint: "任意方向 360° 拖拽控向 · 右下角切换旋转方向与速度 · 点击探索物性 ✨",
    rotTitle: "360° 立体控向",
    rotShort: "控向",
    spdSlow: "极慢",
    spdGentle: "舒缓",
    spdCruise: "巡航",
    brightTitle: "画面亮度调节",
    brightLow: "低 · 护眼",
    brightMed: "中 · 默认",
    brightHigh: "高 · 炫彩",
    musicOn: "星际乐",
    musicOff: "音乐",
    legHfo: "第四代 HFO / 低碳",
    legNat: "自然 / 无机工质",
    legHfc: "HFC / 主流混配",
    legHigh: "高GWP / 深冷特种",
    legLeg: "历史 HCFC / CFC",
    modeSphere: "分子星穹",
    modeHelix: "双螺旋链",
    modeTree: "冰晶星塔",
    modeGalaxy: "GWP 星河",
    btnRandom: "随机探索",
    btnStar: "点亮核心",
    lblFormula: "化学分子式 / 组分配比",
    lblBp: "标准沸点",
    lblCt: "临界温度",
    lblCp: "临界压力",
    lblSafety: "ASHRAE 安全",
    lblApps: "典型应用场景",
    lblInsight: "探索发现 · 氟科小记",
    lblPrecautions: "施工与安全注意事项",
    lblVac: "抽真空",
    lblChg: "充注方式",
    lblOil: "冷冻机油",
    lblTips: "安全禁忌",
    lblAlts: "替代演进 / 关联探索（点击飞跃定位）",
    btnAddCompare: "+ 加入参数对比",
    btnNextRandom: "探索下一个 ✦",
    cmpTitle: "双型号物性 PK 对比",
    cmpSub: "可自由选择任意两个型号进行物性、GWP 降幅及施工规范对比",
    cmpSlotA: "型号 A（自由选择）",
    cmpSlotB: "型号 B（自由选择）",
    gtCosmos: "科技名片",
    gtNewYear: "新年献礼",
    gtChristmas: "圣诞暖冬",
    lblLucky: "今日专属星辰型号",
    lblExplored: "已点亮星辰",
    btnPoster: "✨ 生成并保存专属高清海报 (PNG)",
    searchPlaceholder: "搜索型号(R454B)、分子式、热泵/液冷/半导体...",
    btnInquiryTop: "询价联系 · 方经理",
    detailInqTitle: "💬 有采购 / 询价需求？联系公司方经理",
    detailInqBtn: "去询价 →",
    cntBadge: "浙江埃美泽新材料有限公司 · 业务询价",
    cntTitle: "有需要询价，欢迎随时联系",
    cntPhoneLbl: "公司询价专线 · 联系人",
    cntCall: "📞 拨打",
    cntCopy: "复制号码",
    cntQrTip: "扫描或长按识别二维码，添加方经理微信好友直接询价",
  },
  en: {
    company: "Zhejiang AMZ New Materials Co., Ltd.",
    subtitle: "267 REFRIGERANT COSMOS · ASHRAE 34",
    filterAll: "All 267",
    filterFeatured: "Flagship",
    filterHfo: "4th-Gen HFO",
    filterLowGwp: "GWP < 150",
    filterA1: "A1 Safe",
    filterNatural: "Natural",
    hint: "Drag any 360° direction · Steer spin axis & slow speed · Tap any molecule ✨",
    rotTitle: "360° Orbit",
    rotShort: "360°",
    spdSlow: "Slow",
    spdGentle: "Calm",
    spdCruise: "Cruise",
    brightTitle: "Scene Brightness",
    brightLow: "Low",
    brightMed: "Medium",
    brightHigh: "High",
    musicOn: "Space",
    musicOff: "Music",
    legHfo: "4th-Gen HFO / Eco",
    legNat: "Natural / Inorganic",
    legHfc: "HFC / Blends",
    legHigh: "High-GWP / Cryo",
    legLeg: "Legacy HCFC / CFC",
    modeSphere: "Cosmos",
    modeHelix: "DNA Helix",
    modeTree: "Cryo Spire",
    modeGalaxy: "GWP Galaxy",
    btnRandom: "Discover",
    btnStar: "Ignite Star",
    lblFormula: "Chemical Formula / Blend Ratio",
    lblBp: "Boiling Point",
    lblCt: "Critical Temp",
    lblCp: "Critical Pressure",
    lblSafety: "ASHRAE Safety",
    lblApps: "Key Applications",
    lblInsight: "Discovery Note",
    lblPrecautions: "Handling & Field Precautions",
    lblVac: "Vacuum",
    lblChg: "Charging",
    lblOil: "Lubricant",
    lblTips: "Safety Tips",
    lblAlts: "Eco Evolution / Related (Tap to fly)",
    btnAddCompare: "+ Add to Compare",
    btnNextRandom: "Explore Next ✦",
    cmpTitle: "Refrigerant Spec Comparison",
    cmpSub: "Pick any 2 refrigerants to compare GWP cut, properties & vacuum/safety rules",
    cmpSlotA: "Model A (Custom Pick)",
    cmpSlotB: "Model B (Custom Pick)",
    gtCosmos: "Tech Card",
    gtNewYear: "New Year",
    gtChristmas: "Winter Glow",
    lblLucky: "Featured Star Molecule",
    lblExplored: "Stars Lit",
    btnPoster: "✨ Generate & Save HD Poster (PNG)",
    searchPlaceholder: "Search R454B, formula, heat pump, immersion...",
    btnInquiryTop: "Inquiry · Mgr. Fang",
    detailInqTitle: "💬 Need a Quote? Contact Manager Fang",
    detailInqBtn: "Inquire →",
    cntBadge: "Zhejiang AMZ New Materials · Sales Inquiry",
    cntTitle: "Contact Us for Pricing & Samples",
    cntPhoneLbl: "Direct Hotline · Contact",
    cntCall: "📞 Call",
    cntCopy: "Copy",
    cntQrTip: "Scan WeChat QR code to add Manager Fang for fast quotes",
  },
};

const GREETING_COPY = {
  cosmos: {
    zh: {
      heading: "氟启清凉 · 智绘未来",
      message: "以 267 颗制冷分子星辰，致敬每一位守护世界清凉与低碳未来的同行者。<br/>立足中国氟硅之都·浙江衢州，浙江埃美泽新材料有限公司与您共赴绿色新纪元。",
    },
    en: {
      heading: "Cooling the World · Shaping Tomorrow",
      message: "267 refrigerant stars honoring every innovator who keeps the planet cool and sustainable.<br/>From Quzhou—China's Fluorosilicone Capital—Zhejiang AMZ New Materials lights the green future.",
    },
  },
  newyear: {
    zh: {
      heading: "2027 新年献礼 · 绿动未来",
      message: "267 个型号点亮分子星穹，新的一年愿您事业如第四代环保工质般轻盈向前、宏图大展！<br/>浙江埃美泽新材料有限公司祝您新年顺遂、万事兴隆！",
    },
    en: {
      heading: "Happy New Year 2027 · Green Horizons",
      message: "267 glowing molecules lighting up the sky for 2027! Wishing you bold innovation and sustainable growth.<br/>Warmest New Year wishes from Zhejiang AMZ New Materials Co., Ltd.",
    },
  },
  christmas: {
    zh: {
      heading: "冰晶星塔 · 圣诞暖冬",
      message: "我们用 267 个制冷剂型号，点亮了一座可旋转的冰晶星塔。<br/>愿每一位为世界带来清凉的人，都能在这个冬日收获满怀温暖！",
    },
    en: {
      heading: "Cryo-Crystal Spire · Warmth in Cool",
      message: "267 refrigerants lighting up a living 3D crystal spire.<br/>To everyone who keeps the world cool, we wish you a season filled with warmth!",
    },
  },
};

// --- Application State ---
const STORAGE_KEY = "amz_cosmos_explored_v1";
const state = {
  lang: "zh",
  mode: "sphere",
  filter: "all",
  greetingTheme: "cosmos",
  currentItem: null,
  luckyItem: null,
  compareList: [
    REFRIGERANTS.find((r) => r.code === "R410A"),
    REFRIGERANTS.find((r) => r.code === "R454B"),
  ].filter(Boolean),
  explored: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")),
};

// Pick an inspiring featured hero as Lucky Refrigerant
const heroPool = REFRIGERANTS.filter((r) => r.featured && r.gwp < 700);
state.luckyItem = heroPool[Math.floor(Math.random() * heroPool.length)] || REFRIGERANTS[0];

// --- Init 3D Engine ---
const bootSplash = document.getElementById("bootSplash");
function dismissSplash() {
  if (bootSplash && !bootSplash.classList.contains("fade-out")) {
    bootSplash.classList.add("fade-out");
    setTimeout(() => bootSplash.remove(), 420);
  }
}
setTimeout(dismissSplash, 3500);

const canvas = document.getElementById("cosmosCanvas");
const engine = new CosmosEngine(canvas, REFRIGERANTS, {
  onSelectItem: (item) => openDetail(item),
  onIgniteStar: () => openStarModal(),
  onDirectionChange: (info) => updateRotPadUI(info),
  onReady: () => dismissSplash(),
});
engine.setExplored(state.explored);

function updateRotPadUI({ dirKey, paused, labelZh, labelEn }) {
  const badge = document.getElementById("rotDirLabel");
  if (badge) badge.textContent = state.lang === "en" ? labelEn : labelZh;
  const pauseBtn = document.getElementById("btnRotPause");
  if (pauseBtn) {
    pauseBtn.textContent = paused ? "▶" : "⏸";
    pauseBtn.classList.toggle("paused", paused);
  }
  document.querySelectorAll(".rot-btn[data-dir]").forEach((b) => {
    b.classList.toggle("active", !paused && b.dataset.dir === dirKey);
  });
}

// --- Helper UI functions ---
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
}

function updateProgressUI() {
  const txt = `${state.explored.size} / ${REFRIGERANTS.length}`;
  document.getElementById("progressText").textContent = txt;
  document.getElementById("starProgress").textContent = txt;
}

function updateCompareBadge() {
  const badge = document.getElementById("compareBadge");
  if (state.compareList.length > 0) {
    badge.textContent = state.compareList.length;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function markExplored(item) {
  if (!state.explored.has(item.id)) {
    state.explored.add(item.id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.explored]));
    engine.setExplored(state.explored);
    updateProgressUI();
  }
}

function applyI18n() {
  const dict = I18N[state.lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  document.getElementById("searchInput").placeholder = dict.searchPlaceholder;
  document.getElementById("btnLang").textContent = state.lang === "zh" ? "EN" : "中文";
  if (typeof brightnessText !== "undefined" && brightnessText) {
    brightnessText.textContent = getBrightnessBadge(currentBrightness);
  }
  if (typeof syncMusicUI === "function") syncMusicUI();
  if (state.currentItem && !document.getElementById("detailModal").classList.contains("hidden")) {
    renderDetailContent(state.currentItem);
  }
  renderStarModalCopy();
}

// --- Detail Dossier Drawer ---
function openDetail(item) {
  state.currentItem = item;
  markExplored(item);
  soundEngine.playSelect(item.bp);
  renderDetailContent(item);
  const modal = document.getElementById("detailModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function renderDetailContent(item) {
  const isEn = state.lang === "en";
  document.getElementById("detailCode").textContent = item.code;
  document.getElementById("detailName").textContent = isEn ? item.nameEn : `${item.nameCn} · ${item.nameEn}`;
  document.getElementById("detailFormula").textContent = item.formula;
  document.getElementById("detailBp").textContent = `${item.bp} °C`;
  document.getElementById("detailCt").textContent = `${item.ct} °C`;
  document.getElementById("detailCp").textContent = `${item.cp} MPa`;
  document.getElementById("detailSafety").textContent = item.safety;

  // Badges
  const genLabel = isEn ? `Gen ${item.gen}` : `第 ${item.gen} 代`;
  const safeClass = item.safety.startsWith("A1")
    ? "tag-safe-a1"
    : item.safety.startsWith("A2")
    ? "tag-safe-a2l"
    : item.safety.startsWith("A3")
    ? "tag-safe-a3"
    : "tag-safe-b";
  document.getElementById("detailBadges").innerHTML = `
    <span class="tag-pill tag-gen">${genLabel}</span>
    <span class="tag-pill tag-cat">${item.category}</span>
    <span class="tag-pill ${safeClass}">ASHRAE ${item.safety}</span>
  `;

  // GWP visual bar (logarithmic scale 0..15000)
  const gwpEl = document.getElementById("detailGwp");
  const gwpBar = document.getElementById("detailGwpBar");
  const gwpNote = document.getElementById("detailGwpNote");
  gwpEl.textContent = item.gwp;
  const pct = Math.max(4, Math.min(100, (Math.log10(item.gwp + 1) / Math.log10(15000)) * 100));
  gwpBar.style.width = `${pct}%`;

  if (item.gwp < 150) {
    gwpBar.style.background = "linear-gradient(90deg, #22f5d6, #34d399)";
    gwpEl.style.color = "#22f5d6";
    gwpNote.textContent = isEn ? "Ultra-Low GWP (<150) · Future-Ready" : "超低 GWP (<150) · 欧盟新规长期合规";
  } else if (item.gwp < 1500) {
    gwpBar.style.background = "linear-gradient(90deg, #38bdf8, #818cf8)";
    gwpEl.style.color = "#7dd3fc";
    gwpNote.textContent = isEn ? "Moderate GWP · Mainstream Transition" : "中低 GWP · 行业主流环保升级方案";
  } else {
    gwpBar.style.background = "linear-gradient(90deg, #fbbf24, #fb7185)";
    gwpEl.style.color = "#fbbf24";
    gwpNote.textContent = isEn ? "High GWP · Transitioning to HFO / Natural" : "较高 GWP · 建议关注第四代低碳替代";
  }

  // ODP
  const odpEl = document.getElementById("detailOdp");
  const odpTag = document.getElementById("detailOdpTag");
  odpEl.textContent = Number(item.odp).toFixed(item.odp > 0 && item.odp < 0.01 ? 4 : 3);
  if (item.odp === 0) {
    odpEl.style.color = "#34d399";
    odpTag.style.color = "#6ee7b7";
    odpTag.textContent = isEn ? "Zero Ozone Depletion" : "零臭氧消耗";
  } else {
    odpEl.style.color = "#fb7185";
    odpTag.style.color = "#fda4af";
    odpTag.textContent = isEn ? "Ozone-Depleting (Controlled)" : "含氯/溴受控物质";
  }

  // Applications
  const apps = isEn ? item.appsEn : item.appsCn;
  document.getElementById("detailApps").innerHTML = apps
    .map((a) => `<span class="app-chip">${a}</span>`)
    .join("");

  // Insight
  document.getElementById("detailInsight").textContent = isEn ? item.insightEn : item.insightCn;

  // Engineering Precautions (Vacuum / Charging / Oil / Safety Tips)
  const prec = item.precautions || {};
  document.getElementById("detailVacuum").textContent = (isEn ? prec.vacuumEn : prec.vacuumCn) || "-";
  document.getElementById("detailCharging").textContent = (isEn ? prec.chargingEn : prec.chargingCn) || "-";
  document.getElementById("detailOil").textContent = (isEn ? prec.oilEn : prec.oilCn) || "-";
  document.getElementById("detailTips").textContent = (isEn ? prec.tipsEn : prec.tipsCn) || "-";

  // Alternatives
  const altWrap = document.getElementById("detailAltsWrap");
  const altContainer = document.getElementById("detailAlts");
  if (item.alts && item.alts.length) {
    altWrap.classList.remove("hidden");
    altContainer.innerHTML = item.alts
      .map((code) => `<button class="alt-chip" data-fly="${code}">✈ ${code}</button>`)
      .join("");
    altContainer.querySelectorAll("[data-fly]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = REFRIGERANTS.find((r) => r.code === btn.dataset.fly);
        if (target) {
          engine.focusOn(target);
          openDetail(target);
        }
      });
    });
  } else {
    altWrap.classList.add("hidden");
  }
}

// --- Search Modal ---
function openSearch() {
  const modal = document.getElementById("searchModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  const input = document.getElementById("searchInput");
  input.value = "";
  renderSearchResults("");
  setTimeout(() => input.focus(), 60);
}

function renderSearchResults(q) {
  const kw = q.trim().toLowerCase();
  const scoreMatch = (r) => {
    const c = r.code.toLowerCase();
    if (c === kw) return 0;
    if (c.startsWith(kw)) return 1;
    if (c.includes(kw)) return 2;
    return 3;
  };
  const list = kw
    ? REFRIGERANTS.filter(
        (r) =>
          r.code.toLowerCase().includes(kw) ||
          r.nameCn.toLowerCase().includes(kw) ||
          r.nameEn.toLowerCase().includes(kw) ||
          r.formula.toLowerCase().includes(kw) ||
          r.category.toLowerCase().includes(kw) ||
          r.appsCn.some((a) => a.toLowerCase().includes(kw)) ||
          r.appsEn.some((a) => a.toLowerCase().includes(kw))
      ).sort((a, b) => scoreMatch(a) - scoreMatch(b) || Number(b.featured) - Number(a.featured))
    : [...REFRIGERANTS].sort((a, b) => Number(b.featured) - Number(a.featured));

  const isEn = state.lang === "en";
  document.getElementById("searchCount").textContent = isEn
    ? `${list.length} matching models (showing top 60)`
    : `匹配 ${list.length} 个制冷剂型号${list.length > 60 ? "（显示前 60 项）" : ""}`;

  const container = document.getElementById("searchResults");
  container.innerHTML = list
    .slice(0, 60)
    .map(
      (r) => `
      <div class="search-row" data-id="${r.id}">
        <div>
          <div class="sr-code">${r.code} ${r.featured ? "★" : ""}</div>
          <div class="sr-sub">${isEn ? r.nameEn : r.nameCn} · ${r.category}</div>
        </div>
        <div class="sr-metrics">
          <div style="color:${r.gwp < 150 ? "#22f5d6" : r.gwp < 1500 ? "#7dd3fc" : "#fbbf24"}">GWP ${r.gwp}</div>
          <div style="color:#94a3b8">${r.safety} · ${r.bp}°C</div>
        </div>
      </div>`
    )
    .join("");

  container.querySelectorAll(".search-row").forEach((row) => {
    row.addEventListener("click", () => {
      const item = REFRIGERANTS.find((x) => x.id === Number(row.dataset.id));
      if (item) {
        closeModal("searchModal");
        engine.focusOn(item);
        openDetail(item);
      }
    });
  });
}

// --- Comparator Modal (Custom 2-Model Picker + Side-by-Side PK) ---
const SORTED_FOR_PICKER = [...REFRIGERANTS].sort(
  (a, b) => Number(b.featured) - Number(a.featured) || a.code.localeCompare(b.code)
);

function populateCompareSelect(selectId, filterText, selectedCode) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const kw = (filterText || "").trim().toLowerCase();
  const list = kw
    ? SORTED_FOR_PICKER.filter(
        (r) =>
          r.code.toLowerCase().includes(kw) ||
          r.nameCn.toLowerCase().includes(kw) ||
          r.nameEn.toLowerCase().includes(kw)
      )
    : SORTED_FOR_PICKER;
  const isEn = state.lang === "en";
  sel.innerHTML = list
    .map(
      (r) =>
        `<option value="${r.code}" ${r.code === selectedCode ? "selected" : ""}>${r.code}${r.featured ? " ★" : ""} — ${
          isEn ? r.nameEn : r.nameCn
        }</option>`
    )
    .join("");
  if (list.length && !list.some((r) => r.code === selectedCode)) {
    sel.value = list[0].code;
    return list[0];
  }
  return list.find((r) => r.code === selectedCode) || null;
}

function syncComparePickers() {
  const [a, b] = state.compareList;
  const fa = document.getElementById("cmpFilterA");
  const fb = document.getElementById("cmpFilterB");
  populateCompareSelect("cmpSelectA", fa ? fa.value : "", a ? a.code : "R410A");
  populateCompareSelect("cmpSelectB", fb ? fb.value : "", b ? b.code : "R454B");
}

function openCompare() {
  const fa = document.getElementById("cmpFilterA");
  const fb = document.getElementById("cmpFilterB");
  if (fa) fa.value = "";
  if (fb) fb.value = "";
  syncComparePickers();
  renderCompare();
  const modal = document.getElementById("compareModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function addToCompare(item) {
  const exists = state.compareList.some((x) => x.id === item.id);
  if (!exists) {
    if (state.compareList.length >= 2) state.compareList.shift();
    state.compareList.push(item);
  }
  updateCompareBadge();
  showToast(
    state.lang === "en"
      ? `${item.code} added to comparator (${state.compareList.length}/2)`
      : `已将 ${item.code} 加入对比槽 (${state.compareList.length}/2)`
  );
  if (state.compareList.length === 2) {
    closeModal("detailModal");
    openCompare();
  }
}

function renderCompare() {
  const el = document.getElementById("compareContent");
  const isEn = state.lang === "en";
  if (state.compareList.length < 2) {
    el.innerHTML = `<p style="color:#94a3b8;text-align:center;padding:24px 0;">${
      isEn ? "Select 2 refrigerants above to compare." : "请在上方自由选择任意两个型号进行对比。"
    }</p>`;
    return;
  }
  const [a, b] = state.compareList;
  const gwpDelta = a.gwp > 0 ? (((b.gwp - a.gwp) / a.gwp) * 100).toFixed(1) : "0.0";
  const bpDiff = (b.bp - a.bp).toFixed(1);
  const greener = b.gwp < a.gwp ? b : a;
  const pa = a.precautions || {};
  const pb = b.precautions || {};

  const summary = isEn
    ? `<strong>${b.code}</strong> vs <strong>${a.code}</strong>: GWP change <strong>${gwpDelta}%</strong>, Boiling Point delta <strong>${bpDiff}°C</strong>. Eco winner: <strong>${greener.code}</strong>.`
    : `对比结论：<strong>${b.code}</strong> 相比 <strong>${a.code}</strong>，GWP 变化 <strong style="color:${
        Number(gwpDelta) <= 0 ? "#22f5d6" : "#fbbf24"
      }">${gwpDelta}%</strong>，标准沸点差 <strong>${bpDiff}°C</strong>。综合环保更优：<strong style="color:#22f5d6">${greener.code}</strong>。`;

  el.innerHTML = `
    <div class="cmp-summary-banner">${summary}</div>
    <table class="cmp-table">
      <thead>
        <tr>
          <th>${isEn ? "Metric" : "参数项"}</th>
          <th><span class="cmp-head-code">${a.code}</span><div style="font-size:11px;color:#94a3b8;font-weight:400">${isEn ? a.nameEn : a.nameCn}</div></th>
          <th><span class="cmp-head-code">${b.code}</span><div style="font-size:11px;color:#94a3b8;font-weight:400">${isEn ? b.nameEn : b.nameCn}</div></th>
        </tr>
      </thead>
      <tbody>
        <tr><td>${isEn ? "Category" : "类别/代际"}</td><td>${a.category} (G${a.gen})</td><td>${b.category} (G${b.gen})</td></tr>
        <tr><td>GWP (100yr)</td><td style="font-family:var(--font-mono);font-weight:700">${a.gwp}</td><td style="font-family:var(--font-mono);font-weight:700;color:${b.gwp <= a.gwp ? "#22f5d6" : "#fbbf24"}">${b.gwp}</td></tr>
        <tr><td>ODP</td><td style="font-family:var(--font-mono)">${a.odp}</td><td style="font-family:var(--font-mono)">${b.odp}</td></tr>
        <tr><td>ASHRAE</td><td><strong>${a.safety}</strong></td><td><strong>${b.safety}</strong></td></tr>
        <tr><td>${isEn ? "Boiling Pt" : "标准沸点"}</td><td style="font-family:var(--font-mono)">${a.bp} °C</td><td style="font-family:var(--font-mono)">${b.bp} °C</td></tr>
        <tr><td>${isEn ? "Critical T/P" : "临界温/压"}</td><td style="font-family:var(--font-mono)">${a.ct}°C / ${a.cp}MPa</td><td style="font-family:var(--font-mono)">${b.ct}°C / ${b.cp}MPa</td></tr>
        <tr><td>${isEn ? "Formula" : "分子式/配比"}</td><td style="font-size:11px;font-family:var(--font-mono)">${a.formula}</td><td style="font-size:11px;font-family:var(--font-mono)">${b.formula}</td></tr>
        <tr><td>${isEn ? "Vacuum" : "抽真空建议"}</td><td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pa.vacuumEn : pa.vacuumCn) || "-"}</td><td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pb.vacuumEn : pb.vacuumCn) || "-"}</td></tr>
        <tr><td>${isEn ? "Charging" : "充注方式"}</td><td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pa.chargingEn : pa.chargingCn) || "-"}</td><td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pb.chargingEn : pb.chargingCn) || "-"}</td></tr>
        <tr><td>${isEn ? "Lubricant" : "冷冻机油"}</td><td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pa.oilEn : pa.oilCn) || "-"}</td><td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pb.oilEn : pb.oilCn) || "-"}</td></tr>
      </tbody>
    </table>
  `;
}

// --- Apex Star Greeting & Poster Modal ---
function openStarModal() {
  soundEngine.playSupernova();
  // Refresh lucky molecule
  state.luckyItem = heroPool[Math.floor(Math.random() * heroPool.length)] || REFRIGERANTS[0];
  renderStarModalCopy();
  const modal = document.getElementById("starModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function renderStarModalCopy() {
  const c = GREETING_COPY[state.greetingTheme][state.lang];
  document.getElementById("starHeading").textContent = c.heading;
  document.getElementById("starMessage").innerHTML = c.message;
  if (state.luckyItem) {
    document.getElementById("luckyCode").textContent = state.luckyItem.code;
    document.getElementById("luckyDesc").textContent =
      state.lang === "en"
        ? `${state.luckyItem.nameEn} · GWP ${state.luckyItem.gwp}`
        : `${state.luckyItem.nameCn} · GWP ${state.luckyItem.gwp}`;
  }
  updateProgressUI();
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("hidden");
    el.setAttribute("aria-hidden", "true");
  }
}

// --- Event Wiring ---
document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.dataset.close));
});

// 4 3D Mode Switchers
document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    state.mode = btn.dataset.mode;
    engine.setMode(state.mode);
    soundEngine.playMorph();
  });
});

// Filter Chips
const FILTER_FNS = {
  all: () => true,
  featured: (r) => r.featured,
  hfo: (r) => r.category === "HFO",
  lowgwp: (r) => r.gwp < 150,
  a1: (r) => r.safety === "A1",
  natural: (r) => r.category === "HC" || r.category === "无机/自然工质",
};

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const key = chip.dataset.filter;
    state.filter = key;
    const fn = FILTER_FNS[key] || FILTER_FNS.all;
    engine.setFilter(fn);
    const count = REFRIGERANTS.filter(fn).length;
    soundEngine.playChime(587.33, 0.1);
    showToast(state.lang === "en" ? `Highlighted ${count} refrigerants` : `已高亮显示 ${count} 个符合条件的型号`);
  });
});

// Top & Bottom Action Buttons
document.getElementById("btnSearch").addEventListener("click", openSearch);
document.getElementById("searchInput").addEventListener("input", (e) => renderSearchResults(e.target.value));
document.getElementById("btnCompare").addEventListener("click", openCompare);
document.getElementById("btnProgress").addEventListener("click", () => {
  showToast(
    state.lang === "en"
      ? `Explored ${state.explored.size} of 267 refrigerants!`
      : `您已点亮 ${state.explored.size} / 267 颗制冷剂星辰，继续探索吧 ✨`
  );
});

const btnSound = document.getElementById("btnSound");
const musicText = document.getElementById("musicText");

function syncMusicUI() {
  const playing = soundEngine.bgmPlaying;
  if (btnSound) btnSound.classList.toggle("playing", playing);
  if (musicText) {
    const dict = I18N[state.lang];
    musicText.textContent = playing ? dict.musicOn : dict.musicOff;
  }
}
soundEngine.onStateChange = () => syncMusicUI();

btnSound.addEventListener("click", (e) => {
  e.stopPropagation();
  const playing = soundEngine.toggleBgm();
  syncMusicUI();
  showToast(
    playing
      ? state.lang === "en"
        ? "🎵 Star-Voyage Space Symphony On"
        : "🎵 已开启《星际远航》星际风格交响配乐"
      : state.lang === "en"
        ? "Music Paused"
        : "已暂停背景音乐"
  );
});

// Auto-start Star-Voyage Space Symphony seamlessly on the user's first tap/drag/key (browser autoplay compliant!)
let autoMusicTriggered = false;
function tryAutoStartMusic(e) {
  if (autoMusicTriggered) return;
  if (btnSound && e.target && btnSound.contains(e.target)) {
    autoMusicTriggered = true;
    return;
  }
  autoMusicTriggered = true;
  if (soundEngine.unlockAndAutoStart()) {
    syncMusicUI();
    showToast(
      state.lang === "en"
        ? "🎵 Star-Voyage Space Symphony Playing"
        : "🎵 《星际远航》星际风格配乐已自动开启（点右上角可暂停）"
    );
  }
  window.removeEventListener("pointerdown", tryAutoStartMusic, true);
  window.removeEventListener("keydown", tryAutoStartMusic, true);
}
window.addEventListener("pointerdown", tryAutoStartMusic, true);
window.addEventListener("touchend", tryAutoStartMusic, true);
window.addEventListener("keydown", tryAutoStartMusic, true);
window.addEventListener("touchend", () => {
  if (soundEngine.bgmPlaying && soundEngine.ctx && soundEngine.ctx.state === "suspended") {
    soundEngine.ctx.resume().catch(() => {});
  }
}, { passive: true });

document.getElementById("btnLang").addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyI18n();
});

const exploreRandom = () => {
  const fn = FILTER_FNS[state.filter] || FILTER_FNS.all;
  const pool = REFRIGERANTS.filter(fn);
  const unvisited = pool.filter((x) => !state.explored.has(x.id));
  const pickFrom = unvisited.length ? unvisited : pool;
  const item = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  if (item) {
    engine.focusOn(item);
    openDetail(item);
  }
};

document.getElementById("btnRandom").addEventListener("click", exploreRandom);
document.getElementById("btnNextRandom").addEventListener("click", exploreRandom);
document.getElementById("btnAddCompare").addEventListener("click", () => {
  if (state.currentItem) addToCompare(state.currentItem);
});

document.getElementById("btnIgniteStar").addEventListener("click", () => {
  engine.igniteSupernova();
  openStarModal();
});

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const [c1, c2] = chip.dataset.pair.split(",");
    const r1 = REFRIGERANTS.find((r) => r.code === c1);
    const r2 = REFRIGERANTS.find((r) => r.code === c2);
    if (r1 && r2) {
      state.compareList = [r1, r2];
      document.getElementById("cmpFilterA").value = "";
      document.getElementById("cmpFilterB").value = "";
      syncComparePickers();
      updateCompareBadge();
      renderCompare();
    }
  });
});

// Custom 2-Model Comparator Dropdowns, Search Filters & Swap Button
document.getElementById("cmpSelectA").addEventListener("change", (e) => {
  const found = REFRIGERANTS.find((r) => r.code === e.target.value);
  if (found) {
    state.compareList[0] = found;
    renderCompare();
  }
});
document.getElementById("cmpSelectB").addEventListener("change", (e) => {
  const found = REFRIGERANTS.find((r) => r.code === e.target.value);
  if (found) {
    state.compareList[1] = found;
    renderCompare();
  }
});
document.getElementById("cmpFilterA").addEventListener("input", (e) => {
  const picked = populateCompareSelect("cmpSelectA", e.target.value, state.compareList[0]?.code);
  if (picked) {
    state.compareList[0] = picked;
    renderCompare();
  }
});
document.getElementById("cmpFilterB").addEventListener("input", (e) => {
  const picked = populateCompareSelect("cmpSelectB", e.target.value, state.compareList[1]?.code);
  if (picked) {
    state.compareList[1] = picked;
    renderCompare();
  }
});
document.getElementById("btnSwapCompare").addEventListener("click", () => {
  if (state.compareList.length === 2) {
    state.compareList = [state.compareList[1], state.compareList[0]];
    const fa = document.getElementById("cmpFilterA");
    const fb = document.getElementById("cmpFilterB");
    if (fa && fb) {
      const tmp = fa.value;
      fa.value = fb.value;
      fb.value = tmp;
    }
    syncComparePickers();
    renderCompare();
    soundEngine.playChime(587.33, 0.07);
  }
});

document.querySelectorAll(".theme-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".theme-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.greetingTheme = pill.dataset.gtheme;
    renderStarModalCopy();
  });
});

// --- Inquiry / Contact Modal ---
function openContactModal(modelCode = null) {
  const tag = document.getElementById("contactModelTag");
  if (tag) {
    if (modelCode) {
      tag.textContent =
        state.lang === "en" ? `Inquiring Model: ${modelCode}` : `当前询价型号：${modelCode}`;
      tag.classList.remove("hidden");
    } else {
      tag.classList.add("hidden");
    }
  }
  const modal = document.getElementById("contactModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  soundEngine.playChime(659.25, 0.08);
}

document.getElementById("btnContact").addEventListener("click", () => openContactModal(null));
document.getElementById("btnDetailInquiry").addEventListener("click", () => {
  const code = state.currentItem ? state.currentItem.code : null;
  openContactModal(code);
});
document.getElementById("btnCopyPhone").addEventListener("click", () => {
  const phone = "18767061234";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(phone).catch(() => {});
  }
  showToast(state.lang === "en" ? "Copied: 18767061234 (Manager Fang)" : "已复制电话：18767061234（方经理）");
});

document.getElementById("btnDownloadPoster").addEventListener("click", async () => {
  const dataUrl = await generateBrandPoster({
    theme: state.greetingTheme,
    lang: state.lang,
    luckyItem: state.luckyItem,
    exploredCount: state.explored.size,
    totalCount: REFRIGERANTS.length,
    mode: state.mode,
    refrigerants: REFRIGERANTS,
    qrSrc: "./assets/wechat-qr.jpg",
  });
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = `浙江埃美泽新材料-267制冷剂星穹-${state.greetingTheme}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast(state.lang === "en" ? "HD Poster saved!" : "含方经理二维码的专属高清海报已生成并下载 ✨");
});

// Mobile Collapsible 360° Rotation Pad Toggle
const btnRotToggle = document.getElementById("btnRotToggle");
const rotPadEl = document.getElementById("rotPad");
if (btnRotToggle && rotPadEl) {
  btnRotToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = rotPadEl.classList.toggle("mobile-open");
    btnRotToggle.classList.toggle("open", isOpen);
    soundEngine.playChime(isOpen ? 587.33 : 440, 0.06);
  });
  rotPadEl.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => {
    rotPadEl.classList.remove("mobile-open");
    btnRotToggle.classList.remove("open");
  });
}

// 3D Directional Rotation Control Pad Wiring
document.querySelectorAll(".rot-btn[data-dir]").forEach((btn) => {
  btn.addEventListener("click", () => {
    engine.setSpinDirection(btn.dataset.dir);
    soundEngine.playChime(523.25, 0.08);
  });
});

document.getElementById("btnRotPause").addEventListener("click", () => {
  const running = engine.toggleAutoRotate();
  soundEngine.playChime(running ? 659.25 : 392.0, 0.08);
});

document.querySelectorAll(".spd-btn[data-spd]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".spd-btn[data-spd]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    engine.setSpinSpeed(Number(btn.dataset.spd));
    soundEngine.playChime(587.33, 0.07);
  });
});

document.getElementById("btnRotReset").addEventListener("click", () => {
  engine.resetView();
  soundEngine.playChime(783.99, 0.08);
  showToast(state.lang === "en" ? "View recentered" : "已重置 3D 居中视角");
});

// Brightness Switcher Wiring (Default: Medium 62%)
const btnBrightness = document.getElementById("btnBrightness");
const brightnessPopover = document.getElementById("brightnessPopover");
const brightnessText = document.getElementById("brightnessText");
const brightnessPct = document.getElementById("brightnessPct");
const brightnessSlider = document.getElementById("brightnessSlider");
let currentBrightness = 0.62;

function getBrightnessBadge(val) {
  if (state.lang === "en") {
    return val <= 0.45 ? "Low" : val >= 0.80 ? "High" : "Med";
  }
  return val <= 0.45 ? "低" : val >= 0.80 ? "高" : "中";
}

function applyBrightnessUI(val) {
  currentBrightness = Math.max(0.2, Math.min(1.0, Number(val) || 0.62));
  engine.setBrightness(currentBrightness);
  const pct = Math.round(currentBrightness * 100);
  if (brightnessSlider) brightnessSlider.value = String(pct);
  if (brightnessPct) brightnessPct.textContent = `${pct}%`;
  if (brightnessText) brightnessText.textContent = getBrightnessBadge(currentBrightness);
  document.querySelectorAll(".bp-btn[data-b]").forEach((btn) => {
    const bv = Number(btn.dataset.b);
    btn.classList.toggle("active", Math.abs(bv - currentBrightness) < 0.08);
  });
}

if (btnBrightness && brightnessPopover) {
  btnBrightness.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = brightnessPopover.classList.toggle("hidden");
    btnBrightness.classList.toggle("open", !isHidden);
    soundEngine.playChime(587.33, 0.06);
  });
  brightnessPopover.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => {
    brightnessPopover.classList.add("hidden");
    btnBrightness.classList.remove("open");
  });
}

document.querySelectorAll(".bp-btn[data-b]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = Number(btn.dataset.b);
    applyBrightnessUI(val);
    soundEngine.playChime(val <= 0.45 ? 440 : val >= 0.80 ? 698.46 : 554.37, 0.07);
    const label =
      state.lang === "en"
        ? `Brightness: ${getBrightnessBadge(val)} (${Math.round(val * 100)}%)`
        : `亮度已调至：${val <= 0.45 ? "护眼低亮" : val >= 0.80 ? "炫彩高亮" : "标准中等"} (${Math.round(val * 100)}%)`;
    showToast(label);
  });
});

if (brightnessSlider) {
  brightnessSlider.addEventListener("input", () => {
    applyBrightnessUI(Number(brightnessSlider.value) / 100);
  });
}

// Keyboard shortcuts
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    ["detailModal", "searchModal", "compareModal", "starModal", "contactModal"].forEach(closeModal);
    if (brightnessPopover) brightnessPopover.classList.add("hidden");
    if (btnBrightness) btnBrightness.classList.remove("open");
  } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openSearch();
  } else if (document.activeElement.tagName !== "INPUT") {
    if (e.key === "ArrowLeft") engine.setSpinDirection("left");
    else if (e.key === "ArrowRight") engine.setSpinDirection("right");
    else if (e.key === "ArrowUp") engine.setSpinDirection("up");
    else if (e.key === "ArrowDown") engine.setSpinDirection("down");
    else if (e.key === " ") {
      e.preventDefault();
      engine.toggleAutoRotate();
    }
  }
});

// Init UI
updateProgressUI();
updateCompareBadge();
applyI18n();
applyBrightnessUI(0.62);

// Fade stage hint gently after 9 seconds
setTimeout(() => {
  const hint = document.getElementById("stageHint");
  if (hint) hint.style.opacity = "0.55";
}, 9000);
