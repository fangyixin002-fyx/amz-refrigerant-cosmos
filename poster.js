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
