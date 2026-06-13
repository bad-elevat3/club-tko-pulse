import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import boxing from "@/assets/class-boxing.jpg";
import ladies from "@/assets/class-ladies.jpg";
import pole from "@/assets/class-pole.jpg";
import brick from "@/assets/class-brick.jpg";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Classes & Schedule — Club TKO Braamfontein" },
      { name: "description", content: "Boxing, pole, ladies night and brick aerobics classes at Club TKO Braamfontein. See the weekly schedule." },
      { property: "og:title", content: "Club TKO Classes" },
      { property: "og:description", content: "Boxing, pole, aerobics and movement. Find your class." },
      { property: "og:url", content: "/classes" },
    ],
    links: [{ rel: "canonical", href: "/classes" }],
  }),
  component: Classes,
});

const SCHEDULE = [
  { day: "MON", classes: [{ name: "General Boxing", time: "5:30 – 6:15 PM", color: "neon" }] },
  { day: "TUE", classes: [{ name: "Ladies Night with Jabit", time: "5:30 – 6:15 PM", color: "pink" }] },
  { day: "WED", classes: [
    { name: "General Boxing", time: "5:30 – 6:15 PM", color: "neon" },
    { name: "Pole Sessions with Luna", time: "6:00 – 7:00 PM", color: "purple" },
  ]},
  { day: "THU", classes: [{ name: "Club TKO Brick Class", time: "5:30 – 6:30 PM", color: "orange" }] },
  { day: "FRI", classes: [] },
  { day: "SAT", classes: [] },
  { day: "SUN", classes: [] },
];

const DETAILS = [
  {
    name: "General Boxing",
    img: boxing,
    intensity: "High",
    level: "All levels",
    duration: "45 min",
    color: "neon",
    desc: "Perfect for beginners and experienced fighters. Build cardio, endurance, technique and confidence with proper boxing drills and pad work.",
    benefits: ["Cardio", "Endurance", "Technique", "Confidence"],
  },
  {
    name: "Ladies Night with Jabit",
    img: ladies,
    intensity: "Medium",
    level: "Ladies only",
    duration: "45 min",
    color: "pink",
    desc: "A ladies-only space to box, sweat and build a sisterhood. Confidence, fitness and serious community vibes — led by Jabit.",
    benefits: ["Confidence", "Community", "Fitness", "Empowerment"],
  },
  {
    name: "Pole Sessions with Luna",
    img: pole,
    intensity: "High",
    level: "All levels",
    duration: "60 min",
    color: "purple",
    desc: "Build raw strength, flexibility and self-expression on the pole. Beginner-friendly with progressions for advanced movers.",
    benefits: ["Strength", "Flexibility", "Confidence", "Artistry"],
  },
  {
    name: "Club TKO Brick Class",
    img: brick,
    intensity: "Very High",
    level: "All levels",
    duration: "60 min",
    color: "orange",
    desc: "Hip-hop trap aerobics that turns cardio into a party. Dance, sweat and stack BPMs to the heaviest playlist in Braam.",
    benefits: ["Cardio", "Energy", "Rhythm", "Pure fun"],
  },
];

const colorMap: Record<string, string> = {
  neon: "var(--color-neon)",
  pink: "var(--color-pink)",
  purple: "var(--color-purple)",
  orange: "var(--color-orange)",
};

function Classes() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-24 pb-12">
        <Reveal>
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl leading-[0.85]">
            THE <span className="text-[color:var(--color-neon)] glow-neon">SCHEDULE</span>
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Drop in any week. Every class is included in your membership.
          </p>
        </Reveal>
      </section>

      {/* DESKTOP GRID */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 hidden md:block">
        <div className="grid grid-cols-7 gap-3">
          {SCHEDULE.map((d) => (
            <div key={d.day} className="rounded-2xl bg-[#0d0d0d] border border-white/5 p-4 min-h-[200px]">
              <div className="font-display text-2xl text-white/90">{d.day}</div>
              <div className="mt-4 space-y-3">
                {d.classes.length === 0 && <div className="text-xs text-white/40">Rest day</div>}
                {d.classes.map((c) => (
                  <div key={c.name} className="rounded-lg p-3" style={{ background: `color-mix(in oklab, ${colorMap[c.color]} 14%, transparent)`, borderLeft: `3px solid ${colorMap[c.color]}` }}>
                    <div className="font-semibold text-sm leading-tight">{c.name}</div>
                    <div className="text-xs text-white/70 mt-1">{c.time}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MOBILE LIST */}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:hidden">
        <div className="space-y-3">
          {SCHEDULE.filter((d) => d.classes.length).map((d) => (
            <div key={d.day} className="rounded-2xl bg-[#0d0d0d] border border-white/5 p-4">
              <div className="font-display text-2xl">{d.day}</div>
              <div className="mt-3 space-y-2">
                {d.classes.map((c) => (
                  <div key={c.name} className="rounded-lg p-3 flex justify-between items-center" style={{ background: `color-mix(in oklab, ${colorMap[c.color]} 14%, transparent)`, borderLeft: `3px solid ${colorMap[c.color]}` }}>
                    <div className="font-semibold text-sm">{c.name}</div>
                    <div className="text-xs text-white/70">{c.time}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CLASS DETAILS */}
      <section className="bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
          {DETAILS.map((c, i) => (
            <Reveal key={c.name}>
              <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] border border-white/5">
                  <img src={c.img} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-xs tracking-widest uppercase" style={{ color: colorMap[c.color] }}>Class</span>
                  <h3 className="font-display text-5xl sm:text-6xl mt-2">{c.name}</h3>
                  <p className="mt-4 text-white/80 leading-relaxed">{c.desc}</p>

                  <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
                    {[
                      { k: "Intensity", v: c.intensity },
                      { k: "Level", v: c.level },
                      { k: "Duration", v: c.duration },
                    ].map((s) => (
                      <div key={s.k} className="rounded-xl bg-black/40 border border-white/5 p-3">
                        <div className="text-[10px] tracking-widest uppercase text-white/50">{s.k}</div>
                        <div className="mt-1 font-semibold">{s.v}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.benefits.map((b) => (
                      <span key={b} className="px-3 py-1 rounded-full text-xs border" style={{ borderColor: colorMap[c.color], color: colorMap[c.color] }}>{b}</span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <Link to="/membership" className="btn-neon btn-neon-hover">Book this class</Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
