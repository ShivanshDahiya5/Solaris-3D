import * as THREE from 'three';

function makeCanvas(size = 512, height = size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx, size, height };
}

function toTexture(canvas, { repeatX = 1, repeatY = 1, wrapS = THREE.RepeatWrapping, wrapT = THREE.ClampToEdgeWrapping } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = wrapS;
  tex.wrapT = wrapT;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

function addNoise(ctx, w, h, alpha = 0.08, density = 12000) {
  for (let i = 0; i < density; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const a = Math.random() * alpha;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(x, y, 1, 1);
    if (Math.random() > 0.5) {
      ctx.fillStyle = `rgba(0,0,0,${a * 0.8})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
  }
}

function drawCraters(ctx, w, h, count, minR, maxR, colorA, colorB) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = minR + Math.random() * (maxR - minR);
    const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.2, x, y, r);
    g.addColorStop(0, colorA);
    g.addColorStop(0.7, colorB);
    g.addColorStop(1, 'rgba(0,0,0,0.08)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}