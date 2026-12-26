// Ricks Clips nighttime hilltop set + Quadrantids hero props for 05_quadrantids_10s.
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

    // Subtle warm city horizon glow
    const hg = g.createRadialGradient(w * 0.5, h * 0.9, 10, w * 0.5, h * 0.9, w * 0.34);
    hg.addColorStop(0, 'rgba(255,190,110,0.22)');
    hg.addColorStop(0.5, 'rgba(130,110,180,0.12)');
    hg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = hg;
    g.fillRect(0, 0, w, h);

    // Painted starfield
    let s = 1337;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 420; i++) {
      const x = rnd() * w;
      const y = rnd() * h * 0.82;
      const r = 0.6 + Math.pow(rnd(), 3) * 2.4;
      const a = 0.35 + rnd() * 0.65;
      g.fillStyle = i % 9 === 0 ? `rgba(170,220,255,${a})` : i % 11 === 0 ? `rgba(255,232,185,${a})` : `rgba(255,255,255,${a})`;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
  });
}

function makeCrescentTex() {
  return mkCanvas(256, 256, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    // Soft outer glow
    const halo = g.createRadialGradient(cx, cy, 20, cx, cy, 118);
    halo.addColorStop(0, 'rgba(220,235,255,0.45)');
    halo.addColorStop(0.5, 'rgba(160,195,255,0.16)');
    halo.addColorStop(1, 'rgba(160,195,255,0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, w, h);

    // Thin crescent (~14% lit waning crescent)
    g.save();
    g.beginPath();
    g.arc(cx, cy, 62, 0, Math.PI * 2);
    g.fillStyle = '#fff9e6';
    g.fill();
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.arc(cx + 22, cy - 8, 56, 0, Math.PI * 2);
    g.fill();
    g.restore();
  });
}

function makeMeteorTex() {
  return mkCanvas(256, 32, (g, w, h) => {
    const gr = g.createLinearGradient(0, h / 2, w, h / 2);
    gr.addColorStop(0.0, 'rgba(120,210,255,0)');
    gr.addColorStop(0.45, 'rgba(155,230,255,0.35)');
    gr.addColorStop(0.84, 'rgba(230,250,255,0.92)');
    gr.addColorStop(0.95, 'rgba(255,255,255,1)');
    gr.addColorStop(1.0, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.lineTo(w * 0.9, h * 0.22);
    g.arc(w * 0.9, h * 0.5, h * 0.28, -Math.PI / 2, Math.PI / 2);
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
    for (let i = 0; i < w; i += 32) {
      g.fillRect(i, 0, 8, h);
      g.fillRect(0, i, w, 8);
    }
    g.fillStyle = 'rgba(42,60,92,0.45)';
    for (let i = 14; i < w; i += 32) {
      g.fillRect(i, 0, 5, h);
      g.fillRect(0, i, w, 5);
    }
    g.strokeStyle = INK;
    g.lineWidth = 8;
    g.strokeRect(4, 4, w - 8, h - 8);
  });
}

function makeCalendarTex(header: string, bigLine: string, subLine: string, highlight = false) {
  return mkCanvas(512, 512, (g, w, h) => {
    // Paper background
    g.fillStyle = '#fbf5e6';
    g.fillRect(0, 0, w, h);

    // Top red/teal header band
    g.fillStyle = highlight ? '#d04632' : '#325a82';
    g.fillRect(0, 0, w, 138);

    // Binding rings
    for (const rx of [110, 256, 402]) {
      g.fillStyle = '#241726';
      g.beginPath();
      g.arc(rx, 40, 18, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#d9b568';
      g.fillRect(rx - 8, 6, 16, 44);
      g.strokeStyle = INK;
      g.lineWidth = 5;
      g.strokeRect(rx - 8, 6, 16, 44);
    }

    // Header text
    g.fillStyle = '#fffdf8';
    g.font = 'bold 46px "Archivo Black", Impact, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(header, w / 2, 98);

    // Big date text
    g.fillStyle = highlight ? '#1e1626' : '#2c2638';
    g.font = highlight ? 'bold 112px "Archivo Black", Impact, sans-serif' : 'bold 124px "Archivo Black", Impact, sans-serif';
    g.fillText(bigLine, w / 2, 278);

    // Sub-badge
    if (highlight) {
      g.fillStyle = '#f2b234';
      g.fillRect(88, 366, w - 176, 78);
      g.strokeStyle = INK;
      g.lineWidth = 8;
      g.strokeRect(88, 366, w - 176, 78);
      g.fillStyle = INK;
      g.font = 'bold 42px "Archivo Black", Impact, sans-serif';
      g.fillText(subLine, w / 2, 408);
    } else {
      g.fillStyle = '#6c6878';
      g.font = 'bold 46px "Archivo Black", Impact, sans-serif';
      g.fillText(subLine, w / 2, 408);
    }

    // Heavy Ricks Clips ink border
    g.strokeStyle = INK;
    g.lineWidth = 18;
    g.strokeRect(9, 9, w - 18, h - 18);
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
    const crescentTex = makeCrescentTex();
    const meteorTex = makeMeteorTex();
    const blanketTex = makeBlanketTex();
    const glowTex = makeGlowTex();
    const peakCalTex = makeCalendarTex('QUADRANTIDS', 'JAN 3–4', 'PEAK NIGHT 2027', true);
    const flipCalTex = FLIP_MONTHS.map(([h, b, s]) => makeCalendarTex(h, b, s, false));

    const grassMat = lookToon({color: '#2c4d42'});
    const hillFarMat = lookToon({color: '#1b2c3c'});
    const woodMat = lookToon({color: '#6e4a35'});
    const brassMat = lookToon({color: '#e0a943'}, 1.0);
    const darkMetalMat = lookToon({color: '#323a4f'}, 0.6);
    const pineMat = lookToon({color: '#1c3638'});
    const townBodyMat = lookToon({color: '#222b44'});
    const glassMat = new THREE.MeshBasicMaterial({color: '#b8e0ff', transparent: true, opacity: 0.32});
    const sandMat = new THREE.MeshBasicMaterial({color: '#ffd166'});
    const winMat = new THREE.MeshBasicMaterial({color: '#ffd978', fog: false});
    const lanternGlassMat = new THREE.MeshBasicMaterial({color: '#ffe394', fog: false});

    return {
      skyTex,
      crescentTex,
      meteorTex,
      blanketTex,
      glowTex,
      peakCalTex,
      flipCalTex,
      grassMat,
      hillFarMat,
      woodMat,
      brassMat,
      darkMetalMat,
      pineMat,
      townBodyMat,
      glassMat,
      sandMat,
      winMat,
      lanternGlassMat,
    };
  }, []);
};

// Deterministic Quadrantid meteor specs radiating from upper-right (NE) down-left
const METEORS = Array.from({length: 18}, (_, i) => {
  const seed = i * 37.3 + 11;
  const rnd = (o: number) => {
    const x = Math.sin(seed + o * 19.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    phase: rnd(1),
    period: 1.55 + rnd(2) * 1.45,
    x0: CX + 4 + rnd(3) * 18,
    y0: 7.5 + rnd(4) * 11,
    z0: -18 - rnd(5) * 14,
    dx: -(9 + rnd(6) * 10),
    dy: -(4.2 + rnd(7) * 4.5),
    len: 3.4 + rnd(8) * 2.8,
    thick: 0.24 + rnd(9) * 0.18,
  };
});

// Distant miniature 1930s-style town silhouettes below the hilltop
const TOWN_BLDGS: [number, number, number, number, number][] = [
  [12, -16, 2.2, 3.2, 2.0],
  [15, -18, 2.8, 4.4, 2.2],
  [18.5, -15, 2.4, 2.8, 2.0],
  [21.5, -17, 3.0, 5.0, 2.4],
  [25.0, -16, 2.6, 3.6, 2.0],
  [28.2, -18, 3.2, 4.6, 2.2],
  [31.5, -15, 2.4, 3.0, 2.0],
  [34.8, -17, 2.8, 4.0, 2.2],
];

const HourglassProp: React.FC<{d: SetAssets; f: number; lf: number}> = ({d, f, lf}) => {
  // Smooth pop-in starting around frame 60 (2.0s)
  const pop = Math.min(1, Math.max(0, (lf - 52) / 14));
  if (pop <= 0.01) return null;
  const sc = (0.2 + 0.8 * (1 - Math.pow(1 - pop, 3))) * 1.0;
  // Sand drains from 95% down to 8% across frames 60..144
  const drain = Math.min(1, Math.max(0, (lf - 60) / 84));
  const topH = Math.max(0.02, (1 - drain) * 0.24);
  const botH = Math.max(0.02, drain * 0.24);
  const bob = Math.sin(f * 0.09) * 0.035;
  const tilt = Math.sin(f * 0.06) * 0.06;

  return (
    <group position={[24.35, 1.12 + bob, 13.45]} rotation={[0, 0.18, tilt]} scale={sc}>
      {/* Brass top & bottom caps */}
      <mesh material={d.brassMat} position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.27, 0.06, 16]} />
      </mesh>
      <mesh material={d.brassMat} position={[0, -0.36, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.25, 0.06, 16]} />
      </mesh>
      {/* 3 Brass side pillars */}
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((a, i) => (
        <mesh key={i} material={d.woodMat} position={[Math.cos(a) * 0.21, 0, Math.sin(a) * 0.21]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.68, 8]} />
        </mesh>
      ))}
      {/* Glass upper & lower cones */}
      <mesh material={d.glassMat} position={[0, 0.16, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.19, 0.32, 16]} />
      </mesh>
      <mesh material={d.glassMat} position={[0, -0.16, 0]}>
        <coneGeometry args={[0.19, 0.32, 16]} />
      </mesh>
      {/* Draining golden sand */}
      <mesh material={d.sandMat} position={[0, 0.02 + topH * 0.5, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.15 * (1 - drain * 0.65), topH, 14]} />
      </mesh>
      <mesh material={d.sandMat} position={[0, -0.32 + botH * 0.5, 0]}>
        <coneGeometry args={[0.16, botH, 14]} />
      </mesh>
      {/* Falling stream */}
      {drain < 0.96 && (
        <mesh material={d.sandMat} position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.28, 6]} />
        </mesh>
      )}
      {/* Soft glow behind hourglass */}
      <mesh position={[0, 0, -0.15]}>
        <planeGeometry args={[1.1, 1.1]} />
        <meshBasicMaterial map={d.glowTex} color="#ffd070" transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </mesh>
    </group>
  );
};

const CalendarProp: React.FC<{d: SetAssets; f: number; shotName: string; lf: number}> = ({d, f, shotName, lf}) => {
  if (shotName !== 'miss' && shotName !== 'peak') return null;

  const isPeak = shotName === 'peak';
  const pop = Math.min(1, Math.max(0, lf / 10));
  const sc = isPeak ? 0.85 + 0.2 * Math.sin(Math.min(1, lf / 12) * Math.PI * 0.7) : 0.7 + 0.3 * pop;
  const monthIdx = Math.min(d.flipCalTex.length - 1, Math.floor(lf / 9));
  const tex = isPeak ? d.peakCalTex : d.flipCalTex[monthIdx];
  const bob = Math.sin(f * 0.08) * 0.025;
  const flyPhase = (lf % 9) / 9;

  return (
    <group position={[24.48, 1.24 + bob, 13.35]} rotation={[0, -0.16, 0]} scale={sc}>
      {/* Wooden easel frame */}
      <mesh material={d.woodMat} position={[0, 0, -0.04]} castShadow>
        <boxGeometry args={[0.96, 0.98, 0.05]} />
      </mesh>
      <mesh material={d.woodMat} position={[-0.36, -0.68, -0.06]} rotation={[0, 0, 0.14]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.95, 8]} />
      </mesh>
      <mesh material={d.woodMat} position={[0.36, -0.68, -0.06]} rotation={[0, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.95, 8]} />
      </mesh>
      {/* Front painted calendar page */}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[0.88, 0.88]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* Flying flipping page during 'miss' */}
      {!isPeak && (
        <mesh
          position={[0.25 + flyPhase * 0.85, 0.15 + flyPhase * 0.45, 0.06 + flyPhase * 0.25]}
          rotation={[flyPhase * 1.4, -flyPhase * 1.2, -flyPhase * 0.8]}
        >
          <planeGeometry args={[0.72, 0.72]} />
          <meshBasicMaterial color="#fbf5e6" side={THREE.DoubleSide} transparent opacity={1 - flyPhase * 0.7} />
        </mesh>
      )}
      {/* Celebratory star halo on peak */}
      {isPeak && (
        <mesh position={[0, 0, -0.09]}>
          <planeGeometry args={[1.65, 1.65]} />
          <meshBasicMaterial map={d.glowTex} color="#ffe082" transparent opacity={0.42} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
        </mesh>
      )}
    </group>
  );
};

type P = {d: SetAssets; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const t = f / 30;
  return (
    <>
      {/* Warm camp lantern practical light */}
      <pointLight position={[24.3, 0.65, 14.9]} intensity={9.5} distance={8} decay={1.5} color="#ffc474" />
      <pointLight position={[24.2, 2.2, 16.5]} intensity={3.5} distance={10} decay={1.4} color="#a8c2ff" />

      {/* Night sky dome */}
      <mesh position={[CX, -2, CZ]}>
        <sphereGeometry args={[72, 32, 20]} />
        <meshBasicMaterial map={d.skyTex} side={THREE.BackSide} fog={false} />
      </mesh>

      {/* Thin waning crescent moon (~12% lit for 2027 Quadrantids) */}
      <mesh position={[18.2, 9.4, -18]} rotation={[0, 0.22, 0]}>
        <planeGeometry args={[5.4, 5.4]} />
        <meshBasicMaterial map={d.crescentTex} transparent depthWrite={false} fog={false} />
      </mesh>

      {/* Animated Quadrantid meteors streaking from upper-right (NE) */}
      {METEORS.map((m, i) => {
        const u = ((t / m.period + m.phase) % 1 + 1) % 1;
        // Visible during first 62% of each cycle for brisk streak rhythm
        if (u > 0.65) return null;
        const p = u / 0.65;
        const x = m.x0 + m.dx * p;
        const y = m.y0 + m.dy * p;
        const ang = Math.atan2(m.dy, m.dx);
        const alpha = Math.sin(p * Math.PI);
        return (
          <mesh key={i} position={[x, y, m.z0]} rotation={[0, 0, ang]}>
            <planeGeometry args={[m.len, m.thick]} />
            <meshBasicMaterial
              map={d.meteorTex}
              transparent
              opacity={alpha * 0.95}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              fog={false}
            />
          </mesh>
        );
      })}

      {/* Main hilltop plateau (y = 0 so standing characters pass FLOOR gate cleanly) */}
      <mesh material={d.grassMat} position={[CX, -0.05, CZ]} receiveShadow>
        <cylinderGeometry args={[8.5, 10.5, 0.1, 28]} />
      </mesh>

      {/* Lower dark hillside & distant valley floor */}
      <mesh material={d.hillFarMat} position={[CX, -4.2, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[90, 60]} />
      </mesh>

      {/* Distant glowing 1930s town silhouette in the valley below */}
      {TOWN_BLDGS.map(([bx, bz, bw, bh, bd], i) => (
        <group key={i} position={[bx, -4.2 + bh / 2, bz]}>
          <mesh material={d.townBodyMat}>
            <boxGeometry args={[bw, bh, bd]} />
          </mesh>
          {/* Lit yellow windows */}
          {[-0.3, 0.3].map((wx, wi) =>
            [-0.25, 0.15].map((wy, wj) => (
              <mesh key={`${wi}-${wj}`} material={d.winMat} position={[wx * bw, wy * bh, bd / 2 + 0.02]}>
                <planeGeometry args={[0.32, 0.42]} />
              </mesh>
            )),
          )}
        </group>
      ))}

      {/* Wooden overlook fence along the back edge of the hilltop */}
      <group position={[CX, 0, 11.4]}>
        {[-5, -3.2, -1.4, 0.4, 2.2, 4.0].map((px, i) => (
          <mesh key={i} material={d.woodMat} position={[px, 0.42, 0]} castShadow>
            <boxGeometry args={[0.1, 0.84, 0.1]} />
          </mesh>
        ))}
        <mesh material={d.woodMat} position={[-0.5, 0.68, 0]} castShadow>
          <boxGeometry args={[9.4, 0.08, 0.07]} />
        </mesh>
        <mesh material={d.woodMat} position={[-0.5, 0.36, 0]} castShadow>
          <boxGeometry args={[9.4, 0.07, 0.06]} />
        </mesh>
      </group>

      {/* Silhouette pine trees flanking the hilltop */}
      {[
        [18.8, 10.5, 1.3],
        [20.2, 9.8, 1.05],
        [28.5, 10.2, 1.25],
        [30.0, 11.0, 1.45],
      ].map(([tx, tz, ts], i) => (
        <group key={i} position={[tx, 0, tz]} scale={ts}>
          <mesh material={d.woodMat} position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 0.8, 8]} />
          </mesh>
          <mesh material={d.pineMat} position={[0, 1.35, 0]}>
            <coneGeometry args={[0.78, 1.6, 8]} />
          </mesh>
          <mesh material={d.pineMat} position={[0, 2.25, 0]}>
            <coneGeometry args={[0.58, 1.35, 8]} />
          </mesh>
        </group>
      ))}

      {/* Cozy picnic blanket on the grass */}
      <mesh position={[24.3, 0.012, 14.35]} rotation={[-Math.PI / 2, 0, 0.08]}>
        <planeGeometry args={[2.3, 1.6]} />
        <meshToonMaterial map={d.blanketTex} />
      </mesh>

      {/* Vintage brass telescope on tripod (left side of hilltop) */}
      <group position={[22.3, 0, 13.6]} rotation={[0, 0.35, 0]}>
        {[0, 2.1, 4.2].map((a, i) => (
          <mesh key={i} material={d.woodMat} position={[Math.cos(a) * 0.16, 0.5, Math.sin(a) * 0.16]} rotation={[Math.sin(a) * 0.26, 0, -Math.cos(a) * 0.26]} castShadow>
            <cylinderGeometry args={[0.025, 0.025, 1.06, 8]} />
          </mesh>
        ))}
        <mesh material={d.darkMetalMat} position={[0, 1.0, 0]}>
          <sphereGeometry args={[0.07, 10, 10]} />
        </mesh>
        {/* Brass tube tilted up toward the Quadrantid radiant */}
        <mesh material={d.brassMat} position={[0.12, 1.14, -0.05]} rotation={[0, 0, -0.65]} castShadow>
          <cylinderGeometry args={[0.075, 0.055, 0.78, 12]} />
        </mesh>
      </group>

      {/* Warm glowing brass camp lantern */}
      <group position={[24.3, 0, 14.78]}>
        <mesh material={d.darkMetalMat} position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.11, 0.13, 0.1, 10]} />
        </mesh>
        <mesh material={d.lanternGlassMat} position={[0, 0.19, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.2, 10]} />
        </mesh>
        <mesh material={d.darkMetalMat} position={[0, 0.33, 0]}>
          <coneGeometry args={[0.13, 0.1, 10]} />
        </mesh>
        <mesh position={[0, 0.2, 0.05]}>
          <planeGeometry args={[0.85, 0.85]} />
          <meshBasicMaterial map={d.glowTex} color="#ffcf70" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
        </mesh>
      </group>

      {/* Beat-specific hero props */}
      {st.shotName === 'intro' && <HourglassProp d={d} f={f} lf={st.lf} />}
      <CalendarProp d={d} f={f} shotName={st.shotName} lf={st.lf} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
