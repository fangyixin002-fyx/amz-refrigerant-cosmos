// High-Resolution 1080x1920 Shareable Brand Poster Generator (Canvas 2D + Manager WeChat QR)
function loadImg(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function generateBrandPoster({
  theme = "cosmos",
  lang = "zh",
  luckyItem,
  exploredCount,
  totalCount = 267,
  mode = "sphere",
  refrigerants = [],
  qrSrc = "./assets/wechat-qr.jpg",
}) {
  const qrImg = await loadImg(qrSrc);
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // 1. Deep space gradient background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  if (theme === "christmas") {
    bg.addColorStop(0, "#041128");
    bg.addColorStop(0.5, "#081d42");
    bg.addColorStop(1, "#030917");
  } else if (theme === "newyear") {
    bg.addColorStop(0, "#0d0924");
    bg.addColorStop(0.45, "#111b44");
    bg.addColorStop(1, "#040814");
  } else {
    bg.addColorStop(0, "#020817");
    bg.addColorStop(0.5, "#071a3a");
    bg.addColorStop(1, "#020612");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. Aurora glows
  const drawGlow = (x, y, r, color) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  drawGlow(W * 0.5, H * 0.42, 560, "rgba(34, 245, 214, 0.16)");
  drawGlow(W * 0.25, H * 0.25, 420, "rgba(56, 189, 248, 0.14)");
  drawGlow(W * 0.78, H * 0.62, 460, theme === "christmas" ? "rgba(251, 191, 36, 0.14)" : "rgba(129, 140, 248, 0.16)");

  // 3. Background starfield
  for (let i = 0; i < 240; i++) {
    const sx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const sy = (Math.sin(i * 78.233) * 19341.123) % 1;
    const x = Math.abs(sx) * W;
    const y = Math.abs(sy) * H;
    const r = (i % 5 === 0 ? 2.4 : 1.1);
    ctx.fillStyle = `rgba(226, 242, 255, ${0.22 + (i % 7) * 0.1})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Outer subtle architectural frame
  ctx.strokeStyle = "rgba(125, 211, 252, 0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, W - 92, H - 92);

  // 5. Top Brand Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#22f5d6";
  ctx.font = "600 24px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("ZHEJIANG AMZ NEW MATERIALS · QUZHOU", W / 2, 128);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("浙江埃美泽新材料有限公司", W / 2, 190);

  // 6. Central Artistic Visualization (Crystal Tree for Christmas, Celestial Sphere for Cosmos/NewYear)
  const cx = W / 2;
  const cy = 760;
  const heroItems = refrigerants.filter((r) => r.featured).slice(0, 46);
  const palette = ["#22f5d6", "#38bdf8", "#a78bfa", "#fbbf24", "#7dd3fc", "#f472b6"];

  if (theme === "christmas" || mode === "tree") {
    // Glowing golden ribbon spiral
    ctx.save();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
    ctx.lineWidth = 4;
    ctx.shadowColor = "#fbbf24";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    for (let t = 0; t <= 1; t += 0.008) {
      const ang = t * Math.PI * 10;
      const rad = 25 + t * 340;
      const x = cx + Math.cos(ang) * rad;
      const y = 370 + t * 720;
      if (t === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Apex star
    drawStar(ctx, cx, 330, 44, 19, "#fde047", "#fbbf24");

    // Refrigerant typography tree
    heroItems.forEach((item, idx) => {
      const t = (idx + 1) / (heroItems.length + 1);
      const y = 395 + t * 680;
      const spread = 40 + t * 310;
      const x = cx + Math.sin(idx * 2.39996) * spread;
      const col = palette[idx % palette.length];
      ctx.save();
      ctx.font = `800 ${26 + (idx % 3) * 8}px 'SF Mono', Menlo, monospace`;
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 18;
      ctx.fillText(item.code, x, y);
      ctx.restore();
    });
  } else {
    // Orbital rings + Celestial molecular sphere
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
    ctx.lineWidth = 2;
    [220, 315, 405].forEach((r, idx) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * (0.36 + idx * 0.14), (idx - 1) * 0.28, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    // Center AMZ star emblem
    drawStar(ctx, cx, cy, 42, 18, "#22f5d6", "#38bdf8");

    heroItems.forEach((item, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / heroItems.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const r = 340;
      const x = cx + r * Math.sin(phi) * Math.cos(theta);
      const y = cy + r * Math.cos(phi) * 0.92;
      const z = Math.sin(phi) * Math.sin(theta);
      const col = palette[idx % palette.length];
      ctx.save();
      ctx.globalAlpha = 0.45 + (z + 1) * 0.27;
      ctx.font = `800 ${22 + Math.round((z + 1) * 8)}px 'SF Mono', Menlo, monospace`;
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 16;
      ctx.fillText(item.code, x, y);
      ctx.restore();
    });
  }

  // 7. Headline & Poetic Message
  const copy = {
    cosmos: {
      title: lang === "en" ? "267 Refrigerants · One Future" : "267 颗制冷星辰 · 氟启未来",
      sub: lang === "en"
        ? "Every molecule keeps the world cool. Every innovation warms the future."
        : "以专业氟硅新材料，致敬每一位为世界带来清凉的同行者。",
    },
    newyear: {
      title: lang === "en" ? "Happy New Year 2027" : "2027 新年献礼 · 绿动未来",
      sub: lang === "en"
        ? "Wishing you crystal-clear horizons and thriving green growth in 2027."
        : "愿新岁清凉常伴、低碳同行，与埃美泽新材料共赴璀璨新程！",
    },
    christmas: {
      title: lang === "en" ? "Merry Christmas · Warmth in Cool" : "冰晶星塔 · 圣诞暖冬",
      sub: lang === "en"
        ? "To everyone who keeps the world cool, may your season glow with warmth."
        : "愿每一位为世界带来清凉的人，都能在这个冬日收获满怀温暖。",
    },
  }[theme];

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 50px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(copy.title, cx, 1270);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "400 28px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(copy.sub, cx, 1335);

  // 8. Glass Card: Lucky Refrigerant & Manager Contact + Scannable WeChat QR
  const cardX = 96;
  const cardY = 1390;
  const cardW = W - 192;
  const cardH = 310;
  roundRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = "rgba(10, 24, 54, 0.84)";
  ctx.fill();
  ctx.strokeStyle = "rgba(34, 245, 214, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 22px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(
    lang === "en" ? `FEATURED MOLECULE · EXPLORED ${exploredCount}/${totalCount}` : `今日星辰型号 · 已点亮 ${exploredCount}/${totalCount}`,
    cardX + 40,
    cardY + 54
  );

  ctx.fillStyle = "#22f5d6";
  ctx.font = "800 54px 'SF Mono', Menlo, monospace";
  ctx.fillText(luckyItem ? luckyItem.code : "R1234yf", cardX + 40, cardY + 122);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "500 23px -apple-system, 'PingFang SC', sans-serif";
  const luckyMeta = luckyItem
    ? `${lang === "en" ? luckyItem.nameEn : luckyItem.nameCn} | GWP ${luckyItem.gwp}`
    : "第四代环保制冷剂 | GWP < 1";
  ctx.fillText(luckyMeta.slice(0, 32), cardX + 40, cardY + 168);

  // Sales Inquiry Contact Line inside Poster Card
  ctx.fillStyle = "#6ee7b7";
  ctx.font = "700 26px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("询价热线：18767061234 方经理", cardX + 40, cardY + 232);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 21px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("微信扫码添加好友 · 埃美泽巨化制冷剂代理", cardX + 40, cardY + 272);

  // Crisp White-Framed WeChat QR Code on the right side of the card
  if (qrImg) {
    const qSize = 232;
    const qx = cardX + cardW - qSize - 34;
    const qy = cardY + (cardH - qSize) / 2;
    roundRect(ctx, qx, qy, qSize, qSize, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.drawImage(qrImg, qx + 12, qy + 12, qSize - 24, qSize - 24);
  }

  // 9. Footer Stamp
  ctx.textAlign = "center";
  ctx.fillStyle = "#64748b";
  ctx.font = "500 24px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("浙江埃美泽新材料有限公司  ·  中国氟硅之都 · 浙江衢州", cx, 1790);
  ctx.fillStyle = "rgba(56, 189, 248, 0.72)";
  ctx.font = "600 22px 'SF Mono', Menlo, monospace";
  ctx.fillText("AMZ REFRIGERANT COSMOS · 267 ASHRAE 34 INTERACTIVE ATLAS", cx, 1835);

  return canvas.toDataURL("image/png");
}

function drawStar(ctx, cx, cy, outerR, innerR, fill, glow) {
  ctx.save();
  ctx.shadowColor = glow;
  ctx.shadowBlur = 36;
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxW, lineH, maxLines = 2) {
  const str = String(text || "-");
  let line = "";
  let cy = y;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    const test = line + str[i];
    if (ctx.measureText(test).width > maxW && line) {
      count++;
      if (count >= maxLines) {
        ctx.fillText(line.slice(0, -1) + "…", x, cy);
        return;
      }
      ctx.fillText(line, x, cy);
      line = str[i];
      cy += lineH;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

// Export Apple-styled 1200x1640 Engineering & Procurement Comparison Report (PNG)
export async function generateCompareReport({ a, b, lang = "zh", qrSrc = "./assets/wechat-qr.jpg" }) {
  const W = 1200;
  const H = 1640;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const qrImg = await new Promise((resolve) => {
    if (!qrSrc) return resolve(null);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = qrSrc;
  });

  // Apple Midnight Ink backdrop
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.22, 40, W * 0.5, H * 0.5, 1200);
  bg.addColorStop(0, "#121b30");
  bg.addColorStop(0.55, "#090c14");
  bg.addColorStop(1, "#04060a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Header
  ctx.textAlign = "left";
  ctx.fillStyle = "#64d2ff";
  ctx.font = "600 22px -apple-system, 'SF Pro Display', 'PingFang SC', sans-serif";
  ctx.fillText(lang === "en" ? "ZHEJIANG AMZ NEW MATERIALS · ENGINEERING COMPARISON REPORT" : "浙江埃美泽新材料有限公司 · 制冷剂选型对比报告", 64, 82);

  ctx.fillStyle = "#f5f5f7";
  ctx.font = "700 54px -apple-system, 'SF Pro Display', 'PingFang SC', sans-serif";
  ctx.fillText(`${a.code}  vs  ${b.code}`, 64, 152);

  ctx.fillStyle = "rgba(235, 235, 245, 0.62)";
  ctx.font = "400 22px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(
    lang === "en"
      ? `Standard: ASHRAE 34-2024 & IPCC AR5 (100-yr GWP) · Generated ${new Date().toISOString().slice(0, 10)}`
      : `数据基准：ASHRAE 34-2024 / IPCC AR5 (100年期 GWP) · 生成日期 ${new Date().toISOString().slice(0, 10)}`,
    64,
    196
  );

  // Objective summary card
  const hiGwp = Math.max(a.gwp, b.gwp);
  const loGwp = Math.min(a.gwp, b.gwp);
  const dropPct = hiGwp > 0 ? (((hiGwp - loGwp) / hiGwp) * 100).toFixed(1) : "0.0";
  const lowerItem = a.gwp <= b.gwp ? a : b;
  const higherItem = a.gwp > b.gwp ? a : b;
  const safetyDiff = a.safety !== b.safety;

  roundRect(ctx, 64, 232, W - 128, 128, 24);
  ctx.fillStyle = "rgba(10, 132, 255, 0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(10, 132, 255, 0.42)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#7ac0ff";
  ctx.font = "700 24px -apple-system, 'PingFang SC', sans-serif";
  const headline =
    a.gwp === b.gwp
      ? (lang === "en" ? "Equal 100-yr GWP (IPCC AR5)" : `两者 100 年期 GWP 相同（均为 ${a.gwp}，IPCC AR5 基准）`)
      : (lang === "en"
          ? `${lowerItem.code} reduces 100-yr GWP by ${dropPct}% vs ${higherItem.code} (IPCC AR5)`
          : `${lowerItem.code} 较 ${higherItem.code} 的 100 年期 GWP 降低 ${dropPct}%（${higherItem.gwp} → ${lowerItem.gwp}，AR5 基准）`);
  ctx.fillText(headline, 94, 282);

  ctx.fillStyle = safetyDiff ? "#f5c26b" : "rgba(245, 245, 247, 0.85)";
  ctx.font = "500 21px -apple-system, 'PingFang SC', sans-serif";
  const subNote = safetyDiff
    ? (lang === "en"
        ? `Caution: Safety class differs (${a.safety} vs ${b.safety}). Check ASHRAE 15 & OEM compatibility—do not drop-in without qualification.`
        : `注意：安全等级存在差异（${a.safety} vs ${b.safety}），不可仅凭 GWP 判定替代，须核查设备适配条件与安全规范。`)
    : (lang === "en"
        ? `Both share ASHRAE ${a.safety}. Still verify glide, oil, TXV & OEM approval before any retrofit.`
        : `两者同为 ASHRAE ${a.safety} 安全等级，选型或改造仍须核查温度滑移、冷冻油、膨胀阀及原厂确认。`);
  wrapText(ctx, subNote, 94, 326, W - 188, 30, 1);

  // Comparison Matrix Table
  const glideFmt = (x) => (x.glide === null || x.glide === undefined ? (lang === "en" ? "Pending" : "待核实") : x.glide === 0 ? (lang === "en" ? "0 °C (Pure/Azeo)" : "0 °C（纯质/共沸）") : `${x.glide} °C`);
  const supplyFmt = (x) => (x.catalogRole === "amz_supply" ? (lang === "en" ? "AMZ Core Supply" : "埃美泽主营供应") : x.catalogRole === "specialty_fluid" ? (lang === "en" ? "Specialty Fluid" : "特种工质/原料") : (lang === "en" ? "Reference Only" : "历史/知识参考"));
  const directFmt = (x) => (x.replacement?.allowDirectDropIn ? (lang === "en" ? "Qualified" : "可评估") : (lang === "en" ? "No Direct Drop-In" : "不可直接混充/直替"));

  const rows = [
    [lang === "en" ? "100-yr GWP (AR5)" : "GWP (AR5 100年)", String(a.gwp), String(b.gwp), a.gwp !== b.gwp],
    ["ODP", String(a.odp), String(b.odp), a.odp !== b.odp],
    [lang === "en" ? "ASHRAE Safety" : "ASHRAE 安全等级", a.safety, b.safety, safetyDiff],
    [lang === "en" ? "Temp Glide" : "温度滑移 (Glide)", glideFmt(a), glideFmt(b), glideFmt(a) !== glideFmt(b)],
    [lang === "en" ? "Boiling Pt / Crit T" : "沸点 / 临界温度", `${a.bp}°C / ${a.ct}°C`, `${b.bp}°C / ${b.ct}°C`, Math.abs(a.bp - b.bp) > 5],
    [lang === "en" ? "Replacement Class" : "替代边界分类", lang === "en" ? (a.replacement?.badgeEn || "-") : (a.replacement?.badgeCn || "-"), lang === "en" ? (b.replacement?.badgeEn || "-") : (b.replacement?.badgeCn || "-"), true],
    [lang === "en" ? "Direct Drop-In?" : "是否允许直接替换", directFmt(a), directFmt(b), false],
    [lang === "en" ? "Equipment Needs" : "设备适配条件", lang === "en" ? (a.replacement?.equipEn || "-") : (a.replacement?.equipCn || "-"), lang === "en" ? (b.replacement?.equipEn || "-") : (b.replacement?.equipCn || "-"), false],
    [lang === "en" ? "AMZ Supply Status" : "埃美泽供应状态", supplyFmt(a), supplyFmt(b), false],
    [lang === "en" ? "Data Verification" : "数据核验与来源", a.dataSource?.verification === "verified" ? "核心核验 · AR5" : "目录参考 · 核对SDS", b.dataSource?.verification === "verified" ? "核心核验 · AR5" : "目录参考 · 核对SDS", false],
  ];

  const tableX = 64;
  const tableW = W - 128;
  let ty = 390;

  // Table header
  roundRect(ctx, tableX, ty, tableW, 56, 14);
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fill();
  ctx.font = "700 22px -apple-system, 'SF Pro Display', 'PingFang SC', sans-serif";
  ctx.fillStyle = "rgba(235, 235, 245, 0.72)";
  ctx.fillText(lang === "en" ? "Metric" : "工程与采购指标", tableX + 24, ty + 36);
  ctx.fillStyle = "#64d2ff";
  ctx.fillText(a.code, tableX + 310, ty + 36);
  ctx.fillStyle = "#f5c26b";
  ctx.fillText(b.code, tableX + 695, ty + 36);
  ty += 68;

  rows.forEach(([label, va, vb, diff], idx) => {
    const isTall = idx === 5 || idx === 7;
    const rh = isTall ? 104 : 68;
    roundRect(ctx, tableX, ty, tableW, rh, 14);
    ctx.fillStyle = diff ? "rgba(100, 210, 255, 0.07)" : "rgba(255, 255, 255, 0.035)";
    ctx.fill();
    ctx.strokeStyle = diff ? "rgba(100, 210, 255, 0.24)" : "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.font = "600 20px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillStyle = "rgba(235, 235, 245, 0.70)";
    ctx.fillText(label, tableX + 24, ty + 40);

    ctx.font = isTall ? "500 18px -apple-system, 'PingFang SC', sans-serif" : "700 22px -apple-system, 'SF Pro Display', 'PingFang SC', sans-serif";
    ctx.fillStyle = "#f5f5f7";
    wrapText(ctx, va, tableX + 310, ty + (isTall ? 36 : 41), 360, 28, isTall ? 3 : 1);
    wrapText(ctx, vb, tableX + 695, ty + (isTall ? 36 : 41), 360, 28, isTall ? 3 : 1);
    ty += rh + 10;
  });

  // Footer Brand + QR Procurement Card
  const footY = H - 295;
  roundRect(ctx, 64, footY, W - 128, 224, 26);
  ctx.fillStyle = "rgba(24, 27, 36, 0.94)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#f5f5f7";
  ctx.font = "700 30px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("浙江埃美泽新材料有限公司", 98, footY + 60);
  ctx.fillStyle = "rgba(235, 235, 245, 0.65)";
  ctx.font = "500 21px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("埃美泽 · 巨化制冷剂核心渠道 · 浙江衢州 · 现货钢瓶/吨桶/ISO罐箱供应", 98, footY + 98);
  ctx.fillStyle = "#64d2ff";
  ctx.font = "700 28px -apple-system, 'SF Pro Display', 'PingFang SC', sans-serif";
  ctx.fillText("询价与技术选型专线：18767061234 方经理", 98, footY + 148);
  ctx.fillStyle = "rgba(235, 235, 245, 0.50)";
  ctx.font = "400 18px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("免责声明：本对比表基于 ASHRAE 34 / IPCC AR5 公开参考值生成，实际替换与施工须以设备原厂手册与产品 SDS 为准。", 98, footY + 190);

  if (qrImg) {
    const qSize = 180;
    const qx = W - 64 - qSize - 24;
    const qy = footY + 22;
    roundRect(ctx, qx, qy, qSize, qSize, 18);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.drawImage(qrImg, qx + 10, qy + 10, qSize - 20, qSize - 20);
  }

  return canvas.toDataURL("image/png");
}
