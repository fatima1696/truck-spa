// High-Density 2.5D Documentary Visuals — 18-Subscene UV Truck Driver Production
// Rich shading, layered anatomy, side-by-side UI cards, highway exterior, clinical scanners, and kinetic micro-motion.

import { clamp, lerp, easeInOutCubic, easeOutBack, hexToRgba, drawRoundedRect, resetShadow } from './math.js';
import { getStrings } from './i18n.js';

export function drawEditorialBackdrop(ctx, gridAlpha = 0.055) {
  const bg = ctx.createRadialGradient(540, 880, 90, 540, 920, 1120);
  bg.addColorStop(0, '#261d17');
  bg.addColorStop(0.65, '#17120f');
  bg.addColorStop(1, '#110e0c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  if (gridAlpha > 0) {
    ctx.strokeStyle = `rgba(246, 196, 83, ${gridAlpha})`;
    ctx.lineWidth = 1.5;
    for (let gx = 90; gx <= 990; gx += 150) {
      ctx.beginPath(); ctx.moveTo(gx, 280); ctx.lineTo(gx, 1680); ctx.stroke();
    }
    for (let gy = 320; gy <= 1640; gy += 150) {
      ctx.beginPath(); ctx.moveTo(60, gy); ctx.lineTo(1020, gy); ctx.stroke();
    }
  }
}

// SUB-SCENE 1: Rolling Semi-Truck on Golden-Hour Highway + 28-Year Odometer
export function drawHighwayTruckExterior(ctx, time, progress, S = getStrings('en')) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, 1280);
  sky.addColorStop(0, '#1a1523');
  sky.addColorStop(0.45, '#6b3438');
  sky.addColorStop(0.8, '#d97742');
  sky.addColorStop(1, '#f6c453');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1080, 1920);

  // Low Sun + Warm Flare
  const sunG = ctx.createRadialGradient(220, 740, 20, 220, 740, 320);
  sunG.addColorStop(0, '#fffbeb');
  sunG.addColorStop(0.3, 'rgba(246, 196, 83, 0.55)');
  sunG.addColorStop(1, 'rgba(246, 196, 83, 0)');
  ctx.fillStyle = sunG;
  ctx.beginPath(); ctx.arc(220, 740, 320, 0, Math.PI * 2); ctx.fill();

  // Parallax Distant Mountains
  const mShift = (time * 45) % 1080;
  ctx.fillStyle = '#2d1e22';
  for (let rep = -1; rep <= 1; rep++) {
    ctx.beginPath();
    ctx.moveTo(rep * 1080 - mShift, 1180);
    ctx.lineTo(rep * 1080 - mShift + 260, 960);
    ctx.lineTo(rep * 1080 - mShift + 560, 1080);
    ctx.lineTo(rep * 1080 - mShift + 840, 920);
    ctx.lineTo(rep * 1080 - mShift + 1080, 1180);
    ctx.closePath();
    ctx.fill();
  }

  // Asphalt Highway & Scrolling Lane Lines
  ctx.fillStyle = '#181413';
  ctx.fillRect(0, 1180, 1080, 740);
  ctx.fillStyle = '#27211f';
  ctx.fillRect(0, 1180, 1080, 22);

  const laneScroll = (time * 580) % 220;
  ctx.fillStyle = '#f6c453';
  for (let i = -1; i < 7; i++) {
    drawRoundedRect(ctx, 1080 - (i * 220 + laneScroll), 1325, 110, 14, 6);
    ctx.fill();
  }

  // Detailed 2.5D Semi-Truck (Driving Left-to-Right)
  const bounce = Math.sin(time * 18) * 2.8;
  ctx.save();
  ctx.translate(540, 1210 + bounce);

  // Ground Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(0, 128, 360, 26, 0, 0, Math.PI * 2); ctx.fill();

  // Cargo Trailer
  const trGrad = ctx.createLinearGradient(-340, -250, -340, 70);
  trGrad.addColorStop(0, '#e2e8f0');
  trGrad.addColorStop(1, '#94a3b8');
  ctx.fillStyle = trGrad;
  drawRoundedRect(ctx, -350, -250, 420, 310, 16);
  ctx.fill();
  ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
  for (let rx = -310; rx <= 20; rx += 65) {
    ctx.beginPath(); ctx.moveTo(rx, -235); ctx.lineTo(rx, 45); ctx.stroke();
  }

  // Semi-Truck Cab (Red/Charcoal)
  const cabGrad = ctx.createLinearGradient(80, -230, 80, 70);
  cabGrad.addColorStop(0, '#c94a38');
  cabGrad.addColorStop(1, '#7c2d23');
  ctx.fillStyle = cabGrad;
  ctx.beginPath();
  ctx.moveTo(85, 65);
  ctx.lineTo(85, -225);
  ctx.lineTo(245, -225);
  ctx.lineTo(275, -110);
  ctx.lineTo(345, -95);
  ctx.lineTo(355, 65);
  ctx.closePath();
  ctx.fill();

  // Driver Side Window with Driver Silhouette Inside
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.moveTo(155, -205);
  ctx.lineTo(232, -205);
  ctx.lineTo(252, -118);
  ctx.lineTo(155, -118);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#292524';
  ctx.beginPath(); ctx.arc(192, -155, 22, 0, Math.PI * 2); ctx.fill();

  // Chrome Exhaust Stack & Grille
  ctx.fillStyle = '#cbd5e1';
  drawRoundedRect(ctx, 64, -275, 16, 230, 6); ctx.fill();
  drawRoundedRect(ctx, 340, -75, 18, 120, 4); ctx.fill();

  // Headlight Beam Cone
  const hl = ctx.createLinearGradient(355, 10, 620, 70);
  hl.addColorStop(0, 'rgba(253, 230, 138, 0.55)');
  hl.addColorStop(1, 'rgba(253, 230, 138, 0)');
  ctx.fillStyle = hl;
  ctx.beginPath(); ctx.moveTo(355, 10); ctx.lineTo(620, -40); ctx.lineTo(620, 110); ctx.lineTo(355, 36); ctx.closePath(); ctx.fill();

  // Spinning Wheels with Lug-Nut Hubs
  for (const wx of [-270, -185, 135, 295]) {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(wx, 78, 46, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath(); ctx.arc(wx, 78, 24, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(wx, 78);
    ctx.rotate(time * 16);
    ctx.fillStyle = '#334155';
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(ang) * 14, Math.sin(ang) * 14, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();

  // HUD Odometer & Years Badge
  const yrs = Math.min(28, Math.max(1, Math.round(lerp(1, 28, progress))));
  const miles = Math.round(lerp(12000, 2480000, progress)).toLocaleString();
  ctx.fillStyle = 'rgba(17, 13, 11, 0.88)';
  drawRoundedRect(ctx, 130, 1490, 820, 145, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(246, 196, 83, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = `800 20px 'Inter', sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(S.careerLog, 180, 1540);
  ctx.fillStyle = '#f6c453';
  ctx.font = `900 44px 'JetBrains Mono', monospace`;
  ctx.fillText(`${yrs} ${S.years}`, 180, 1598);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.font = `800 20px 'Inter', sans-serif`;
  ctx.fillText(S.distanceDriven, 900, 1540);
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 42px 'JetBrains Mono', monospace`;
  ctx.fillText(`${miles} ${S.mi}`, 900, 1598);

  ctx.restore();
}

// SUB-SCENE 2 & 15: Richly Detailed Truck Cab Interior
export function drawTruckCabScene(ctx, time, sunIntensity = 1, showSunscreenShield = false, S = getStrings('en')) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 260, 0, 1100);
  sky.addColorStop(0, '#2c1f2b');
  sky.addColorStop(0.55, '#a8573c');
  sky.addColorStop(1, '#f4a261');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1080, 1920);

  const sunX = 165;
  const sunY = 590;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 260);
  sunGlow.addColorStop(0, 'rgba(255, 236, 179, 0.95)');
  sunGlow.addColorStop(0.35, 'rgba(246, 196, 83, 0.45)');
  sunGlow.addColorStop(1, 'rgba(246, 196, 83, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath(); ctx.arc(sunX, sunY, 260, 0, Math.PI * 2); ctx.fill();

  // Scrolling highway guardrails & trees outside
  ctx.fillStyle = '#3b2c25';
  ctx.fillRect(0, 960, 1080, 240);
  const scroll = (time * 360) % 240;
  ctx.fillStyle = '#241b17';
  for (let i = -1; i < 6; i++) {
    const px = 1100 - (i * 240 + scroll);
    ctx.beginPath();
    ctx.moveTo(px, 960); ctx.lineTo(px + 42, 760); ctx.lineTo(px + 84, 960);
    ctx.closePath(); ctx.fill();
  }

  // Cab Frame + Visor + Mirror
  ctx.fillStyle = '#1b1613';
  ctx.fillRect(0, 0, 1080, 390);
  ctx.fillRect(0, 1140, 1080, 780);
  ctx.fillRect(0, 390, 95, 760);
  ctx.beginPath();
  ctx.moveTo(410, 390); ctx.lineTo(475, 390); ctx.lineTo(420, 1150); ctx.lineTo(355, 1150);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(985, 390, 95, 760);

  // Rearview Mirror
  ctx.fillStyle = '#2c2521';
  drawRoundedRect(ctx, 520, 415, 220, 68, 14); ctx.fill();
  ctx.fillStyle = '#475569';
  drawRoundedRect(ctx, 532, 425, 196, 48, 8); ctx.fill();

  // Driver Seated (Richly shaded head, nose, ears, stubble, shirt)
  const bob = Math.sin(time * 9.5) * 2.2;
  ctx.save();
  ctx.translate(540, 1160 + bob);

  ctx.fillStyle = '#2c2420';
  drawRoundedRect(ctx, -115, -455, 230, 485, 38); ctx.fill();

  const shirtG = ctx.createLinearGradient(-135, -275, 135, 40);
  shirtG.addColorStop(0, '#47627d');
  shirtG.addColorStop(1, '#263647');
  ctx.fillStyle = shirtG;
  ctx.beginPath();
  ctx.moveTo(-135, 40); ctx.bezierCurveTo(-145, -140, -135, -240, -68, -275);
  ctx.lineTo(68, -275); ctx.bezierCurveTo(135, -240, 145, -140, 135, 40);
  ctx.closePath(); ctx.fill();

  // Collar
  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.moveTo(-54, -275); ctx.lineTo(0, -230); ctx.lineTo(54, -275); ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#deb191';
  drawRoundedRect(ctx, -28, -322, 56, 65, 18); ctx.fill();

  // Ears
  ctx.fillStyle = '#d49d7a';
  ctx.beginPath();
  ctx.ellipse(-74, -395, 12, 22, -0.1, 0, Math.PI * 2);
  ctx.ellipse(74, -395, 12, 22, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Head
  const faceG = ctx.createLinearGradient(-70, -470, 70, -310);
  faceG.addColorStop(0, '#ecc2a3');
  faceG.addColorStop(1, '#d49d7a');
  ctx.fillStyle = faceG;
  ctx.beginPath(); ctx.ellipse(0, -395, 76, 92, 0, 0, Math.PI * 2); ctx.fill();

  if (sunIntensity > 0.1 && !showSunscreenShield) {
    ctx.fillStyle = hexToRgba('#b86b4b', 0.45 * sunIntensity);
    ctx.beginPath(); ctx.ellipse(-36, -382, 34, 62, 0.08, 0, Math.PI * 2); ctx.fill();
  }

  // Hair & Brows & Nose & Eyes
  ctx.fillStyle = '#9ca3af';
  ctx.beginPath(); ctx.arc(0, -425, 78, Math.PI * 0.94, Math.PI * 2.06); ctx.fill();
  ctx.fillStyle = '#1f1612';
  ctx.beginPath(); ctx.arc(-26, -398, 4.5, 0, Math.PI * 2); ctx.arc(26, -398, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, -415); ctx.lineTo(-14, -417); ctx.moveTo(14, -417); ctx.lineTo(40, -415); ctx.stroke();
  ctx.strokeStyle = 'rgba(130,78,54,0.6)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, -396); ctx.lineTo(4, -372); ctx.lineTo(-4, -369); ctx.stroke();

  // Steering Wheel + Spokes
  ctx.strokeStyle = '#14110f'; ctx.lineWidth = 24;
  ctx.beginPath(); ctx.arc(0, -40, 175, Math.PI * 0.88, Math.PI * 2.12); ctx.stroke();
  ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(-165, -40); ctx.lineTo(165, -40); ctx.moveTo(0, -40); ctx.lineTo(0, 130); ctx.stroke();

  ctx.fillStyle = '#deb191';
  ctx.beginPath();
  ctx.ellipse(-155, -110, 24, 18, 0.3, 0, Math.PI * 2);
  ctx.ellipse(155, -110, 24, 18, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Optional SPF 50+ Sunscreen Shield + Incoming Bouncing Rays
  if (showSunscreenShield) {
    const pulse = 0.78 + 0.22 * Math.sin(time * 5);
    ctx.strokeStyle = hexToRgba('#38bdf8', pulse);
    ctx.fillStyle = hexToRgba('#38bdf8', 0.24 * pulse);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(-44, -395, 96, Math.PI * 0.62, Math.PI * 1.38);
    ctx.stroke();
    ctx.fill();

    // Bouncing UVA rays
    for (let r = 0; r < 3; r++) {
      const ry = -450 + r * 45;
      ctx.strokeStyle = '#f6c453';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-260, ry - 30);
      ctx.lineTo(-142, ry);
      ctx.lineTo(-210, ry + 35);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Sunlight beam cone
  if (sunIntensity > 0.05) {
    const beam = ctx.createLinearGradient(95, 560, 560, 920);
    beam.addColorStop(0, hexToRgba('#fde68a', 0.36 * sunIntensity));
    beam.addColorStop(1, 'rgba(253, 230, 138, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(95, 450); ctx.lineTo(540, 680); ctx.lineTo(540, 980); ctx.lineTo(95, 860);
    ctx.closePath(); ctx.fill();
  }

  // Dashboard Gauges
  ctx.fillStyle = '#251f1b';
  drawRoundedRect(ctx, 130, 1240, 820, 240, 28); ctx.fill();
  for (const [idx, gx] of [[0, 290], [1, 540], [2, 790]]) {
    ctx.fillStyle = '#110e0c';
    ctx.beginPath(); ctx.arc(gx, 1360, 64, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
    const ang = -0.7 + idx * 0.4 + Math.sin(time * 3 + idx) * 0.08;
    ctx.beginPath(); ctx.moveTo(gx, 1360); ctx.lineTo(gx + Math.cos(ang) * 46, 1360 + Math.sin(ang) * 46); ctx.stroke();
  }

  if (showSunscreenShield) {
    ctx.fillStyle = 'rgba(17, 13, 11, 0.9)';
    drawRoundedRect(ctx, 220, 1520, 640, 110, 22); ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.font = `900 30px 'Inter', sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(S.spfBanner, 540, 1585);
  }
  ctx.restore();
}

// SUB-SCENES 3, 4, 5, 16: Shaded Split-Face Portrait + Scanner / 25-Year Slider / Pain Meter
export function drawSplitFacePortrait(ctx, cx, cy, scale, time, ageProgress = 1, opts = {}) {
  const { showLabels = true, scanY = null, showTimeSlider = false, yearVal = 25, S = getStrings('en') } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const aura = ctx.createRadialGradient(0, 0, 40, 0, 0, 340);
  aura.addColorStop(0, 'rgba(246, 196, 83, 0.18)');
  aura.addColorStop(1, 'rgba(246, 196, 83, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, 0, 340, 0, Math.PI * 2); ctx.fill();

  // Work Shirt & Collar
  ctx.fillStyle = '#34495e';
  drawRoundedRect(ctx, -180, 160, 360, 175, 42); ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.moveTo(-64, 160); ctx.lineTo(0, 225); ctx.lineTo(64, 160); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ddb090';
  drawRoundedRect(ctx, -44, 110, 88, 76, 20); ctx.fill();

  // Ears
  ctx.fillStyle = '#d49d7a';
  ctx.beginPath();
  ctx.ellipse(-132, -8, 16, 32, -0.1, 0, Math.PI * 2);
  ctx.ellipse(132, -8, 16, 32, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // RIGHT HALF (Healthy Age 69)
  ctx.save();
  ctx.beginPath(); ctx.rect(0, -250, 260, 460); ctx.clip();
  const rFace = ctx.createLinearGradient(0, -180, 130, 140);
  rFace.addColorStop(0, '#ecc2a3'); rFace.addColorStop(1, '#d8a684');
  ctx.fillStyle = rFace;
  ctx.beginPath(); ctx.ellipse(0, -15, 132, 165, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(160, 102, 74, 0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(32, 22); ctx.quadraticCurveTo(54, 58, 42, 92); ctx.stroke();
  ctx.restore();

  // LEFT HALF (Window Side Photoaged)
  ctx.save();
  ctx.beginPath(); ctx.rect(-260, -250, 260, 460); ctx.clip();
  const rCol = lerp(231, 188, ageProgress);
  const gCol = lerp(188, 130, ageProgress);
  const bCol = lerp(160, 100, ageProgress);
  ctx.fillStyle = `rgb(${Math.round(rCol)}, ${Math.round(gCol)}, ${Math.round(bCol)})`;
  ctx.beginPath(); ctx.ellipse(0, -15, 135, 169, 0, 0, Math.PI * 2); ctx.fill();

  // Deep wrinkles + dermal folds + sun spots
  ctx.strokeStyle = `rgba(98, 48, 28, ${0.78 * ageProgress})`;
  ctx.lineCap = 'round'; ctx.lineWidth = 3.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-92, -125 + i * 16);
    ctx.quadraticCurveTo(-45, -132 + i * 16, -6, -122 + i * 16);
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-114, -30 + i * 22);
    ctx.quadraticCurveTo(-68, -14 + i * 22, -24, 12 + i * 19);
    ctx.stroke();
  }
  ctx.fillStyle = `rgba(120, 62, 38, ${0.28 * ageProgress})`;
  for (const [sx, sy, sr] of [[-75, -62, 8], [-92, 18, 10], [-56, 52, 7]]) {
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // Hair & Brows & Eyes & Nose
  ctx.fillStyle = '#9ca3af';
  ctx.beginPath(); ctx.arc(0, -55, 136, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillStyle = '#1e1512';
  ctx.beginPath();
  ctx.ellipse(-48, -32, 8, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(48, -32, 8, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-46, -34, 2.2, 0, Math.PI * 2); ctx.arc(50, -35, 2.5, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = 'rgba(130, 76, 52, 0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(6, 22); ctx.lineTo(-6, 26); ctx.stroke();

  ctx.strokeStyle = '#8b4d3e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-34, 82); ctx.quadraticCurveTo(0, 88, 34, 82); ctx.stroke();

  // Vertical Split Line
  ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.moveTo(0, -225); ctx.lineTo(0, 200); ctx.stroke(); ctx.setLineDash([]);

  // Optional Clinical Laser Scan Line
  if (scanY !== null) {
    const sy = lerp(-190, 150, scanY);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
    ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.moveTo(-160, sy); ctx.lineTo(160, sy); ctx.stroke();
    resetShadow(ctx);
  }

  if (showLabels) {
    ctx.font = `800 20px 'Inter', sans-serif`;
    ctx.textAlign = 'right'; ctx.fillStyle = '#f6c453';
    ctx.fillText(S.leftWindow, -20, -205);
    ctx.textAlign = 'left'; ctx.fillStyle = '#94a3b8';
    ctx.fillText(S.rightAge, 20, -205);
  }
  ctx.restore();

  if (showTimeSlider) {
    // Bottom 25-Year Progress + Pain Sensor 0% Card
    ctx.save();
    ctx.fillStyle = 'rgba(17, 13, 11, 0.9)';
    drawRoundedRect(ctx, 130, 1460, 820, 175, 22); ctx.fill();
    ctx.strokeStyle = 'rgba(246, 196, 83, 0.35)'; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = '#f6c453';
    ctx.font = `800 22px 'Inter', sans-serif`; ctx.textAlign = 'left';
    ctx.fillText(`${S.timeline} ${Math.round(yearVal)} / 25`, 175, 1515);

    ctx.fillStyle = '#27211d';
    drawRoundedRect(ctx, 175, 1538, 490, 18, 9); ctx.fill();
    ctx.fillStyle = '#f6c453';
    drawRoundedRect(ctx, 175, 1538, 490 * (yearVal / 25), 18, 9); ctx.fill();

    ctx.fillStyle = '#6ee7b7';
    ctx.textAlign = 'right';
    ctx.font = `800 22px 'JetBrains Mono', monospace`;
    ctx.fillText(S.painFelt, 905, 1555);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 18px 'Inter', sans-serif`;
    ctx.fillText(S.silentDamage, 175, 1602);
    ctx.restore();
  }
}

// SUB-SCENE 6: Two Kinds of Sunlight Rays (Side-by-Side Comparison Cards)
export function drawSolarSpectrumSplit(ctx, time, progress, S = getStrings('en')) {
  drawEditorialBackdrop(ctx, 0.05);
  const pop = easeOutBack(clamp(progress * 2.4, 0, 1), 1.15);
  ctx.save();

  // Top Glowing Sun Orb
  const sunG = ctx.createRadialGradient(540, 480, 18, 540, 480, 135);
  sunG.addColorStop(0, '#fffbeb');
  sunG.addColorStop(0.5, 'rgba(246, 196, 83, 0.55)');
  sunG.addColorStop(1, 'rgba(246, 196, 83, 0)');
  ctx.fillStyle = sunG;
  ctx.beginPath(); ctx.arc(540, 480, 135, 0, Math.PI * 2); ctx.fill();

  // Left Card: UVB Short Rays
  ctx.save();
  ctx.translate(295, 1020);
  ctx.scale(pop, pop);
  ctx.fillStyle = '#1d1715';
  drawRoundedRect(ctx, -210, -310, 420, 620, 26); ctx.fill();
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 3; ctx.stroke();

  ctx.fillStyle = '#fb7185';
  ctx.font = `900 32px 'Inter', sans-serif`; ctx.textAlign = 'center';
  ctx.fillText(S.uvbShort, 0, -235);
  ctx.fillStyle = '#cbd5e1'; ctx.font = `600 22px 'Inter', sans-serif`;
  ctx.fillText('280 – 315 nm', 0, -195);

  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 5;
  ctx.beginPath();
  for (let i = 0; i <= 32; i++) {
    const px = -140 + (i / 32) * 280;
    const py = -75 + Math.sin(i * 1.4 - time * 10) * 28;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.fillStyle = '#fda4af'; ctx.font = `800 24px 'Inter', sans-serif`;
  ctx.fillText(S.burnsTop, 0, 80);
  ctx.fillStyle = '#94a3b8'; ctx.font = `600 20px 'Inter', sans-serif`;
  ctx.fillText(S.blockedGlass, 0, 125);
  ctx.restore();

  // Right Card: UVA Long Rays
  ctx.save();
  ctx.translate(785, 1020);
  ctx.scale(pop, pop);
  ctx.fillStyle = '#1d1715';
  drawRoundedRect(ctx, -210, -310, 420, 620, 26); ctx.fill();
  ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 3; ctx.stroke();

  ctx.fillStyle = '#f6c453';
  ctx.font = `900 32px 'Inter', sans-serif`; ctx.textAlign = 'center';
  ctx.fillText(S.uvaLong, 0, -235);
  ctx.fillStyle = '#cbd5e1'; ctx.font = `600 22px 'Inter', sans-serif`;
  ctx.fillText('315 – 400 nm', 0, -195);

  ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 6;
  ctx.beginPath();
  for (let i = 0; i <= 32; i++) {
    const px = -140 + (i / 32) * 280;
    const py = -75 + Math.sin(i * 0.45 - time * 8) * 22;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.fillStyle = '#fde68a'; ctx.font = `800 24px 'Inter', sans-serif`;
  ctx.fillText(S.deepAging, 0, 80);
  ctx.fillStyle = '#94a3b8'; ctx.font = `600 20px 'Inter', sans-serif`;
  ctx.fillText(S.passesGlass, 0, 125);
  ctx.restore();

  ctx.restore();
}

// SUB-SCENES 7, 9, 10: UV Skin & Collagen Cross-Section
export function drawUVSkinDiagram(ctx, time, mode = 'uvb', progress = 1, S = getStrings('en')) {
  drawEditorialBackdrop(ctx, 0.05);
  ctx.save();

  const sunGlow = ctx.createRadialGradient(180, 480, 15, 180, 480, 160);
  sunGlow.addColorStop(0, '#fde68a');
  sunGlow.addColorStop(0.5, 'rgba(246, 196, 83, 0.35)');
  sunGlow.addColorStop(1, 'rgba(246, 196, 83, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath(); ctx.arc(180, 480, 160, 0, Math.PI * 2); ctx.fill();

  // Glass Pane
  ctx.fillStyle = 'rgba(125, 211, 252, 0.22)';
  ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 5;
  drawRoundedRect(ctx, 415, 440, 26, 780, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#bae6fd'; ctx.font = `800 22px 'Inter', sans-serif`; ctx.textAlign = 'center';
  ctx.fillText(S.glass, 428, 420);

  // Epidermis & Dermis
  ctx.fillStyle = mode === 'uvb' ? '#eab696' : '#dfa482';
  drawRoundedRect(ctx, 560, 560, 410, 110, 16); ctx.fill();
  ctx.fillStyle = '#1e293b'; ctx.font = `800 22px 'Inter', sans-serif`; ctx.textAlign = 'left';
  ctx.fillText(S.epidermis, 585, 622);

  ctx.fillStyle = '#8b4540';
  drawRoundedRect(ctx, 560, 680, 410, 480, 20); ctx.fill();
  ctx.fillStyle = '#fde2e2'; ctx.font = `800 22px 'Inter', sans-serif`;
  ctx.fillText(S.dermis, 585, 725);

  const snapAmt = mode === 'uva' ? clamp((progress - 0.3) / 0.5, 0, 1) : 0;
  for (let row = 0; row < 4; row++) {
    const sy = 795 + row * 82;
    ctx.strokeStyle = snapAmt > 0.5 ? '#fca5a5' : '#fde68a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const sx = 595 + u * 335;
      const breakGap = snapAmt > 0.45 && Math.abs(u - 0.5) < 0.09 * snapAmt;
      const sag = snapAmt * Math.sin(u * Math.PI) * 26;
      const wave = Math.sin(u * Math.PI * 8) * (14 * (1 - snapAmt * 0.65));
      if (breakGap) { ctx.stroke(); ctx.beginPath(); }
      else if (i === 0) ctx.moveTo(sx, sy + wave + sag);
      else ctx.lineTo(sx, sy + wave + sag);
    }
    ctx.stroke();
  }

  if (mode === 'uvb') {
    for (let r = 0; r < 3; r++) {
      const ry = 550 + r * 120;
      const travel = (time * 1.4 + r * 0.25) % 1;
      const rx = lerp(210, 410, travel);
      ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 5;
      ctx.beginPath();
      for (let k = 0; k <= 12; k++) {
        const kx = rx - k * 10;
        const ky = ry + Math.sin(k * 1.8) * 14;
        if (k === 0) ctx.moveTo(kx, ky); else ctx.lineTo(kx, ky);
      }
      ctx.stroke();
      if (travel > 0.85) {
        ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(415, ry, (travel - 0.85) * 260, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.fillStyle = '#fb7185'; ctx.font = `900 30px 'Inter', sans-serif`; ctx.textAlign = 'center';
    ctx.fillText(S.uvbBlocked, 540, 1340);
  } else {
    for (let r = 0; r < 3; r++) {
      const ry = 690 + r * 115;
      const reach = lerp(220, 880, clamp(progress * 1.4, 0, 1));
      ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 6;
      ctx.beginPath();
      for (let x = 210; x <= reach; x += 12) {
        const wy = ry + Math.sin((x - time * 240) * 0.04) * 10;
        if (x === 210) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.fillStyle = '#f6c453'; ctx.font = `900 30px 'Inter', sans-serif`; ctx.textAlign = 'center';
    ctx.fillText(snapAmt > 0.5 ? S.collagenBreak : S.uvaPenetrate, 540, 1340);
  }
  ctx.restore();
}

// SUB-SCENE 8: Window Sunburn Check (Outdoors vs Behind Glass)
export function drawNoSunburnComparison(ctx, time, progress, S = getStrings('en')) {
  drawEditorialBackdrop(ctx, 0.05);
  const pop = easeOutBack(clamp(progress * 2.5, 0, 1), 1.15);
  ctx.save();
  ctx.translate(540, 930);
  ctx.scale(pop, pop);

  for (const [cx, title, sub, col, badge] of [
    [-230, S.outdoors, S.uvbHits, '#ef4444', S.turnsRed],
    [230, S.behindGlass, S.uvbBlocked100, '#6ee7b7', S.noRedness],
  ]) {
    ctx.fillStyle = '#1c1714';
    drawRoundedRect(ctx, cx - 195, -240, 390, 480, 24); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();

    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, -50, 74, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = `900 28px 'Inter', sans-serif`; ctx.textAlign = 'center';
    ctx.fillText(title, cx, -170);
    ctx.fillStyle = '#94a3b8'; ctx.font = `600 20px 'Inter', sans-serif`;
    ctx.fillText(sub, cx, 75);

    ctx.fillStyle = col;
    drawRoundedRect(ctx, cx - 130, 120, 260, 62, 16); ctx.fill();
    ctx.fillStyle = '#15110e'; ctx.font = `900 24px 'Inter', sans-serif`;
    ctx.fillText(badge, cx, 160);
  }
  ctx.restore();
}

// SUB-SCENES 11, 12, 13: Car Windshield vs Side Window Lab Test
export function drawCarWindowTest(ctx, time, progress, stage = 'overview', S = getStrings('en')) {
  drawEditorialBackdrop(ctx, 0.06);
  ctx.save();
  ctx.translate(540, 880);

  // Sleek Top-Down Sedan Silhouette
  ctx.fillStyle = '#252a34'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
  drawRoundedRect(ctx, -195, -340, 390, 680, 95); ctx.fill(); ctx.stroke();

  // Side Mirrors
  drawRoundedRect(ctx, -230, -140, 34, 24, 8); ctx.fill();
  drawRoundedRect(ctx, 196, -140, 34, 24, 8); ctx.fill();

  // Windshield
  ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-155, -165); ctx.quadraticCurveTo(0, -225, 155, -165);
  ctx.lineTo(135, -75); ctx.lineTo(-135, -75); ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Left Side Window
  ctx.fillStyle = 'rgba(246, 196, 83, 0.28)';
  ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 5;
  drawRoundedRect(ctx, -195, -65, 22, 220, 6); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#f6c453'; ctx.beginPath(); ctx.arc(-85, 35, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#15110e'; ctx.font = `800 18px 'Inter', sans-serif`; ctx.textAlign = 'center';
  ctx.fillText(S.driver, -85, 42);

  for (let i = -1; i <= 1; i++) {
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(i * 65, -450); ctx.lineTo(i * 65, -205); ctx.stroke();
  }

  const passAmt = stage === 'windshield' ? 0.2 : clamp(progress * 1.4, 0, 1);
  for (let i = 0; i < 3; i++) {
    const py = -15 + i * 50;
    ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-380, py); ctx.lineTo(lerp(-205, -75, passAmt), py); ctx.stroke();
  }

  ctx.fillStyle = '#1c1815'; drawRoundedRect(ctx, -400, 390, 380, 145, 20); ctx.fill();
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#38bdf8'; ctx.font = `800 22px 'Inter', sans-serif`; ctx.fillText(S.windshield, -210, 440);
  ctx.fillStyle = '#ffffff'; ctx.font = `900 40px 'JetBrains Mono', monospace`; ctx.fillText(S.blocked96, -210, 498);

  ctx.fillStyle = '#1c1815'; drawRoundedRect(ctx, 20, 390, 380, 145, 20); ctx.fill();
  ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#f6c453'; ctx.font = `800 22px 'Inter', sans-serif`; ctx.fillText(S.sideWindow, 210, 440);
  ctx.fillStyle = '#ffffff'; ctx.font = `900 40px 'JetBrains Mono', monospace`;
  ctx.fillText(stage === 'side' && progress > 0.45 ? S.over50Cars : S.threeInTen, 210, 498);
  ctx.restore();
}

// SUB-SCENE 14: Right-Hand Traffic & Left-Side Clinical Cancer Risk
export function drawRightHandTrafficRisk(ctx, time, progress, S = getStrings('en')) {
  drawEditorialBackdrop(ctx, 0.05);
  ctx.save();
  ctx.translate(540, 920);

  ctx.fillStyle = '#2b2521';
  ctx.beginPath(); ctx.arc(0, -210, 74, 0, Math.PI * 2); ctx.fill();
  drawRoundedRect(ctx, -135, -120, 270, 380, 52); ctx.fill();

  ctx.save();
  ctx.beginPath(); ctx.rect(-240, -320, 240, 620); ctx.clip();
  ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
  ctx.beginPath(); ctx.arc(0, -210, 74, 0, Math.PI * 2); ctx.fill();
  drawRoundedRect(ctx, -135, -120, 270, 380, 52); ctx.fill();
  ctx.restore();

  const pulse = 18 + Math.sin(time * 6) * 6;
  for (const [mx, my] of [[-42, -205], [-108, 35]]) {
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(mx, my, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fca5a5'; ctx.beginPath(); ctx.arc(mx, my, 8, 0, Math.PI * 2); ctx.fill();
  }

  ctx.strokeStyle = '#f6c453'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
  ctx.beginPath(); ctx.moveTo(0, -310); ctx.lineTo(0, 280); ctx.stroke(); ctx.setLineDash([]);

  ctx.fillStyle = '#ef4444'; ctx.font = `900 28px 'Inter', sans-serif`; ctx.textAlign = 'center';
  ctx.fillText(S.leftDriverWindow, 0, 355);
  ctx.fillStyle = '#cbd5e1'; ctx.font = `700 24px 'Inter', sans-serif`;
  ctx.fillText(S.rightHandTraffic, 0, 398);
  ctx.restore();
}

// SUB-SCENES 17 & 18: Phone Share Sheet + Follow Card
export function drawPhoneShareFollow(ctx, time, progress, S = getStrings('en')) {
  drawEditorialBackdrop(ctx, 0.04);
  const pop = easeOutBack(clamp(progress * 2.5, 0, 1), 1.15);
  ctx.save();
  ctx.translate(540, 1020);
  ctx.scale(pop, pop);

  ctx.fillStyle = '#18181b';
  drawRoundedRect(ctx, -325, -540, 650, 1140, 64); ctx.fill();
  ctx.strokeStyle = '#52525b'; ctx.lineWidth = 8; ctx.stroke();

  ctx.save();
  ctx.beginPath(); drawRoundedRect(ctx, -300, -515, 600, 420, 48); ctx.clip();
  ctx.fillStyle = '#211914'; ctx.fillRect(-300, -515, 600, 420);
  drawSplitFacePortrait(ctx, 0, -295, 0.72, time, 1, { showLabels: false });
  ctx.restore();

  ctx.fillStyle = '#27272a';
  drawRoundedRect(ctx, -300, -65, 600, 620, 36); ctx.fill();

  ctx.fillStyle = '#f4f4f5'; ctx.font = `800 28px 'Inter', sans-serif`; ctx.textAlign = 'center';
  ctx.fillText(S.labName, 0, 15);
  ctx.fillStyle = '#a1a1aa'; ctx.font = `600 20px 'Inter', sans-serif`;
  ctx.fillText(S.labSub, 0, 50);

  const sent = progress > 0.35;
  const followed = progress > 0.68;

  ctx.fillStyle = sent ? '#6ee7b7' : '#f6c453';
  drawRoundedRect(ctx, -240, 125, 480, 90, 22); ctx.fill();
  ctx.fillStyle = '#15110e'; ctx.font = `900 30px 'Inter', sans-serif`;
  ctx.fillText(sent ? S.sentBtn : S.sendBtn, 0, 180);

  ctx.fillStyle = followed ? '#38bdf8' : '#3f3f46';
  drawRoundedRect(ctx, -240, 250, 480, 90, 22); ctx.fill();
  ctx.fillStyle = followed ? '#15110e' : '#ffffff';
  ctx.fillText(followed ? S.followingBtn : S.followBtn, 0, 305);

  ctx.restore();
}
