import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import heroImg from "@/assets/gym-interior.jpg";
import jabit from "@/assets/coach-jabit.jpg";
import luna from "@/assets/coach-luna.jpg";
import boxing from "@/assets/class-boxing.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Club TKO | More Than A Gym" },
      { name: "description", content: "Club TKO is a Braamfontein fitness movement built on community, confidence and creativity. No gatekeeping. No ego. Just movement." },
      { property: "og:title", content: "About Club TKO" },
      { property: "og:description", content: "More than a gym. A movement." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const MANIFESTO = [
  { word: "NO GATEKEEPING", color: "text-[color:var(--color-neon)]" },
  { word: "NO LOCK-INS", color: "text-white" },
  { word: "NO EGO", color: "text-[color:var(--color-pink)]" },
  { word: "JUST MOVEMENT", color: "text-white" },
  { word: "JUST COMMUNITY", color: "text-[color:var(--color-purple)]" },
  { word: "JUST RESULTS", color: "text-[color:var(--color-orange)]" },
];

const COACHES = [
  { name: "Jabit", role: "Ladies Night Boxing", img: jabit, accent: "pink" },
  { name: "Luna", role: "Pole Sessions", img: luna, accent: "purple" },
  { name: "Coming Soon", role: "New trainers joining the squad", img: boxing, accent: "neon" },
];

function About() {
  return (
    <>
      <section className="relative h-[70vh] overflow-hidden noise">
        <img src={heroImg} alt="Club TKO gym" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
        <div className="relative z-10 mx-auto max-w-7xl h-full px-5 sm:px-8 flex flex-col justify-end pb-14">
          <Reveal>
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl leading-[0.85]">
              MORE THAN<br/>A GYM.<br/>
              <span className="text-[color:var(--color-neon)] glow-neon">A MOVEMENT.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-20 sm:py-28">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-5xl">OUR STORY</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-6 text-lg leading-relaxed text-white/85">
            <p>
              Club TKO was built in the heart of Braamfontein with one mission: make
              fitness for <span className="text-[color:var(--color-neon)] font-semibold">everyone</span>.
              No corporate vibes. No intimidating mirrors. Just real people, real sweat, real results.
            </p>
            <p>
              We mix boxing, pole, aerobics and movement into a culture that feels more like
              your favourite night out than a gym. Whether you've never thrown a jab or you're
              chasing your next fight, you belong here.
            </p>
            <p className="text-[color:var(--color-pink)] font-display text-2xl">
              Fitness. Confidence. Community. Creativity. Movement. No judgement.
            </p>
          </div>
        </Reveal>
      </section>

      {/* MANIFESTO */}
      <section className="bg-[#080808] py-20 noise">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-2">
          {MANIFESTO.map((m, i) => (
            <Reveal key={m.word} delay={i * 0.06}>
              <div className={`font-display text-6xl sm:text-8xl md:text-9xl leading-[0.9] ${m.color} hover:translate-x-3 transition-transform`}>
                {m.word}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COACHES */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <Reveal>
          <h2 className="font-display text-5xl sm:text-7xl">
            MEET THE <span className="text-[color:var(--color-neon)] glow-neon">SQUAD</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {COACHES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-white/5">
                <img src={c.img} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className={`text-xs tracking-widest uppercase text-[color:var(--color-${c.accent})]`}>{c.role}</div>
                  <h3 className="font-display text-4xl mt-1">{c.name}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 text-center">
            <Link to="/membership" className="btn-neon btn-neon-hover">Join the Movement</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
