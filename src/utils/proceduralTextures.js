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