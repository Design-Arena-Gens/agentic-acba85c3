import { JourneyComposer } from "@/components/JourneyComposer";
import { EnergyMatrix } from "@/components/EnergyMatrix";
import { SectionHeader } from "@/components/SectionHeader";
import { HighlightsCarousel } from "@/components/HighlightsCarousel";
import { GlassCard } from "@/components/GlassCard";
import { SparklesIcon } from "@heroicons/react/24/solid";

const pulses = [
  {
    title: "Living Roadmaps",
    description:
      "Replace static gantt charts with resonant storyboards that pulse with the emotional reality of your team.",
    metric: "+37% focus uplift"
  },
  {
    title: "Sensory Signals",
    description:
      "Translate data into textures, scents, and color washes so your crew can literally feel strategic shifts.",
    metric: "5 sense check-ins"
  },
  {
    title: "Momentum Studios",
    description:
      "Spin up pop-up labs in under an hour to prototype rituals, experiences, and partnership pilots.",
    metric: "Under 60 min"
  }
];

const discoveries = [
  {
    title: "Pulse Diagnostics",
    blurb: "Scan your ecosystem across tension, trust, and tempo in under five minutes.",
    link: "https://example.com/pulse"
  },
  {
    title: "Ritual Architect Canvas",
    blurb: "Blueprint experiences that unlock collective future fluency.",
    link: "https://example.com/canvas"
  },
  {
    title: "Signal Atlas",
    blurb: "Curate horizon signals and remix them into provocations for your next summit.",
    link: "https://example.com/atlas"
  }
];

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 py-16 sm:px-10">
      <section className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/10 px-8 py-16 shadow-glow">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(89,92,255,0.4),_transparent_55%)]" />
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/70">
          <SparklesIcon className="h-4 w-4 text-midnight-200" />
          MFFJ
        </p>
        <h1 className="font-display text-4xl leading-tight text-gradient sm:text-6xl">
          Momentum Flow Future Journeys
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70">
          Design cinematic futures with a calm center. MFFJ is a facilitation framework that turns fragmented ideas
          into choreographed journeys your whole team can feel, share, and scale.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href="#composer" className="button-primary">
            Launch the Composer
          </a>
          <a
            href="#discoveries"
            className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white/30 hover:bg-white/10"
          >
            Explore Ritual Modules
          </a>
        </div>
      </section>

      <section>
        <SectionHeader
          eyebrow="Flow Mechanics"
          title="Making future journeys tangible"
          lead="Every MFFJ cycle blends sensing, story, and integration so momentum doesn't leak."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {pulses.map((pulse) => (
            <GlassCard key={pulse.title} className="flex flex-col gap-4">
              <h3 className="font-display text-xl text-white">{pulse.title}</h3>
              <p className="text-sm text-white/70">{pulse.description}</p>
              <span className="inline-flex w-fit rounded-full border border-midnight-500/40 bg-midnight-500/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-midnight-100">
                {pulse.metric}
              </span>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="composer" className="scroll-mt-24">
        <SectionHeader
          eyebrow="Blueprint"
          title="Compose your next Momentum Flow"
          lead="Blend signature rituals with custom beats. Track energy and narrative coherence as you go."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <JourneyComposer />
          <EnergyMatrix />
        </div>
      </section>

      <section>
        <SectionHeader
          eyebrow="Signals"
          title="Keep listening to what wants to emerge"
          lead="Drop into dedicated sensing windows every week. Rotate who leads, and catalogue what you learn."
        />
        <div className="mt-10 space-y-4">
          {discoveries.map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-midnight-500/50 hover:bg-midnight-500/10"
            >
              <span className="font-display text-xl text-white">{item.title}</span>
              <span className="text-sm text-white/70">{item.blurb}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="discoveries" className="space-y-10">
        <SectionHeader
          eyebrow="Immersions"
          title="Design ritual modules that land"
          lead="Pick the module that matches your energy map, then weave it into your composer timeline."
        />
        <HighlightsCarousel />
      </section>

      <footer className="my-12 rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-center text-sm text-white/50">
        MFFJ is a creative exploration by the Momentum Flow Studio. Build boldly. Rest often. Share generously.
      </footer>
    </main>
  );
}
