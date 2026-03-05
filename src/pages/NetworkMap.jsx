import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import ForceGraph2D from "react-force-graph-2d";
import data from "../data/literary_data.json";
import { motion } from "framer-motion";

export default function NetworkMap() {
    const [selectedWorkId, setSelectedWorkId] = useState(data.works[0].id);
    const containerRef = useRef();
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Monitor dark mode for graph colors
    useEffect(() => {
        const isDark = document.documentElement.classList.contains("dark");
        setIsDarkMode(isDark);

        const observer = new MutationObserver(() => {
            setIsDarkMode(document.documentElement.classList.contains("dark"));
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

        return () => observer.disconnect();
    }, []);

    // Responsive canvas
    useEffect(() => {
        if (containerRef.current) {
            setDimensions({
                width: containerRef.current.offsetWidth,
                height: 500
            });
        }
    }, [containerRef]);

    const work = useMemo(() => data.works.find(w => w.id === selectedWorkId), [selectedWorkId]);

    const graphData = useMemo(() => {
        if (!work || !work.relationships) return { nodes: [], links: [] };

        const nodes = new Map();
        const links = [];

        work.relationships.forEach(rel => {
            if (!nodes.has(rel.source)) nodes.set(rel.source, { id: rel.source, name: rel.source, val: 2 });
            if (!nodes.has(rel.target)) nodes.set(rel.target, { id: rel.target, name: rel.target, val: 2 });

            links.push({
                source: rel.source,
                target: rel.target,
                type: rel.type,
                label: rel.label
            });
        });

        return {
            nodes: Array.from(nodes.values()),
            links
        };
    }, [work]);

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
                        Character Network Maps
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="mt-2 text-lg text-navy-600 dark:text-navy-300"
                    >
                        Explore the complex web of relationships in each literary work.
                    </motion.p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 py-10">
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                    <div className="md:w-1/3">
                        <label className="block text-sm font-bold text-navy-700 dark:text-navy-300 mb-2 uppercase tracking-wide">Select a Work</label>
                        <select
                            value={selectedWorkId}
                            onChange={(e) => setSelectedWorkId(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-navy-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-navy-400"
                        >
                            {data.works.map((w) => (
                                <option key={w.id} value={w.id}>{w.title}</option>
                            ))}
                        </select>

                        {work && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={work.id} className="mt-6 bg-white dark:bg-navy-800 rounded-xl p-6 border border-cream-200 dark:border-navy-700 shadow-sm">
                                <h3 className="text-xl font-bold text-navy-900 dark:text-cream-50 mb-2">{work.title}</h3>
                                <p className="text-sm text-navy-600 dark:text-navy-300 mb-4">{work.author}</p>

                                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-400 dark:text-navy-500 mb-2">Legend</h4>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                                    <span className="text-sm text-navy-700 dark:text-navy-300">Allies / Friends</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <span className="text-sm text-navy-700 dark:text-navy-300">Enemies / Threat</span>
                                </div>
                                <p className="mt-6 text-xs text-navy-500 dark:text-navy-400 italic">
                                    Drag nodes to move them. Hover over links to read the connection. Scroll to zoom.
                                </p>
                            </motion.div>
                        )}
                    </div>

                    <div className="md:w-2/3" ref={containerRef}>
                        {graphData.nodes.length > 0 ? (
                            <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-navy-700 shadow-sm bg-white dark:bg-navy-950">
                                <ForceGraph2D
                                    width={dimensions.width}
                                    height={dimensions.height}
                                    graphData={graphData}
                                    nodeLabel="name"
                                    nodeColor={(node) => isDarkMode ? "#60a5fa" : "#1e40af"} // Navy blue or light blue
                                    nodeRelSize={6}
                                    linkColor={(link) => link.type === "enemies" ? "#ef4444" : "#10b981"}
                                    linkWidth={2}
                                    linkDirectionalArrowLength={3.5}
                                    linkDirectionalArrowRelPos={1}
                                    linkLabel={(link) => `<span style="background: rgba(0,0,0,0.8); color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${link.source.name || link.source} <b>${link.label}</b> ${link.target.name || link.target}</span>`}
                                    backgroundColor={isDarkMode ? "#0a1128" : "#fdfbf7"} // cream-50 or deep navy
                                />
                            </div>
                        ) : (
                            <div className="h-[500px] flex items-center justify-center bg-cream-100/50 dark:bg-navy-800/30 rounded-xl border border-dashed border-cream-300 dark:border-navy-600">
                                <p className="text-navy-500 dark:text-navy-400">No relationship data available for this work.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
