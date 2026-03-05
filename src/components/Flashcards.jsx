import { useState, useEffect, useCallback, useMemo } from "react";
import { getCardProgress, saveCardResult } from "../utils/progress";

function buildCards(work) {
  const cards = [];

  // Symbolism cards
  work.symbolism.forEach((s) => {
    cards.push({ front: s.symbol, back: s.meaning, category: "Symbolism" });
  });

  // Character quote card
  cards.push({
    front: `"${work.characterQuote.quote}"`,
    back: `${work.characterQuote.speaker} — ${work.characterQuote.meaning}`,
    category: "Quote",
  });

  // Literary devices
  if (work.simileOrMetaphor) {
    cards.push({ front: "Simile / Metaphor", back: work.simileOrMetaphor, category: "Literary Device" });
  }
  if (work.irony) {
    cards.push({ front: "Irony", back: work.irony, category: "Literary Device" });
  }
  if (work.imagery) {
    cards.push({ front: "Imagery", back: work.imagery, category: "Literary Device" });
  }
  if (work.allusions) {
    cards.push({ front: "Allusions", back: work.allusions, category: "Literary Device" });
  }

  // Key facts
  cards.push({ front: "Protagonist", back: work.protagonist, category: "Key Fact" });
  cards.push({ front: "Antagonist", back: work.antagonist, category: "Key Fact" });
  cards.push({ front: "Conflict", back: work.conflict, category: "Key Fact" });
  cards.push({ front: "Setting", back: work.setting, category: "Key Fact" });
  cards.push({ front: "Point of View", back: work.pointOfView, category: "Key Fact" });

  // Add card keys for stable identification
  return cards.map((c) => ({ ...c, key: `${c.category}:${c.front}` }));
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function smartSort(cards, progress) {
  return [...cards].sort((a, b) => {
    const pa = progress[a.key] || { correct: 0, missed: 0, lastSeen: 0 };
    const pb = progress[b.key] || { correct: 0, missed: 0, lastSeen: 0 };
    // Most-missed first
    const missDiff = pb.missed - pa.missed;
    if (missDiff !== 0) return missDiff;
    // Least-recently-seen first
    return pa.lastSeen - pb.lastSeen;
  });
}

export default function Flashcards({ work }) {
  const allCards = useMemo(() => buildCards(work), [work]);
  const [cards, setCards] = useState(() => {
    const progress = getCardProgress(work.id);
    return smartSort(allCards, progress);
  });
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [phase, setPhase] = useState("study"); // "study" | "summary" | "review"
  const [results, setResults] = useState({}); // { [cardKey]: "got" | "missed" }
  const [answered, setAnswered] = useState(false);

  const gotCount = Object.values(results).filter((r) => r === "got").length;
  const missedCount = Object.values(results).filter((r) => r === "missed").length;
  const missedKeys = Object.entries(results).filter(([, r]) => r === "missed").map(([k]) => k);

  const card = cards[index];
  const isLastCard = index === cards.length - 1;

  const handleAnswer = useCallback(
    (gotIt) => {
      if (!flipped || answered) return;
      const cardKey = cards[index].key;
      saveCardResult(work.id, cardKey, gotIt);
      setResults((prev) => ({ ...prev, [cardKey]: gotIt ? "got" : "missed" }));
      setAnswered(true);
      // Auto-advance after a brief moment
      setTimeout(() => {
        if (index < cards.length - 1) {
          setFlipped(false);
          setAnswered(false);
          setIndex((i) => i + 1);
        } else {
          setPhase("summary");
        }
      }, 300);
    },
    [flipped, answered, cards, index, work.id]
  );

  const goNext = useCallback(() => {
    if (index < cards.length - 1) {
      setFlipped(false);
      setAnswered(false);
      setIndex((i) => i + 1);
    }
  }, [index, cards.length]);

  const goPrev = useCallback(() => {
    if (index > 0) {
      setFlipped(false);
      setAnswered(false);
      setIndex((i) => i - 1);
    }
  }, [index]);

  useEffect(() => {
    function handleKey(e) {
      if (phase === "summary") return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if ((e.key === "g" || e.key === "2") && flipped && !answered) {
        handleAnswer(true);
      } else if ((e.key === "m" || e.key === "1") && flipped && !answered) {
        handleAnswer(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, flipped, answered, handleAnswer, phase]);

  function handleShuffle() {
    setCards(shuffleArray(allCards));
    setIndex(0);
    setFlipped(false);
    setAnswered(false);
    setResults({});
    setPhase("study");
  }

  function handleRestart() {
    const progress = getCardProgress(work.id);
    setCards(smartSort(allCards, progress));
    setIndex(0);
    setFlipped(false);
    setAnswered(false);
    setResults({});
    setPhase("study");
  }

  function handleReviewMissed() {
    const missed = cards.filter((c) => missedKeys.includes(c.key));
    if (missed.length === 0) return;
    setCards(missed);
    setIndex(0);
    setFlipped(false);
    setAnswered(false);
    setResults({});
    setPhase("review");
  }

  const categoryColors = {
    Symbolism: "bg-purple-100 text-purple-800",
    Quote: "bg-amber-100 text-amber-800",
    "Literary Device": "bg-blue-100 text-blue-800",
    "Key Fact": "bg-emerald-100 text-emerald-800",
  };

  // Summary phase
  if (phase === "summary" || (phase === "review" && index === cards.length - 1 && answered)) {
    const isReview = phase === "review";
    return (
      <div className="space-y-6">
        <style>{`
          @keyframes fc-fade-in {
            from { opacity: 0; transform: translateY(12px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          .fc-summary { animation: fc-fade-in 0.4s ease-out; }
        `}</style>
        <div className="fc-summary bg-white rounded-xl border border-cream-200 p-8 text-center space-y-6">
          <h3 className="text-2xl font-bold text-navy-900">
            {isReview ? "Review Complete!" : "Deck Complete!"}
          </h3>
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{gotCount}</p>
              <p className="text-sm text-navy-500">Got it</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-red-500">{missedCount}</p>
              <p className="text-sm text-navy-500">Missed</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {missedCount > 0 && (
              <button
                onClick={handleReviewMissed}
                className="px-5 py-2.5 rounded-lg text-sm font-medium bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
              >
                Review Missed ({missedCount})
              </button>
            )}
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-navy-700 text-white hover:bg-navy-800 transition-colors"
            >
              Restart All
            </button>
            <button
              onClick={handleShuffle}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-navy-100 text-navy-700 hover:bg-navy-200 transition-colors"
            >
              Shuffle &amp; Restart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <style>{`
        @keyframes fc-fade-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fc-scene {
          perspective: 800px;
          animation: fc-fade-in 0.4s ease-out;
        }
        .fc-card {
          position: relative;
          width: 100%;
          min-height: 260px;
          transition: transform 0.5s ease;
          transform-style: preserve-3d;
          cursor: pointer;
        }
        .fc-card.is-flipped {
          transform: rotateY(180deg);
        }
        .fc-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          border-radius: 12px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow-y: auto;
        }
        .fc-front {
          background: white;
          border: 2px solid #e5e0d8;
        }
        .fc-back {
          background: #102a43;
          color: #fdf6e3;
          transform: rotateY(180deg);
        }
        .fc-nav:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .fc-nav:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
      `}</style>

      {/* Progress + Shuffle */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-sm font-medium text-navy-600">
          Card {index + 1} of {cards.length}
          {(gotCount > 0 || missedCount > 0) && (
            <span className="text-navy-400">
              {" "}— <span className="text-green-600">{gotCount} got it</span>, <span className="text-red-500">{missedCount} missed</span>
            </span>
          )}
        </span>
        <div className="flex items-center gap-2">
          {phase === "review" && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
              Reviewing missed
            </span>
          )}
          <button
            onClick={handleShuffle}
            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-navy-100 text-navy-700 hover:bg-navy-200 transition-colors"
          >
            Shuffle
          </button>
        </div>
      </div>

      {/* Card */}
      <div className="fc-scene" key={`${phase}-${index}`}>
        <div className={`fc-card ${flipped ? "is-flipped" : ""}`} onClick={() => setFlipped((f) => !f)}>
          <div className="fc-face fc-front">
            <span className={`inline-block rounded-full px-3 py-0.5 text-xs font-medium mb-4 ${categoryColors[card.category] || "bg-cream-200 text-navy-700"}`}>
              {card.category}
            </span>
            <p className="text-xl font-semibold text-navy-900">{card.front}</p>
            <p className="mt-4 text-sm text-navy-400">Click to reveal</p>
          </div>
          <div className="fc-face fc-back">
            <span className="inline-block rounded-full px-3 py-0.5 text-xs font-medium mb-4 bg-navy-700 text-navy-200">
              {card.category}
            </span>
            <p className="text-base leading-relaxed">{card.back}</p>
          </div>
        </div>
      </div>

      {/* Got it / Missed buttons */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => handleAnswer(false)}
          disabled={!flipped || answered}
          className="fc-nav px-5 py-2.5 rounded-lg text-sm font-medium bg-red-500 text-white transition-all disabled:opacity-35 disabled:cursor-not-allowed hover:bg-red-600"
        >
          Missed (1)
        </button>
        <button
          onClick={() => handleAnswer(true)}
          disabled={!flipped || answered}
          className="fc-nav px-5 py-2.5 rounded-lg text-sm font-medium bg-green-600 text-white transition-all disabled:opacity-35 disabled:cursor-not-allowed hover:bg-green-700"
        >
          Got it (2)
        </button>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={goPrev}
          disabled={index === 0}
          className="fc-nav px-5 py-2 rounded-lg text-sm font-medium bg-navy-700 text-white transition-all"
        >
          &larr; Prev
        </button>
        <button
          onClick={goNext}
          disabled={isLastCard}
          className="fc-nav px-5 py-2 rounded-lg text-sm font-medium bg-navy-700 text-white transition-all"
        >
          Next &rarr;
        </button>
      </div>

      <p className="text-center text-xs text-navy-400">
        Arrow keys to navigate &middot; Space/Enter to flip &middot; <span className="text-green-600">G/2</span> Got it &middot; <span className="text-red-500">M/1</span> Missed
      </p>
    </div>
  );
}
