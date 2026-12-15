// 18-Subscene High-Density 2.5D Documentary Timeline — 28-Year Truck Driver UV Story
// Cuts every 2.5s–4.5s with continuous zoom-ins, tactile vibration hooks, and captions.json sync.

import { clamp, lerp, smoothRange } from './math.js';
import { getStrings } from './i18n.js';
import {
  drawHighwayTruckExterior,
  drawTruckCabScene,
  drawSplitFacePortrait,
  drawSolarSpectrumSplit,
  drawUVSkinDiagram,
  drawNoSunburnComparison,
  drawCarWindowTest,
  drawRightHandTrafficRisk,
  drawPhoneShareFollow,
} from './cutaways.js';

function findPhraseTime(phrases, patterns, fallback) {
  for (const p of phrases) {
    const text = p.words.map((w) => w.word).join(' ').toLowerCase();
    for (const pat of patterns) {
      if (pat.test(text)) return Math.max(0, p.start - 0.1);
    }
  }
  return fallback;
}

let cachedKey = '';
let cachedBeats = null;

export function getBeatBoundaries(captionsData) {
  const dur = captionsData?.duration ?? 84.84;
  const phrases = captionsData?.phrases ?? [];
  const key = `${dur}_${phrases.length}`;
  if (cachedBeats && cachedKey === key) return cachedBeats;

  const b2 = findPhraseTime(phrases, [/\bhere'?s\s*why\b/i, /\btwo\s*kinds\b/i, /\bpor\s*qué\b/i, /\bluz\s*del\s*sol\b/i], dur * 0.252);
  const b3 = findPhraseTime(phrases, [/\bbut\s*the\s*long\b/i, /\blong\s*rays\b/i, /\brayos\s*largos\b/i], dur * 0.398);
  const b4 = findPhraseTime(phrases, [/\bcar'?s\s*side\s*window\b/i, /\blets\s*more\s*through\b/i, /\bventanilla\s*lateral\b/i], dur * 0.518);
  const b5 = findPhraseTime(phrases, [/\bthat'?s\s*why\b/i, /\bdrive\s*on\s*the\s*right\b/i, /\bpor\s*eso\b/i, /\bconduce\s*por\s*la\s*derecha\b/i], dur * 0.695);
  const b6 = findPhraseTime(phrases, [/\bso\s*if\s*you\s*drive\b/i, /\bput\s*sunscreen\b/i, /\bsi\s*conduces\b/i, /\bprotector\s*solar\b/i], dur * 0.785);
  const b7 = findPhraseTime(phrases, [/\b28\s*years\s*by\b/i, /\btwenty[- ]eight\s*years\s*by\b/i, /\b28\s*años\s*junto\b/i, /\bveintiocho\s*años\b/i], dur * 0.842);
  const b8 = findPhraseTime(phrases, [/\bsend\s*this\b/i, /\bfollow\s*me\b/i, /\benvíaselo\b/i, /\bsígueme\b/i], dur * 0.912);

  cachedKey = key;
  cachedBeats = { dur, b2, b3, b4, b5, b6, b7, b8 };
  return cachedBeats;
}

function applyWorldCamera(ctx, time, scale, focusX = 540, focusY = 980, viewY = 980, driftAmp = 0.8, vibeAmp = 0) {
  const s = Math.max(1.02, scale);
  const vibeX = vibeAmp > 0 ? Math.sin(time * 58) * vibeAmp : 0;
  const vibeY = vibeAmp > 0 ? Math.cos(time * 67) * vibeAmp * 0.75 : 0;
  const driftX = Math.sin(time * 0.85) * 8 * driftAmp + vibeX;
  const driftY = Math.cos(time * 0.65) * 6 * driftAmp + vibeY;

  const minFX = 540 / s;
  const maxFX = 1080 - 540 / s;
  const fx = clamp(focusX + driftX, Math.min(minFX, 540), Math.max(maxFX, 540));

  const minFY = viewY / s;
  const maxFY = 1920 - (1920 - viewY) / s;
  const fy = clamp(focusY + driftY, Math.min(minFY, viewY), Math.max(maxFY, viewY));

  ctx.fillStyle = '#120f0d';
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.translate(540, viewY);
  ctx.scale(s, s);
  ctx.translate(-fx, -fy);
}

export function renderTimelineScene(ctx, t, captionsData) {
  const B = getBeatBoundaries(captionsData);
  const S = getStrings(captionsData?.language || 'en');
  ctx.save();

  if (t < B.b2) {
    // 5 rapid sub-scenes inside Beat 1 (0 -> ~21s): Highway Truck -> Cab -> Split Scan -> Macro Wrinkles -> 25-Yr Slider
    const u = clamp(t / B.b2, 0, 1);
    if (u < 0.18) {
      const subU = u / 0.18;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.04, 1.24, subU), 540, 1040, 960, 0.9, 2.2);
      drawHighwayTruckExterior(ctx, t, subU, S);
      ctx.restore();
    } else if (u < 0.40) {
      const subU = (u - 0.18) / 0.22;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.05, 1.38, subU), 520, 880, 960, 0.85, 1.8);
      drawTruckCabScene(ctx, t, lerp(0.5, 1.0, subU), false, S);
      ctx.restore();
    } else if (u < 0.56) {
      const subU = (u - 0.40) / 0.16;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.08, 1.28, subU), 540, 920, 960, 0.7, 0);
      ctx.fillStyle = '#15110e'; ctx.fillRect(0, 0, 1080, 1920);
      drawSplitFacePortrait(ctx, 540, 940, 1.38, t, 0.35, { showLabels: true, scanY: subU, S });
      ctx.restore();
    } else if (u < 0.78) {
      const subU = (u - 0.56) / 0.22;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.22, 1.66, subU), 470, 910, 960, 0.75, 0);
      ctx.fillStyle = '#15110e'; ctx.fillRect(0, 0, 1080, 1920);
      drawSplitFacePortrait(ctx, 540, 940, 1.38, t, smoothRange(0.05, 0.7, subU), { showLabels: true, S });
      ctx.restore();
    } else {
      const subU = (u - 0.78) / 0.22;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.06, 1.24, subU), 540, 960, 960, 0.7, 0);
      ctx.fillStyle = '#15110e'; ctx.fillRect(0, 0, 1080, 1920);
      drawSplitFacePortrait(ctx, 540, 880, 1.25, t, 1.0, {
        showLabels: true,
        showTimeSlider: true,
        yearVal: lerp(1, 25, subU),
        S,
      });
      ctx.restore();
    }
  } else if (t < B.b3) {
    // 3 rapid sub-scenes inside Beat 2 (~21s -> ~34s): Spectrum Split Cards -> UVB Glass Block -> No Sunburn Check
    const u = clamp((t - B.b2) / (B.b3 - B.b2), 0, 1);
    if (u < 0.32) {
      const subU = u / 0.32;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.03, 1.18, subU), 540, 940, 960, 0.7, 0);
      drawSolarSpectrumSplit(ctx, t, subU, S);
      ctx.restore();
    } else if (u < 0.72) {
      const subU = (u - 0.32) / 0.40;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.04, 1.34, subU), 540, 920, 960, 0.7, subU > 0.25 && subU < 0.5 ? 3.5 : 0);
      drawUVSkinDiagram(ctx, t, 'uvb', subU, S);
      ctx.restore();
    } else {
      const subU = (u - 0.72) / 0.28;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.04, 1.22, subU), 540, 940, 960, 0.7, 0);
      drawNoSunburnComparison(ctx, t, subU, S);
      ctx.restore();
    }
  } else if (t < B.b4) {
    // 2 sub-scenes inside Beat 3 (~34s -> ~44s): UVA Penetrates Glass -> Macro Collagen Fiber Breakdown
    const u = clamp((t - B.b3) / (B.b4 - B.b3), 0, 1);
    if (u < 0.42) {
      const subU = u / 0.42;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.04, 1.28, subU), 490, 900, 960, 0.75, 0);
      drawUVSkinDiagram(ctx, t, 'uva', subU * 0.3, S);
      ctx.restore();
    } else {
      const subU = (u - 0.42) / 0.58;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.26, 1.72, subU), 730, 910, 960, 0.75, subU > 0.25 && subU < 0.75 ? 3.4 : 0);
      drawUVSkinDiagram(ctx, t, 'uva', 0.3 + subU * 0.7, S);
      ctx.restore();
    }
  } else if (t < B.b5) {
    // 3 sub-scenes inside Beat 4 (~44s -> ~59s): Car Overview -> Windshield 96% -> Side Window >50%
    const u = clamp((t - B.b4) / (B.b5 - B.b4), 0, 1);
    if (u < 0.30) {
      const subU = u / 0.30;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.04, 1.18, subU), 540, 940, 960, 0.7, 0);
      drawCarWindowTest(ctx, t, subU, 'overview', S);
      ctx.restore();
    } else if (u < 0.60) {
      const subU = (u - 0.30) / 0.30;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.16, 1.42, subU), 540, 760, 960, 0.7, 0);
      drawCarWindowTest(ctx, t, subU, 'windshield', S);
      ctx.restore();
    } else {
      const subU = (u - 0.60) / 0.40;
      ctx.save();
      applyWorldCamera(ctx, t, lerp(1.18, 1.46, subU), 450, 960, 960, 0.75, subU > 0.45 && subU < 0.65 ? 2.8 : 0);
      drawCarWindowTest(ctx, t, subU, 'side', S);
      ctx.restore();
    }
  } else if (t < B.b6) {
    // Beat 5: Right-Hand Traffic Risk Heatmap
    const u = clamp((t - B.b5) / (B.b6 - B.b5), 0, 1);
    ctx.save();
    applyWorldCamera(ctx, t, lerp(1.06, 1.44, u), 510, 920, 960, 0.75, 0);
    drawRightHandTrafficRisk(ctx, t, u, S);
    ctx.restore();
  } else if (t < B.b7) {
    // Beat 6: Sunscreen Shield in Cab
    const u = clamp((t - B.b6) / (B.b7 - B.b6), 0, 1);
    ctx.save();
    applyWorldCamera(ctx, t, lerp(1.06, 1.38, u), 495, 860, 960, 0.75, 0);
    drawTruckCabScene(ctx, t, 1.0, true, S);
    ctx.restore();
  } else if (t < B.b8) {
    // Beat 7: 28-Year Split-Face Recap
    const u = clamp((t - B.b7) / (B.b8 - B.b7), 0, 1);
    ctx.save();
    applyWorldCamera(ctx, t, lerp(1.12, 1.56, u), 540, 920, 960, 0.7, 0);
    ctx.fillStyle = '#15110e'; ctx.fillRect(0, 0, 1080, 1920);
    drawSplitFacePortrait(ctx, 540, 950, 1.4, t, 1.0, { showLabels: true });
    ctx.restore();
  } else {
    // Beat 8: Share + Follow CTA
    const u = clamp((t - B.b8) / Math.max(0.1, B.dur - B.b8), 0, 1);
    drawPhoneShareFollow(ctx, t, u, S);
  }

  const vig = ctx.createRadialGradient(540, 960, 500, 540, 960, 1220);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(0.78, 'rgba(10,7,5,0.18)');
  vig.addColorStop(1, 'rgba(8,6,4,0.52)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.restore();
}
