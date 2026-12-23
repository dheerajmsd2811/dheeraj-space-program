import React, { useEffect, useRef } from 'react';

interface InterstellarSpaceEngineProps {
  scrollProgress: number; // 0..1 across continuous expedition
  scrollVelocity: number; // instantaneous scroll speed
  reducedMotion: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  alpha: number;
  phase: number;
  color: string;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const InterstellarSpaceEngine: React.FC<InterstellarSpaceEngineProps> = ({
  scrollProgress,
  scrollVelocity,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(scrollProgress);
  const velocityRef = useRef(scrollVelocity);
  const smoothedVelRef = useRef(0);

  progressRef.current = scrollProgress;
  velocityRef.current = scrollVelocity;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const tints = ['#F3F5F7', '#8CCBFF', '#AAB5C4', '#5CE1E6', '#FFE4D1'];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 170 : 340;
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.12 ? 1.8 : Math.random() < 0.45 ? 1.15 : 0.75,
        depth: 0.15 + (i % 7) * 0.13,
        alpha: 0.28 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        color: tints[i % tints.length],
      }));
    };

    const drawPlanetBody = (
      cx: number,
      cy: number,
      radius: number,
      highlight: string,
      mid: string,
      dark: string,
      atmoColor: string,
      options?: {
        bands?: string[];
        polarCap?: boolean;
        craters?: boolean;
        ring?: { inner: number; outer: number; tilt: number; color: string; stroke: string };
        roverOrbit?: number;
      }
    ) => {
      if (radius < 1.5) return;

      // Atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.28);
      halo.addColorStop(0, atmoColor);
      halo.addColorStop(1, 'rgba(5, 7, 13, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Back half of planetary rings (for Saturn / Uranus)
      if (options?.ring) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(options.ring.tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * options.ring.outer, radius * options.ring.outer * 0.28, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = options.ring.color;
        ctx.lineWidth = Math.max(2, radius * 0.22);
        ctx.stroke();
        ctx.restore();
      }

      // Clipped sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.36,
        cy - radius * 0.34,
        radius * 0.08,
        cx + radius * 0.15,
        cy + radius * 0.15,
        radius * 1.08
      );
      sphereGrad.addColorStop(0, highlight);
      sphereGrad.addColorStop(0.46, mid);
      sphereGrad.addColorStop(0.84, dark);
      sphereGrad.addColorStop(1, '#04060B');
      ctx.fillStyle = sphereGrad;
      ctx.fillRect(cx - radius - 2, cy - radius - 2, radius * 2 + 4, radius * 2 + 4);

      if (options?.bands) {
        options.bands.forEach((bandCol, idx) => {
          const yOff = (idx - (options.bands!.length - 1) / 2) * (radius * 0.32);
          ctx.fillStyle = bandCol;
          ctx.beginPath();
          ctx.ellipse(cx, cy + yOff, radius * 1.05, radius * (0.1 + (idx % 2) * 0.06), -0.06, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (options?.craters) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        const spots = [
          [-0.25, -0.18, 0.13],
          [0.18, 0.22, 0.1],
          [-0.1, 0.34, 0.08],
          [0.28, -0.25, 0.07],
        ];
        for (const [sx, sy, sr] of spots) {
          ctx.beginPath();
          ctx.arc(cx + radius * sx, cy + radius * sy, radius * sr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (options?.polarCap) {
        ctx.fillStyle = 'rgba(243, 245, 247, 0.5)';
        ctx.beginPath();
        ctx.ellipse(cx - radius * 0.1, cy - radius * 0.88, radius * 0.34, radius * 0.12, -0.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crescent sunlit rim
      ctx.strokeStyle = highlight;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = Math.max(1.2, radius * 0.025);
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 1, Math.PI * 0.85, Math.PI * 1.65);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();

      // Front half of rings
      if (options?.ring) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(options.ring.tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * options.ring.outer, radius * options.ring.outer * 0.28, 0, 0, Math.PI);
        ctx.strokeStyle = options.ring.color;
        ctx.lineWidth = Math.max(2, radius * 0.22);
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(0, 0, radius * options.ring.inner, radius * options.ring.inner * 0.28, 0, 0, Math.PI);
        ctx.strokeStyle = options.ring.stroke;
        ctx.lineWidth = Math.max(1, radius * 0.05);
        ctx.stroke();
        ctx.restore();
      }

      // Mars research lander / rover beacon
      if (options?.roverOrbit !== undefined) {
        const ang = options.roverOrbit;
        const rx = cx + Math.cos(ang) * radius * 1.18;
        const ry = cy + Math.sin(ang) * radius * 1.18;
        ctx.strokeStyle = 'rgba(252, 61, 33, 0.35)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#F3F5F7';
        ctx.fillRect(rx - 4, ry - 4, 8, 8);
        ctx.fillStyle = '#FC3D21';
        ctx.beginPath();
        ctx.arc(rx, ry - 8, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawDeepSpaceStation = (cx: number, cy: number, scale: number, timeMs: number) => {
      if (scale < 0.08) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Ambient station glow
      const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 210);
      glow.addColorStop(0, 'rgba(92, 225, 230, 0.22)');
      glow.addColorStop(0.45, 'rgba(252, 61, 33, 0.09)');
      glow.addColorStop(1, 'rgba(5, 7, 13, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 210, 0, Math.PI * 2);
      ctx.fill();

      // Main truss spine
      ctx.strokeStyle = '#AAB5C4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-140, 0);
      ctx.lineTo(140, 0);
      ctx.stroke();

      // Solar wing arrays
      const wingPositions = [-115, -75, 75, 115];
      for (const wx of wingPositions) {
        ctx.fillStyle = '#0A1224';
        ctx.strokeStyle = '#8CCBFF';
        ctx.lineWidth = 1.2;
        ctx.fillRect(wx - 12, -74, 24, 64);
        ctx.strokeRect(wx - 12, -74, 24, 64);
        ctx.fillRect(wx - 12, 10, 24, 64);
        ctx.strokeRect(wx - 12, 10, 24, 64);
      }

      // Pressurized central ring & habitat modules
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#163A63';
      ctx.strokeStyle = '#8CCBFF';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-16, -54, 32, 108);
      ctx.strokeRect(-16, -54, 32, 108);

      // Pulsing telemetry beacons
      const pulse = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(timeMs * 0.004);
      ctx.fillStyle = `rgba(92, 225, 230, ${pulse})`;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(252, 61, 33, ${pulse})`;
      ctx.beginPath();
      ctx.arc(0, -58, 3.5, 0, Math.PI * 2);
      ctx.arc(0, 58, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Radio signal arcs
      for (let i = 1; i <= 3; i++) {
        ctx.strokeStyle = `rgba(140, 203, 255, ${0.28 / i})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, -58, 16 * i, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }

      ctx.restore();
    };

    const draw = (timeMs: number) => {
      const p = clamp01(progressRef.current);
      smoothedVelRef.current = lerp(smoothedVelRef.current, velocityRef.current, 0.14);
      const vel = reducedMotion ? 0 : smoothedVelRef.current;
      const t = reducedMotion ? 0 : timeMs * 0.0002;

      ctx.clearRect(0, 0, width, height);

      // 1. Dynamic Environmental Lighting across the 11-chapter journey
      const earthAtmo = 1 - smoothstep(0.05, 0.2, p);
      const venusGlow = smoothstep(0.32, 0.41, p) * (1 - smoothstep(0.45, 0.54, p));
      const marsGlow = smoothstep(0.44, 0.53, p) * (1 - smoothstep(0.57, 0.66, p));
      const neptuneGlow = smoothstep(0.82, 0.9, p) * (1 - smoothstep(0.94, 1.0, p));

      const bgGrad = ctx.createRadialGradient(width * 0.72, height * 0.34, 20, width * 0.5, height * 0.5, Math.max(width, height));
      const rBg = Math.round(8 + venusGlow * 28 + marsGlow * 34);
      const gBg = Math.round(14 + earthAtmo * 32 + venusGlow * 14 + neptuneGlow * 10);
      const bBg = Math.round(28 + earthAtmo * 68 + neptuneGlow * 48);
      bgGrad.addColorStop(0, `rgba(${rBg}, ${gBg}, ${bBg}, ${0.42 + earthAtmo * 0.25})`);
      bgGrad.addColorStop(0.65, 'rgba(7, 11, 22, 0.25)');
      bgGrad.addColorStop(1, 'rgba(5, 7, 13, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Continuous Starfield + Scroll-Velocity Streaks
      const streakLen = Math.min(26, Math.abs(vel) * 2.2);
      for (const s of stars) {
        const yPos = ((s.y - p * height * 2.2 * s.depth) % height + height) % height;
        const twinkle = reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(timeMs * 0.0014 + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;

        if (streakLen > 2.5) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.r;
          ctx.beginPath();
          ctx.moveTo(s.x, yPos);
          ctx.lineTo(s.x, yPos + streakLen * s.depth * (vel >= 0 ? 1 : -1));
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, yPos, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      const baseScale = Math.min(width, height);

      // 3. EARTH (0.00 -> 0.26): Curvature at bottom -> Launches away into receding blue marble
      if (p < 0.27) {
        const depart = smoothstep(0.03, 0.26, p);
        const radius = lerp(baseScale * 0.92, baseScale * 0.14, depart);
        const cx = lerp(width * 0.56, width * 0.22, depart);
        const cy = lerp(height + baseScale * 0.58, height * 0.84, depart);
        const alpha = 1 - smoothstep(0.21, 0.27, p);

        ctx.save();
        ctx.globalAlpha = alpha;
        // Intense Rayleigh limb fade as craft leaves atmosphere
        const atmo = ctx.createRadialGradient(cx, cy, radius * 0.94, cx, cy, radius * (1.16 - depart * 0.06));
        atmo.addColorStop(0, `rgba(92, 225, 230, ${0.58 * (1 - depart * 0.4)})`);
        atmo.addColorStop(0.32, `rgba(140, 203, 255, ${0.38 * (1 - depart * 0.35)})`);
        atmo.addColorStop(1, 'rgba(5, 7, 13, 0)');
        ctx.fillStyle = atmo;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.16, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();

        const earthBody = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.8, radius * 0.1, cx, cy, radius);
        earthBody.addColorStop(0, '#3882D2');
        earthBody.addColorStop(0.38, '#163A63');
        earthBody.addColorStop(0.75, '#0A1224');
        earthBody.addColorStop(1, '#04060B');
        ctx.fillStyle = earthBody;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

        // Moving clouds on Earth's curvature
        for (let i = 0; i < 8; i++) {
          const drift = ((t * (0.04 + i * 0.008) + i * 0.27) % 1.4) - 0.7;
          const arcY = cy - radius * (0.93 - i * 0.04);
          ctx.fillStyle = 'rgba(243, 245, 247, 0.13)';
          ctx.beginPath();
          ctx.ellipse(cx + drift * radius * 0.45, arcY, radius * 0.38, Math.max(3, radius * 0.015), -0.06, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        ctx.strokeStyle = 'rgba(140, 203, 255, 0.72)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 1, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        ctx.restore();
      }

      // Helper for progressive planet approach -> orbit -> flyby recession
      const renderEncounter = (
        start: number,
        peak: number,
        end: number,
        drawFn: (cx: number, cy: number, radius: number) => void,
        maxRadiusFactor = 0.28,
        side: 'right' | 'left' = 'right'
      ) => {
        if (p < start || p > end) return;
        const approach = smoothstep(start, peak, p);
        const recede = smoothstep(peak, end, p);
        const radius =
          p <= peak
            ? lerp(4, baseScale * maxRadiusFactor, approach)
            : lerp(baseScale * maxRadiusFactor, 12, recede);

        const xStart = side === 'right' ? width * 0.86 : width * 0.18;
        const xPeak = side === 'right' ? width * 0.78 : width * 0.22;
        const xEnd = side === 'right' ? width * 0.94 : width * 0.06;
        const cx = p <= peak ? lerp(xStart, xPeak, approach) : lerp(xPeak, xEnd, recede);
        const cy = p <= peak ? lerp(height * 0.18, height * 0.44, approach) : lerp(height * 0.44, height * 0.86, recede);

        const alpha = (p <= peak ? smoothstep(start, start + 0.04, p) : 1 - smoothstep(end - 0.04, end, p));
        ctx.save();
        ctx.globalAlpha = alpha;
        drawFn(cx, cy, radius);
        ctx.restore();
      };

      // 4. MERCURY (0.19 .. 0.31 .. 0.40)
      renderEncounter(
        0.19,
        0.3,
        0.4,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#E2E8F0', '#7C8594', '#1E293B', 'rgba(148, 163, 184, 0.22)', {
            craters: true,
          }),
        0.24,
        'right'
      );

      // 5. VENUS (0.31 .. 0.41 .. 0.51)
      renderEncounter(
        0.31,
        0.41,
        0.51,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#FEF3C7', '#D99B38', '#422006', 'rgba(234, 179, 8, 0.24)', {
            bands: ['rgba(255, 240, 190, 0.22)', 'rgba(217, 119, 6, 0.18)', 'rgba(254, 243, 199, 0.15)'],
          }),
        0.26,
        'left'
      );

      // 6. MARS (0.42 .. 0.53 .. 0.64) — with Research Lander/Rover Beacon
      renderEncounter(
        0.42,
        0.53,
        0.64,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#FF8B73', '#C24127', '#3B0F08', 'rgba(252, 61, 33, 0.28)', {
            craters: true,
            polarCap: true,
            roverOrbit: -0.7 + t * 1.4,
          }),
        0.29,
        'right'
      );

      // 7. JUPITER (0.55 .. 0.65 .. 0.75)
      renderEncounter(
        0.55,
        0.65,
        0.75,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#FDBA74', '#B46936', '#2D1609', 'rgba(217, 119, 6, 0.24)', {
            bands: [
              'rgba(255, 237, 213, 0.25)',
              'rgba(154, 52, 18, 0.34)',
              'rgba(254, 215, 170, 0.22)',
              'rgba(124, 45, 18, 0.28)',
            ],
          }),
        0.34,
        'left'
      );

      // 8. SATURN (0.66 .. 0.75 .. 0.85)
      renderEncounter(
        0.66,
        0.75,
        0.85,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#FEF3C7', '#D4B475', '#3E2F14', 'rgba(229, 192, 123, 0.24)', {
            ring: {
              inner: 1.55,
              outer: 2.05,
              tilt: -0.28,
              color: 'rgba(229, 192, 123, 0.38)',
              stroke: 'rgba(254, 243, 199, 0.55)',
            },
          }),
        0.24,
        'right'
      );

      // 9. URANUS (0.76 .. 0.83 .. 0.91)
      renderEncounter(
        0.76,
        0.83,
        0.91,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#A5F3FC', '#3AB7C2', '#083344', 'rgba(92, 225, 230, 0.24)', {
            ring: {
              inner: 1.45,
              outer: 1.65,
              tilt: 1.25,
              color: 'rgba(165, 243, 252, 0.16)',
              stroke: 'rgba(92, 225, 230, 0.3)',
            },
          }),
        0.23,
        'left'
      );

      // 10. NEPTUNE (0.84 .. 0.91 .. 0.97)
      renderEncounter(
        0.84,
        0.91,
        0.97,
        (cx, cy, r) =>
          drawPlanetBody(cx, cy, r, '#8CCBFF', '#1D4ED8', '#09132B', 'rgba(37, 99, 235, 0.3)', {
            bands: ['rgba(140, 203, 255, 0.16)', 'rgba(30, 58, 138, 0.3)'],
          }),
        0.25,
        'right'
      );

      // 11. DEEP SPACE STATION (0.91 .. 1.00)
      if (p >= 0.9) {
        const approach = smoothstep(0.9, 0.98, p);
        const stScale = lerp(0.18, Math.min(1.15, width / 1100), approach);
        const stX = lerp(width * 0.84, width * 0.77, approach);
        const stY = lerp(height * 0.22, height * 0.36, approach);
        ctx.save();
        ctx.globalAlpha = smoothstep(0.9, 0.93, p);
        drawDeepSpaceStation(stX, stY, stScale, timeMs);
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    init();
    if (reducedMotion) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    window.addEventListener('resize', init);
    return () => {
      window.removeEventListener('resize', init);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
};
