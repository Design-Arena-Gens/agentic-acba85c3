"use client";

import { Tab } from "@headlessui/react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";

const matrices = {
  "Team Energy": [
    { quadrant: "Ignite", energy: "High", momentum: "High", cue: "Run a showcase ritual" },
    { quadrant: "Align", energy: "Medium", momentum: "High", cue: "Reaffirm commitments and simplify" },
    { quadrant: "Soothe", energy: "Low", momentum: "Low", cue: "Slow down for integration" },
    { quadrant: "Prime", energy: "High", momentum: "Low", cue: "Release makers from blockers" }
  ],
  "Individual Flow": [
    { quadrant: "Radiant", energy: "High", momentum: "High", cue: "Ship, celebrate, document" },
    { quadrant: "Pulse", energy: "Medium", momentum: "High", cue: "Time-box deep work" },
    { quadrant: "Hibernate", energy: "Low", momentum: "Low", cue: "Micro-rest and sensory reset" },
    { quadrant: "Spark", energy: "High", momentum: "Low", cue: "Pair with a catalyst" }
  ]
};

export function EnergyMatrix() {
  return (
    <GlassCard className="col-span-full lg:col-span-5">
      <header className="mb-4 flex flex-col gap-2">
        <h3 className="font-display text-2xl text-white">Energy Matrix</h3>
        <p className="text-sm text-white/70">Read the energy signature of your squad and pick the right facilitation cue.</p>
      </header>
      <Tab.Group>
        <Tab.List className="mb-4 flex gap-2">
          {Object.keys(matrices).map((key) => (
            <Tab
              key={key}
              className={({ selected }) =>
                clsx(
                  "w-full rounded-full border px-4 py-2 text-sm font-medium transition",
                  selected
                    ? "border-midnight-500 bg-midnight-500 text-white shadow-glow"
                    : "border-white/10 bg-white/5 text-white/70 hover:border-white/20 hover:bg-white/10"
                )
              }
            >
              {key}
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels className="space-y-3">
          {Object.values(matrices).map((matrix, index) => (
            <Tab.Panel key={index}>
              <div className="grid gap-3 sm:grid-cols-2">
                {matrix.map((item) => (
                  <motion.div
                    key={item.quadrant}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="rounded-2xl border border-white/10 bg-white/10 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">{item.quadrant}</p>
                    <p className="mt-2 text-sm text-white/70">
                      Energy: <span className="font-semibold text-white">{item.energy}</span>
                    </p>
                    <p className="text-sm text-white/70">
                      Momentum: <span className="font-semibold text-white">{item.momentum}</span>
                    </p>
                    <p className="mt-3 text-sm text-white/80">Cue: {item.cue}</p>
                  </motion.div>
                ))}
              </div>
            </Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>
    </GlassCard>
  );
}
