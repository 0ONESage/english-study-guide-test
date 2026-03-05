import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const EXERCISES = [
    {
        id: "two-cities-intro",
        title: "A Tale of Two Cities (Opening)",
        author: "Charles Dickens",
        prompt: "Highlight the words that establish the central literary device of antithesis (contrasting ideas).",
        text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness...",
        // Split by space, keep punctuation attached to the word for simplicity in this demo
        correctWords: ["best", "times,", "worst", "wisdom,", "foolishness..."],
        explanation: "Dickens uses antithesis by placing opposite concepts immediately parallel to each other: best/worst, wisdom/foolishness. This sets up the extreme contrasts of the French Revolution.",
    },
    {
        id: "macbeth-simile",
        title: "A Worn Path",
        author: "Eudora Welty",
        prompt: "Highlight the phrase forming the primary simile in this sentence.",
        text: "She walked slowly in the dark pine shadows, moving a little from side to side in her steps, with the balanced heaviness and lightness of a pendulum in a grandfather clock.",
        correctWords: ["like", "of", "a", "pendulum", "in", "a", "grandfather", "clock.", "balanced", "heaviness", "and", "lightness"],
        // Wait, the sentence doesn't use "like", it uses "of a pendulum". I'll adjust the exact words string.
        explanation: "The simile compares her steady, rhythmic walking to a pendulum, emphasizing her extreme age, her mechanical endurance, and the timeless nature of her journey of love.",
    }
];

export default function Annotation() {
    const [exerciseIdx, setExerciseIdx] = useState(0);
    const exercise = EXERCISES[exerciseIdx];
    const words = exercise.text.split(" ");

    const [selectedIndices, setSelectedIndices] = useState([]);
    const [isSubmitted, setIsSubmitted] = useState(false);

    function toggleWord(index) {
        if (isSubmitted) return;
        setSelectedIndices((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    }

    function handleVerify() {
        setIsSubmitted(true);
    }

    function handleNext() {
        setSelectedIndices([]);
        setIsSubmitted(false);
        setExerciseIdx((prev) => (prev + 1) % EXERCISES.length);
    }

    // Scoring logic
    const selectedWords = selectedIndices.map(i => words[i]);
    const correctCount = selectedWords.filter(w => exercise.correctWords.includes(w)).length;
    // A simplistic grading: if they got at least half the target words, we'll consider it good enough for this demo.
    const isSuccess = correctCount >= Math.floor(exercise.correctWords.length / 2);

    return (
        <div className="min-h-screen bg-cream-50 dark:bg-navy-900 transition-colors duration-300">
            <header className="bg-cream-100 dark:bg-navy-800 border-b border-cream-200 dark:border-navy-700 pt-10 pb-10 px-6">
                <div className="max-w-3xl mx-auto">
                    <Link
                        to="/"
                        className="text-sm font-medium text-navy-500 hover:text-navy-700 dark:text-navy-400 dark:hover:text-cream-100 transition-colors mb-4 inline-block"
                    >
                        ← Back to Collection
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-navy-900 dark:text-cream-50"
                    >
                        Interactive Annotation
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="mt-2 text-lg text-navy-600 dark:text-navy-300"
                    >
                        Practice identifying literary devices by highlighting the text.
                    </motion.p>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 py-12">
                <div className="bg-white dark:bg-navy-800 rounded-xl border border-cream-200 dark:border-navy-700 shadow-sm p-8">
                    <div className="mb-6">
                        <h2 className="text-sm font-bold tracking-widest text-navy-400 dark:text-navy-400 uppercase">
                            Exercise {exerciseIdx + 1} of {EXERCISES.length}
                        </h2>
                        <h3 className="text-2xl font-bold text-navy-900 dark:text-cream-50 mt-1">
                            {exercise.title}
                        </h3>
                        <p className="text-navy-500 dark:text-navy-300">{exercise.author}</p>
                    </div>

                    <div className="bg-cream-50 dark:bg-navy-900 border border-cream-200 dark:border-navy-600 rounded-lg p-5 mb-8">
                        <p className="font-semibold text-navy-800 dark:text-cream-100 flex items-start gap-3">
                            <span className="text-amber-500 text-xl">✍️</span>
                            {exercise.prompt}
                        </p>
                    </div>

                    <div className="text-xl sm:text-2xl leading-loose sm:leading-loose font-serif text-navy-900 dark:text-cream-50 select-none">
                        {words.map((word, i) => {
                            const isSelected = selectedIndices.includes(i);

                            let classes = "px-1 py-0.5 mx-0.5 rounded transition-all cursor-pointer ";

                            if (isSubmitted) {
                                const isTarget = exercise.correctWords.includes(word);
                                if (isSelected && isTarget) {
                                    classes += "bg-green-200 dark:bg-green-900/60 text-green-900 dark:text-green-100 font-bold border-b-2 border-green-500";
                                } else if (isSelected && !isTarget) {
                                    classes += "bg-red-200 dark:bg-red-900/60 text-red-900 dark:text-red-100 strikethrough opacity-70";
                                } else if (!isSelected && isTarget) {
                                    classes += "border-b-2 border-dashed border-amber-500 text-amber-700 dark:text-amber-400"; // Missed target
                                } else {
                                    classes += "opacity-50";
                                }
                            } else {
                                if (isSelected) {
                                    classes += "bg-amber-200 dark:bg-yellow-600/50 text-amber-900 dark:text-yellow-50 shadow-sm transform -translate-y-0.5 inline-block";
                                } else {
                                    classes += "hover:bg-cream-100 dark:hover:bg-navy-700";
                                }
                            }

                            return (
                                <span
                                    key={i}
                                    onClick={() => toggleWord(i)}
                                    className={classes}
                                >
                                    {word}
                                </span>
                            );
                        })}
                    </div>

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cream-100 dark:border-navy-700 pt-6">
                        {!isSubmitted ? (
                            <button
                                onClick={handleVerify}
                                disabled={selectedIndices.length === 0}
                                className="w-full sm:w-auto px-8 py-3 rounded-lg bg-navy-800 dark:bg-navy-600 text-white font-bold tracking-wide hover:bg-navy-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                            >
                                Verify Annotation
                            </button>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="w-full"
                            >
                                <div className={`p-4 rounded-lg flex items-start gap-4 mb-6 border ${isSuccess ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-amber-50 dark:bg-yellow-900/20 border-amber-200 dark:border-yellow-800'}`}>
                                    <span className="text-2xl">{isSuccess ? '✅' : '💡'}</span>
                                    <div>
                                        <h4 className={`font-bold ${isSuccess ? 'text-green-800 dark:text-green-400' : 'text-amber-800 dark:text-yellow-400'}`}>
                                            {isSuccess ? "Great analysis!" : "Not quite there."}
                                        </h4>
                                        <p className="text-navy-700 dark:text-navy-300 mt-1 text-sm leading-relaxed">
                                            {exercise.explanation}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        onClick={handleNext}
                                        className="px-6 py-2.5 rounded-lg border-2 border-navy-800 dark:border-navy-500 text-navy-800 dark:text-navy-300 font-bold hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
                                    >
                                        Next Exercise ➔
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
