/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon } from "lucide-react";
import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";
import AllPosts from "./pages/AllPosts";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <Router>
      <div className="min-h-screen font-sans parchment-texture selection:bg-blue-900/20 dark:selection:bg-blue-100/20">
        {/* Theme Toggle */}
        <div className="fixed top-8 right-8 z-50">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full hover:bg-blue-900/5 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isDark ? "dark" : "light"}
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                {isDark ? <Sun className="w-5 h-5 text-blue-100" /> : <Moon className="w-5 h-5 text-blue-950" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post" element={<BlogPost />} />
          <Route path="/posts" element={<AllPosts />} />
        </Routes>
      </div>
    </Router>
  );
}
