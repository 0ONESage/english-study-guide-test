import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EssayBuilder({ allQuotes }) {
    const [thesis, setThesis] = useState("");
    const [paragraphs, setParagraphs] = useState([
        { id: "p1", title: "Body Paragraph 1", content: "", quotes: [] },
        { id: "p2", title: "Body Paragraph 2", content: "", quotes: [] },
        { id: "p3", title: "Body Paragraph 3", content: "", quotes: [] },
    ]);

    const [search, setSearch] = useState("");

    // Quick search for quotes
    const filteredQuotes = search
        ? allQuotes.filter(q =>
            q.quote.toLowerCase().includes(search.toLowerCase()) ||
            q.workTitle.toLowerCase().includes(search.toLowerCase())
        ).slice(0, 10)
        : allQuotes.slice(0, 5);

    function addQuoteToParagraph(pIndex, quoteObj) {
        setParagraphs(prev => {
            const next = [...prev];
            if (!next[pIndex].quotes.find(q => q.quote === quoteObj.quote)) {
                next[pIndex].quotes.push(quoteObj);
            }
            return next;
        });
    }

    function removeQuoteFromParagraph(pIndex, qIndex) {
        setParagraphs(prev => {
            const next = [...prev];
            next[pIndex].quotes.splice(qIndex, 1);
            return next;
        });
    }

    function updateParagraph(pIndex, content) {
        setParagraphs(prev => {
            const next = [...prev];
            next[pIndex].content = content;
            return next;
        });
    }

    function exportOutline() {
        let out = `ESSAY OUTLINE\n\nTHESIS:\n${thesis || "[No Thesis Provided]"}\n\n`;
        paragraphs.forEach((p, i) => {
            out += `--- ${p.title.toUpperCase()} ---\n`;
            out += `Topic/Content: ${p.content || "[Empty]"}\n`;
            out += `Evidence:\n`;
            p.quotes.forEach(q => {
                out += `  - "${q.quote}" — ${q.speaker} (${q.workTitle})\n`;
            });
            out += `\n`;
        });

        const blob = new Blob([out], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "essay-outline.txt";
        a.click();
        URL.revokeObjectURL(url);
    }

    return (
        <motion.div
            key="essay-builder"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
        >
            <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-cream-200 dark:border-navy-700 shadow-sm">
                <h2 className="text-xl font-bold text-navy-900 dark:text-cream-50 mb-4">
                    Thesis Statement
                </h2>
                <textarea
                    value={thesis}
                    onChange={(e) => setThesis(e.target.value)}
                    placeholder="State your main argument here..."
                    className="w-full text-lg px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-600 bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-navy-400 min-h-[100px]"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6 order-last lg:order-first">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-navy-900 dark:text-cream-50">Body Paragraphs</h3>
                        <button
                            onClick={exportOutline}
                            className="px-4 py-2 bg-navy-700 dark:bg-navy-600 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-navy-800 transition-colors"
                        >
                            Export to .txt
                        </button>
                    </div>

                    {paragraphs.map((p, i) => (
                        <div key={p.id} className="bg-white dark:bg-navy-800 rounded-xl border border-cream-200 dark:border-navy-700 p-6 shadow-sm">
                            <h4 className="font-bold text-navy-800 dark:text-cream-100 mb-3">{p.title}</h4>
                            <textarea
                                value={p.content}
                                onChange={(e) => updateParagraph(i, e.target.value)}
                                placeholder="Topic sentence or main point for this paragraph..."
                                className="w-full text-sm px-3 py-2 rounded-md border border-cream-200 dark:border-navy-600 bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-navy-400 min-h-[80px] mb-4"
                            />

                            <div className="space-y-2">
                                <p className="text-xs font-bold tracking-wider uppercase text-navy-500 dark:text-navy-400">Selected Evidence</p>
                                {p.quotes.length === 0 ? (
                                    <p className="text-sm text-navy-400 italic">No quotes added yet. Search and click 'Add' from the right panel.</p>
                                ) : (
                                    <AnimatePresence>
                                        {p.quotes.map((q, qi) => (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                key={q.quote}
                                                className="p-3 bg-amber-50 dark:bg-navy-900 border border-amber-200 dark:border-navy-600 rounded-lg flex items-start gap-3"
                                            >
                                                <button
                                                    onClick={() => removeQuoteFromParagraph(i, qi)}
                                                    className="flex-shrink-0 text-red-500 hover:text-red-700 pt-0.5"
                                                    title="Remove Quote"
                                                >
                                                    ✕
                                                </button>
                                                <div>
                                                    <p className="text-xs italic text-navy-800 dark:text-cream-100">"{q.quote}"</p>
                                                    <p className="text-[10px] font-bold text-navy-500 mt-1">— {q.speaker} ({q.workTitle})</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-1 space-y-4 order-first lg:order-last">
                    <div className="bg-white dark:bg-navy-800 rounded-xl border border-cream-200 dark:border-navy-700 p-5 shadow-sm sticky top-6">
                        <h3 className="font-bold text-navy-900 dark:text-cream-50 mb-3">Find Evidence</h3>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search quotes..."
                            className="w-full px-3 py-2 text-sm rounded-md border border-cream-200 dark:border-navy-600 bg-cream-50 dark:bg-navy-900 text-navy-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-navy-400 mb-4"
                        />

                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredQuotes.map((q, i) => (
                                <div key={i} className="p-3 bg-cream-50 dark:bg-navy-900/50 rounded-lg border border-cream-200 dark:border-navy-700">
                                    <p className="text-xs italic text-navy-700 dark:text-navy-300 line-clamp-3 mb-2">"{q.quote}"</p>
                                    <p className="text-[10px] font-bold text-navy-500 dark:text-navy-400 mb-2">{q.workTitle}</p>

                                    <div className="flex gap-1">
                                        {[0, 1, 2].map(pIdx => (
                                            <button
                                                key={pIdx}
                                                onClick={() => addQuoteToParagraph(pIdx, q)}
                                                className="flex-1 text-[10px] font-bold py-1 bg-white dark:bg-navy-800 border border-cream-200 dark:border-navy-600 rounded hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors text-navy-600 dark:text-navy-300"
                                                title={`Add to Paragraph ${pIdx + 1}`}
                                            >
                                                + P{pIdx + 1}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                            {filteredQuotes.length === 0 && <p className="text-sm text-navy-400">No matches.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
