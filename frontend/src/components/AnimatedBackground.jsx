import { useMemo } from "react";

/* ─── helpers ──────────────────────────────────────────── */
function rnd(min, max) {
  return Math.random() * (max - min) + min;
}

/* ─── Cloud SVG (realistic multi-puff shape) ─────────────
   Each cloud is a group of overlapping ellipses rendered as SVG.
   We randomise size, opacity, layer depth (blur).
────────────────────────────────────────────────────────── */
function CloudSvg({ width = 240, opacity = 0.55, blurPx = 0 }) {
  const h = width * 0.42;
  const fill = "white";
  return (
    <svg
      width={width}
      height={h}
      viewBox={`0 0 240 100`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: blurPx ? `blur(${blurPx}px)` : undefined, opacity }}
    >
      {/* base body */}
      <ellipse cx="120" cy="80" rx="110" ry="28" fill={fill} />
      {/* left puff */}
      <ellipse cx="60"  cy="65" rx="52"  ry="38" fill={fill} />
      {/* center puff */}
      <ellipse cx="115" cy="52" rx="62"  ry="46" fill={fill} />
      {/* right puff */}
      <ellipse cx="178" cy="64" rx="48"  ry="35" fill={fill} />
      {/* top highlight */}
      <ellipse cx="110" cy="46" rx="38"  ry="22" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

/* ─── Rain layer ──────────────────────────────────────── */
function RainLayer({ heavy = false }) {
  const drops = useMemo(() => {
    const count = heavy ? 120 : 65;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${rnd(0, 100)}%`,
      height: `${rnd(heavy ? 18 : 10, heavy ? 30 : 20)}px`,
      opacity: rnd(0.3, 0.75),
      dur: `${rnd(0.6, 1.3)}s`,
      delay: `-${rnd(0, 2)}s`,
    }));
  }, [heavy]);

  return (
    <div className="rain-layer">
      {drops.map((d) => (
        <div
          key={d.id}
          className="raindrop"
          style={{
            left: d.left,
            height: d.height,
            opacity: d.opacity,
            "--fall-dur": d.dur,
            "--fall-delay": d.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Snow layer ──────────────────────────────────────── */
function SnowLayer() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: `${rnd(0, 100)}%`,
        size: `${rnd(8, 22)}px`,
        dur: `${rnd(5, 10)}s`,
        delay: `-${rnd(0, 10)}s`,
        sway: `${rnd(-40, 40)}px`,
      })),
    []
  );

  const symbols = ["❄", "❅", "❆", "✦"];

  return (
    <div className="snow-layer">
      {flakes.map((f) => (
        <div
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            "--size": f.size,
            "--fall-dur": f.dur,
            "--fall-delay": f.delay,
            "--sway": f.sway,
            fontSize: f.size,
          }}
        >
          {symbols[f.id % symbols.length]}
        </div>
      ))}
    </div>
  );
}

/* ─── Sun layer ───────────────────────────────────────── */
function SunLayer() {
  const rays = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        angle: i * (360 / 14),
        height: `${rnd(140, 220)}px`,
      })),
    []
  );

  return (
    <div className="sun-layer">
      <div className="sun-core" />
      {rays.map((r) => (
        <div
          key={r.id}
          className="sun-ray"
          style={{
            "--ray-angle": `${r.angle}deg`,
            "--ray-h": r.height,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Lightning layer ─────────────────────────────────── */
function LightningLayer() {
  const bolts = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        id: i,
        x: `${rnd(10, 80)}%`,
        dur: `${rnd(5, 12)}s`,
        delay: `-${rnd(0, 8)}s`,
      })),
    []
  );

  return (
    <div className="lightning-layer">
      {bolts.map((b) => (
        <div
          key={b.id}
          className="lightning-flash"
          style={{
            "--flash-dur": b.dur,
            "--flash-delay": b.delay,
          }}
        />
      ))}
      {bolts.map((b) => (
        <div
          key={`bolt-${b.id}`}
          className="lightning-bolt"
          style={{
            "--bolt-x": b.x,
            "--flash-dur": b.dur,
            "--flash-delay": b.delay,
            left: b.x,
          }}
        >
          <svg width="40" height="220" viewBox="0 0 40 220" fill="none">
            <polyline
              points="28,0 8,110 22,110 4,220"
              stroke="#bfdbfe"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="28,0 8,110 22,110 4,220"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ─── Mist layer ──────────────────────────────────────── */
function MistLayer() {
  const bands = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        id: i,
        top: `${15 + i * 13}%`,
        height: `${rnd(60, 100)}px`,
        opacity: rnd(0.05, 0.12),
        dur: `${rnd(15, 30)}s`,
        delay: `${i * 3}s`,
      })),
    []
  );

  return (
    <div className="mist-layer">
      {bands.map((b) => (
        <div
          key={b.id}
          className="mist-band"
          style={{
            "--band-top": b.top,
            "--band-h": b.height,
            "--band-opacity": b.opacity,
            "--mist-dur": b.dur,
            "--mist-delay": b.delay,
            top: b.top,
            height: b.height,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Particle field ──────────────────────────────────── */
function ParticlesLayer() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${rnd(0, 100)}%`,
        top: `${rnd(0, 100)}%`,
        size: `${rnd(2, 6)}px`,
        opacity: rnd(0.05, 0.2),
        dur: `${rnd(8, 18)}s`,
        delay: `-${rnd(0, 18)}s`,
        dx: `${rnd(-60, 60)}px`,
      })),
    []
  );

  return (
    <div className="particles-layer">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            "--p-size": p.size,
            "--p-opacity": p.opacity,
            "--p-dur": p.dur,
            "--p-delay": p.delay,
            "--p-dx": p.dx,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Stars layer ─────────────────────────────────────── */
function StarsLayer() {
  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: `${rnd(0, 100)}%`,
        top: `${rnd(0, 70)}%`,
        size: `${rnd(1, 3)}px`,
        dur: `${rnd(2, 5)}s`,
        delay: `-${rnd(0, 5)}s`,
        minOp: rnd(0.1, 0.3),
        maxOp: rnd(0.6, 1.0),
      })),
    []
  );

  return (
    <div className="stars-layer">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            "--dur": s.dur,
            "--delay": s.delay,
            "--min-op": s.minOp,
            "--max-op": s.maxOp,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Cloud layer ─────────────────────────────────────── */
function CloudsLayer({ density = "normal" }) {
  /* 3 depth layers: far (slow, small, blurry), mid, near */
  const clouds = useMemo(() => {
    const count = density === "heavy" ? 10 : density === "light" ? 4 : 7;
    return Array.from({ length: count }, (_, i) => {
      const layer = i % 3; // 0=far,1=mid,2=near
      return {
        id: i,
        top: `${rnd(2, 55)}%`,
        width: layer === 0 ? rnd(120, 200) : layer === 1 ? rnd(180, 300) : rnd(260, 420),
        opacity: layer === 0 ? rnd(0.18, 0.28) : layer === 1 ? rnd(0.30, 0.45) : rnd(0.45, 0.65),
        blur: layer === 0 ? rnd(3, 5) : layer === 1 ? rnd(1, 3) : 0,
        speed: layer === 0 ? `${rnd(80, 130)}s` : layer === 1 ? `${rnd(55, 80)}s` : `${rnd(30, 55)}s`,
        delay: `-${rnd(0, 60)}s`,
        startX: `-${rnd(200, 500)}px`,
      };
    });
  }, [density]);

  return (
    <div className="clouds-layer">
      {clouds.map((c) => (
        <div
          key={c.id}
          className="cloud-svg"
          style={{
            top: c.top,
            "--speed": c.speed,
            "--delay": c.delay,
            "--start-x": c.startX,
          }}
        >
          <CloudSvg width={c.width} opacity={c.opacity} blurPx={c.blur} />
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════ */
export default function AnimatedBackground({ weather = null }) {
  const desc = (weather?.description || "").toLowerCase();

  /* Determine sky class and which layers to show */
  const isThunder   = /thunder|storm/.test(desc);
  const isHeavyRain = /heavy rain|shower|drizzle|pour/.test(desc) || isThunder;
  const isLightRain = !isHeavyRain && /rain|drizzle/.test(desc);
  const isSnow      = /snow|sleet|blizzard|ice/.test(desc);
  const isClear     = /clear/.test(desc);
  const isMist      = /mist|fog|haze|smoke|dust|sand|ash/.test(desc);
  const isCloudy    = /cloud|overcast/.test(desc) && !isThunder && !isHeavyRain && !isLightRain;
  const noWeather   = !weather;

  let skyClass = "sky-night";
  if (isClear)            skyClass = "sky-clear";
  else if (isCloudy)      skyClass = "sky-cloudy";
  else if (isHeavyRain)   skyClass = "sky-rain";
  else if (isLightRain)   skyClass = "sky-rain";
  else if (isSnow)        skyClass = "sky-snow";
  else if (isThunder)     skyClass = "sky-storm";
  else if (isMist)        skyClass = "sky-mist";
  else if (noWeather)     skyClass = "sky-night";

  const showClouds = isCloudy || isHeavyRain || isLightRain || isThunder || noWeather;
  const cloudDensity = isThunder || isHeavyRain ? "heavy" : isCloudy ? "normal" : "light";

  return (
    <div className={`weather-bg ${skyClass}`}>
      {/* Stars — always visible when no weather or clear night */}
      {(noWeather || isClear) && <StarsLayer />}

      {/* Clouds */}
      {showClouds && <CloudsLayer density={cloudDensity} />}

      {/* Weather effects */}
      {(isHeavyRain || isThunder) && <RainLayer heavy />}
      {isLightRain && <RainLayer heavy={false} />}
      {isSnow && <SnowLayer />}
      {isClear && <SunLayer />}
      {isThunder && <LightningLayer />}
      {isMist && <MistLayer />}

      {/* Always: ambient particles */}
      <ParticlesLayer />

      {/* Ambient glow orbs */}
      <div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{
          top: "10%",
          left: "5%",
          background: isClear
            ? "radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 70%)"
            : isThunder
            ? "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
          animation: "sunPulse 6s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none"
        style={{
          bottom: "8%",
          right: "8%",
          background: isSnow
            ? "radial-gradient(circle, rgba(186,230,253,0.12) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
          animation: "sunPulse 8s ease-in-out infinite 3s",
        }}
      />
    </div>
  );
}
