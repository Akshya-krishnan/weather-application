import { useState } from "react";
import { motion } from "framer-motion";
import { api } from "./services/api";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import HistoryList from "./components/HistoryList";
import AnimatedBackground from "./components/AnimatedBackground";

function App() {
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const weatherRes = await api.get(`/${city}`);
      setWeather(weatherRes.data);

      const historyRes = await api.get("/history/list");
      setHistory(historyRes.data);
    } catch (err) {
      setError("City not found. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Background reacts to current weather condition */}
      <AnimatedBackground weather={weather} />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-2xl">

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center text-white text-5xl font-black mb-3 tracking-tight
                       drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]"
          >
            Weather Dashboard
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-center text-slate-400 text-sm mb-8 tracking-widest uppercase"
          >
            Real-time conditions worldwide
          </motion.p>

          {/* Search */}
          <SearchBar onSearch={searchWeather} />

          {/* Error message */}
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-center mt-4 text-sm"
            >
              {error}
            </motion.p>
          )}

          {/* Loading skeleton */}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-3xl p-8 mt-8"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="space-y-2">
                  <div className="shimmer h-8 w-40 rounded-lg bg-white/10" />
                  <div className="shimmer h-4 w-24 rounded-lg bg-white/10" />
                </div>
                <div className="shimmer w-16 h-16 rounded-full bg-white/10" />
              </div>
              <div className="shimmer h-20 w-48 rounded-xl bg-white/10 mb-3" />
              <div className="shimmer h-5 w-36 rounded-lg bg-white/10 mb-8" />
              <div className="grid grid-cols-2 gap-3">
                <div className="shimmer h-20 rounded-2xl bg-white/10" />
                <div className="shimmer h-20 rounded-2xl bg-white/10" />
              </div>
            </motion.div>
          )}

          {/* Weather result */}
          {!loading && <WeatherCard weather={weather} />}

          {/* History */}
          <HistoryList history={history} onSelect={searchWeather} />
        </div>
      </div>
    </>
  );
}

export default App;
