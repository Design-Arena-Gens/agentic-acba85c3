"use client";

import { useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";

const highlights = [
  {
    id: "sensing",
    title: "Sensing Field",
    caption: "Listen to the signals that are trying to break through.",
    detail:
      "Use lightweight social listening rituals, atmospheric playlists, and micro-interviews to surface future narratives before they crystallize."
  },
  {
    id: "story",
    title: "Story Weaving",
    caption: "Rewrite the next act with momentum-rich beats.",
    detail:
      "Map tension arcs, identify protagonists, and design reveal moments that keep the squad leaning forward into possibility."
  },
  {
    id: "integration",
    title: "Integration",
    caption: "Anchor breakthroughs in collective memory.",
    detail:
      "Pair afterglow journaling with async video postcards. Archive takeaways in a living mural that remains searchable and remixable."
  }
];

export function HighlightsCarousel() {
  const [activeId, setActiveId] = useState(highlights[0].id);
  const active = highlights.find((item) => item.id === activeId) ?? highlights[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Highlights</p>
          <h3 className="mt-2 font-display text-3xl text-white">MFFJ Ritual Modules</h3>
          <p className="mt-3 text-sm text-white/70">
            Rotate through immersive modules that keep your future journeys sensory, relational, and bold.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {highlights.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                type="button"
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm transition",
                  item.id === activeId
                    ? "border-midnight-500 bg-midnight-500/80 text-white shadow-glow"
                    : "border-white/15 bg-white/10 text-white/70 hover:border-white/25 hover:bg-white/20"
                )}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <div className="relative flex items-end">
          <div className="absolute inset-0 translate-y-8 bg-gradient-to-br from-midnight-500/20 via-transparent to-black/40 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4 }}
              className="relative w-full rounded-2xl border border-white/10 bg-black/50 p-6"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">{active.title}</p>
              <p className="mt-2 text-base text-white/80">{active.caption}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{active.detail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
