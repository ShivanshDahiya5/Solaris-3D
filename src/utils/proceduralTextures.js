import * as THREE from 'three';

function makeCanvas(size = 512, height = size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx, size, height };
}