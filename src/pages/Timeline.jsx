import { useEffect } from "react";
import { Link } from "react-router-dom";
import data from "../data/literary_data.json";

const typeColors = {
  "Short Story": "bg-cream-200 text-navy-700",
  Novella: "bg-emerald-100 text-emerald-800",
  Novel: "bg-navy-100 text-navy-700",
  "Novel (Abridged)": "bg-navy-100 text-navy-700",
  "Play (Tragedy)": "bg-purple-100 text-purple-800",
};

const works = [...data.works].sort((a, b) => a.year - b.year);
const minYear = works[0].year;
const maxYear = works[works.length - 1].year;
const yearSpan = maxYear - minYear || 1;

export default function Timeline() {
  useEffect(() => {
    document.title = "Timeline — English 30 Study Guide";
  }, []);

  return (
    <div className="min-h-screen bg-cream-50">
      <style>{`
        @keyframes tl-fade-in {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .tl-card {
          animation: tl-fade-in 0.5s ease-out both;
        }
        .tl-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
        }
      `}</style>

      <header className="bg-cream-100 border-b border-cream-200">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <Link to="/" className="text-sm text-navy-500 hover:text-navy-700 hover:underline mb-4 inline-block">
            &larr; Home
          </Link>
          <h1 className="text-3xl font-bold text-navy-900">Timeline</h1>
          <p className="mt-1 text-lg text-navy-500">
            {works.length} works from {minYear} to {maxYear}
          </p>
        </div>
      </header>

      {/* Desktop: horizontal timeline */}
      <div className="hidden md:block max-w-5xl mx-auto px-6 py-10">
        <div className="relative overflow-x-auto">
          <div className="relative" style={{ minWidth: "900px", height: "340px" }}>
            {/* Horizontal line */}
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-navy-200" />

            {/* Year labels at ends */}
            <span className="absolute left-0 top-1/2 mt-3 text-xs text-navy-400">{minYear}</span>
            <span className="absolute right-0 top-1/2 mt-3 text-xs text-navy-400">{maxYear}</span>

            {works.map((work, i) => {
              const pct = ((work.year - minYear) / yearSpan) * 85 + 5; // 5-90% range
              const isAbove = i % 2 === 0;
              // Stagger for works close in year
              const clusterOffset = i > 0 && Math.abs(work.year - works[i - 1].year) <= 20 ? 12 : 0;

              return (
                <div
                  key={work.id}
                  className="absolute"
                  style={{
                    left: `${pct}%`,
                    top: isAbove ? "10px" : "auto",
                    bottom: isAbove ? "auto" : "10px",
                    transform: `translateX(-50%) translateX(${clusterOffset}px)`,
                  }}
                >
                  {/* Dot on the line */}
                  <div
                    className="absolute w-3 h-3 rounded-full bg-navy-600 border-2 border-cream-50"
                    style={{
                      left: "50%",
                      transform: "translateX(-50%)",
                      ...(isAbove
                        ? { bottom: "-8px", marginBottom: "-6px" }
                        : { top: "-8px", marginTop: "-6px" }),
                    }}
                  />
                  {/* Connector line */}
                  <div
                    className="absolute w-px bg-navy-300"
                    style={{
                      left: "50%",
                      height: "20px",
                      ...(isAbove ? { bottom: "-28px" } : { top: "-28px" }),
                    }}
                  />
                  {/* Card */}
                  <Link
                    to={`/story/${work.id}`}
                    className="tl-card block w-36 rounded-lg border border-cream-200 bg-white p-3 shadow-sm transition-all hover:border-navy-200"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    <span className="text-xs font-bold text-navy-400">{work.year}</span>
                    <h3 className="text-sm font-semibold text-navy-900 mt-0.5 leading-tight">{work.title}</h3>
                    <p className="text-xs text-navy-400 mt-0.5">{work.author}</p>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium mt-1.5 ${typeColors[work.type] || "bg-cream-200 text-navy-700"}`}>
                      {work.type}
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="md:hidden max-w-lg mx-auto px-6 py-8">
        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-navy-200" />

          <div className="space-y-6">
            {works.map((work, i) => (
              <div key={work.id} className="relative">
                {/* Dot */}
                <div className="absolute left-[-22px] top-3 w-3 h-3 rounded-full bg-navy-600 border-2 border-cream-50" />
                {/* Card */}
                <Link
                  to={`/story/${work.id}`}
                  className="tl-card block rounded-lg border border-cream-200 bg-white p-4 shadow-sm transition-all hover:border-navy-200"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-navy-400">{work.year}</span>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${typeColors[work.type] || "bg-cream-200 text-navy-700"}`}>
                      {work.type}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-navy-900 mt-1">{work.title}</h3>
                  <p className="text-sm text-navy-400">{work.author}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
