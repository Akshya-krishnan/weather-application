import { motion, AnimatePresence } from "framer-motion";

/* ── Weather icon mapping ──────────────────────────────── */
function getWeatherIcon(description = "") {
  const d = description.toLowerCase();
  if (/thunder|storm/.test(d))                       return { icon: "⛈️",  label: "Storm"      };
  if (/heavy rain|shower|pour/.test(d))              return { icon: "🌧️",  label: "Heavy Rain" };
  if (/drizzle|light rain/.test(d))                  return { icon: "🌦️",  label: "Drizzle"    };
  if (/rain/.test(d))                                return { icon: "🌧️",  label: "Rain"       };
  if (/snow|sleet|blizzard/.test(d))                 return { icon: "❄️",  label: "Snow"       };
  if (/mist|fog|haze/.test(d))                       return { icon: "🌫️",  label: "Fog"        };
  if (/smoke|dust|sand|ash/.test(d))                 return { icon: "🌪️",  label: "Haze"       };
  if (/clear/.test(d))                               return { icon: "☀️",  label: "Clear"      };
  if (/few clouds|scattered/.test(d))                return { icon: "⛅",  label: "Partly Cloudy" };
  if (/cloud|overcast/.test(d))                      return { icon: "☁️",  label: "Cloudy"     };
  return                                                    { icon: "🌡️",  label: "Weather"    };
}

/* ── Temperature color ─────────────────────────────────── */
function getTempColor(temp) {
  if (temp <= 0)  return "text-cyan-300";
  if (temp <= 10) return "text-blue-300";
  if (temp <= 20) return "text-green-300";
  if (temp <= 30) return "text-yellow-300";
  if (temp <= 38) return "text-orange-300";
  return "text-red-400";
}

/* ── Glow class per condition ──────────────────────────── */
function getGlowClass(description = "") {
  const d = description.toLowerCase();
  if (/clear/.test(d))           return "glow-yellow";
  if (/thunder|storm/.test(d))   return "glow-purple";
  return "glow-blue";
}

/* ── Stat chip ─────────────────────────────────────────── */
function StatChip({ icon, label, value, unit, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className="glass-stat rounded-2xl p-4 flex flex-col gap-1 cursor-default"
    >
      <div className="flex items-center gap-2 text-slate-300 text-sm">
        <span className="text-lg">{icon}</span>
        <span>{label}</span>
      </div>
      <p className="text-white text-2xl font-bold tracking-tight">
        {value}
        <span className="text-base font-normal text-slate-300 ml-1">{unit}</span>
      </p>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   WEATHER CARD
══════════════════════════════════════════════════════════ */
export default function WeatherCard({ weather }) {
  const { icon } = getWeatherIcon(weather?.description);
  const tempColor = getTempColor(weather?.temperature);
  const glowClass = getGlowClass(weather?.description);
  const temp = weather ? Math.round(weather.temperature) : null;

  return (
    <AnimatePresence mode="wait">
      {weather && (
        <motion.div
          key={weather.city}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.95 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`glass rounded-3xl p-8 mt-8 text-white relative overflow-hidden ${glowClass}`}
        >
          {/* Shimmer sweep overlay */}
          <div className="absolute inset-0 rounded-3xl shimmer pointer-events-none" />

          {/* Top row: city + icon */}
          <div className="relative flex justify-between items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.45 }}
            >
              <h2 className="text-4xl font-bold tracking-tight leading-none">
                {weather.city}
              </h2>
              <p className="text-slate-300 mt-1 text-lg">{weather.country}</p>
            </motion.div>

            <motion.div
              className="text-7xl float select-none"
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, duration: 0.5, type: "spring", stiffness: 180 }}
            >
              {icon}
            </motion.div>
          </div>

          {/* Temperature */}
          <motion.div
            className="relative mt-6 flex items-end gap-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className={`text-8xl font-black leading-none ${tempColor}`}>
              {temp}
            </span>
            <span className="text-5xl font-light text-white/70 mb-2">°C</span>
          </motion.div>

          {/* Description */}
          <motion.p
            className="relative capitalize text-xl text-slate-200 mt-2 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            {weather.description}
          </motion.p>

          {/* Divider */}
          <motion.div
            className="relative mt-6 mb-6 h-px bg-white/10"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            style={{ transformOrigin: "left" }}
          />

          {/* Stats grid */}
          <div className="relative grid grid-cols-2 gap-3">
            <StatChip
              icon="💧"
              label="Humidity"
              value={weather.humidity}
              unit="%"
              delay={0.4}
            />
            <StatChip
              icon="💨"
              label="Wind Speed"
              value={weather.windSpeed}
              unit="m/s"
              delay={0.5}
            />
          </div>

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-16 rounded-b-3xl pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.15), transparent)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
