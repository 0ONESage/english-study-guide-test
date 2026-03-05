const STORAGE_KEY = "eng30-progress";
const CARD_STORAGE_KEY = "eng30-cards";

export function getScores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function saveScore(workId, score, total) {
  const scores = getScores();
  const prev = scores[workId];
  scores[workId] = {
    best: prev ? Math.max(prev.best, score) : score,
    total,
    attempts: prev ? prev.attempts + 1 : 1,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

export function getCardProgress(workId) {
  try {
    const all = JSON.parse(localStorage.getItem(CARD_STORAGE_KEY)) || {};
    return all[workId] || {};
  } catch {
    return {};
  }
}

export function saveCardResult(workId, cardKey, gotIt) {
  try {
    const all = JSON.parse(localStorage.getItem(CARD_STORAGE_KEY)) || {};
    if (!all[workId]) all[workId] = {};
    const prev = all[workId][cardKey] || { correct: 0, missed: 0, lastSeen: 0 };
    all[workId][cardKey] = {
      correct: prev.correct + (gotIt ? 1 : 0),
      missed: prev.missed + (gotIt ? 0 : 1),
      lastSeen: Date.now(),
    };
    localStorage.setItem(CARD_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore storage errors
  }
}

export function clearCardProgress() {
  localStorage.removeItem(CARD_STORAGE_KEY);
}

export function clearProgress() {
  localStorage.removeItem(STORAGE_KEY);
  clearCardProgress();
}

const QUIZ_STORAGE_KEY = "eng30-quiz-stats";

export function getQuizStats(workId) {
  try {
    const all = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY)) || {};
    return all[workId] || {};
  } catch {
    return {};
  }
}

export function saveQuizResult(workId, questionId, isCorrect) {
  try {
    const all = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY)) || {};
    if (!all[workId]) all[workId] = {};
    const prev = all[workId][questionId] || { correct: 0, missed: 0, lastSeen: 0 };
    all[workId][questionId] = {
      correct: prev.correct + (isCorrect ? 1 : 0),
      missed: prev.missed + (isCorrect ? 0 : 1),
      lastSeen: Date.now(),
    };
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(all));
  } catch { }
}
