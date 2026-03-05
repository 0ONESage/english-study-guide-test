import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import data from "../data/literary_data.json";
import EssayBuilder from "../components/EssayBuilder";

export default function EssayPrep() {
    const [activeTab, setActiveTab] = useState("theme-generator");
    const [selectedTheme, setSelectedTheme] = useState("");
    const [quoteSearch, setQuoteSearch] = useState("");

    const allThemes = useMemo(() => {
        return Array.from(new Set(data.works.flatMap((w) => w.themes))).sort();
    }, []);

    const allQuotes = useMemo(() => {
        return data.works
            .map((w) => ({
                workId: w.id,
                workTitle: w.title,
                author: w.author,
                quote: w.characterQuote?.quote,
                speaker: w.characterQuote?.speaker,
                meaning: w.characterQuote?.meaning,
            }))
            .filter((q) => q.quote);
    }, []);

    const filteredWorksByTheme = useMemo(() => {
        if (!selectedTheme) return [];
        return data.works.filter((w) => w.themes.includes(selectedTheme));
    }, [selectedTheme]);

    const filteredQuotes = useMemo(() => {
        if (!quoteSearch) return allQuotes;
        const sq = quoteSearch.toLowerCase();
        return allQuotes.filter(
            (q) =>
                q.quote.toLowerCase().includes(sq) ||
                q.speaker.toLowerCase().includes(sq) ||
                q.meaning.toLowerCase().includes(sq) ||
                q.workTitle.toLowerCase().includes(sq)
        );
    }, [quoteSearch, allQuotes]);

    return (
        <div className="min-h-screen bg-cream-50 dark:bg-navy-900 transition-colors duration-300">
            <header className="bg-cream-100 dark:bg-navy-800 border-b border-cream-200 dark:border-navy-700 pt-10 pb-6 px-6">
                <div className="max-w-5xl mx-auto">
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
                        Essay Prep & Brainstorming
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="mt-2 text-lg text-navy-600 dark:text-navy-300"
                    >
                        Generate thesis arguments by theme or search the global quote bank.
                    </motion.p>
                    <div className="flex overflow-x-auto whitespace-nowrap gap-2 sm:gap-4 mt-8 no-scrollbar">
                        <button
                            onClick={() => setActiveTab("theme-generator")}
                            className={`px-4 sm:px-5 py-2.5 rounded-t-lg font-semibold text-sm sm:text-base transition-colors ${activeTab === "theme-generator"
                                ? "bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 border-t border-l border-r border-cream-200 dark:border-navy-700"
                                : "bg-transparent text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-cream-100 border-transparent border-t border-l border-r"
                                }`}
                        >
                            Theme Generator
                        </button>
                        <button
                            onClick={() => setActiveTab("quote-bank")}
                            className={`px-4 sm:px-5 py-2.5 rounded-t-lg font-semibold text-sm sm:text-base transition-colors ${activeTab === "quote-bank"
                                ? "bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 border-t border-l border-r border-cream-200 dark:border-navy-700"
                                : "bg-transparent text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-cream-100 border-transparent border-t border-l border-r"
                                }`}
                        >
                            Quote Bank
                        </button>
                        <button
                            onClick={() => setActiveTab("essay-builder")}
                            className={`px-4 sm:px-5 py-2.5 rounded-t-lg font-semibold text-sm sm:text-base transition-colors ${activeTab === "essay-builder"
                                ? "bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 border-t border-l border-r border-cream-200 dark:border-navy-700"
                                : "bg-transparent text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-cream-100 border-transparent border-t border-l border-r"
                                }`}
                        >
                            Essay Builder
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 py-10">
                <AnimatePresence mode="wait">
                    {activeTab === "theme-generator" ? (
                        <motion.div
                            key="theme-generator"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-8"
                        >
                            <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-cream-200 dark:border-navy-700 shadow-sm">
                                <h2 className="text-xl font-bold text-navy-900 dark:text-cream-50 mb-4">
                                    Select a Theme
                                </h2>
                                <select
                                    value={selectedTheme}
                                    onChange={(e) => setSelectedTheme(e.target.value)}
                                    className="w-full md:w-1/2 px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-600 bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-navy-400"
                                >
                                    <option value="">-- Choose a Theme --</option>
                                    {allThemes.map((t) => (
                                        <option key={t} value={t}>
                                            {t}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {selectedTheme && (
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-bold text-navy-900 dark:text-cream-50">
                                        Works exploring: <span className="text-navy-600 dark:text-navy-300 ml-2">"{selectedTheme}"</span>
                                    </h3>
                                    {filteredWorksByTheme.map((work) => (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            key={work.id}
                                            className="bg-white dark:bg-navy-800 rounded-xl border border-cream-200 dark:border-navy-700 p-6 shadow-sm overflow-hidden relative"
                                        >
                                            <div className="absolute top-0 left-0 w-1.5 h-full bg-navy-600 dark:bg-navy-400" />
                                            <h4 className="text-xl font-bold text-navy-900 dark:text-cream-50 mb-1">
                                                {work.title}
                                            </h4>
                                            <p className="text-sm font-medium text-navy-500 dark:text-navy-400 mb-4">
                                                by {work.author}
                                            </p>

                                            <div className="grid md:grid-cols-2 gap-6 mt-4">
                                                <div>
                                                    <h5 className="font-semibold text-navy-800 dark:text-cream-100 uppercase tracking-wide text-xs mb-2">
                                                        Key Quote
                                                    </h5>
                                                    <blockquote className="border-l-2 border-navy-300 dark:border-navy-600 pl-3 italic text-navy-700 dark:text-navy-200 text-sm">
                                                        "{work.characterQuote?.quote}"
                                                        <br />
                                                        <span className="text-xs font-semibold not-italic mt-1 block">
                                                            — {work.characterQuote?.speaker}
                                                        </span>
                                                    </blockquote>
                                                    <p className="text-xs text-navy-600 dark:text-navy-400 mt-2">
                                                        {work.characterQuote?.meaning}
                                                    </p>
                                                </div>
                                                <div className="space-y-4">
                                                    {work.irony && (
                                                        <div>
                                                            <h5 className="font-semibold text-navy-800 dark:text-cream-100 uppercase tracking-wide text-xs mb-1">
                                                                Textual Irony To Leverage
                                                            </h5>
                                                            <p className="text-sm text-navy-700 dark:text-navy-300">
                                                                {work.irony}
                                                            </p>
                                                        </div>
                                                    )}
                                                    <div>
                                                        <h5 className="font-semibold text-navy-800 dark:text-cream-100 uppercase tracking-wide text-xs mb-1">
                                                            Relevant Symbolism
                                                        </h5>
                                                        <ul className="list-disc pl-5 text-sm text-navy-700 dark:text-navy-300 space-y-1">
                                                            {work.symbolism.slice(0, 2).map((s, i) => (
                                                                <li key={i}>
                                                                    <strong>{s.symbol}:</strong> {s.meaning}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    ) : activeTab === "quote-bank" ? (
                        <motion.div
                            key="quote-bank"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-6"
                        >
                            <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-cream-200 dark:border-navy-700 shadow-sm relative">
                                <input
                                    type="text"
                                    placeholder="Search quotes, meanings, speakers, or books..."
                                    value={quoteSearch}
                                    onChange={(e) => setQuoteSearch(e.target.value)}
                                    className="w-full pl-4 pr-10 py-3 rounded-lg border border-cream-200 dark:border-navy-600 bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-navy-400 placeholder:text-navy-400"
                                />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                {filteredQuotes.map((q, i) => (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        key={q.workId + i}
                                        className="bg-white dark:bg-navy-800 rounded-xl border border-cream-200 dark:border-navy-700 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                                    >
                                        <div>
                                            <h4 className="text-sm font-semibold text-navy-500 dark:text-navy-400 mb-3">
                                                {q.workTitle}
                                            </h4>
                                            <p className="text-lg italic text-navy-900 dark:text-cream-50 mb-3 font-serif">
                                                "{q.quote}"
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-navy-800 dark:text-cream-100 mb-2">
                                                — {q.speaker}
                                            </p>
                                            <p className="text-xs text-navy-600 dark:text-navy-300 bg-cream-50 dark:bg-navy-900 p-3 rounded-lg border border-cream-100 dark:border-navy-700">
                                                {q.meaning}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                                {filteredQuotes.length === 0 && (
                                    <p className="text-navy-500 dark:text-navy-400 py-10 col-span-2 text-center">
                                        No quotes found matching "{quoteSearch}".
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        <EssayBuilder allQuotes={allQuotes} />
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}
