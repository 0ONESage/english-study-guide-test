import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import data from "../data/literary_data.json";
import Quiz from "../components/Quiz";
import Flashcards from "../components/Flashcards";

function Section({ title, children }) {
  return (
    <section className="py-5 border-b border-cream-200 last:border-0">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-400 mb-2">
        {title}
      </h3>
      <div className="text-navy-700 leading-relaxed">{children}</div>
    </section>
  );
}

const MODES = ["Study", "Quiz", "Flashcards"];

export default function Story() {
  const { id } = useParams();
  const work = data.works.find((w) => w.id === id);
  const [mode, setMode] = useState("Study");
  const [showContext, setShowContext] = useState(false);

  useEffect(() => {
    if (work) document.title = `${work.title} \u2014 English 30 Study Guide`;
  }, [work]);

  if (!work) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900">Work not found</h1>
          <Link to="/" className="mt-4 inline-block text-navy-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <header className="bg-cream-100 border-b border-cream-200">
        <div className="max-w-3xl mx-auto px-6 py-10">
          <Link
            to="/"
            className="text-sm text-navy-500 hover:text-navy-700 hover:underline mb-4 inline-block"
          >
            &larr; All Works
          </Link>
          <h1 className="text-3xl font-bold text-navy-900">{work.title}</h1>
          <p className="mt-1 text-lg text-navy-500">
            {work.author} &middot; {work.year} &middot; {work.type}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 sm:gap-6">
            {/* Three-way toggle */}
            <div className="inline-flex rounded-lg border border-navy-300 dark:border-navy-600 overflow-hidden bg-white dark:bg-navy-900">
              {MODES.map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${mode === m
                    ? "bg-navy-700 text-white dark:bg-navy-500"
                    : "text-navy-600 dark:text-navy-400 hover:bg-navy-50 dark:hover:bg-navy-800"
                    }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Historical Context Toggle */}
            {mode === "Study" && work.historicalContext && (
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={showContext}
                    onChange={() => setShowContext(!showContext)}
                  />
                  <div className={`block w-10 h-6 rounded-full transition-colors ${showContext ? 'bg-amber-500' : 'bg-cream-300 dark:bg-navy-600'}`}></div>
                  <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${showContext ? 'transform translate-x-4' : ''}`}></div>
                </div>
                <span className="text-sm font-bold tracking-wide uppercase text-navy-600 dark:text-navy-400 group-hover:text-navy-800 dark:group-hover:text-cream-100 transition-colors">
                  Historical Context Mode
                </span>
              </label>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-6">
        {mode === "Quiz" ? (
          <Quiz work={work} works={data.works} />
        ) : mode === "Flashcards" ? (
          <Flashcards work={work} />
        ) : (
          <>
            {/* Characters */}
            <AnimatePresence>
              {showContext && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 32 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-amber-50 border-l-4 border-amber-500 dark:bg-yellow-900/20 dark:border-yellow-600 rounded-r-xl p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-amber-900 dark:text-yellow-500 mb-2 flex items-center gap-2">
                      <span>🏛️</span> The Allegory & History
                    </h3>
                    <p className="text-amber-800 dark:text-yellow-200/90 leading-relaxed font-serif text-lg">
                      {work.historicalContext}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <Section title="Protagonist">{work.protagonist}</Section>
            <Section title="Antagonist">{work.antagonist}</Section>

            {/* Key Moment */}
            <Section title="Emotional Height">{work.emotionalHeight}</Section>

            {/* Quote */}
            <Section title="Key Quote">
              <blockquote className="border-l-4 border-navy-300 pl-4 italic text-navy-800">
                &ldquo;{work.characterQuote.quote}&rdquo;
              </blockquote>
              <p className="mt-1 text-sm text-navy-400">
                &mdash; {work.characterQuote.speaker}
              </p>
              <p className="mt-2">{work.characterQuote.meaning}</p>
            </Section>

            {/* Literary Devices */}
            <Section title="Simile / Metaphor">{work.simileOrMetaphor}</Section>
            <Section title="Irony">{work.irony}</Section>
            <Section title="Imagery">{work.imagery}</Section>
            <Section title="Allusions">{work.allusions}</Section>

            {/* Symbolism */}
            <Section title="Symbolism">
              <ul className="space-y-2">
                {work.symbolism.map((s) => (
                  <li key={s.symbol}>
                    <span className="font-medium text-navy-900">{s.symbol}</span>
                    <span className="mx-1 text-navy-300">&mdash;</span>
                    {s.meaning}
                  </li>
                ))}
              </ul>
            </Section>

            {/* Themes */}
            <Section title="Themes">
              <div className="flex flex-wrap gap-2">
                {work.themes.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-navy-100 px-3 py-1 text-sm text-navy-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Section>

            {/* Conflict */}
            <Section title="Conflict">{work.conflict}</Section>

            {/* Setting & POV */}
            <Section title="Setting">{work.setting}</Section>
            <Section title="Point of View">{work.pointOfView}</Section>

            {/* Hyperbole */}
            <Section title="Hyperboles">
              <ul className="list-disc pl-5 space-y-1">
                {work.hyperboles.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </Section>
          </>
        )}
      </main>
    </div>
  );
}
