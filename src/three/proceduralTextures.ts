import * as THREE from 'three';
import { DialStyleOption } from './types';

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = maxAnisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createGenevaStripesTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const stripeCount = 12;
  const stripeW = size / stripeCount;

  for (let i = 0; i < stripeCount; i++) {
    const x = i * stripeW;
    const grad = ctx.createLinearGradient(x, 0, x + stripeW, 0);
    grad.addColorStop(0, '#5a5d62');
    grad.addColorStop(0.18, '#93969b');
    grad.addColorStop(0.55, '#787b80');
    grad.addColorStop(0.92, '#4a4d52');
    grad.addColorStop(1, '#3c3f44');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, stripeW, size);

    const rGrad = rCtx.createLinearGradient(x, 0, x + stripeW, 0);
    rGrad.addColorStop(0, '#555555');
    rGrad.addColorStop(0.3, '#2d2d2d');
    rGrad.addColorStop(0.8, '#666666');
    rGrad.addColorStop(1, '#444444');
    rCtx.fillStyle = rGrad;
    rCtx.fillRect(x, 0, stripeW, size);
  }

  // Subtle curved abrasive grain lines
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  for (let y = 0; y < size; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.33, y + 6, size * 0.66, y - 6, size, y);
    ctx.stroke();
  }

  return {
    map: configureTexture(colorCanvas, true, maxAnisotropy, 1, 1),
    roughnessMap: configureTexture(roughCanvas, false, maxAnisotropy, 1, 1),
  };
}

export function createPerlageTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#24262b';
  ctx.fillRect(0, 0, size, size);

  const step = 28;
  for (let y = 0; y <= size + step; y += step * 0.72) {
    for (let x = 0; x <= size + step; x += step * 0.85) {
      const offsetX = Math.floor(y / step) % 2 === 0 ? 0 : step * 0.42;
      const cx = x + offsetX;
      const cy = y;
      const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, step * 0.65);
      grad.addColorStop(0, 'rgba(191,193,195,0.22)');
      grad.addColorStop(0.55, 'rgba(120,124,130,0.08)');
      grad.addColorStop(1, 'rgba(20,21,24,0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, step * 0.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.arc(cx, cy, step * 0.45, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  return configureTexture(canvas, true, maxAnisotropy, 1, 1);
}

export function createBrushedMetalRoughnessTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#404040';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const v = 42 + Math.floor(Math.sin(y * 1.7) * 14 + ((y * 37) % 22));
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }

  return configureTexture(canvas, false, maxAnisotropy, 2, 2);
}

export function createDialTrackTexture(
  dialStyle: DialStyleOption,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  const isIvory = dialStyle === 'ivory';
  const isBlue = dialStyle === 'midnight-blue';
  const isObsidian = dialStyle === 'obsidian-black';

  // Background disc for solid/semi-open dials
  if (dialStyle !== 'skeleton') {
    const bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.49);
    if (isIvory) {
      bgGrad.addColorStop(0, '#f5f0e3');
      bgGrad.addColorStop(0.75, '#e8e0cc');
      bgGrad.addColorStop(1, '#cfc3a9');
    } else if (isBlue) {
      bgGrad.addColorStop(0, '#132442');
      bgGrad.addColorStop(0.7, '#0c182d');
      bgGrad.addColorStop(1, '#070e1c');
    } else if (isObsidian) {
      bgGrad.addColorStop(0, '#15171c');
      bgGrad.addColorStop(0.75, '#0b0c0f');
      bgGrad.addColorStop(1, '#060708');
    }
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
    ctx.fill();

    // Subtle radial sunray texture
    for (let i = 0; i < 360; i += 2) {
      const a = (i * Math.PI) / 180;
      ctx.strokeStyle = isIvory
        ? 'rgba(128, 105, 74, 0.045)'
        : 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * size * 0.48, cy + Math.sin(a) * size * 0.48);
      ctx.stroke();
    }
  } else {
    // Skeleton outer chapter ring only
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
    ctx.arc(cx, cy, size * 0.375, 0, Math.PI * 2, true);
    ctx.fillStyle = '#111317';
    ctx.fill();
    ctx.restore();
  }

  // Open-heart aperture mask on solid/semi-skeleton dials at 4-6 o'clock and 12 o'clock
  if (dialStyle !== 'skeleton') {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    // Balance aperture around 2 o'clock / 4 o'clock
    ctx.beginPath();
    ctx.arc(cx + size * 0.16, cy - size * 0.05, size * 0.115, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Gold/Silver bezel ring around open-heart aperture
    ctx.strokeStyle = isBlue ? '#BFC1C3' : '#C6A66B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx + size * 0.16, cy - size * 0.05, size * 0.115, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Precision minute/second track
  const tickColor = isIvory ? '#141518' : isBlue ? '#E6E9EE' : '#F0EBDD';
  const accentColor = isBlue ? '#BFC1C3' : '#C6A66B';

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.465, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.39, 0, Math.PI * 2);
  ctx.strokeStyle = isIvory ? 'rgba(20,21,24,0.22)' : 'rgba(198,166,107,0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const rOut = size * 0.458;
    const rIn = isHour ? size * 0.422 : size * 0.44;
    ctx.strokeStyle = isHour ? accentColor : tickColor;
    ctx.lineWidth = isHour ? 4.5 : 1.75;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rIn, cy + Math.sin(angle) * rIn);
    ctx.lineTo(cx + Math.cos(angle) * rOut, cy + Math.sin(angle) * rOut);
    ctx.stroke();
  }

  // Minute numerals (05, 10, ..., 60)
  ctx.fillStyle = isIvory ? '#3c3a35' : '#BFC1C3';
  ctx.font = '500 21px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let m = 5; m <= 60; m += 5) {
    const angle = (m / 60) * Math.PI * 2 - Math.PI / 2;
    const rText = size * 0.402;
    const label = m === 60 ? '60' : String(m).padStart(2, '0');
    ctx.fillText(label, cx + Math.cos(angle) * rText, cy + Math.sin(angle) * rText);
  }

  // Brand typography on non-skeleton dials
  if (dialStyle !== 'skeleton') {
    ctx.fillStyle = isIvory ? '#141518' : '#F0EBDD';
    ctx.font = '600 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('C H R O N O S', cx, cy - size * 0.16);

    ctx.fillStyle = accentColor;
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('CALIBRE CH-01 · AUTOMATIC', cx, cy + size * 0.22);
  }

  return configureTexture(canvas, true, maxAnisotropy);
}

export function createLeatherTexture(
  hexColor: string,
  maxAnisotropy: number
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = hexColor;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Alligator scale pattern
  const rows = 9;
  const cols = 6;
  const cellW = size / cols;
  const cellH = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jitterX = ((r * 17 + c * 31) % 7) - 3;
      const jitterY = ((r * 23 + c * 13) % 7) - 3;
      const x = c * cellW + 4 + jitterX;
      const y = r * cellH + 4 + jitterY;
      const w = cellW - 8;
      const h = cellH - 8;

      ctx.fillStyle = 'rgba(255,255,255,0.045)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0,0,0,0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.stroke();

      bCtx.fillStyle = '#c8c8c8';
      bCtx.beginPath();
      bCtx.roundRect(x, y, w, h, 8);
      bCtx.fill();

      bCtx.strokeStyle = '#1d1d1d';
      bCtx.lineWidth = 4;
      bCtx.beginPath();
      bCtx.roundRect(x, y, w, h, 8);
      bCtx.stroke();
    }
  }

  // Fine side stitching lines
  ctx.strokeStyle = 'rgba(240, 235, 221, 0.45)';
  ctx.setLineDash([8, 6]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(24, 0);
  ctx.lineTo(24, size);
  ctx.moveTo(size - 24, 0);
  ctx.lineTo(size - 24, size);
  ctx.stroke();

  return {
    map: configureTexture(colorCanvas, true, maxAnisotropy, 1, 2),
    bumpMap: configureTexture(bumpCanvas, false, maxAnisotropy, 1, 2),
  };
}

export function createMainspringTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#101216';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#7e838c';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 14; a += 0.1) {
    const r = 18 + (a / (Math.PI * 14)) * (size * 0.4);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  return configureTexture(canvas, true, maxAnisotropy);
}

export function createCaseBackEngravingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#1d1f24';
  ctx.fillRect(0, 0, size, size);

  // Concentric brushed gradient
  const grad = ctx.createRadialGradient(cx, cy, size * 0.32, cx, cy, size * 0.5);
  grad.addColorStop(0, '#44464b');
  grad.addColorStop(0.5, '#2b2d32');
  grad.addColorStop(1, '#1a1c20');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const text = 'CHRONOS  ·  CALIBRE CH-01  ·  SAPPHIRE CRYSTAL  ·  DEMONSTRATION PIECE  ·  ';
  ctx.fillStyle = '#C6A66B';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const r = size * 0.43;
  for (let i = 0; i < text.length; i++) {
    const angle = (i / text.length) * Math.PI * 2 - Math.PI / 2;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(text[i], 0, 0);
    ctx.restore();
  }

  return configureTexture(canvas, true, maxAnisotropy);
}
