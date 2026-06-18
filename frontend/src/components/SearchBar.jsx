import { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");
  const [focused, setFocused] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onSubmit={submitHandler}
      className="relative"
    >
      <div
        className={`glass rounded-2xl flex gap-2 p-2 transition-all duration-300 ${
          focused
            ? "border-white/35 shadow-[0_0_0_2px_rgba(99,179,237,0.35)]"
            : "border-white/15"
        }`}
      >
        {/* Search icon */}
        <div className="flex items-center pl-3 text-slate-400 text-lg pointer-events-none select-none">
          🔍
        </div>

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search city..."
          autoComplete="off"
          className="flex-1 bg-transparent outline-none text-white placeholder-slate-400 text-lg py-2 px-2"
        />

        <motion.button
          type="submit"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 transition-colors duration-200 px-7 py-3 rounded-xl text-white font-semibold text-base shadow-lg shadow-blue-900/40"
        >
          Search
        </motion.button>
      </div>
    </motion.form>
  );
}
