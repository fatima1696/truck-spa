import { renderTimelineScene } from './scenes.js';
import { drawSyncedCaptions } from './captions.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

let captionsData = { duration: 84.84, phrases: [] };

export function renderFrameAt(t) {
  ctx.clearRect(0, 0, 1080, 1920);
  renderTimelineScene(ctx, t, captionsData);
  drawSyncedCaptions(ctx, captionsData, t);
}

window.setTime = function (t) {
  renderFrameAt(Number(t) || 0);
};

async function init() {
  try {
    const res = await fetch('./captions.json');
    if (res.ok) captionsData = await res.json();
  } catch (err) {
    console.warn('captions.json not found yet, using fallback timeline:', err);
  }
  renderFrameAt(0);
  window.__READY__ = true;
}

init();
