import { REFRIGERANTS } from "./data/refrigerants.js?v=20261225m";
import { CosmosEngine } from "./engine3d.js?v=20261225m";
import { soundEngine } from "./audio.js?v=20261225m";
import { generateBrandPoster, generateCompareReport } from "./poster.js?v=20261225m";

// --- Bilingual Dictionary ---
const I18N = {
  zh: {
    company: "浙江埃美泽新材料有限公司",
    subtitle: "267 制冷剂选型与采购平台 · 了解供应 ▸",
    filterAll: "全部 267",
    filterAmz: "埃美泽供应 (48)",
    filterFeatured: "明星主推",
    filterHfo: "第四代 HFO",
    filterLowGwp: "超低 GWP <150",
    filterA1: "A1 安全不燃",
    filterNatural: "自然工质",
    btnQuickSelect: "快速选型",
    btnCatalog: "列表目录",
    mobSearchHint: "搜型号 / 用途 / 替代…",
    mobFilterBtn: "筛选",
    mobListBtn: "列表",
    btnCopyLink: "分享链接",
    lblGlide: "温度滑移",
    lblReplaceTitle: "替代关系与设备适配边界",
    lblEquipCompat: "设备适配",
    btnExportCmp: "📄 导出对比报告 (PNG)",
    btnCmpInquiry: "📞 带对比型号询价",
    selTitle: "制冷剂快速选型助手",
    selSub: "按用途、安全等级、GWP 红线与旧型号筛选合规候选方案",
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
    subtitle: "267 Refrigerant Selection & Supply · About ▸",
    filterAll: "All 267",
    filterAmz: "AMZ Supply (48)",
    filterFeatured: "Flagship",
    filterHfo: "4th-Gen HFO",
    filterLowGwp: "GWP < 150",
    filterA1: "A1 Safe",
    filterNatural: "Natural",
    btnQuickSelect: "Selector",
    btnCatalog: "Catalog",
    mobSearchHint: "Search model / app…",
    mobFilterBtn: "Filter",
    mobListBtn: "List",
    btnCopyLink: "Share Link",
    lblGlide: "Temp Glide",
    lblReplaceTitle: "Replacement & Equipment Compatibility",
    lblEquipCompat: "Equipment",
    btnExportCmp: "📄 Export Report (PNG)",
    btnCmpInquiry: "📞 Quote Compared Pair",
    selTitle: "Refrigerant Quick Selector",
    selSub: "Filter compliant candidates by application, safety, GWP & legacy model",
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
  if (state.currentItem && !document.getElementById("detailModal").classList.contains("hidden")) {
    renderDetailContent(state.currentItem);
  }
  renderStarModalCopy();
}

// --- Detail Dossier Drawer ---
function formatGlide(item, isEn) {
  if (item.glide === null || item.glide === undefined) {
    return isEn ? "Pending review" : "待核实";
  }
  if (item.glide === 0) {
    return isEn ? "0 °C (Pure/Azeo)" : "0 °C (纯质/共沸)";
  }
  return `~${item.glide} °C`;
}

function getSupplyTagHtml(item, isEn) {
  if (item.catalogRole === "amz_supply") {
    return `<span class="prov-tag supply">${isEn ? "AMZ Core Supply" : "埃美泽主营供应"}</span>`;
  }
  if (item.catalogRole === "specialty_fluid") {
    return `<span class="prov-tag specialty">${isEn ? "Specialty / Chemical" : "特种工质 / 化工原料"}</span>`;
  }
  return `<span class="prov-tag legacy">${isEn ? "Legacy / Reference" : "知识图谱 · 历史参考"}</span>`;
}

const DEFAULT_PAGE_TITLE = "浙江埃美泽新材料 · 267 制冷剂星穹图谱 | AMZ Refrigerant Cosmos";

function updateModelUrl(code) {
  try {
    const url = new URL(window.location.href);
    if (code) {
      url.searchParams.set("model", code);
    } else {
      url.searchParams.delete("model");
    }
    window.history.replaceState({}, "", url.toString());
  } catch (_) {}
}

function openDetail(item) {
  state.currentItem = item;
  markExplored(item);
  soundEngine.playSelect(item.bp);
  renderDetailContent(item);
  updateModelUrl(item.code);
  document.title = `${item.code} (${item.nameCn}) 物性参数与选型 | 浙江埃美泽新材料有限公司`;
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
  const glideEl = document.getElementById("detailGlide");
  if (glideEl) glideEl.textContent = formatGlide(item, isEn);
  document.getElementById("detailCt").textContent = `${item.ct} °C`;
  document.getElementById("detailCp").textContent = `${item.cp} MPa`;
  document.getElementById("detailSafety").textContent = item.safety;

  // Data Provenance & Supply Status Strip (P0)
  const ds = item.dataSource || {};
  const provBadges = document.getElementById("detailProvBadges");
  const provMeta = document.getElementById("detailProvMeta");
  if (provBadges) {
    const verHtml =
      ds.verification === "verified"
        ? `<span class="prov-tag verified">${isEn ? "✓ Verified Core Data" : "✓ 核心核验数据"}</span>`
        : `<span class="prov-tag reference">${isEn ? "ⓘ Reference Only (Check SDS)" : "ⓘ 目录参考值（采购请核对原厂 SDS）"}</span>`;
    provBadges.innerHTML = `${getSupplyTagHtml(item, isEn)}${verHtml}`;
  }
  if (provMeta) {
    provMeta.textContent = isEn
      ? `Basis: ${ds.standard || "ASHRAE 34 / IPCC AR5"} · Updated: ${ds.updatedAt || "2026-12"} · ${ds.sourceEn || ""}`
      : `标准依据：${ds.standard || "ASHRAE 34 / IPCC AR5"} · 更新：${ds.updatedAt || "2026-12"} · ${ds.sourceCn || ""}`;
  }

  // Replacement Boundary & Equipment Compatibility (P0)
  const rep = item.replacement || {};
  const repBadge = document.getElementById("detailReplaceBadge");
  const repNote = document.getElementById("detailReplaceNote");
  const repEquip = document.getElementById("detailReplaceEquip");
  if (repBadge) {
    repBadge.textContent = (isEn ? rep.badgeEn : rep.badgeCn) || "-";
    repBadge.className = `replace-pill ${rep.type || "new_equipment_only"}`;
  }
  if (repNote) repNote.textContent = (isEn ? rep.noteEn : rep.noteCn) || "";
  if (repEquip) repEquip.textContent = (isEn ? rep.equipEn : rep.equipCn) || "-";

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
    gwpBar.style.background = "linear-gradient(90deg, #5eead4, #30d158)";
    gwpEl.style.color = "#5eead4";
    gwpNote.textContent = isEn ? "Ultra-Low GWP (<150, IPCC AR5)" : "超低 GWP (<150 · IPCC AR5 100年期基准)";
  } else if (item.gwp < 1500) {
    gwpBar.style.background = "linear-gradient(90deg, #64d2ff, #a5b4fc)";
    gwpEl.style.color = "#64d2ff";
    gwpNote.textContent = isEn ? "Moderate GWP (IPCC AR5 100-yr)" : "中低 GWP（IPCC AR5 100年期基准）";
  } else {
    gwpBar.style.background = "linear-gradient(90deg, #f5c26b, #f28b9c)";
    gwpEl.style.color = "#f5c26b";
    gwpNote.textContent = isEn ? "Higher GWP · Check regional phase-down rules" : "较高 GWP · 建议关注配额与低 GWP 替代路线";
  }

  // ODP
  const odpEl = document.getElementById("detailOdp");
  const odpTag = document.getElementById("detailOdpTag");
  odpEl.textContent = Number(item.odp).toFixed(item.odp > 0 && item.odp < 0.01 ? 4 : 3);
  if (item.odp === 0) {
    odpEl.style.color = "#30d158";
    odpTag.style.color = "#6ee7a8";
    odpTag.textContent = isEn ? "Zero Ozone Depletion" : "零臭氧消耗";
  } else {
    odpEl.style.color = "#f28b9c";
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

  // Engineering Precautions + Disclaimer (P0)
  const prec = item.precautions || {};
  const discEl = document.getElementById("detailDisclaimer");
  if (discEl) discEl.textContent = (isEn ? prec.disclaimerEn : prec.disclaimerCn) || "";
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

// --- Multi-Criteria Combined Search Modal ---
function openSearch() {
  const modal = document.getElementById("searchModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  const input = document.getElementById("searchInput");
  renderSearchResults(input ? input.value : "");
  setTimeout(() => input && input.focus(), 60);
}

function renderSearchResults(q) {
  const kw = (q || "").trim().toLowerCase();
  const useF = document.getElementById("sfUse")?.value || "";
  const tempF = document.getElementById("sfTemp")?.value || "";
  const safeF = document.getElementById("sfSafety")?.value || "";
  const gwpF = Number(document.getElementById("sfGwp")?.value || 0);
  const supplyOnly = Boolean(document.getElementById("sfSupplyOnly")?.checked);

  const scoreMatch = (r) => {
    if (!kw) return 0;
    const c = r.code.toLowerCase();
    if (c === kw) return 0;
    if (c.startsWith(kw)) return 1;
    if (c.includes(kw)) return 2;
    return 3;
  };

  const list = REFRIGERANTS.filter((r) => {
    if (supplyOnly && r.catalogRole !== "amz_supply") return false;
    if (useF && !(r.useTags || []).includes(useF)) return false;
    if (tempF && r.tempZone !== tempF) return false;
    if (safeF) {
      if (safeF === "B" ? !r.safety.startsWith("B") : r.safety !== safeF) return false;
    }
    if (gwpF && r.gwp >= gwpF) return false;
    if (!kw) return true;
    return (
      r.code.toLowerCase().includes(kw) ||
      r.nameCn.toLowerCase().includes(kw) ||
      r.nameEn.toLowerCase().includes(kw) ||
      r.formula.toLowerCase().includes(kw) ||
      r.category.toLowerCase().includes(kw) ||
      r.appsCn.some((a) => a.toLowerCase().includes(kw)) ||
      r.appsEn.some((a) => a.toLowerCase().includes(kw))
    );
  }).sort(
    (a, b) =>
      scoreMatch(a) - scoreMatch(b) ||
      Number(b.catalogRole === "amz_supply") - Number(a.catalogRole === "amz_supply") ||
      Number(b.featured) - Number(a.featured)
  );

  const isEn = state.lang === "en";
  document.getElementById("searchCount").textContent = isEn
    ? `${list.length} matching models${list.length > 60 ? " (top 60)" : ""}`
    : `匹配 ${list.length} 个制冷剂型号${list.length > 60 ? "（显示前 60 项）" : ""}`;

  const container = document.getElementById("searchResults");
  container.innerHTML = list.length
    ? list
        .slice(0, 60)
        .map(
          (r) => `
      <div class="search-row" data-id="${r.id}">
        <div>
          <div class="sr-code">${r.code} ${r.catalogRole === "amz_supply" ? '<span class="prov-tag supply" style="margin-left:4px;font-size:10px;">供应</span>' : ""}</div>
          <div class="sr-sub">${isEn ? r.nameEn : r.nameCn} · ${r.category} · ${formatGlide(r, isEn)}</div>
        </div>
        <div class="sr-metrics">
          <div style="color:${r.gwp < 150 ? "#5eead4" : r.gwp < 1500 ? "#64d2ff" : "#f5c26b"}">GWP ${r.gwp}</div>
          <div style="color:#94a3b8">${r.safety} · ${r.bp}°C</div>
        </div>
      </div>`
        )
        .join("")
    : `<p style="color:#94a3b8;text-align:center;padding:24px 0;">${isEn ? "No matching refrigerants found." : "未找到完全符合组合条件的型号，请适当放宽筛选条件。"}</p>`;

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
  const hiGwp = Math.max(a.gwp, b.gwp);
  const loGwp = Math.min(a.gwp, b.gwp);
  const dropPct = hiGwp > 0 ? (((hiGwp - loGwp) / hiGwp) * 100).toFixed(1) : "0.0";
  const lowerGwpItem = b.gwp <= a.gwp ? b : a;
  const higherGwpItem = b.gwp <= a.gwp ? a : b;
  const bpDiff = (b.bp - a.bp).toFixed(1);
  const safetyDiff = a.safety !== b.safety;
  const glideA = formatGlide(a, isEn);
  const glideB = formatGlide(b, isEn);
  const pa = a.precautions || {};
  const pb = b.precautions || {};
  const ra = a.replacement || {};
  const rb = b.replacement || {};

  // Objective multi-metric engineering summary (never equate GWP drop alone with full suitability!)
  const gwpLine =
    a.gwp === b.gwp
      ? isEn
        ? `Identical 100-yr GWP (${a.gwp}, IPCC AR5).`
        : `两者 100 年期 GWP 相同（均为 <strong>${a.gwp}</strong>，IPCC AR5 基准）。`
      : isEn
        ? `<strong>${lowerGwpItem.code}</strong> reduces 100-yr GWP by <strong style="color:#5eead4">${dropPct}%</strong> vs <strong>${higherGwpItem.code}</strong> (${higherGwpItem.gwp} → ${lowerGwpItem.gwp}, IPCC AR5).`
        : `指标结论：<strong>${lowerGwpItem.code}</strong> 较 <strong>${higherGwpItem.code}</strong> 的 100 年期 GWP 降低 <strong style="color:#5eead4">${dropPct}%</strong>（${higherGwpItem.gwp} → ${lowerGwpItem.gwp}，IPCC AR5 基准），标准沸点差 <strong>${bpDiff}°C</strong>。`;

  const cautionLine = safetyDiff
    ? isEn
      ? `<div style="margin-top:4px;color:#f5c26b">⚠ Safety class differs (${a.safety} vs ${b.safety}). Do NOT judge suitability by GWP alone—verify ASHRAE 15 & OEM compatibility.</div>`
      : `<div style="margin-top:4px;color:#f5c26b">⚠ 注意：安全等级存在差异（<strong>${a.safety}</strong> vs <strong>${b.safety}</strong>），不可单凭 GWP 判断适用性，须核查设备适配条件与是否允许直接替换。</div>`
    : isEn
      ? `<div style="margin-top:4px;color:rgba(235,235,245,0.72)">Both are ASHRAE ${a.safety}. Verify glide, oil & OEM approval before any retrofit.</div>`
      : `<div style="margin-top:4px;color:rgba(235,235,245,0.72)">两者同为 ASHRAE ${a.safety}；实际选型或改造仍须核查温度滑移、冷冻油与设备原厂确认。</div>`;

  const directFmt = (r) =>
    r.allowDirectDropIn
      ? isEn ? "Qualified only" : "按原厂评估"
      : isEn ? "Not direct drop-in" : "不可直接混充/直替";

  const supplyFmt = (x) =>
    x.catalogRole === "amz_supply"
      ? isEn ? "AMZ Core Supply" : "埃美泽主营供应"
      : x.catalogRole === "specialty_fluid"
        ? isEn ? "Specialty / Chemical" : "特种工质/原料"
        : isEn ? "Reference Only" : "历史/知识参考";

  el.innerHTML = `
    <div class="cmp-summary-banner">${gwpLine}${cautionLine}</div>
    <table class="cmp-table">
      <thead>
        <tr>
          <th>${isEn ? "Metric" : "工程与采购指标"}</th>
          <th><span class="cmp-head-code">${a.code}</span><div style="font-size:11px;color:#94a3b8;font-weight:400">${isEn ? a.nameEn : a.nameCn}</div></th>
          <th><span class="cmp-head-code">${b.code}</span><div style="font-size:11px;color:#94a3b8;font-weight:400">${isEn ? b.nameEn : b.nameCn}</div></th>
        </tr>
      </thead>
      <tbody>
        <tr class="cmp-row ${a.gwp !== b.gwp ? "is-diff" : ""}">
          <td>GWP (AR5 100yr)${a.gwp !== b.gwp ? `<span class="cmp-diff-badge">-${dropPct}%</span>` : ""}</td>
          <td style="font-family:var(--font-mono);font-weight:700;color:${a.gwp <= b.gwp ? "#5eead4" : "#f5f5f7"}">${a.gwp}</td>
          <td style="font-family:var(--font-mono);font-weight:700;color:${b.gwp <= a.gwp ? "#5eead4" : "#f5c26b"}">${b.gwp}</td>
        </tr>
        <tr class="cmp-row ${safetyDiff ? "is-warn" : ""}">
          <td>ASHRAE ${isEn ? "Safety" : "安全等级"}${safetyDiff ? `<span class="cmp-diff-badge warn">${isEn ? "Diff" : "差异"}</span>` : ""}</td>
          <td><strong>${a.safety}</strong></td>
          <td><strong style="color:${safetyDiff ? "#f5c26b" : "inherit"}">${b.safety}</strong></td>
        </tr>
        <tr class="cmp-row ${glideA !== glideB ? "is-diff" : ""}">
          <td>${isEn ? "Temp Glide" : "温度滑移 (Glide)"}</td>
          <td style="font-family:var(--font-mono)">${glideA}</td>
          <td style="font-family:var(--font-mono)">${glideB}</td>
        </tr>
        <tr class="cmp-row">
          <td>${isEn ? "Replacement Class" : "替代边界分类"}</td>
          <td style="font-size:11px;font-weight:600">${(isEn ? ra.badgeEn : ra.badgeCn) || "-"}</td>
          <td style="font-size:11px;font-weight:600">${(isEn ? rb.badgeEn : rb.badgeCn) || "-"}</td>
        </tr>
        <tr class="cmp-row">
          <td>${isEn ? "Direct Drop-In?" : "是否允许直接替换"}</td>
          <td style="font-size:11px;color:#fda4af">${directFmt(ra)}</td>
          <td style="font-size:11px;color:#fda4af">${directFmt(rb)}</td>
        </tr>
        <tr class="cmp-row">
          <td>${isEn ? "Equipment Match" : "设备适配条件"}</td>
          <td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? ra.equipEn : ra.equipCn) || "-"}</td>
          <td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? rb.equipEn : rb.equipCn) || "-"}</td>
        </tr>
        <tr class="cmp-row ${Math.abs(a.bp - b.bp) > 5 ? "is-diff" : ""}">
          <td>${isEn ? "Boiling Pt / Crit T" : "沸点 / 临界温压"}</td>
          <td style="font-family:var(--font-mono);font-size:11.5px">${a.bp}°C / ${a.ct}°C / ${a.cp}MPa</td>
          <td style="font-family:var(--font-mono);font-size:11.5px">${b.bp}°C / ${b.ct}°C / ${b.cp}MPa</td>
        </tr>
        <tr class="cmp-row">
          <td>ODP</td>
          <td style="font-family:var(--font-mono)">${a.odp}</td>
          <td style="font-family:var(--font-mono)">${b.odp}</td>
        </tr>
        <tr class="cmp-row">
          <td>${isEn ? "Charging & Oil" : "充注与冷冻油指引"}</td>
          <td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pa.chargingEn : pa.chargingCn) || "-"}<br/><span style="color:#94a3b8">${(isEn ? pa.oilEn : pa.oilCn) || ""}</span></td>
          <td style="font-size:11px;text-align:left;line-height:1.45">${(isEn ? pb.chargingEn : pb.chargingCn) || "-"}<br/><span style="color:#94a3b8">${(isEn ? pb.oilEn : pb.oilCn) || ""}</span></td>
        </tr>
        <tr class="cmp-row">
          <td>${isEn ? "AMZ Supply" : "埃美泽供应状态"}</td>
          <td style="font-size:11.5px;color:#7ac0ff">${supplyFmt(a)}</td>
          <td style="font-size:11.5px;color:#7ac0ff">${supplyFmt(b)}</td>
        </tr>
        <tr class="cmp-row">
          <td>${isEn ? "Data Source" : "数据核验与来源"}</td>
          <td style="font-size:10.5px;color:#94a3b8">${a.dataSource?.standard || "ASHRAE 34 / AR5"} (${a.dataSource?.verification === "verified" ? "核心核验" : "参考"})</td>
          <td style="font-size:10.5px;color:#94a3b8">${b.dataSource?.standard || "ASHRAE 34 / AR5"} (${b.dataSource?.verification === "verified" ? "核心核验" : "参考"})</td>
        </tr>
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
  if (id === "detailModal") {
    updateModelUrl(null);
    document.title = DEFAULT_PAGE_TITLE;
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

// Filter Chips (Desktop + Mobile Filter Bottom Sheet synced!)
const FILTER_FNS = {
  all: () => true,
  amz: (r) => r.catalogRole === "amz_supply",
  featured: (r) => r.featured,
  hfo: (r) => r.category === "HFO",
  lowgwp: (r) => r.gwp < 150,
  a1: (r) => r.safety === "A1",
  natural: (r) => r.category === "HC" || r.category === "无机/自然工质",
};

function applyStageFilter(key) {
  state.filter = key;
  document.querySelectorAll(".filter-chip[data-filter]").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === key);
  });
  const fn = FILTER_FNS[key] || FILTER_FNS.all;
  engine.setFilter(fn, key !== "all");
  const mobBadge = document.getElementById("mobFilterBadge");
  if (mobBadge) mobBadge.classList.toggle("hidden", key === "all");
  const count = REFRIGERANTS.filter(fn).length;
  soundEngine.playChime(587.33, 0.08);
  showToast(state.lang === "en" ? `Highlighted ${count} refrigerants` : `已筛选高亮 ${count} 个符合条件的型号`);
}

document.querySelectorAll(".filter-chip[data-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    applyStageFilter(chip.dataset.filter);
    closeModal("mobileFilterModal");
  });
});

// 3D Label Density Switcher (Focus vs All)
let currentDensity = "focus";
function setDensityMode(mode) {
  currentDensity = mode === "all" ? "all" : "focus";
  engine.setLabelFocusMode(currentDensity);
  const deskBtn = document.getElementById("btnLabelDensity");
  if (deskBtn) deskBtn.textContent = currentDensity === "focus" ? "精简标签" : "全部标签";
  document.querySelectorAll("[data-density]").forEach((b) => {
    b.classList.toggle("active", b.dataset.density === currentDensity);
  });
  showToast(currentDensity === "focus" ? "已切换：重点精简标签（高可读性）" : "已切换：全量星图标签");
}
const btnLabelDensity = document.getElementById("btnLabelDensity");
if (btnLabelDensity) {
  btnLabelDensity.addEventListener("click", () => setDensityMode(currentDensity === "focus" ? "all" : "focus"));
}
document.querySelectorAll("[data-density]").forEach((b) => {
  b.addEventListener("click", () => setDensityMode(b.dataset.density));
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

document.getElementById("btnSound").addEventListener("click", () => {
  const on = soundEngine.toggle();
  document.getElementById("iconSoundOn").classList.toggle("hidden", !on);
  document.getElementById("iconSoundOff").classList.toggle("hidden", on);
  showToast(on ? (state.lang === "en" ? "Sound On" : "已开启冰晶音效") : state.lang === "en" ? "Muted" : "已静音");
});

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

// --- Inquiry / Contact Modal + Procurement Demand Template Builder ---
let inquiryCtx = {
  model: "",
  pkg: "钢瓶 (10-13.6kg)",
  qty: "样品/小批量试机",
};

function updateInquiryTemplate() {
  const el = document.getElementById("inqTemplateText");
  if (!el) return;
  const modelPart = inquiryCtx.model || "制冷剂选型与常规现货";
  el.textContent = `【埃美泽采购询价】方经理您好，我司咨询型号：${modelPart}｜包装规格：${inquiryCtx.pkg}｜预计需求量：${inquiryCtx.qty}｜请提供最新含税报价及产品 COA/SDS 资料，谢谢！`;
}

function openContactModal(modelCode = null) {
  inquiryCtx.model = modelCode || "";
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
  updateInquiryTemplate();
  const modal = document.getElementById("contactModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  soundEngine.playChime(659.25, 0.08);
}

document.querySelectorAll("#inqPkgPills .ib-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#inqPkgPills .ib-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    inquiryCtx.pkg = btn.dataset.val;
    updateInquiryTemplate();
  });
});
document.querySelectorAll("#inqQtyPills .ib-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#inqQtyPills .ib-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    inquiryCtx.qty = btn.dataset.val;
    updateInquiryTemplate();
  });
});
const btnCopyTemplate = document.getElementById("btnCopyTemplate");
if (btnCopyTemplate) {
  btnCopyTemplate.addEventListener("click", () => {
    const txt = document.getElementById("inqTemplateText")?.textContent || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
    showToast("已复制采购询价模板，扫码加方经理微信即可直接粘贴发送 ✨");
  });
}

// Per-Model Shareable Link Copy
const btnShareModel = document.getElementById("btnShareModel");
if (btnShareModel) {
  btnShareModel.addEventListener("click", () => {
    if (!state.currentItem) return;
    const url = new URL(window.location.href);
    url.searchParams.set("model", state.currentItem.code);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url.toString()).catch(() => {});
    }
    showToast(`已复制 ${state.currentItem.code} 专属直达链接，可直接发给客户查看 🔗`);
  });
}

// Search Combo Filters Wiring
["sfUse", "sfTemp", "sfSafety", "sfGwp", "sfSupplyOnly"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("change", () => renderSearchResults(document.getElementById("searchInput").value));
});

// Comparator Export Report & One-Click Inquiry
const btnExportCompare = document.getElementById("btnExportCompare");
if (btnExportCompare) {
  btnExportCompare.addEventListener("click", async () => {
    if (state.compareList.length < 2) return;
    const [a, b] = state.compareList;
    const dataUrl = await generateCompareReport({ a, b, lang: state.lang, qrSrc: "./assets/wechat-qr.jpg" });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `埃美泽选型对比报告-${a.code}-vs-${b.code}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(`已导出 ${a.code} vs ${b.code} 专业对比报告 (PNG) 📄`);
  });
}
const btnCompareInquiry = document.getElementById("btnCompareInquiry");
if (btnCompareInquiry) {
  btnCompareInquiry.addEventListener("click", () => {
    if (state.compareList.length === 2) {
      openContactModal(`${state.compareList[0].code} vs ${state.compareList[1].code}`);
    } else {
      openContactModal(null);
    }
  });
}

// --- Quick Selector Wizard (快速选型) ---
const REGION_NOTES = {
  cn: "中国法规提示：依据《基加利修正案》履约与 HFC 生产/使用配额管理，新建空调/热泵与冷链项目建议优先评估 GWP < 750 或低 GWP 第四代方案，并注意配额价格波动。",
  eu: "欧盟法规提示：依据 EU F-Gas 2024 法规，多数新装商用冷链与分体热泵正逐步执行 GWP < 150 严标（如 R454C / R455A / R290 / R744 / R1234ze(E)）。",
  us: "北美法规提示：依据 EPA AIM Act 技术转型规则，住宅与轻商空调普遍要求 GWP < 700（如 R454B / R32），且 EPA 明确提示不可将 A2L 冷媒直接充注替代现有 R410A 设备。",
};

function renderQuickSelector() {
  const useV = document.getElementById("qsUse")?.value || "";
  const legV = document.getElementById("qsLegacy")?.value || "";
  const safeV = document.getElementById("qsSafety")?.value || "";
  const gwpV = Number(document.getElementById("qsGwp")?.value || 0);
  const tempV = document.getElementById("qsTemp")?.value || "";
  const regV = document.getElementById("qsRegion")?.value || "cn";
  const supplyOnly = Boolean(document.getElementById("qsSupplyOnly")?.checked);

  const noteEl = document.getElementById("qsRegionNote");
  if (noteEl) noteEl.textContent = REGION_NOTES[regV] || REGION_NOTES.cn;

  const legGroup =
    legV === "R404A" ? ["R404A", "R507A"] : legV === "R123" ? ["R123", "R245fa"] : legV === "R23" ? ["R23", "R508B"] : legV ? [legV] : [];

  const matches = REFRIGERANTS.filter((r) => {
    if (r.replacement?.type === "phased_out") return false;
    if (supplyOnly && r.catalogRole !== "amz_supply") return false;
    if (useV && !(r.useTags || []).includes(useV)) return false;
    if (tempV && r.tempZone !== tempV) return false;
    if (safeV) {
      if (safeV === "B" ? !r.safety.startsWith("B") : r.safety !== safeV) return false;
    }
    if (gwpV && r.gwp >= gwpV) return false;
    if (legGroup.length) {
      if (legGroup.includes(r.code)) return false;
      const repList = r.replacement?.replaces || [];
      const altList = r.alts || [];
      const isRep = legGroup.some((lc) => repList.includes(lc) || altList.includes(lc));
      if (!isRep) return false;
    }
    return true;
  }).sort((a, b) => {
    const aDirect = legGroup.some((lc) => (a.replacement?.replaces || []).includes(lc)) ? 1 : 0;
    const bDirect = legGroup.some((lc) => (b.replacement?.replaces || []).includes(lc)) ? 1 : 0;
    return (
      bDirect - aDirect ||
      Number(b.catalogRole === "amz_supply") - Number(a.catalogRole === "amz_supply") ||
      Number(b.featured) - Number(a.featured) ||
      a.gwp - b.gwp
    );
  });

  const countEl = document.getElementById("qsResultCount");
  if (countEl) countEl.textContent = `筛选出 ${matches.length} 个合规候选方案${matches.length > 30 ? "（优先展示前 30 项）" : ""}`;

  const box = document.getElementById("qsResults");
  if (!box) return;
  if (!matches.length) {
    box.innerHTML = `<p style="color:#94a3b8;text-align:center;padding:24px 0;">当前组合条件较严苛，暂未匹配到完全满足的型号；建议适当放宽 GWP 上限或安全等级后重试。</p>`;
    return;
  }

  const baseLegacyObj = legV ? REFRIGERANTS.find((x) => x.code === legV) : null;
  box.innerHTML = matches
    .slice(0, 30)
    .map((r) => {
      const rep = r.replacement || {};
      const gwpDeltaTxt =
        baseLegacyObj && baseLegacyObj.gwp > 0 && r.gwp < baseLegacyObj.gwp
          ? `<span class="sel-m-chip" style="color:#5eead4;">较 ${baseLegacyObj.code} GWP 降低 ${(((baseLegacyObj.gwp - r.gwp) / baseLegacyObj.gwp) * 100).toFixed(1)}%</span>`
          : "";
      return `
      <div class="sel-card">
        <div class="sel-card-top">
          <div>
            <div class="sel-card-code">${r.code} ${getSupplyTagHtml(r, false)}</div>
            <div class="sel-card-name">${r.nameCn} · ${r.nameEn}</div>
          </div>
          <span class="replace-pill ${rep.type || "new_equipment_only"}">${rep.badgeCn || "按原厂选型"}</span>
        </div>
        <div class="sel-card-metrics">
          <span class="sel-m-chip">GWP (AR5): <strong>${r.gwp}</strong></span>
          ${gwpDeltaTxt}
          <span class="sel-m-chip">安全: <strong>${r.safety}</strong></span>
          <span class="sel-m-chip">滑移: <strong>${formatGlide(r, false)}</strong></span>
          <span class="sel-m-chip">沸点: <strong>${r.bp}°C</strong></span>
        </div>
        <div class="sel-card-note">${rep.noteCn || r.insightCn}</div>
        <div class="sel-card-actions">
          <button type="button" class="sel-act-btn" data-qs-detail="${r.code}">查看详情</button>
          <button type="button" class="sel-act-btn" data-qs-cmp="${r.code}">${baseLegacyObj ? `与 ${baseLegacyObj.code} 对比` : "+ 加入对比"}</button>
          <button type="button" class="sel-act-btn primary" data-qs-inq="${r.code}">带型号询价</button>
        </div>
      </div>`;
    })
    .join("");

  box.querySelectorAll("[data-qs-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = REFRIGERANTS.find((x) => x.code === btn.dataset.qsDetail);
      if (item) {
        closeModal("selectorModal");
        engine.focusOn(item);
        openDetail(item);
      }
    });
  });
  box.querySelectorAll("[data-qs-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = REFRIGERANTS.find((x) => x.code === btn.dataset.qsCmp);
      if (!item) return;
      closeModal("selectorModal");
      if (baseLegacyObj) {
        state.compareList = [baseLegacyObj, item];
        updateCompareBadge();
        openCompare();
      } else {
        addToCompare(item);
      }
    });
  });
  box.querySelectorAll("[data-qs-inq]").forEach((btn) => {
    btn.addEventListener("click", () => openContactModal(btn.dataset.qsInq));
  });
}

function openSelectorModal() {
  renderQuickSelector();
  const modal = document.getElementById("selectorModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  soundEngine.playChime(587.33, 0.07);
}

["btnSelectorTop", "btnSelectorDock", "btnMobileSelector"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", openSelectorModal);
});
["qsUse", "qsLegacy", "qsSafety", "qsGwp", "qsTemp", "qsRegion", "qsSupplyOnly"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("change", renderQuickSelector);
});
const btnQsReset = document.getElementById("btnQsReset");
if (btnQsReset) {
  btnQsReset.addEventListener("click", () => {
    ["qsUse", "qsLegacy", "qsSafety", "qsGwp", "qsTemp"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    const chk = document.getElementById("qsSupplyOnly");
    if (chk) chk.checked = false;
    renderQuickSelector();
  });
}

// --- 267 Full Catalog / List Mode Overlay ---
let catalogTier = "all";
function renderCatalogList() {
  const kw = (document.getElementById("catSearchInput")?.value || "").trim().toLowerCase();
  const safeV = document.getElementById("catSafety")?.value || "";
  const gwpV = Number(document.getElementById("catGwp")?.value || 0);

  const list = REFRIGERANTS.filter((r) => {
    if (catalogTier !== "all" && r.catalogRole !== catalogTier) return false;
    if (safeV && (safeV === "B" ? !r.safety.startsWith("B") : r.safety !== safeV)) return false;
    if (gwpV && r.gwp >= gwpV) return false;
    if (!kw) return true;
    return (
      r.code.toLowerCase().includes(kw) ||
      r.nameCn.toLowerCase().includes(kw) ||
      r.nameEn.toLowerCase().includes(kw) ||
      r.formula.toLowerCase().includes(kw) ||
      r.appsCn.some((a) => a.toLowerCase().includes(kw))
    );
  }).sort(
    (a, b) =>
      Number(b.catalogRole === "amz_supply") - Number(a.catalogRole === "amz_supply") ||
      Number(b.featured) - Number(a.featured) ||
      a.code.localeCompare(b.code)
  );

  const bar = document.getElementById("catCountBar");
  if (bar) bar.textContent = `当前目录显示 ${list.length} / 267 个型号（点击卡片查看完整物性与工程指引）`;

  const body = document.getElementById("catListBody");
  if (!body) return;
  body.innerHTML = list
    .map((r) => {
      const rep = r.replacement || {};
      return `
      <div class="sel-card">
        <div class="sel-card-top">
          <div>
            <div class="sel-card-code">${r.code} ${getSupplyTagHtml(r, false)}</div>
            <div class="sel-card-name">${r.nameCn} · ${r.category}</div>
          </div>
          <span class="replace-pill ${rep.type || "new_equipment_only"}" style="font-size:10px;">${r.safety}</span>
        </div>
        <div class="sel-card-metrics">
          <span class="sel-m-chip">GWP: <strong>${r.gwp}</strong></span>
          <span class="sel-m-chip">滑移: <strong>${formatGlide(r, false)}</strong></span>
          <span class="sel-m-chip">沸点: <strong>${r.bp}°C</strong></span>
        </div>
        <div class="sel-card-note">${rep.badgeCn || ""} · ${r.appsCn.slice(0, 3).join(" / ")}</div>
        <div class="sel-card-actions">
          <button type="button" class="sel-act-btn" data-cat-detail="${r.code}">详情</button>
          <button type="button" class="sel-act-btn" data-cat-cmp="${r.code}">+ 对比</button>
          <button type="button" class="sel-act-btn primary" data-cat-inq="${r.code}">询价</button>
        </div>
      </div>`;
    })
    .join("");

  body.querySelectorAll("[data-cat-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = REFRIGERANTS.find((x) => x.code === btn.dataset.catDetail);
      if (item) openDetail(item);
    });
  });
  body.querySelectorAll("[data-cat-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = REFRIGERANTS.find((x) => x.code === btn.dataset.catCmp);
      if (item) addToCompare(item);
    });
  });
  body.querySelectorAll("[data-cat-inq]").forEach((btn) => {
    btn.addEventListener("click", () => openContactModal(btn.dataset.catInq));
  });
}

function openCatalogView(initialTier = null) {
  if (initialTier) {
    catalogTier = initialTier;
    document.querySelectorAll(".cat-tier").forEach((b) => {
      b.classList.toggle("active", b.dataset.tier === catalogTier);
    });
  }
  renderCatalogList();
  const ov = document.getElementById("catalogOverlay");
  ov.classList.remove("hidden");
  ov.setAttribute("aria-hidden", "false");
  engine.setPausedByView(true);
  document.getElementById("btnCatalogToggle")?.classList.add("active");
}

function closeCatalogView() {
  const ov = document.getElementById("catalogOverlay");
  ov.classList.add("hidden");
  ov.setAttribute("aria-hidden", "true");
  engine.setPausedByView(false);
  document.getElementById("btnCatalogToggle")?.classList.remove("active");
}

document.getElementById("btnCatalogToggle")?.addEventListener("click", () => {
  const isHidden = document.getElementById("catalogOverlay").classList.contains("hidden");
  if (isHidden) openCatalogView();
  else closeCatalogView();
});
document.getElementById("btnMobileCatalog")?.addEventListener("click", () => openCatalogView());
document.getElementById("btnBackTo3D")?.addEventListener("click", closeCatalogView);
document.querySelectorAll(".cat-tier").forEach((btn) => {
  btn.addEventListener("click", () => {
    catalogTier = btn.dataset.tier;
    document.querySelectorAll(".cat-tier").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalogList();
  });
});
document.getElementById("catSearchInput")?.addEventListener("input", renderCatalogList);
document.getElementById("catSafety")?.addEventListener("change", renderCatalogList);
document.getElementById("catGwp")?.addEventListener("change", renderCatalogList);

// Mobile Clean Search + Filter Sheet Triggers
document.getElementById("btnMobileSearchTrigger")?.addEventListener("click", openSearch);
document.getElementById("btnMobileFilter")?.addEventListener("click", () => {
  const m = document.getElementById("mobileFilterModal");
  m.classList.remove("hidden");
  m.setAttribute("aria-hidden", "false");
});

// Company Capability Modal
function openCompanyModal() {
  const m = document.getElementById("companyModal");
  m.classList.remove("hidden");
  m.setAttribute("aria-hidden", "false");
}
document.getElementById("btnCompany")?.addEventListener("click", openCompanyModal);
document.getElementById("btnCompanySupply")?.addEventListener("click", () => {
  closeModal("companyModal");
  openCatalogView("amz_supply");
});
document.getElementById("btnCompanyContact")?.addEventListener("click", () => {
  closeModal("companyModal");
  openContactModal(null);
});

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
    ["detailModal", "searchModal", "compareModal", "starModal", "contactModal", "selectorModal", "mobileFilterModal", "companyModal"].forEach(closeModal);
    closeCatalogView();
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

// Independent Model Deep-Link Support (?model=R454B or #model=R454B)
(() => {
  try {
    const params = new URLSearchParams(window.location.search);
    const hashMatch = (window.location.hash || "").match(/model=([^&]+)/i);
    const reqCode = params.get("model") || (hashMatch ? decodeURIComponent(hashMatch[1]) : "");
    if (reqCode) {
      const target = REFRIGERANTS.find((r) => r.code.toLowerCase() === reqCode.trim().toLowerCase());
      if (target) {
        setTimeout(() => {
          engine.focusOn(target);
          openDetail(target);
        }, 350);
      }
    }
  } catch (_) {}
})();

// Fade stage hint gently after 9 seconds
setTimeout(() => {
  const hint = document.getElementById("stageHint");
  if (hint) hint.style.opacity = "0.55";
}, 9000);
