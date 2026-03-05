import { useState, useEffect, useMemo } from "react";
import data from "../data/literary_data.json";
import { motion, AnimatePresence } from "framer-motion";

const MAX_SELECTION = 3;

export default function Compare() {
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    document.title = "Compare \u2014 English 30 Study Guide";
  }, []);

  function toggleWork(id) {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_SELECTION) return prev;
      return [...prev, id];
    });
  }

  const selectedWorks = data.works.filter((w) => selectedIds.includes(w.id));
  const showTable = selectedWorks.length >= 2;

  const sharedThemes = useMemo(() => {
    if (selectedWorks.length < 2) return [];
    const allSelectedThemes = selectedWorks.map((w) => w.themes);
    return allSelectedThemes.reduce((a, b) => a.filter((c) => b.includes(c)));
  }, [selectedWorks]);

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-navy-900 transition-colors duration-300">
      <header className="bg-cream-100 dark:bg-navy-800 border-b border-cream-200 dark:border-navy-700">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-navy-900 dark:text-cream-50"
          >
            Compare Works
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-navy-500 dark:text-navy-400"
          >
            Select 2–3 works to compare side by side. Shared themes will be automatically highlighted!
          </motion.p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Selection grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.works.map((work) => {
            const isSelected = selectedIds.includes(work.id);
            const isDisabled = !isSelected && selectedIds.length >= MAX_SELECTION;
            return (
              <motion.button
                whileHover={!isDisabled ? { scale: 1.02, y: -2 } : {}}
                whileTap={!isDisabled ? { scale: 0.98 } : {}}
                key={work.id}
                onClick={() => toggleWork(work.id)}
                disabled={isDisabled}
                className={`text-left rounded-xl border-2 p-4 transition-all ${isSelected
                    ? "border-navy-700 bg-navy-50 dark:bg-navy-700 dark:border-navy-400 shadow-md"
                    : isDisabled
                      ? "border-cream-200 bg-white dark:bg-navy-800 dark:border-navy-700 opacity-40 cursor-not-allowed"
                      : "border-cream-200 bg-white dark:bg-navy-800 dark:border-navy-600 hover:border-navy-300 dark:hover:border-navy-400 hover:shadow-sm"
                  }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center text-xs font-bold transition-colors ${isSelected
                        ? "bg-navy-700 border-navy-700 text-white dark:bg-navy-400 dark:border-navy-400 dark:text-navy-900"
                        : "border-navy-300 dark:border-navy-600"
                      }`}
                  >
                    {isSelected && "\u2713"}
                  </span>
                  <span className={`font-semibold text-sm ${isSelected ? 'text-navy-900 dark:text-cream-50' : 'text-navy-900 dark:text-cream-100'}`}>
                    {work.title}
                  </span>
                </div>
                <p className="mt-1 text-xs text-navy-400 dark:text-navy-300 ml-7">
                  {work.author}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Controls */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-3 overflow-hidden"
            >
              <span className="text-sm font-medium text-navy-500 dark:text-navy-300">
                {selectedIds.length} {selectedIds.length === 1 ? "work" : "works"} selected
              </span>
              <button
                onClick={() => setSelectedIds([])}
                className="px-3 py-1.5 rounded-lg text-sm font-bold bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors"
              >
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comparison table */}
        <AnimatePresence mode="popLayout">
          {showTable ? (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="overflow-x-auto rounded-xl border border-cream-200 dark:border-navy-700 bg-white dark:bg-navy-800 shadow-sm"
            >
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-cream-200 dark:border-navy-600 bg-cream-100 dark:bg-navy-900/50">
                    <th className="px-4 py-3 font-semibold text-navy-700 dark:text-navy-300 sticky left-0 bg-cream-100 dark:bg-navy-900 min-w-[120px]">
                      Field
                    </th>
                    {selectedWorks.map((w) => (
                      <th
                        key={w.id}
                        className="px-4 py-3 font-bold text-navy-900 dark:text-cream-50 min-w-[220px]"
                      >
                        {w.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-200 dark:divide-navy-700">
                  <Row label="Author" works={selectedWorks} field={(w) => w.author} />
                  <Row label="Type" works={selectedWorks} field={(w) => w.type} />
                  <Row label="Protagonist" works={selectedWorks} field={(w) => w.protagonist} />
                  <Row label="Antagonist" works={selectedWorks} field={(w) => w.antagonist} />
                  <Row label="POV" works={selectedWorks} field={(w) => w.pointOfView} />
                  <Row label="Conflict" works={selectedWorks} field={(w) => w.conflict} />
                  <Row label="Setting" works={selectedWorks} field={(w) => w.setting} />
                  <Row
                    label="Themes"
                    works={selectedWorks}
                    field={(w) => (
                      <div className="flex flex-wrap gap-1.5 align-top mt-1">
                        {w.themes.map((t) => {
                          const isShared = sharedThemes.includes(t);
                          return (
                            <span
                              key={t}
                              className={`inline-block rounded-md px-2 py-1 text-xs font-medium border transition-colors ${isShared
                                  ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-yellow-900/40 dark:text-yellow-200 dark:border-yellow-700/50 ring-1 ring-amber-400 dark:ring-yellow-500 shadow-sm"
                                  : "bg-navy-50 text-navy-700 border-navy-200 dark:bg-navy-900/50 dark:text-navy-300 dark:border-navy-600"
                                }`}
                            >
                              {isShared && "✨ "}
                              {t}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  />
                  <Row
                    label="Key Symbols"
                    works={selectedWorks}
                    field={(w) => w.symbolism.map((s) => s.symbol).join(", ")}
                  />
                  <Row
                    label="Key Quote"
                    works={selectedWorks}
                    field={(w) => (
                      <div className="italic text-navy-800 dark:text-navy-200 border-l-2 border-cream-300 dark:border-navy-500 pl-3 my-2 py-1 relative">
                        &ldquo;{w.characterQuote.quote}&rdquo;
                        <span className="block text-xs font-semibold text-navy-500 dark:text-navy-400 mt-2 not-italic">
                          &mdash; {w.characterQuote.speaker}
                        </span>
                      </div>
                    )}
                  />
                </tbody>
              </table>
            </motion.div>
          ) : (
            <motion.p
              key="prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm font-medium text-navy-500 dark:text-navy-400 text-center py-10 bg-cream-100/50 dark:bg-navy-800/30 rounded-xl border border-dashed border-cream-300 dark:border-navy-600"
            >
              Select at least 2 works to see comparison
            </motion.p>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function Row({ label, works, field }) {
  return (
    <tr className="group hover:bg-cream-50/50 dark:hover:bg-navy-800/50 transition-colors">
      <td className="px-4 py-4 font-semibold text-xs tracking-wider uppercase text-navy-500 dark:text-navy-400 sticky left-0 bg-white dark:bg-navy-800 group-hover:bg-cream-50/50 dark:group-hover:bg-navy-800/50 transition-colors align-top border-r border-cream-100 dark:border-navy-700">
        {label}
      </td>
      {works.map((w) => (
        <td key={w.id} className="px-4 py-4 text-navy-700 dark:text-navy-200 align-top leading-relaxed whitespace-pre-line text-sm border-r border-cream-100 dark:border-navy-700 last:border-r-0">
          {field(w)}
        </td>
      ))}
    </tr>
  );
}
