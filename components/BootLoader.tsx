"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const lines = [
  "initialisation du système...",
  "chargement des modules IA...",
  "connexion aux pipelines data...",
  "montage de /home/saad...",
  "chargement : python, pytorch, langchain...",
  "session sécurisée établie.",
];

export function BootLoader() {
  const [visible, setVisible] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (sessionStorage.getItem("sf-booted")) return;

    setVisible(true);

    const lineInterval = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev >= lines.length - 1) {
          clearInterval(lineInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 160);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    const timer = setTimeout(() => {
      sessionStorage.setItem("sf-booted", "1");
      setVisible(false);
    }, 2200);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  function dismiss() {
    sessionStorage.setItem("sf-booted", "1");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={dismiss}
          onKeyDown={(e) => {
            if (e.key === "Escape" || e.key === "Enter") dismiss();
          }}
          role="status"
          aria-live="polite"
          tabIndex={0}
        >
          <div className="boot-content">
            <div className="boot-lines">
              {lines.slice(0, currentLine + 1).map((line, i) => (
                <div key={i} className="boot-line">
                  <span className="boot-prefix">{">"}</span> {line}
                </div>
              ))}
            </div>
            <div className="boot-progress">
              <div className="boot-bar">
                <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
