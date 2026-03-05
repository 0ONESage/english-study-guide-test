import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import data from "../data/literary_data.json";

const terms = [
  {
    name: "Simile / Metaphor",
    definition: "A simile compares two unlike things using 'like' or 'as.' A metaphor states one thing is another, creating a direct comparison without 'like' or 'as.'",
    field: "simileOrMetaphor",
  },
  {
    name: "Irony",
    definition: "A contrast between expectation and reality. Includes verbal irony (saying the opposite of what is meant), situational irony (outcomes contrary to expectations), and dramatic irony (the audience knows something characters do not).",
    field: "irony",
  },
  {
    name: "Imagery",
    definition: "Vivid descriptive language that appeals to the senses (sight, sound, touch, taste, smell), creating mental pictures for the reader.",
    field: "imagery",
  },
  {
    name: "Allusions",
    definition: "A reference to a well-known person, place, event, literary work, or work of art, used to enrich meaning by drawing on the reader's existing knowledge.",
    field: "allusions",
  },
  {
    name: "Symbolism",
    definition: "The use of objects, characters, or events to represent abstract ideas or concepts beyond their literal meaning.",
    field: "symbolism",
    format: "symbolism",
  },
  {
    name: "Hyperbole",
    definition: "Deliberate exaggeration used for emphasis, humor, or effect — not meant to be taken literally.",
    field: "hyperboles",
    format: "list",
  },
  {
    name: "Point of View",
    definition: "The perspective from which a story is told — first person (I/we), second person (you), or third person (he/she/they), which can be omniscient or limited.",
    field: "pointOfView",
  },
  {
    name: "Conflict",
    definition: "The central struggle or problem in a story that drives the plot. Common types include person vs. person, person vs. self, person vs. society, and person vs. nature.",
    field: "conflict",
  },
  {
    name: "Theme",
    definition: "The underlying message, central idea, or universal truth explored throughout a literary work — often conveyed implicitly through characters, plot, and symbolism.",
    field: "themes",
    format: "themes",
  },
];

function getExamples(term) {
  return data.works
    .map((work) => {
      const value = work[term.field];
      if (!value) return null;

      let content;
      if (term.format === "symbolism") {
        content = value.map((s) => `${s.symbol} — ${s.meaning}`).join("; ");
      } else if (term.format === "list") {
        content = Array.isArray(value) ? value.join("; ") : value;
      } else if (term.format === "themes") {
        content = Array.isArray(value) ? value.join(", ") : value;
      } else {
        content = value;
      }

      return { work, content };
    })
    .filter(Boolean);
}

function TermSection({ term }) {
  const [open, setOpen] = useState(false);
  const examples = getExamples(term);

  return (
    <div className="border border-cream-200 rounded-xl bg-white overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-cream-50 transition-colors"
      >
        <h3 className="text-lg font-semibold text-navy-900">{term.name}</h3>
        <svg
          className={`w-5 h-5 text-navy-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 gl-expand">
          <p className="italic text-navy-600 mb-4">{term.definition}</p>

          <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-400 mb-3">
            Examples from the Works
          </h4>

          <div className="space-y-3">
            {examples.map(({ work, content }) => (
              <div
                key={work.id}
                className="rounded-lg border border-cream-200 bg-cream-50 p-4"
              >
                <Link
                  to={`/story/${work.id}`}
                  className="text-sm font-semibold text-navy-700 hover:text-navy-900 hover:underline"
                >
                  {work.title}
                </Link>
                <p className="mt-1 text-sm text-navy-600 leading-relaxed">{content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Glossary() {
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = "Glossary — English 30 Study Guide";
  }, []);

  const filtered = terms.filter((t) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return t.name.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-cream-50">
      <style>{`
        @keyframes gl-fade-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .gl-expand {
          animation: gl-fade-in 0.3s ease-out;
        }
      `}</style>

      <header className="bg-cream-100 border-b border-cream-200">
        <div className="max-w-3xl mx-auto px-6 py-10">
          <Link to="/" className="text-sm text-navy-500 hover:text-navy-700 hover:underline mb-4 inline-block">
            &larr; Home
          </Link>
          <h1 className="text-3xl font-bold text-navy-900">Literary Terms Glossary</h1>
          <p className="mt-1 text-lg text-navy-500">
            {terms.length} terms with examples from all {data.works.length} works
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search terms..."
          className="w-full px-4 py-2.5 rounded-lg border border-cream-200 bg-white text-navy-900 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-300 focus:border-navy-300 transition text-sm"
        />

        {filtered.length === 0 ? (
          <p className="text-center py-12 text-navy-400">No terms match your search.</p>
        ) : (
          <div className="space-y-3">
            {filtered.map((term) => (
              <TermSection key={term.name} term={term} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
