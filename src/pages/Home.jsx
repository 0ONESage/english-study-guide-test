import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import data from "../data/literary_data.json";
import { getScores, clearProgress } from "../utils/progress";
import { motion, AnimatePresence } from "framer-motion";

const typeColors = {
  "Short Story": "bg-cream-200 text-navy-700",
  Novella: "bg-emerald-100 text-emerald-800",
  Novel: "bg-navy-100 text-navy-700",
  "Novel (Abridged)": "bg-navy-100 text-navy-700",
  "Play (Tragedy)": "bg-purple-100 text-purple-800",
};

const typeFilters = ["Short Story", "Novella", "Novel", "Play"];

function matchesType(workType, filter) {
  if (filter === "Novel") return workType === "Novel" || workType === "Novel (Abridged)";
  if (filter === "Play") return workType.startsWith("Play");
  return workType === filter;
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeTypes, setActiveTypes] = useState([]);
  const [scores, setScores] = useState(getScores);

  useEffect(() => {
    document.title = "English 30 Study Guide";
  }, []);

  function refreshScores() {
    setScores(getScores());
  }

  function handleClearProgress() {
    if (window.confirm("Clear all quiz progress?")) {
      clearProgress();
      refreshScores();
    }
  }

  function toggleType(type) {
    setActiveTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }

  const filtered = data.works.filter((work) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      work.title.toLowerCase().includes(q) ||
      work.author.toLowerCase().includes(q) ||
      work.themes.some((t) => t.toLowerCase().includes(q));
    const matchesFilter =
      activeTypes.length === 0 ||
      activeTypes.some((f) => matchesType(work.type, f));
    return matchesSearch && matchesFilter;
  });

  const hasFilters = search || activeTypes.length > 0;
  const quizzedCount = Object.keys(scores).length;
  const perfectCount = Object.values(scores).filter(
    (s) => s.best === s.total
  ).length;

  return (
    <div className="min-h-screen bg-cream-50">
      <style>{`
        @keyframes home-fade-in {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .home-header {
          animation: home-fade-in 0.5s ease-out both;
        }
        .home-card {
          animation: home-fade-in 0.4s ease-out both;
        }
        .home-card:hover {
          transform: translateY(-4px);
        }
      `}</style>

      <header className="home-header bg-cream-100 border-b border-cream-200">
        <div className="max-w-5xl mx-auto px-6 py-6 sm:py-10">
          <h1 className="text-4xl font-bold text-navy-900">
            Literature Collection
          </h1>
          <p className="mt-2 text-lg text-navy-500">
            {data.works.length} works &middot; Themes, symbols, quotes &amp; more
          </p>
          {quizzedCount > 0 && (
            <div className="mt-3 flex items-center gap-3 flex-wrap">
              <span className="text-sm text-navy-500">
                {quizzedCount}/{data.works.length} quizzed &middot; {perfectCount} perfect score{perfectCount !== 1 ? "s" : ""}
              </span>
              <button
                onClick={handleClearProgress}
                className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              >
                Clear Progress
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-6 sm:py-10 space-y-5">
        {/* Search */}
        <div className="space-y-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author, or theme..."
            className="w-full px-4 py-2.5 rounded-lg border border-cream-200 bg-white text-navy-900 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-300 focus:border-navy-300 transition text-sm"
          />

          {/* Filter chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {typeFilters.map((type) => {
              const isActive = activeTypes.includes(type);
              return (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${isActive
                    ? "bg-navy-700 text-white border-navy-700"
                    : "bg-white text-navy-600 border-cream-200 hover:border-navy-300"
                    }`}
                >
                  {type}
                </button>
              );
            })}
            {hasFilters && (
              <button
                onClick={() => { setSearch(""); setActiveTypes([]); }}
                className="px-3 py-1 rounded-full text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Cards grid */}
        {filtered.length === 0 ? (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 text-navy-400">
            No works match your filters.
          </motion.p>
        ) : (
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filtered.map((work, i) => {
                const progress = scores[work.id];
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={work.id}
                  >
                    <Link
                      to={`/story/${work.id}`}
                      className="home-card group block h-full rounded-xl border border-cream-200 dark:border-navy-700 bg-white dark:bg-navy-800 p-6 shadow-sm transition hover:shadow-lg hover:border-navy-300 dark:hover:border-navy-600"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-block rounded-full px-3 py-0.5 text-xs font-medium ${typeColors[work.type] || "bg-cream-200 text-navy-700 dark:bg-navy-900 dark:text-cream-100"}`}
                        >
                          {work.type}
                        </span>
                        {progress && (
                          <span
                            className={`text-sm ${progress.best === progress.total ? "text-amber-500" : "text-green-600"}`}
                            title={`Best: ${progress.best}/${progress.total} (${progress.attempts} attempt${progress.attempts !== 1 ? "s" : ""})`}
                          >
                            {progress.best === progress.total ? "\u2605" : "\u2713"}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-3 text-lg font-semibold text-navy-900 group-hover:text-navy-600 transition-colors">
                        {work.title}
                      </h2>
                      <p className="mt-1 text-sm text-navy-400">
                        {work.author} &middot; {work.year}
                      </p>
                      <p className="mt-3 text-sm text-navy-500 line-clamp-2">
                        {work.themes.join(" \u00b7 ")}
                      </p>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
}
