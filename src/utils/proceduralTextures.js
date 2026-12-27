import * as THREE from 'three';

/**
 * Generates lightweight procedural CanvasTextures so architectural materials
 * (limestone plaster, oak timber, terracotta roof tiles, cobble pavers, meadow grass)
 * have tactile grain and soft roughness variation without external network assets.
 */

function makeSeededRandom(seed = 42) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function configureTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export function createCampusTextures() {
  // 1. Warm Limestone / Plaster Wall
  const plasterCanvas = document.createElement('canvas');
  plasterCanvas.width = 256;
  plasterCanvas.height = 256;
  const pCtx = plasterCanvas.getContext('2d');
  pCtx.fillStyle = '#f2eadc';
  pCtx.fillRect(0, 0, 256, 256);
  const rand1 = makeSeededRandom(11);
  for (let i = 0; i < 2400; i++) {
    const x = rand1() * 256;
    const y = rand1() * 256;
    const w = 2 + rand1() * 14;
    const h = 1 + rand1() * 6;
    const shade = 218 + Math.floor(rand1() * 26);
    pCtx.fillStyle = `rgba(${shade}, ${shade - 8}, ${shade - 22}, 0.16)`;
    pCtx.fillRect(x, y, w, h);
  }
  // Subtle ashlar masonry courses
  pCtx.strokeStyle = 'rgba(130, 118, 100, 0.09)';
  pCtx.lineWidth = 1;
  for (let y = 0; y < 256; y += 32) {
    pCtx.beginPath();
    pCtx.moveTo(0, y);
    pCtx.lineTo(256, y);
    pCtx.stroke();
    const offset = ((y / 32) % 2) * 32;
    for (let x = offset; x < 256; x += 64) {
      pCtx.beginPath();
      pCtx.moveTo(x, y);
      pCtx.lineTo(x, y + 32);
      pCtx.stroke();
    }
  }

  // 2. Natural Oak Timber
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 256;
  woodCanvas.height = 256;
  const wCtx = woodCanvas.getContext('2d');
  wCtx.fillStyle = '#a97a4b';
  wCtx.fillRect(0, 0, 256, 256);
  const rand2 = makeSeededRandom(23);
  for (let y = 0; y < 256; y += 2) {
    const dark = rand2() > 0.5 ? 'rgba(92, 58, 30, 0.14)' : 'rgba(218, 178, 130, 0.14)';
    wCtx.fillStyle = dark;
    wCtx.fillRect(0, y, 256, 1 + rand2() * 2);
  }
  wCtx.strokeStyle = 'rgba(72, 46, 24, 0.2)';
  for (let x = 0; x < 256; x += 32) {
    wCtx.beginPath();
    wCtx.moveTo(x, 0);
    wCtx.lineTo(x, 256);
    wCtx.stroke();
  }

  // 3. Stone Paver Path
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 256;
  stoneCanvas.height = 256;
  const sCtx = stoneCanvas.getContext('2d');
  sCtx.fillStyle = '#d3c9b7';
  sCtx.fillRect(0, 0, 256, 256);
  const rand3 = makeSeededRandom(37);
  for (let row = 0; row < 8; row++) {
    const y = row * 32;
    const offset = (row % 2) * 20;
    for (let col = -1; col < 7; col++) {
      const x = col * 42 + offset;
      const r = 196 + Math.floor(rand3() * 28);
      const g = r - 8 - Math.floor(rand3() * 6);
      const b = g - 14 - Math.floor(rand3() * 8);
      sCtx.fillStyle = `rgb(${r},${g},${b})`;
      sCtx.fillRect(x + 2, y + 2, 38, 28);
    }
  }

  // 4. Organic Meadow Grass
  const grassCanvas = document.createElement('canvas');
  grassCanvas.width = 512;
  grassCanvas.height = 512;
  const gCtx = grassCanvas.getContext('2d');
  gCtx.fillStyle = '#879f6d';
  gCtx.fillRect(0, 0, 512, 512);
  const rand4 = makeSeededRandom(53);
  for (let i = 0; i < 4200; i++) {
    const x = rand4() * 512;
    const y = rand4() * 512;
    const r = 3 + rand4() * 14;
    const pick = rand4();
    if (pick < 0.45) {
      gCtx.fillStyle = 'rgba(116, 144, 92, 0.16)';
    } else if (pick < 0.85) {
      gCtx.fillStyle = 'rgba(154, 174, 118, 0.14)';
    } else {
      gCtx.fillStyle = 'rgba(176, 166, 120, 0.11)';
    }
    gCtx.beginPath();
    gCtx.arc(x, y, r, 0, Math.PI * 2);
    gCtx.fill();
  }

  // 5. Terracotta Roof Tiles
  const roofCanvas = document.createElement('canvas');
  roofCanvas.width = 256;
  roofCanvas.height = 256;
  const rCtx = roofCanvas.getContext('2d');
  rCtx.fillStyle = '#aa5c38';
  rCtx.fillRect(0, 0, 256, 256);
  const rand5 = makeSeededRandom(71);
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 24) {
      const shade = Math.floor((rand5() - 0.5) * 26);
      rCtx.fillStyle = `rgb(${172 + shade}, ${92 + Math.floor(shade * 0.6)}, ${56 + Math.floor(shade * 0.5)})`;
      rCtx.fillRect(x + 1, y + 1, 22, 14);
    }
    rCtx.fillStyle = 'rgba(65, 30, 16, 0.18)';
    rCtx.fillRect(0, y + 14, 256, 2);
  }

  return {
    plaster: configureTexture(plasterCanvas, 2, 1.5, true),
    wood: configureTexture(woodCanvas, 1.5, 1.5, true),
    stone: configureTexture(stoneCanvas, 4, 4, true),
    grass: configureTexture(grassCanvas, 22, 22, true),
    terracotta: configureTexture(roofCanvas, 3, 2, true),
  };
}
