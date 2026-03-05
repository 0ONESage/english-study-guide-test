import { useState, useMemo, useEffect } from "react";
import { saveScore, getQuizStats, saveQuizResult } from "../utils/progress";
import { motion, AnimatePresence } from "framer-motion";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestions(work, works, category = "Mixed") {
  const others = works.filter((w) => w.id !== work.id);
  const templates = [];

  // Characters
  templates.push({
    id: "protagonist",
    category: "Characters",
    question: `Who is the protagonist of "${work.title}"?`,
    correct: work.protagonist,
    pool: others.map((w) => w.protagonist),
    explanation: `Protagonist: ${work.protagonist}`,
  });
  if (work.antagonist) {
    templates.push({
      id: "antagonist",
      category: "Characters",
      question: `Who is the antagonist of "${work.title}"?`,
      correct: work.antagonist,
      pool: others.map((w) => w.antagonist),
      explanation: `Antagonist: ${work.antagonist}`,
    });
  }

  // Themes
  work.themes.forEach((t, i) => {
    templates.push({
      id: `theme-${i}`,
      category: "Themes",
      question: `Which of the following is a major theme in "${work.title}"?`,
      correct: t,
      pool: others.flatMap((w) => w.themes),
      explanation: `All themes: ${work.themes.join(", ")}`,
    });
  });

  // Symbolism
  work.symbolism.forEach((s, i) => {
    templates.push({
      id: `symbol-${i}`,
      category: "Symbolism",
      question: `What does "${s.symbol}" symbolize in "${work.title}"?`,
      correct: s.meaning,
      pool: others.flatMap((w) => w.symbolism.map((sy) => sy.meaning)),
      explanation: `${s.symbol}: ${s.meaning}`,
    });
  });

  // Quotes
  if (work.characterQuote) {
    templates.push({
      id: `quote-${work.id}`,
      category: "Quotes",
      question: `Who said: "${work.characterQuote.quote}"?`,
      correct: work.characterQuote.speaker,
      pool: others.map((w) => w.characterQuote?.speaker).filter(Boolean),
      explanation: `${work.characterQuote.speaker} — ${work.characterQuote.meaning}`,
    });
  }

  const filteredTemplates = category === "Mixed" ? templates : templates.filter(t => t.category === category);
  const stats = getQuizStats(work.id);

  // Spaced Repetition sorting
  filteredTemplates.sort((a, b) => {
    const statA = stats[a.id] || { missed: 0, correct: 0 };
    const statB = stats[b.id] || { missed: 0, correct: 0 };
    const scoreA = statA.missed * 2 - statA.correct;
    const scoreB = statB.missed * 2 - statB.correct;
    return scoreB - scoreA + (Math.random() - 0.5);
  });

  // Truncate to max 5 questions
  const selected = filteredTemplates.slice(0, 5);

  return selected.map((t) => {
    const distractors = shuffle(t.pool.filter((d) => d !== t.correct)).slice(0, 3);
    const choices = shuffle([t.correct, ...distractors]);
    return { id: t.id, question: t.question, correct: t.correct, choices, explanation: t.explanation };
  });
}

const CONFETTI_COLORS = ["#10b981", "#f59e0b", "#3b82f6", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];

function Confetti() {
  const particles = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      duration: 1.5 + Math.random() * 1.5,
      drift: (Math.random() - 0.5) * 120,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: 6 + Math.random() * 6,
      rotation: Math.random() * 360,
    })), []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 50, overflow: "hidden" }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-12px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: p.size > 9 ? "50%" : "2px",
            transform: `rotate(${p.rotation}deg)`,
            animation: `quiz-confetti-fall ${p.duration}s ${p.delay}s ease-in forwards`,
            opacity: 0,
            ["--drift"]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function Quiz({ work, works }) {
  const [category, setCategory] = useState("Mixed");
  const [questions, setQuestions] = useState([]);

  // Refresh questions when work or category changes
  useEffect(() => {
    setQuestions(generateQuestions(work, works, category));
    setSelected({});
    setSubmitted(false);
    setExpanded({});
  }, [work, works, category]);

  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [expanded, setExpanded] = useState({});

  const answeredCount = Object.keys(selected).length;
  const score = submitted ? questions.filter((q, i) => selected[i] === q.correct).length : 0;
  const isPerfect = submitted && score === questions.length;

  function handleSelect(qIndex, choice) {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [qIndex]: choice }));
  }

  function handleSubmit() {
    if (answeredCount < questions.length) return;
    setSubmitted(true);

    // Calculate and save score/spaced-repetition stats
    let finalScore = 0;
    questions.forEach((q, i) => {
      const isCorrect = selected[i] === q.correct;
      if (isCorrect) finalScore++;
      saveQuizResult(work.id, q.id, isCorrect);
    });

    saveScore(work.id, finalScore, questions.length);
  }

  function handleRetry() {
    setQuestions(generateQuestions(work, works, category));
    setSelected({});
    setSubmitted(false);
    setExpanded({});
  }

  function toggleExplanation(qi) {
    setExpanded((prev) => ({ ...prev, [qi]: !prev[qi] }));
  }

  const scoreColor = submitted ? score === 5 ? "#10b981" : score >= 3 ? "#f59e0b" : "#ef4444" : undefined;
  const categories = ["Mixed", "Characters", "Themes", "Symbolism", "Quotes"];

  if (questions.length === 0) return null;

  return (
    <div className="space-y-8">
      {/* Categories Toggle */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category === cat ? "bg-navy-700 text-white dark:bg-navy-500 dark:text-cream-50" : "bg-white text-navy-600 border border-cream-200 hover:border-navy-400 dark:bg-navy-900 dark:text-navy-300 dark:border-navy-700 dark:hover:border-navy-500"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <style>{`
        @keyframes quiz-score-bounce {
          0%   { transform: scale(0.5); opacity: 0; }
          60%  { transform: scale(1.15); opacity: 1; }
          80%  { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        @keyframes quiz-confetti-fall {
          0%   { opacity: 1; transform: translateY(0) translateX(0) rotate(0deg); }
          100% { opacity: 0; transform: translateY(100vh) translateX(var(--drift)) rotate(720deg); }
        }
        .quiz-btn-hover:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .quiz-submit-hover:not(:disabled):hover {
          transform: scale(1.05);
        }
      `}</style>

      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-navy-600 dark:text-navy-400">
          {answeredCount}/{questions.length}
        </span>
        <div className="flex-1 h-2 rounded-full bg-cream-200 dark:bg-navy-700 overflow-hidden">
          <div className="h-full rounded-full bg-navy-700 dark:bg-navy-400 transition-all duration-300" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {questions.map((q, qi) => (
          <motion.div
            key={q.question + qi} // force remount on retry to replay animations
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: qi * 0.1 }}
            className="bg-cream-100 dark:bg-navy-800 rounded-xl p-5 border border-cream-200 dark:border-navy-700"
          >
            <p className="font-semibold text-navy-900 dark:text-cream-50 mb-3">
              {qi + 1}. {q.question}
            </p>
            <div className="space-y-2">
              {q.choices.map((choice) => {
                const isSelected = selected[qi] === choice;
                const isCorrect = choice === q.correct;

                let classes = "w-full text-left px-4 py-3 rounded-lg border text-sm transition-all quiz-btn-hover ";
                let animConf = {};

                if (submitted) {
                  if (isCorrect) {
                    classes += "border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-100 font-medium";
                    animConf = { scale: [1, 1.04, 1] };
                  } else if (isSelected && !isCorrect) {
                    classes += "border-red-500 bg-red-100 text-red-900 dark:bg-red-900/60 dark:text-red-100 font-medium line-through";
                    animConf = { x: [0, -6, 6, -4, 4, 0] };
                  } else {
                    classes += "border-cream-300 bg-cream-50 dark:bg-navy-800 text-navy-500 dark:text-navy-400 opacity-60 dark:border-navy-700";
                  }
                } else if (isSelected) {
                  classes += "border-navy-600 bg-navy-100 text-navy-900 dark:bg-navy-600 dark:text-cream-50 dark:border-navy-400 font-medium shadow-sm";
                } else {
                  classes += "border-cream-200 bg-white dark:bg-navy-900 text-navy-800 dark:text-cream-100 hover:border-navy-400 hover:bg-cream-50 dark:hover:bg-navy-800 dark:border-navy-700";
                }

                return (
                  <motion.button
                    key={choice}
                    onClick={() => handleSelect(qi, choice)}
                    className={classes}
                    animate={animConf}
                    transition={{ duration: 0.4 }}
                  >
                    {choice}
                  </motion.button>
                );
              })}
            </div>

            {/* Explain Why */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 overflow-hidden"
                >
                  <button onClick={() => toggleExplanation(qi)} className="text-xs font-medium text-navy-500 hover:text-navy-700 transition-colors dark:text-navy-400 dark:hover:text-navy-300">
                    {expanded[qi] ? "Hide explanation" : "Why?"}
                  </button>
                  {expanded[qi] && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-navy-800 dark:text-cream-100 bg-cream-50 dark:bg-navy-900 rounded-lg px-3 py-2 border border-cream-200 dark:border-navy-700"
                    >
                      {q.explanation}
                    </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="flex items-center gap-4">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={answeredCount < questions.length}
            className="px-6 py-2 rounded-lg bg-navy-700 text-white font-medium disabled:opacity-40 hover:bg-navy-800 transition-all quiz-submit-hover dark:bg-navy-600 dark:hover:bg-navy-500"
          >
            Submit
          </button>
        ) : (
          <>
            <p className="text-lg font-semibold" style={{ color: scoreColor, animation: "quiz-score-bounce 0.5s ease both" }}>
              Score: {score} / {questions.length}
            </p>
            <button
              onClick={handleRetry}
              className="px-6 py-2 rounded-lg bg-navy-700 text-white font-medium hover:bg-navy-800 transition-all quiz-submit-hover dark:bg-navy-600 dark:hover:bg-navy-500"
            >
              Continue / Retry
            </button>
          </>
        )}
      </div>

      {isPerfect && <Confetti />}
    </div>
  );
}
