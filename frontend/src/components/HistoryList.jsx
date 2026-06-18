import { motion, AnimatePresence } from "framer-motion";

export default function HistoryList({ history, onSelect }) {
  if (!history || history.length === 0) return null;

  return (
    <motion.div
      className="mt-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-slate-400 text-lg">🕑</span>
        <h2 className="text-white/70 text-sm font-semibold uppercase tracking-widest">
          Recent Searches
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {history.map((item, index) => (
            <motion.button
              key={item._id}
              type="button"
              onClick={() => onSelect && onSelect(item.city)}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ delay: index * 0.06, duration: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="glass rounded-xl px-4 py-2 text-white/80 hover:text-white text-sm font-medium
                         transition-colors duration-200 cursor-pointer
                         hover:border-white/30 hover:bg-white/10"
            >
              {item.city}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
