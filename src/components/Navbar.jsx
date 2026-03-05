import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Compare", path: "/compare" },
    { name: "Essay Prep", path: "/essay-prep" },
    { name: "Annotation", path: "/annotation" },
    { name: "Networks", path: "/network" },
    { name: "Timeline", path: "/timeline" },
    { name: "Glossary", path: "/glossary" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-navy-900 border-b border-navy-700 shadow-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-cream-100 text-xl font-bold tracking-wide hover:text-white transition-colors"
          onClick={() => setIsOpen(false)}
        >
          English Study Guide
        </Link>

        {/* Desktop Nav */}
        <div className="hidden sm:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-navy-400 text-sm hover:text-navy-900 dark:hover:text-cream-100 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <span className="text-navy-400 text-sm">
            English 30
          </span>
          <DarkModeToggle />
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex sm:hidden items-center gap-4">
          <DarkModeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-cream-100 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden border-t border-navy-700 bg-navy-800 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-cream-100 text-sm hover:text-white transition-colors block"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t border-navy-700">
                <span className="text-navy-400 text-sm">
                  English 30
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
