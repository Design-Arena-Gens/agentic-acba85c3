"use client";

import { PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useMemo, useState } from "react";
import { GlassCard } from "./GlassCard";

type JourneyStep = {
  id: string;
  name: string;
  focus: string;
  energy: number;
  support: string;
};

const templates: JourneyStep[] = [
  {
    id: "template-1",
    name: "Vision Sync",
    focus: "Align the core narrative for the next quarter.",
    energy: 80,
    support: "Story-led kickoff with immersive visuals."
  },
  {
    id: "template-2",
    name: "Pulse Sprints",
    focus: "Launch rapid experiments to validate the story arcs.",
    energy: 65,
    support: "Design lab w/ co-creation pods and async follow ups."
  },
  {
    id: "template-3",
    name: "Integration Day",
    focus: "Bring fragments together and celebrate resonance points.",
    energy: 90,
    support: "High energy summit featuring community feedback loops."
  }
];

function createStep(prefill?: JourneyStep): JourneyStep {
  if (prefill) {
    return {
      id: crypto.randomUUID(),
      name: prefill.name,
      focus: prefill.focus,
      energy: prefill.energy,
      support: prefill.support
    };
  }
  return {
    id: crypto.randomUUID(),
    name: "New Moment",
    focus: "Describe the intention you want to set.",
    energy: 50,
    support: "List key allies, rituals, or tools that will help."
  };
}

export function JourneyComposer() {
  const [steps, setSteps] = useState(() => [createStep(templates[0]), createStep(templates[1])]);

  const averages = useMemo(() => {
    if (!steps.length) {
      return { energy: 0 };
    }
    const totalEnergy = steps.reduce((acc, step) => acc + step.energy, 0);
    return {
      energy: Math.round(totalEnergy / steps.length)
    };
  }, [steps]);

  const vibe = useMemo(() => {
    if (averages.energy >= 85) return "Electric";
    if (averages.energy >= 60) return "Focused";
    if (averages.energy >= 40) return "Grounded";
    return "Calm";
  }, [averages.energy]);

  return (
    <GlassCard className="col-span-full flex flex-col gap-6 lg:col-span-7">
      <header className="flex flex-col gap-2">
        <h3 className="font-display text-2xl text-white">Journey Composer</h3>
        <p className="text-sm text-white/70">
          Sequence the beats of your Momentum Flow Future Journey (MFFJ). Adjust the energy slider to match the
          emotional charge you want each moment to carry.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {steps.map((step) => (
          <div key={step.id} className="rounded-2xl border border-white/10 bg-black/30 p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1 space-y-3">
                <input
                  value={step.name}
                  onChange={(event) =>
                    setSteps((prev) =>
                      prev.map((item) =>
                        item.id === step.id
                          ? {
                              ...item,
                              name: event.target.value
                            }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 font-display text-lg text-white placeholder:text-white/40 focus:border-midnight-400 focus:outline-none focus:ring-2 focus:ring-midnight-500/40"
                />
                <textarea
                  value={step.focus}
                  onChange={(event) =>
                    setSteps((prev) =>
                      prev.map((item) =>
                        item.id === step.id
                          ? {
                              ...item,
                              focus: event.target.value
                            }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed text-white/80 placeholder:text-white/40 focus:border-midnight-400 focus:outline-none focus:ring-2 focus:ring-midnight-500/40"
                  rows={3}
                />
                <textarea
                  value={step.support}
                  onChange={(event) =>
                    setSteps((prev) =>
                      prev.map((item) =>
                        item.id === step.id
                          ? {
                              ...item,
                              support: event.target.value
                            }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed text-white/80 placeholder:text-white/40 focus:border-midnight-400 focus:outline-none focus:ring-2 focus:ring-midnight-500/40"
                  rows={2}
                />
              </div>
              <div className="flex w-full flex-col gap-3 md:w-48">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">Energy</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={step.energy}
                  onChange={(event) =>
                    setSteps((prev) =>
                      prev.map((item) =>
                        item.id === step.id
                          ? {
                              ...item,
                              energy: Number(event.target.value)
                            }
                          : item
                      )
                    )
                  }
                  className="accent-midnight-500"
                />
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
                  <p className="font-semibold text-white">{step.energy}% charge</p>
                  <p>
                    {step.energy >= 80
                      ? "High intensity activation"
                      : step.energy >= 50
                      ? "Focused collaboration"
                      : step.energy >= 25
                      ? "Reflective / Assimilation"
                      : "Gentle warm-up"}
                  </p>
                </div>
                <button
                  onClick={() => setSteps((prev) => prev.filter((item) => item.id !== step.id))}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-200 transition hover:border-red-400/40 hover:bg-red-500/20"
                  type="button"
                >
                  <TrashIcon className="h-4 w-4" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSteps((prev) => [...prev, createStep()])}
            className="button-primary inline-flex items-center gap-2"
          >
            <PlusIcon className="h-5 w-5" />
            Free-form moment
          </button>
          {templates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => setSteps((prev) => [...prev, createStep(template)])}
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:bg-white/20"
            >
              {template.name}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
          <p>
            Average energy <span className="font-semibold text-white">{averages.energy}%</span>
          </p>
          <p className="text-white/60">Current vibe signature: {vibe}</p>
        </div>
      </div>
    </GlassCard>
  );
}
