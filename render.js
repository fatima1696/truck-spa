// Fast Deterministic 1080x1920 30fps Playwright + FFmpeg Renderer
// Syncs SFX cues to captions.json and pipes JPEG q=96 frames to FFmpeg.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.png': 'image/png',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = cleanPath === '/' ? 'index.html' : cleanPath.replace(/^\/+/, '');
      const fullPath = path.join(ROOT, rel);
      if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function findPhraseTime(phrases, patterns, fallbackRatio, duration) {
  for (const p of phrases) {
    const text = p.words.map((w) => w.word).join(' ').toLowerCase();
    for (const pat of patterns) {
      if (pat.test(text)) return Math.max(0, p.start - 0.12);
    }
  }
  return duration * fallbackRatio;
}

function detectBeatStarts(captionsData) {
  const dur = captionsData?.duration ?? 84.84;
  const phrases = captionsData?.phrases ?? [];
  const b2 = findPhraseTime(phrases, [/\bhere'?s\s*why\b/i, /\btwo\s*kinds\b/i, /\bpor\s*qué\b/i, /\bluz\s*del\s*sol\b/i], 0.252, dur);
  const b3 = findPhraseTime(phrases, [/\bbut\s*the\s*long\b/i, /\blong\s*rays\b/i, /\brayos\s*largos\b/i], 0.398, dur);
  const b4 = findPhraseTime(phrases, [/\bcar'?s\s*side\s*window\b/i, /\blets\s*more\s*through\b/i, /\bventanilla\s*lateral\b/i], 0.518, dur);
  const b5 = findPhraseTime(phrases, [/\bthat'?s\s*why\b/i, /\bdrive\s*on\s*the\s*right\b/i, /\bpor\s*eso\b/i, /\bconduce\s*por\s*la\s*derecha\b/i], 0.695, dur);
  const b6 = findPhraseTime(phrases, [/\bso\s*if\s*you\s*drive\b/i, /\bput\s*sunscreen\b/i, /\bsi\s*conduces\b/i, /\bprotector\s*solar\b/i], 0.785, dur);
  const b7 = findPhraseTime(phrases, [/\b28\s*years\s*by\b/i, /\btwenty[- ]eight\s*years\s*by\b/i, /\b28\s*años\s*junto\b/i, /\bveintiocho\s*años\b/i], 0.842, dur);
  const b8 = findPhraseTime(phrases, [/\bsend\s*this\b/i, /\bfollow\s*me\b/i, /\benvíaselo\b/i, /\bsígueme\b/i], 0.912, dur);
  return { dur, b2, b3, b4, b5, b6, b7, b8 };
}

function mixAudioMaster(beats) {
  const voicePath = path.join(ROOT, 'audio', 'voiceover.mp3');
  const sfxDir = path.join(ROOT, 'audio', 'sfx');
  const padPath = path.join(sfxDir, 'ambient_pad.wav');
  const outWav = path.join(ROOT, 'audio', 'mixed_master.wav');

  if (!fs.existsSync(voicePath)) {
    throw new Error(`Missing voiceover at ${voicePath}`);
  }

  const cues = [
    ['whoosh_in.wav', 0.12],
    ['truck_rumble.wav', 0.45],
    ['calendar_tick.wav', 2.2],
    ['pop_ui.wav', beats.b2 * 0.45],
    ['whip_pan.wav', beats.b2],
    ['glass_ping.wav', beats.b2 + 3.8],
    ['whip_pan.wav', beats.b3],
    ['uv_beam.wav', beats.b3 + 0.6],
    ['fiber_snap.wav', beats.b3 + 4.8],
    ['whip_pan.wav', beats.b4],
    ['pop_ui.wav', beats.b4 + 1.8],
    ['glass_ping.wav', beats.b4 + 4.0],
    ['whip_pan.wav', beats.b5],
    ['pop_ui.wav', beats.b5 + 2.2],
    ['whip_pan.wav', beats.b6],
    ['shield_shimmer.wav', beats.b6 + 1.0],
    ['whip_pan.wav', beats.b7],
    ['whoosh_in.wav', beats.b8],
    ['pop_ui.wav', beats.b8 + 1.4],
    ['pop_ui.wav', Math.max(0, beats.dur - 3.2)],
  ].filter(([file]) => fs.existsSync(path.join(sfxDir, file)));

  const args = ['-y', '-i', voicePath];
  const filterParts = ['[0:a]volume=1.0[vo]'];
  const mixLabels = ['[vo]'];
  let idx = 1;

  if (fs.existsSync(padPath)) {
    args.push('-i', padPath);
    filterParts.push(`[${idx}:a]volume=-26dB[pad]`);
    mixLabels.push('[pad]');
    idx++;
  }

  for (const [file, timeSec] of cues) {
    args.push('-i', path.join(sfxDir, file));
    const ms = Math.max(0, Math.round(timeSec * 1000));
    filterParts.push(`[${idx}:a]adelay=${ms}|${ms},volume=-15dB[s${idx}]`);
    mixLabels.push(`[s${idx}]`);
    idx++;
  }

  const filter = `${filterParts.join(';')};${mixLabels.join('')}amix=inputs=${mixLabels.length}:duration=first:normalize=0,alimiter=limit=0.95[out]`;
  args.push('-filter_complex', filter, '-map', '[out]', '-ar', '44100', '-ac', '2', outWav);

  execFileSync('ffmpeg', args, { stdio: 'inherit' });
  console.log(`[audio] Mixed voiceover + ambient pad (-26dB) + ${cues.length} SFX cues (-15dB) -> ${outWav}`);
  return outWav;
}

async function renderFullVideo() {
  const capPath = path.join(ROOT, 'captions.json');
  const captionsData = fs.existsSync(capPath)
    ? JSON.parse(fs.readFileSync(capPath, 'utf-8'))
    : { duration: 84.84, phrases: [] };

  const beats = detectBeatStarts(captionsData);
  const mixedAudio = mixAudioMaster(beats);

  const duration = beats.dur;
  const totalFrames = Math.ceil(duration * FPS);
  console.log(`[render] Exact voiceover duration = ${duration.toFixed(4)}s -> Rendering ${totalFrames} frames @ ${FPS}fps`);

  const { server, port } = await startStaticServer();
  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--disable-dev-shm-usage',
        '--no-sandbox',
      ],
    });

    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
    await page.goto(`http://127.0.0.1:${port}/index.html?headless=1`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__READY__ === true, { timeout: 15000 });

    const outMp4 = path.join(ROOT, 'output.mp4');
    const ffmpeg = spawn('ffmpeg', [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'mjpeg',
      '-r', String(FPS),
      '-i', '-',
      '-i', mixedAudio,
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '16',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-shortest',
      '-movflags', '+faststart',
      outMp4,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });

    const tStart = Date.now();
    for (let f = 0; f < totalFrames; f++) {
      const t = f / FPS;
      await page.evaluate((timeVal) => window.setTime(timeVal), t);
      const buf = await page.screenshot({ type: 'jpeg', quality: 96 });
      if (!ffmpeg.stdin.write(buf)) {
        await new Promise((r) => ffmpeg.stdin.once('drain', r));
      }
      if (f === 0 || (f + 1) % 180 === 0 || f === totalFrames - 1) {
        const pct = (((f + 1) / totalFrames) * 100).toFixed(1);
        const el = ((Date.now() - tStart) / 1000).toFixed(1);
        console.log(`[render] Frame ${f + 1}/${totalFrames} (${pct}%) — t=${t.toFixed(2)}s [${el}s]`);
      }
    }

    ffmpeg.stdin.end();
    await new Promise((resolve, reject) => {
      ffmpeg.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}`))));
    });
    console.log(`[render] Complete -> ${outMp4}`);
  } finally {
    try { if (browser) await browser.close(); } catch (_) {}
    try { server.close(); } catch (_) {}
  }
}

renderFullVideo().catch((err) => {
  console.error('[render] Fatal:', err);
  process.exit(1);
});
