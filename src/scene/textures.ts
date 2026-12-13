import * as THREE from 'three';

export interface SceneTextures {
  floorTrack: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  cockpitCluster: THREE.CanvasTexture;
  projectInfotainment: THREE.CanvasTexture;
  projectAutomation: THREE.CanvasTexture;
  projectBackend: THREE.CanvasTexture;
  contactFolio: THREE.CanvasTexture;
  dispose: () => void;
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeat?: [number, number],
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

function makeFloorTrackCanvas(): HTMLCanvasElement {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Matte dark automotive showroom asphalt/concrete tone
  ctx.fillStyle = '#0C1016';
  ctx.fillRect(0, 0, size, size);

  // Calibrated studio tile grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
  ctx.lineWidth = 1;
  const step = size / 8;
  for (let i = 0; i <= 8; i++) {
    const p = i * step + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Subtle automotive proving-ground directional lane chevrons & alignment ticks
  ctx.strokeStyle = 'rgba(229, 154, 56, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size * 0.36);
  ctx.moveTo(size / 2, size * 0.64);
  ctx.lineTo(size / 2, size);
  ctx.stroke();

  // Outer bay calibration hairline
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(1, 1, size - 2, size - 2);

  return canvas;
}

function makeContactShadowCanvas(): HTMLCanvasElement {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.38)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function makeCockpitClusterCanvas(): HTMLCanvasElement {
  const w = 1024;
  const h = 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep automotive OLED instrument cluster backing
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0B1018');
  bg.addColorStop(1, '#121A28');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top horizon line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(36, 54);
  ctx.lineTo(w - 36, 54);
  ctx.stroke();

  // Draw twin automotive speedometer & tachometer circular gauges on the left
  const drawDial = (cx: number, cy: number, r: number, fillRatio: number) => {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    const endAngle = Math.PI * 0.78 + fillRatio * (Math.PI * 1.44);
    ctx.strokeStyle = '#E59A38';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.78, endAngle);
    ctx.stroke();

    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * 0.78 + (i / 12) * (Math.PI * 1.44);
      const r0 = r - 20;
      const r1 = r - (i % 3 === 0 ? 7 : 13);
      ctx.strokeStyle =
        i / 12 <= fillRatio ? 'rgba(229, 154, 56, 0.8)' : 'rgba(148, 163, 184, 0.32)';
      ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // Precision needle
    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(endAngle) * (r - 24), cy + Math.sin(endAngle) * (r - 24));
    ctx.stroke();

    ctx.fillStyle = '#E59A38';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  };

  drawDial(175, 232, 108, 0.64);
  drawDial(430, 232, 92, 0.48);

  // Center lane-assist & navigation path graphic
  ctx.strokeStyle = 'rgba(229, 154, 56, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(575, 345);
  ctx.quadraticCurveTo(630, 220, 665, 110);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(735, 345);
  ctx.quadraticCurveTo(685, 220, 680, 110);
  ctx.stroke();

  // Right side: Android Automotive Infotainment modular UI cards
  const drawCard = (x: number, y: number, cw: number, ch: number, accent: boolean) => {
    ctx.fillStyle = accent ? 'rgba(229, 154, 56, 0.12)' : 'rgba(255, 255, 255, 0.04)';
    ctx.strokeStyle = accent ? 'rgba(229, 154, 56, 0.6)' : 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cw, ch, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent ? '#E59A38' : 'rgba(203, 213, 225, 0.35)';
    ctx.beginPath();
    ctx.roundRect(x + 18, y + 20, cw * 0.42, 10, 4);
    ctx.fill();

    ctx.fillStyle = 'rgba(203, 213, 225, 0.22)';
    ctx.beginPath();
    ctx.roundRect(x + 18, y + 42, cw * 0.72, 8, 4);
    ctx.fill();
  };

  drawCard(770, 92, 214, 120, true);
  drawCard(770, 234, 214, 126, false);

  return canvas;
}

function makeProjectPanelCanvas(variant: 'infotainment' | 'automation' | 'backend'): HTMLCanvasElement {
  const w = 640;
  const h = 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F1520';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  if (variant === 'infotainment') {
    // Automotive Android Infotainment XML layout schematic
    ctx.fillStyle = 'rgba(229, 154, 56, 0.14)';
    ctx.strokeStyle = '#E59A38';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(44, 48, 155, 324, 10);
    ctx.fill();
    ctx.stroke();

    const panes = [
      { x: 222, y: 48, pw: 374, ph: 150 },
      { x: 222, y: 218, pw: 176, ph: 154 },
      { x: 420, y: 218, pw: 176, ph: 154 },
    ];
    panes.forEach((p, idx) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.strokeStyle = idx === 0 ? 'rgba(229, 154, 56, 0.55)' : 'rgba(148, 163, 184, 0.22)';
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.pw, p.ph, 10);
      ctx.fill();
      ctx.stroke();
    });

    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i === 0 ? '#E59A38' : 'rgba(203, 213, 225, 0.28)';
      ctx.beginPath();
      ctx.roundRect(66, 86 + i * 64, 110, 26, 6);
      ctx.fill();
    }
  } else if (variant === 'automation') {
    // Robot Framework automotive module test verification rows
    for (let r = 0; r < 5; r++) {
      const y = 62 + r * 62;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(48, y, 544, 44, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = r % 2 === 0 ? '#E59A38' : '#64748B';
      ctx.beginPath();
      ctx.roundRect(64, y + 15, 72, 14, 4);
      ctx.fill();

      ctx.fillStyle = 'rgba(203, 213, 225, 0.3)';
      ctx.beginPath();
      ctx.roundRect(156, y + 17, 250 + ((r * 37) % 110), 10, 4);
      ctx.fill();

      ctx.fillStyle = '#E59A38';
      ctx.beginPath();
      ctx.arc(562, y + 22, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Web & REST API architecture node diagram
    const nodes = [
      { x: 110, y: 120 },
      { x: 320, y: 120 },
      { x: 530, y: 120 },
      { x: 215, y: 290 },
      { x: 425, y: 290 },
    ];
    ctx.strokeStyle = 'rgba(229, 154, 56, 0.45)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(110, 120);
    ctx.lineTo(530, 120);
    ctx.moveTo(110, 120);
    ctx.lineTo(215, 290);
    ctx.lineTo(320, 120);
    ctx.lineTo(425, 290);
    ctx.lineTo(530, 120);
    ctx.stroke();

    nodes.forEach((n, idx) => {
      ctx.fillStyle = idx === 1 ? '#E59A38' : '#1E293B';
      ctx.strokeStyle = '#E59A38';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(n.x - 42, n.y - 26, 84, 52, 10);
      ctx.fill();
      ctx.stroke();
    });
  }

  return canvas;
}

function makeContactFolioCanvas(): HTMLCanvasElement {
  const w = 512;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#141923');
  grad.addColorStop(1, '#0E121A');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(229, 154, 56, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(38, 38, w - 76, h - 76);

  ctx.fillStyle = '#E59A38';
  ctx.fillRect(72, 86, 110, 10);

  ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
  ctx.fillRect(72, 118, 280, 12);
  ctx.fillRect(72, 144, 210, 8);

  const rows = [210, 260, 310, 380, 430, 480, 550];
  rows.forEach((ry, idx) => {
    ctx.fillStyle = idx % 3 === 0 ? 'rgba(229, 154, 56, 0.5)' : 'rgba(148, 163, 184, 0.2)';
    const rw = idx % 3 === 0 ? 140 : 340 - (idx % 2) * 70;
    ctx.fillRect(72, ry, rw, idx % 3 === 0 ? 8 : 10);
  });

  return canvas;
}

export function createSceneTextures(renderer: THREE.WebGLRenderer): SceneTextures {
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

  const floorTrack = finalizeTexture(makeFloorTrackCanvas(), maxAniso, [24, 38]);
  const contactShadow = finalizeTexture(makeContactShadowCanvas(), 1);
  const cockpitCluster = finalizeTexture(makeCockpitClusterCanvas(), maxAniso);
  const projectInfotainment = finalizeTexture(makeProjectPanelCanvas('infotainment'), maxAniso);
  const projectAutomation = finalizeTexture(makeProjectPanelCanvas('automation'), maxAniso);
  const projectBackend = finalizeTexture(makeProjectPanelCanvas('backend'), maxAniso);
  const contactFolio = finalizeTexture(makeContactFolioCanvas(), maxAniso);

  return {
    floorTrack,
    contactShadow,
    cockpitCluster,
    projectInfotainment,
    projectAutomation,
    projectBackend,
    contactFolio,
    dispose() {
      floorTrack.dispose();
      contactShadow.dispose();
      cockpitCluster.dispose();
      projectInfotainment.dispose();
      projectAutomation.dispose();
      projectBackend.dispose();
      contactFolio.dispose();
    },
  };
}
