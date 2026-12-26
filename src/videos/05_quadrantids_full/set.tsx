// Full 51s Quadrantids set: Hilltop Overlook (x = 24) + Dedicated 3D Toon Deep Space World (x = -120).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'quadrantids/voice.mp3',
  bed: null,
};

const CX = 24;
const CZ = 14;
const SX = -120;
const INK = '#241726';

function mkCanvas(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (typeof document === 'undefined') return null as unknown as THREE.CanvasTexture;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeSkyTex() {
  return mkCanvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#070b22');
    gr.addColorStop(0.35, '#0e173d');
    gr.addColorStop(0.68, '#1a275c');
    gr.addColorStop(0.86, '#2a3568');
    gr.addColorStop(0.95, '#3b3c66');
    gr.addColorStop(1.0, '#181e3b');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    const hg = g.createRadialGradient(w * 0.5, h * 0.9, 10, w * 0.5, h * 0.9, w * 0.34);
    hg.addColorStop(0, 'rgba(255,190,110,0.22)');
    hg.addColorStop(0.5, 'rgba(130,110,180,0.12)');
    hg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);

    let s = 1337;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 420; i++) {
      const x = rnd() * w, y = rnd() * h * 0.82;
      const r = 0.6 + Math.pow(rnd(), 3) * 2.4;
      const a = 0.35 + rnd() * 0.65;
      g.fillStyle = i % 9 === 0 ? `rgba(170,220,255,${a})` : i % 11 === 0 ? `rgba(255,232,185,${a})` : `rgba(255,255,255,${a})`;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
  });
}

function makeDeepSpaceTex() {
  return mkCanvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#040614');
    gr.addColorStop(0.5, '#080e28');
    gr.addColorStop(1, '#040612');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Subtle cosmic nebula clouds
    for (const [nx, ny, nr, col] of [
      [0.25, 0.42, 0.28, 'rgba(55, 110, 210, 0.16)'],
      [0.65, 0.55, 0.32, 'rgba(110, 65, 195, 0.14)'],
      [0.48, 0.35, 0.24, 'rgba(45, 165, 195, 0.12)'],
    ] as [number, number, number, string][]) {
      const ng = g.createRadialGradient(nx * w, ny * h, 10, nx * w, ny * h, nr * w);
      ng.addColorStop(0, col);
      ng.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = ng;
      g.fillRect(0, 0, w, h);
    }

    let s = 4242;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 650; i++) {
      const x = rnd() * w, y = rnd() * h;
      const r = 0.5 + Math.pow(rnd(), 3.2) * 2.6;
      const a = 0.35 + rnd() * 0.65;
      g.fillStyle = i % 7 === 0 ? `rgba(155,225,255,${a})` : i % 13 === 0 ? `rgba(255,230,175,${a})` : `rgba(255,255,255,${a})`;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
  });
}

function makeEarthTex() {
  return mkCanvas(1024, 512, (g, w, h) => {
    g.fillStyle = '#143c7a';
    g.fillRect(0, 0, w, h);
    // Stylized toon continents
    g.fillStyle = '#2d7a58';
    g.strokeStyle = INK;
    g.lineWidth = 6;
    for (const [cx, cy, rx, ry, rot] of [
      [210, 170, 120, 68, -0.2],
      [480, 150, 155, 76, 0.15],
      [760, 190, 115, 62, -0.1],
      [340, 310, 95, 58, 0.25],
      [640, 325, 110, 52, -0.2],
    ]) {
      g.save();
      g.translate(cx, cy);
      g.rotate(rot);
      g.beginPath();
      g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.restore();
    }
    // Night city light clusters on continents
    g.fillStyle = '#ffd978';
    let s = 909;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) {
      g.beginPath();
      g.arc(140 + rnd() * 720, 110 + rnd() * 240, 1.5 + rnd() * 2.5, 0, Math.PI * 2);
      g.fill();
    }
    // Stylized wispy clouds
    g.fillStyle = 'rgba(235, 246, 255, 0.35)';
    for (let i = 0; i < 18; i++) {
      g.beginPath();
      g.ellipse(rnd() * w, 80 + rnd() * 340, 45 + rnd() * 80, 10 + rnd() * 14, 0, 0, Math.PI * 2);
      g.fill();
    }
  });
}

function makeCrescentTex(big = false) {
  return mkCanvas(512, 512, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    const halo = g.createRadialGradient(cx, cy, 45, cx, cy, 240);
    halo.addColorStop(0, big ? 'rgba(210,232,255,0.52)' : 'rgba(220,235,255,0.45)');
    halo.addColorStop(0.5, 'rgba(130,175,255,0.18)');
    halo.addColorStop(1, 'rgba(130,175,255,0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, w, h);

    const R = big ? 170 : 124;
    if (big) {
      // Dark earthshine side of the lunar disc with subtle craters
      g.beginPath();
      g.arc(cx, cy, R, 0, Math.PI * 2);
      g.fillStyle = '#18213e';
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 10;
      g.stroke();

      g.fillStyle = 'rgba(12, 16, 34, 0.55)';
      for (const [dx, dy, cr] of [[-40, -35, 28], [35, 20, 36], [-20, 62, 22], [58, -50, 20], [-78, 12, 18]]) {
        g.beginPath(); g.arc(cx + dx, cy + dy, cr, 0, Math.PI * 2); g.fill();
      }
    }

    // Crisp ~14% lit waning crescent limb
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const og = off.getContext('2d')!;
    og.beginPath();
    og.arc(cx, cy, R, 0, Math.PI * 2);
    og.fillStyle = '#fff8e2';
    og.fill();
    og.globalCompositeOperation = 'destination-out';
    og.beginPath();
    og.arc(cx + R * 0.34, cy - R * 0.1, R * 0.92, 0, Math.PI * 2);
    og.fill();
    g.drawImage(off, 0, 0);
  });
}

function makeMeteorTex() {
  return mkCanvas(256, 32, (g, w, h) => {
    const gr = g.createLinearGradient(0, h / 2, w, h / 2);
    gr.addColorStop(0.0, 'rgba(120,210,255,0)');
    gr.addColorStop(0.42, 'rgba(155,230,255,0.42)');
    gr.addColorStop(0.84, 'rgba(230,250,255,0.95)');
    gr.addColorStop(0.95, 'rgba(255,255,255,1)');
    gr.addColorStop(1.0, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.lineTo(w * 0.9, h * 0.18);
    g.arc(w * 0.9, h * 0.5, h * 0.32, -Math.PI / 2, Math.PI / 2);
    g.lineTo(0, h * 0.5);
    g.closePath();
    g.fill();
  });
}

function makeBlanketTex() {
  return mkCanvas(256, 256, (g, w, h) => {
    g.fillStyle = '#c84b3a';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f2e0be';
    for (let i = 0; i < w; i += 32) { g.fillRect(i, 0, 8, h); g.fillRect(0, i, w, 8); }
    g.fillStyle = 'rgba(42,60,92,0.45)';
    for (let i = 14; i < w; i += 32) { g.fillRect(i, 0, 5, h); g.fillRect(0, i, w, 5); }
    g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  });
}

function makeCardTex(header: string, bigLine: string, subLine: string, headerCol: string, badgeCol = '#f2b234', stamped = false) {
  return mkCanvas(512, 512, (g, w, h) => {
    g.fillStyle = '#fbf5e6';
    g.fillRect(0, 0, w, h);
    g.fillStyle = headerCol;
    g.fillRect(0, 0, w, 132);

    g.fillStyle = '#fffdf8';
    g.font = 'bold 42px "Archivo Black", Impact, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(header, w / 2, 70);

    g.fillStyle = '#1e1626';
    const bigSize = bigLine.length > 7 ? 74 : 108;
    g.font = `bold ${bigSize}px "Archivo Black", Impact, sans-serif`;
    g.fillText(bigLine, w / 2, 268);

    g.fillStyle = badgeCol;
    g.fillRect(64, 362, w - 128, 82);
    g.strokeStyle = INK;
    g.lineWidth = 8;
    g.strokeRect(64, 362, w - 128, 82);
    g.fillStyle = INK;
    g.font = 'bold 36px "Archivo Black", Impact, sans-serif';
    g.fillText(subLine, w / 2, 405);

    if (stamped) {
      g.save();
      g.translate(w / 2, h / 2);
      g.rotate(-0.22);
      g.strokeStyle = '#d62828';
      g.lineWidth = 14;
      g.strokeRect(-185, -52, 370, 104);
      g.fillStyle = 'rgba(214,40,40,0.16)';
      g.fillRect(-185, -52, 370, 104);
      g.fillStyle = '#d62828';
      g.font = 'bold 54px "Archivo Black", Impact, sans-serif';
      g.fillText('NO LONGER USED', 0, 4);
      g.restore();
    }

    g.strokeStyle = INK;
    g.lineWidth = 18;
    g.strokeRect(9, 9, w - 18, h - 18);
  });
}

function makeSpaceBadgeTex(title: string, big: string, sub: string, accent: string, retired = false) {
  return mkCanvas(640, 260, (g, w, h) => {
    g.fillStyle = 'rgba(10, 16, 40, 0.88)';
    g.fillRect(10, 10, w - 20, h - 20);
    g.strokeStyle = accent;
    g.lineWidth = 10;
    g.strokeRect(10, 10, w - 20, h - 20);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = accent;
    g.font = 'bold 34px "Archivo Black", Impact, sans-serif';
    g.fillText(title, w / 2, 58);

    g.fillStyle = '#ffffff';
    g.font = big.length > 10 ? 'bold 56px "Archivo Black", Impact, sans-serif' : 'bold 78px "Archivo Black", Impact, sans-serif';
    g.fillText(big, w / 2, 138);

    g.fillStyle = '#cbd8ff';
    g.font = 'bold 30px "Archivo Black", Impact, sans-serif';
    g.fillText(sub, w / 2, 210);

    if (retired) {
      g.save();
      g.translate(w / 2, h / 2);
      g.rotate(-0.14);
      g.fillStyle = 'rgba(220, 38, 38, 0.22)';
      g.fillRect(-210, -44, 420, 88);
      g.strokeStyle = '#ff4d4d';
      g.lineWidth = 10;
      g.strokeRect(-210, -44, 420, 88);
      g.fillStyle = '#ff5a5a';
      g.font = 'bold 46px "Archivo Black", Impact, sans-serif';
      g.fillText('✕ RETIRED 1922', 0, 4);
      g.restore();
    }
  });
}

function makePhoneTex(dimmed: boolean) {
  return mkCanvas(300, 520, (g, w, h) => {
    g.fillStyle = dimmed ? '#1a0a0c' : '#eef6ff';
    g.fillRect(0, 0, w, h);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (dimmed) {
      g.fillStyle = '#e05252';
      g.font = 'bold 38px "Archivo Black", Impact, sans-serif';
      g.fillText('NIGHT', w / 2, 195);
      g.fillText('MODE', w / 2, 245);
      g.fillStyle = '#8c2d2d';
      g.fillRect(55, 310, 190, 22);
      g.fillStyle = '#ff6b6b';
      g.fillRect(55, 310, 34, 22);
      g.font = 'bold 24px "Archivo Black", Impact, sans-serif';
      g.fillText('DIMMED', w / 2, 365);
    } else {
      g.fillStyle = '#1c2438';
      g.font = 'bold 38px "Archivo Black", Impact, sans-serif';
      g.fillText('100%', w / 2, 200);
      g.fillText('BRIGHT', w / 2, 250);
      g.fillStyle = '#ffd166';
      g.fillRect(55, 310, 190, 22);
    }
    g.strokeStyle = INK;
    g.lineWidth = 12;
    g.strokeRect(6, 6, w - 12, h - 12);
  });
}

function makeGlowTex() {
  return mkCanvas(128, 128, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    r.addColorStop(0, 'rgba(255,245,210,1)');
    r.addColorStop(0.35, 'rgba(255,200,110,0.45)');
    r.addColorStop(1, 'rgba(255,180,80,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, w, h);
  });
}

const FLIP_MONTHS: [string, string, string][] = [
  ['2027', 'FEB', 'WAITING...'],
  ['2027', 'APR', 'WAITING...'],
  ['2027', 'JUN', 'WAITING...'],
  ['2027', 'AUG', 'WAITING...'],
  ['2027', 'OCT', 'WAITING...'],
  ['2027', 'DEC', 'WAITING...'],
  ['2028', 'JAN', 'NEXT YEAR!'],
];

export type SetAssets = ReturnType<typeof useSetData>;

export const useSetData = () => {
  return useMemo(() => {
    const skyTex = makeSkyTex();
    const deepSpaceTex = makeDeepSpaceTex();
    const earthTex = makeEarthTex();
    const crescentTex = makeCrescentTex(false);
    const bigMoonTex = makeCrescentTex(true);
    const meteorTex = makeMeteorTex();
    const blanketTex = makeBlanketTex();
    const glowTex = makeGlowTex();

    const peakCalTex = makeCardTex('QUADRANTIDS', 'JAN 3–4', 'PEAK NIGHT 2027', '#d04632', '#f2b234');
    const flipCalTex = FLIP_MONTHS.map(([h, b, s]) => makeCardTex(h, b, s, '#325a82', '#e4dcc8'));
    const compassTex = makeCardTex('LOOK NORTHEAST', 'NE ↗', 'WAIT 20 MIN', '#2f6f73', '#f2b234');
    const midnightTex = makeCardTex('BEST TIME', '12 AM', 'BEFORE DAWN', '#2c3d72', '#ffd166');

    const badge100Tex = makeSpaceBadgeTex('QUADRANTID PEAK', '100 / HR', 'UNDER PERFECT DARK SKIES', '#5eead4');
    const badge6hTex = makeSpaceBadgeTex('SHORT PEAK WINDOW', '6 HOURS', 'FAST & BRIEF', '#fbbf24');
    const badgeConstTex = makeSpaceBadgeTex('HISTORIC CONSTELLATION', 'QUADRANS MURALIS', 'NAMED IN 1795', '#7dd3fc', false);
    const badgeConstRetTex = makeSpaceBadgeTex('HISTORIC CONSTELLATION', 'QUADRANS MURALIS', 'DROPPED BY ASTRONOMERS', '#7dd3fc', true);
    const badgeCometTex = makeSpaceBadgeTex('PARENT SPACE ROCK', '2003 EH1', 'THOUGHT TO BE A DEAD COMET', '#fb923c');
    const badgeMoonTex = makeSpaceBadgeTex('2027 MOON PHASE', 'THIN CRESCENT', 'DARK SKIES · GREAT VIEWING', '#fde68a');

    const phoneBrightTex = makePhoneTex(false);
    const phoneDimTex = makePhoneTex(true);

    const grassMat = lookToon({color: '#2c4d42'});
    const hillFarMat = lookToon({color: '#1b2c3c'});
    const woodMat = lookToon({color: '#6e4a35'});
    const brassMat = lookToon({color: '#e0a943'}, 1.0);
    const darkMetalMat = lookToon({color: '#323a4f'}, 0.6);
    const pineMat = lookToon({color: '#1c3638'});
    const townBodyMat = lookToon({color: '#222b44'});
    const cometRockMat = lookToon({color: '#6d626e'});
    const cometCraterMat = lookToon({color: '#3f3846'});
    const cometIceMat = new THREE.MeshBasicMaterial({color: '#9ee7ff', fog: false});
    const glassMat = new THREE.MeshBasicMaterial({color: '#b8e0ff', transparent: true, opacity: 0.32});
    const sandMat = new THREE.MeshBasicMaterial({color: '#ffd166'});
    const winMat = new THREE.MeshBasicMaterial({color: '#ffd978', fog: false});
    const lanternGlassMat = new THREE.MeshBasicMaterial({color: '#ffe394', fog: false});
    const starNodeMat = new THREE.MeshBasicMaterial({color: '#fff9d6', fog: false});
    const lineMat = new THREE.MeshBasicMaterial({color: '#7dd3fc', transparent: true, opacity: 0.85, fog: false});

    return {
      skyTex, deepSpaceTex, earthTex, crescentTex, bigMoonTex, meteorTex, blanketTex, glowTex,
      peakCalTex, flipCalTex, compassTex, midnightTex,
      badge100Tex, badge6hTex, badgeConstTex, badgeConstRetTex, badgeCometTex, badgeMoonTex,
      phoneBrightTex, phoneDimTex,
      grassMat, hillFarMat, woodMat, brassMat, darkMetalMat, pineMat, townBodyMat,
      cometRockMat, cometCraterMat, cometIceMat, glassMat, sandMat, winMat, lanternGlassMat,
      starNodeMat, lineMat,
    };
  }, []);
};

// Hilltop Quadrantid meteors
const HILL_METEORS = Array.from({length: 18}, (_, i) => {
  const seed = i * 37.3 + 11;
  const rnd = (o: number) => { const x = Math.sin(seed + o * 19.7) * 43758.5453; return x - Math.floor(x); };
  return {
    phase: rnd(1), period: 1.55 + rnd(2) * 1.45,
    x0: CX + 4 + rnd(3) * 18, y0: 7.5 + rnd(4) * 11, z0: -18 - rnd(5) * 14,
    dx: -(9 + rnd(6) * 10), dy: -(4.2 + rnd(7) * 4.5),
    len: 3.4 + rnd(8) * 2.8, thick: 0.24 + rnd(9) * 0.18,
  };
});

// High-density Deep Space meteors (for 100/hr sky burst + space intro)
const SPACE_METEORS = Array.from({length: 30}, (_, i) => {
  const seed = i * 51.7 + 7;
  const rnd = (o: number) => { const x = Math.sin(seed + o * 23.1) * 43758.5453; return x - Math.floor(x); };
  return {
    phase: rnd(1), period: 0.9 + rnd(2) * 1.1,
    x0: SX + 1.5 + rnd(3) * 6.0, y0: 3.2 + rnd(4) * 3.8, z0: -4.0 - rnd(5) * 6.0,
    dx: -(5.5 + rnd(6) * 5.0), dy: -(2.6 + rnd(7) * 2.6),
    len: 1.5 + rnd(8) * 1.8, thick: 0.11 + rnd(9) * 0.1,
  };
});

// Comet debris dust trail particles
const COMET_DUST = Array.from({length: 36}, (_, i) => {
  const seed = i * 19.3 + 3;
  const rnd = (o: number) => { const x = Math.sin(seed + o * 13.7) * 43758.5453; return x - Math.floor(x); };
  return {
    phase: rnd(1),
    speed: 0.35 + rnd(2) * 0.45,
    spreadY: (rnd(3) - 0.5) * 0.9,
    spreadZ: (rnd(4) - 0.5) * 0.9,
    sz: 0.045 + rnd(5) * 0.065,
    gold: i % 3 === 0,
  };
});

// Historic Quadrans Muralis constellation star points (local to [SX, 2.2, 0])
const CONST_PTS: [number, number, number][] = [
  [-0.95, 1.05, 0],
  [-0.85, 0.25, 0],
  [-0.75, -0.55, 0],
  [-0.05, -0.45, 0],
  [0.65, -0.10, 0],
  [0.95, 0.55, 0],
  [0.25, 0.75, 0],
  [-0.30, 0.35, 0],
];
const CONST_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [0, 7], [7, 4], [1, 7],
];

const TOWN_BLDGS: [number, number, number, number, number][] = [
  [12, -16, 2.2, 3.2, 2.0], [15, -18, 2.8, 4.4, 2.2], [18.5, -15, 2.4, 2.8, 2.0],
  [21.5, -17, 3.0, 5.0, 2.4], [25.0, -16, 2.6, 3.6, 2.0], [28.2, -18, 3.2, 4.6, 2.2],
  [31.5, -15, 2.4, 3.0, 2.0], [34.8, -17, 2.8, 4.0, 2.2],
];

// ---- Hilltop Hero Props ----

const HourglassProp: React.FC<{d: SetAssets; f: number; lf: number}> = ({d, f, lf}) => {
  const local = lf;
  const pop = Math.min(1, local / 10);
  const sc = 0.25 + 0.75 * (1 - Math.pow(1 - pop, 3));
  const drain = Math.min(1, local / 76);
  const topH = Math.max(0.02, (1 - drain) * 0.24);
  const botH = Math.max(0.02, drain * 0.24);
  const bob = Math.sin(f * 0.09) * 0.035;
  const tilt = Math.sin(f * 0.06) * 0.06;

  return (
    <group position={[24.35, 1.12 + bob, 13.45]} rotation={[0, 0.18, tilt]} scale={sc}>
      <mesh material={d.brassMat} position={[0, 0.36, 0]} castShadow><cylinderGeometry args={[0.25, 0.27, 0.06, 16]} /></mesh>
      <mesh material={d.brassMat} position={[0, -0.36, 0]} castShadow><cylinderGeometry args={[0.27, 0.25, 0.06, 16]} /></mesh>
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((a, i) => (
        <mesh key={i} material={d.woodMat} position={[Math.cos(a) * 0.21, 0, Math.sin(a) * 0.21]} castShadow><cylinderGeometry args={[0.022, 0.022, 0.68, 8]} /></mesh>
      ))}
      <mesh material={d.glassMat} position={[0, 0.16, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.19, 0.32, 16]} /></mesh>
      <mesh material={d.glassMat} position={[0, -0.16, 0]}><coneGeometry args={[0.19, 0.32, 16]} /></mesh>
      <mesh material={d.sandMat} position={[0, 0.02 + topH * 0.5, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.15 * (1 - drain * 0.65), topH, 14]} /></mesh>
      <mesh material={d.sandMat} position={[0, -0.32 + botH * 0.5, 0]}><coneGeometry args={[0.16, botH, 14]} /></mesh>
      {drain < 0.96 && <mesh material={d.sandMat} position={[0, -0.12, 0]}><cylinderGeometry args={[0.012, 0.012, 0.28, 6]} /></mesh>}
      <mesh position={[0, 0, -0.15]}><planeGeometry args={[1.1, 1.1]} /><meshBasicMaterial map={d.glowTex} color="#ffd070" transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></mesh>
    </group>
  );
};

const EaselSign: React.FC<{d: SetAssets; f: number; pos: [number, number, number]; tex: THREE.CanvasTexture; flipPhase?: number; halo?: boolean; scale?: number}> = ({d, f, pos, tex, flipPhase, halo, scale = 1}) => {
  const bob = Math.sin(f * 0.08) * 0.022;
  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, -0.14, 0]} scale={scale}>
      <mesh material={d.woodMat} position={[0, 0, -0.04]} castShadow><boxGeometry args={[0.96, 0.98, 0.05]} /></mesh>
      <mesh material={d.woodMat} position={[-0.36, -0.68, -0.06]} rotation={[0, 0, 0.14]} castShadow><cylinderGeometry args={[0.032, 0.032, 0.95, 8]} /></mesh>
      <mesh material={d.woodMat} position={[0.36, -0.68, -0.06]} rotation={[0, 0, -0.14]} castShadow><cylinderGeometry args={[0.032, 0.032, 0.95, 8]} /></mesh>
      <mesh position={[0, 0, 0.005]}><planeGeometry args={[0.88, 0.88]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      {flipPhase !== undefined && (
        <mesh position={[0.25 + flipPhase * 0.85, 0.15 + flipPhase * 0.45, 0.06 + flipPhase * 0.25]} rotation={[flipPhase * 1.4, -flipPhase * 1.2, -flipPhase * 0.8]}>
          <planeGeometry args={[0.72, 0.72]} />
          <meshBasicMaterial color="#fbf5e6" side={THREE.DoubleSide} transparent opacity={1 - flipPhase * 0.7} />
        </mesh>
      )}
      {halo && (
        <mesh position={[0, 0, -0.09]}><planeGeometry args={[1.65, 1.65]} /><meshBasicMaterial map={d.glowTex} color="#ffe082" transparent opacity={0.42} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></mesh>
      )}
    </group>
  );
};

const PhoneProp: React.FC<{d: SetAssets; f: number; lf: number}> = ({d, f, lf}) => {
  const dimmed = lf >= 32;
  const bob = Math.sin(f * 0.09) * 0.025;
  return (
    <group position={[24.35, 1.12 + bob, 13.55]} rotation={[0, -0.18, 0.04]}>
      <mesh material={d.darkMetalMat} castShadow><boxGeometry args={[0.46, 0.82, 0.06]} /></mesh>
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[0.39, 0.70]} />
        <meshBasicMaterial map={dimmed ? d.phoneDimTex : d.phoneBrightTex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.06]}>
        <planeGeometry args={[1.1, 1.3]} />
        <meshBasicMaterial map={d.glowTex} color={dimmed ? '#ff5555' : '#cce8ff'} transparent opacity={dimmed ? 0.22 : 0.65} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </mesh>
    </group>
  );
};

// ---- Dedicated Deep Space World (x = -120) ----

const SpaceWorld: React.FC<{d: SetAssets; f: number; st: Stage}> = ({d, f, st}) => {
  const t = f / 30;
  const isSpaceIntro = st.shotName === 'introSpace';
  const isBurst = st.shotName === 'burst';
  const isConst = st.shotName === 'constellation';
  const isComet = st.shotName === 'comet';
  const isMoon = st.shotName === 'moon';
  if (!isSpaceIntro && !isBurst && !isConst && !isComet && !isMoon) return null;

  return (
    <group>
      {/* Space lighting: crisp directional sunlight + subtle cosmic blue fill */}
      <pointLight position={[SX + 7, 6, 8]} intensity={32} distance={30} decay={1.2} color="#fff5e4" />
      <pointLight position={[SX - 6, -3, 5]} intensity={10} distance={24} decay={1.4} color="#5a8cff" />

      {/* Deep Space Starfield & Nebula Dome */}
      <mesh position={[SX, 1.5, 0]}>
        <sphereGeometry args={[52, 32, 20]} />
        <meshBasicMaterial map={d.deepSpaceTex} side={THREE.BackSide} fog={false} />
      </mesh>

      {/* SPACE SCENE A: Earth Horizon + Quadrantid Meteor Storm (intro 0-2.3s & burst 11.8-19.95s) */}
      {(isSpaceIntro || isBurst) && (
        <group>
          {/* Curved 3D toon Earth below */}
          <mesh position={[SX, -10.3, -2.5]} rotation={[0.18, t * 0.05, 0.08]}>
            <sphereGeometry args={[10.8, 36, 28]} />
            <meshBasicMaterial map={d.earthTex} fog={false} />
          </mesh>
          {/* Glowing blue atmosphere limb */}
          <mesh position={[SX, -10.3, -2.6]}>
            <sphereGeometry args={[11.2, 36, 28]} />
            <meshBasicMaterial color="#4db8ff" transparent opacity={0.28} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
          </mesh>
          <mesh position={[SX, 0.75, -1.5]}>
            <planeGeometry args={[9.5, 2.2]} />
            <meshBasicMaterial map={d.glowTex} color="#58c4ff" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
          </mesh>

          {/* 30 Blazing Quadrantid Meteors */}
          {SPACE_METEORS.map((m, i) => {
            // During second half of burst ("lasting only about 6 hours"), thin stream slightly to show brevity
            if (isBurst && st.lf > 150 && i % 2 === 1) return null;
            const u = ((t / m.period + m.phase) % 1 + 1) % 1;
            if (u > 0.72) return null;
            const p = u / 0.72;
            const x = m.x0 + m.dx * p;
            const y = m.y0 + m.dy * p;
            const ang = Math.atan2(m.dy, m.dx);
            const alpha = Math.sin(p * Math.PI);
            return (
              <mesh key={i} position={[x, y, m.z0]} rotation={[0, 0, ang]}>
                <planeGeometry args={[m.len, m.thick]} />
                <meshBasicMaterial map={d.meteorTex} transparent opacity={alpha} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
              </mesh>
            );
          })}

          {/* Space HUD badge during burst */}
          {isBurst && (
            <mesh position={[SX, 2.65, 0.2]}>
              <planeGeometry args={[2.55, 1.04]} />
              <meshBasicMaterial map={st.lf < 138 ? d.badge100Tex : d.badge6hTex} transparent toneMapped={false} fog={false} />
            </mesh>
          )}
        </group>
      )}

      {/* SPACE SCENE B: Obsolete Constellation Quadrans Muralis */}
      {isConst && (
        <group position={[SX, 1.80, 0]}>
          {/* Constellation edges */}
          {CONST_EDGES.map(([ia, ib], idx) => {
            const a = new THREE.Vector3(...CONST_PTS[ia]);
            const b = new THREE.Vector3(...CONST_PTS[ib]);
            const mid = a.clone().add(b).multiplyScalar(0.5);
            const len = a.distanceTo(b);
            const ang = Math.atan2(b.y - a.y, b.x - a.x);
            const fade = st.lf > 48 ? 0.35 : 0.9;
            return (
              <mesh key={idx} position={[mid.x, mid.y, mid.z]} rotation={[0, 0, ang]}>
                <planeGeometry args={[len, 0.032]} />
                <meshBasicMaterial color="#7dd3fc" transparent opacity={fade} fog={false} />
              </mesh>
            );
          })}
          {/* Glowing star nodes */}
          {CONST_PTS.map(([px, py, pz], idx) => {
            const pulse = 1 + 0.18 * Math.sin(t * 4 + idx);
            return (
              <group key={idx} position={[px, py, pz]} scale={pulse}>
                <mesh material={d.starNodeMat}><sphereGeometry args={[0.075, 12, 12]} /></mesh>
                <mesh position={[0, 0, -0.02]}>
                  <planeGeometry args={[0.45, 0.45]} />
                  <meshBasicMaterial map={d.glowTex} color="#bae6fd" transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
                </mesh>
              </group>
            );
          })}
          {/* Plaque at top (clean above 70% caption band) */}
          <mesh position={[0, 1.58, 0.1]}>
            <planeGeometry args={[2.55, 1.04]} />
            <meshBasicMaterial map={st.lf >= 46 ? d.badgeConstRetTex : d.badgeConstTex} transparent toneMapped={false} fog={false} />
          </mesh>
        </group>
      )}

      {/* SPACE SCENE C: Dead Comet / Asteroid 2003 EH1 tumbling + meteoroid dust trail */}
      {isComet && (
        <group position={[SX, 1.9, 0]}>
          {/* Tumbling sculpted 3D toon dead comet */}
          <group position={[-0.25, 0.25, 0]} rotation={[t * 0.42, t * 0.65, t * 0.25]}>
            <mesh material={d.cometRockMat} scale={[1.18, 0.88, 0.96]}>
              <dodecahedronGeometry args={[0.78, 1]} />
            </mesh>
            {/* Dark sculpted crater patches */}
            {[
              [0.52, 0.25, 0.48, 0.22],
              [-0.48, -0.22, 0.54, 0.18],
              [0.12, -0.52, 0.42, 0.20],
              [-0.22, 0.56, 0.35, 0.16],
            ].map(([cx, cy, cz, cr], i) => (
              <mesh key={i} material={d.cometCraterMat} position={[cx, cy, cz]}>
                <sphereGeometry args={[cr, 10, 10]} />
              </mesh>
            ))}
            {/* Faint remnant ice veins */}
            <mesh material={d.cometIceMat} position={[0.35, -0.1, 0.62]} scale={[0.16, 0.08, 0.08]}>
              <dodecahedronGeometry args={[1, 0]} />
            </mesh>
          </group>

          {/* Soft icy dust glow behind comet */}
          <mesh position={[0.8, -0.1, -0.5]} rotation={[0, 0, -0.28]}>
            <planeGeometry args={[4.2, 1.1]} />
            <meshBasicMaterial map={d.meteorTex} color="#9ee7ff" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
          </mesh>

          {/* Streaming meteoroid debris particles */}
          {COMET_DUST.map((p, i) => {
            const u = ((t * p.speed + p.phase) % 1 + 1) % 1;
            const x = -0.1 + u * 3.4;
            const y = 0.2 - u * 0.95 + p.spreadY * (0.25 + u * 0.9);
            const z = p.spreadZ * (0.25 + u * 0.8) - 0.15;
            return (
              <mesh key={i} position={[x, y, z]}>
                <dodecahedronGeometry args={[p.sz * (1 - u * 0.45), 0]} />
                <meshBasicMaterial color={p.gold ? '#ffd166' : '#bae6fd'} transparent opacity={1 - u * 0.75} fog={false} />
              </mesh>
            );
          })}

          {/* Callout badge at top (clean above 70% caption band) */}
          <mesh position={[0, 1.52, 0.25]}>
            <planeGeometry args={[2.55, 1.04]} />
            <meshBasicMaterial map={d.badgeCometTex} transparent toneMapped={false} fog={false} />
          </mesh>
        </group>
      )}

      {/* SPACE SCENE D: Thin Waning Crescent Moon in Dark Starry Sky */}
      {isMoon && (
        <group position={[SX, 1.85, 0]}>
          {/* Background Quadrantid meteors streaking across the dark lunar sky */}
          {SPACE_METEORS.slice(0, 12).map((m, i) => {
            const u = ((t / (m.period * 1.3) + m.phase) % 1 + 1) % 1;
            if (u > 0.68) return null;
            const p = u / 0.68;
            const x = (m.x0 - SX) + m.dx * p;
            const y = (m.y0 - 2.4) + m.dy * p;
            const ang = Math.atan2(m.dy, m.dx);
            return (
              <mesh key={i} position={[x, y, -3.5]} rotation={[0, 0, ang]}>
                <planeGeometry args={[m.len * 1.1, m.thick]} />
                <meshBasicMaterial map={d.meteorTex} transparent opacity={Math.sin(p * Math.PI) * 0.9} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
              </mesh>
            );
          })}
          {/* Large thin waning crescent moon */}
          <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.sin(t * 0.3) * 0.04]}>
            <planeGeometry args={[2.9, 2.9]} />
            <meshBasicMaterial map={d.bigMoonTex} transparent toneMapped={false} depthWrite={false} fog={false} />
          </mesh>
          {/* Moon phase callout at top (clean above 70% caption band) */}
          <mesh position={[0, 1.52, 0.2]}>
            <planeGeometry args={[2.55, 1.04]} />
            <meshBasicMaterial map={d.badgeMoonTex} transparent toneMapped={false} fog={false} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---- Main Set Renderer ----

type P = {d: SetAssets; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const t = f / 30;
  const isHill =
    st.shotName === 'introHill' ||
    st.shotName === 'miss' ||
    st.shotName === 'peak' ||
    st.shotName === 'tips_sky' ||
    st.shotName === 'tips_gear' ||
    st.shotName === 'outro';

  return (
    <>
      <SpaceWorld d={d} f={f} st={st} />

      {isHill && (
        <group>
          {/* Warm camp lantern practical light */}
          <pointLight position={[24.3, 0.65, 14.9]} intensity={9.5} distance={8} decay={1.5} color="#ffc474" />
          <pointLight position={[24.2, 2.2, 16.5]} intensity={3.5} distance={10} decay={1.4} color="#a8c2ff" />

          {/* Night sky dome */}
          <mesh position={[CX, -2, CZ]}>
            <sphereGeometry args={[72, 32, 20]} />
            <meshBasicMaterial map={d.skyTex} side={THREE.BackSide} fog={false} />
          </mesh>

          {/* Thin waning crescent moon */}
          <mesh position={[18.2, 9.4, -18]} rotation={[0, 0.22, 0]}>
            <planeGeometry args={[5.4, 5.4]} />
            <meshBasicMaterial map={d.crescentTex} transparent depthWrite={false} fog={false} />
          </mesh>

          {/* Animated Quadrantid meteors */}
          {HILL_METEORS.map((m, i) => {
            const u = ((t / m.period + m.phase) % 1 + 1) % 1;
            if (u > 0.65) return null;
            const p = u / 0.65;
            const x = m.x0 + m.dx * p;
            const y = m.y0 + m.dy * p;
            const ang = Math.atan2(m.dy, m.dx);
            const alpha = Math.sin(p * Math.PI);
            return (
              <mesh key={i} position={[x, y, m.z0]} rotation={[0, 0, ang]}>
                <planeGeometry args={[m.len, m.thick]} />
                <meshBasicMaterial map={d.meteorTex} transparent opacity={alpha * 0.95} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
              </mesh>
            );
          })}

          {/* Hilltop plateau (y = 0) */}
          <mesh material={d.grassMat} position={[CX, -0.05, CZ]} receiveShadow>
            <cylinderGeometry args={[8.5, 10.5, 0.1, 28]} />
          </mesh>
          <mesh material={d.hillFarMat} position={[CX, -4.2, -10]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[90, 60]} />
          </mesh>

          {/* Distant glowing town below */}
          {TOWN_BLDGS.map(([bx, bz, bw, bh, bd], i) => (
            <group key={i} position={[bx, -4.2 + bh / 2, bz]}>
              <mesh material={d.townBodyMat}><boxGeometry args={[bw, bh, bd]} /></mesh>
              {[-0.3, 0.3].map((wx, wi) =>
                [-0.25, 0.15].map((wy, wj) => (
                  <mesh key={`${wi}-${wj}`} material={d.winMat} position={[wx * bw, wy * bh, bd / 2 + 0.02]}>
                    <planeGeometry args={[0.32, 0.42]} />
                  </mesh>
                )),
              )}
            </group>
          ))}

          {/* Overlook wooden fence */}
          <group position={[CX, 0, 11.4]}>
            {[-5, -3.2, -1.4, 0.4, 2.2, 4.0].map((px, i) => (
              <mesh key={i} material={d.woodMat} position={[px, 0.42, 0]} castShadow><boxGeometry args={[0.1, 0.84, 0.1]} /></mesh>
            ))}
            <mesh material={d.woodMat} position={[-0.5, 0.68, 0]} castShadow><boxGeometry args={[9.4, 0.08, 0.07]} /></mesh>
            <mesh material={d.woodMat} position={[-0.5, 0.36, 0]} castShadow><boxGeometry args={[9.4, 0.07, 0.06]} /></mesh>
          </group>

          {/* Silhouette pine trees */}
          {[[18.8, 10.5, 1.3], [20.2, 9.8, 1.05], [28.5, 10.2, 1.25], [30.0, 11.0, 1.45]].map(([tx, tz, ts], i) => (
            <group key={i} position={[tx, 0, tz]} scale={ts}>
              <mesh material={d.woodMat} position={[0, 0.4, 0]}><cylinderGeometry args={[0.12, 0.16, 0.8, 8]} /></mesh>
              <mesh material={d.pineMat} position={[0, 1.35, 0]}><coneGeometry args={[0.78, 1.6, 8]} /></mesh>
              <mesh material={d.pineMat} position={[0, 2.25, 0]}><coneGeometry args={[0.58, 1.35, 8]} /></mesh>
            </group>
          ))}

          {/* Picnic blanket */}
          <mesh position={[24.3, 0.012, 14.35]} rotation={[-Math.PI / 2, 0, 0.08]}>
            <planeGeometry args={[2.3, 1.6]} />
            <meshToonMaterial map={d.blanketTex} />
          </mesh>

          {/* Vintage brass telescope on tripod */}
          <group position={[22.3, 0, 13.6]} rotation={[0, 0.35, 0]}>
            {[0, 2.1, 4.2].map((a, i) => (
              <mesh key={i} material={d.woodMat} position={[Math.cos(a) * 0.16, 0.5, Math.sin(a) * 0.16]} rotation={[Math.sin(a) * 0.26, 0, -Math.cos(a) * 0.26]} castShadow>
                <cylinderGeometry args={[0.025, 0.025, 1.06, 8]} />
              </mesh>
            ))}
            <mesh material={d.darkMetalMat} position={[0, 1.0, 0]}><sphereGeometry args={[0.07, 10, 10]} /></mesh>
            <mesh material={d.brassMat} position={[0.12, 1.14, -0.05]} rotation={[0, 0, -0.65]} castShadow><cylinderGeometry args={[0.075, 0.055, 0.78, 12]} /></mesh>
          </group>

          {/* Camp lantern */}
          <group position={[24.3, 0, 14.78]}>
            <mesh material={d.darkMetalMat} position={[0, 0.05, 0]}><cylinderGeometry args={[0.11, 0.13, 0.1, 10]} /></mesh>
            <mesh material={d.lanternGlassMat} position={[0, 0.19, 0]}><cylinderGeometry args={[0.085, 0.085, 0.2, 10]} /></mesh>
            <mesh material={d.darkMetalMat} position={[0, 0.33, 0]}><coneGeometry args={[0.13, 0.1, 10]} /></mesh>
            <mesh position={[0, 0.2, 0.05]}><planeGeometry args={[0.85, 0.85]} /><meshBasicMaterial map={d.glowTex} color="#ffcf70" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></mesh>
          </group>

          {/* Beat-specific hilltop props */}
          {st.shotName === 'introHill' && <HourglassProp d={d} f={f} lf={st.lf} />}
          {st.shotName === 'miss' && (
            <EaselSign
              d={d} f={f} pos={[24.48, 1.24, 13.35]}
              tex={d.flipCalTex[Math.min(d.flipCalTex.length - 1, Math.floor(st.lf / 9))]}
              flipPhase={(st.lf % 9) / 9}
            />
          )}
          {st.shotName === 'peak' && (
            <EaselSign d={d} f={f} pos={[24.48, 1.24, 13.35]} tex={d.peakCalTex} halo />
          )}
          {st.shotName === 'tips_sky' && st.lf >= 60 && (
            <EaselSign
              d={d} f={f} pos={[24.45, 1.24, 13.4]}
              tex={st.lf < 175 ? d.compassTex : d.midnightTex}
              halo
            />
          )}
          {st.shotName === 'tips_gear' && <PhoneProp d={d} f={f} lf={st.lf} />}
        </group>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
