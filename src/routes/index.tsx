import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, Counter } from "@/components/Reveal";
import heroImg from "@/assets/hero-boxer.jpg";
import gymImg from "@/assets/gym-interior.jpg";
import boxingImg from "@/assets/class-boxing.jpg";
import ladiesImg from "@/assets/class-ladies.jpg";
import poleImg from "@/assets/class-pole.jpg";
import brickImg from "@/assets/class-brick.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Club TKO — Boxing & Fitness in Braamfontein, Johannesburg" },
      { name: "description", content: "Fight. Train. Belong. Boxing, pole, aerobics and movement classes in the heart of Braamfontein. No lock-in contracts." },
      { property: "og:title", content: "Club TKO — Fight. Train. Belong." },
      { property: "og:description", content: "Braamfontein's boxing & fitness community. Month-to-month membership." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const CLASSES = [
  { name: "General Boxing", desc: "Learn technique. Build strength. Improve fitness.", img: boxingImg, accent: "neon" },
  { name: "Ladies Night with Jabit", desc: "Ladies-only boxing. Confidence. Fitness. Community.", img: ladiesImg, accent: "pink" },
  { name: "Pole Sessions with Luna", desc: "Strength. Flexibility. Confidence. Movement.", img: poleImg, accent: "purple" },
  { name: "Club TKO Brick Class", desc: "Hip-Hop. Trap aerobics. Cardio. Energy.", img: brickImg, accent: "orange" },
];

const PILLARS = [
  { title: "No Lock-In Contracts", body: "Train because you want to. Not because a contract says so." },
  { title: "Diverse Classes", body: "Boxing. Pole. Aerobics. Movement. Find your thing." },
  { title: "Community First", body: "Supportive. Inclusive. Real people. Zero ego." },
  { title: "Prime Location", body: "Heart of Braamfontein. Easy access. Easy to find." },
];

const TIERS = [
  { name: "Student", price: "R270", note: "Per month — verified students" },
  { name: "Standard", price: "R450", note: "Per month — all classes", popular: true },
  { name: "Day Pass", price: "R120", note: "Drop in any time" },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden noise">
        <img
          src={heroImg}
          alt="Boxer training at Club TKO Braamfontein"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        {/* floating glow */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[color:var(--color-neon)]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-[color:var(--color-pink)]/15 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pb-16 sm:pb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[color:var(--color-neon)] animate-pulse" />
              Braamfontein · Johannesburg
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-5 text-6xl sm:text-8xl md:text-9xl leading-[0.85]">
              FIGHT. <span className="text-[color:var(--color-neon)] glow-neon">TRAIN.</span>
              <br />
              BELONG.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/85">
              Braamfontein's home for boxing, movement, fitness and community.
              <span className="text-[color:var(--color-neon)] font-semibold"> No contracts. No lock-ins.</span> Just results.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/membership" className="btn-neon btn-neon-hover pulse-glow">Join Now</Link>
              <Link to="/classes" className="btn-ghost">View Classes</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-white/5 bg-[#080808] py-5 overflow-hidden">
        <div className="marquee">
          <div className="flex shrink-0 gap-12 pr-12 font-display text-3xl tracking-wider">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex gap-12">
                <span>NO LOCK-INS</span>
                <span className="text-[color:var(--color-neon)]">★</span>
                <span>NO EGO</span>
                <span className="text-[color:var(--color-pink)]">★</span>
                <span>JUST MOVEMENT</span>
                <span className="text-[color:var(--color-purple)]">★</span>
                <span>EVERYONE WELCOME</span>
                <span className="text-[color:var(--color-orange)]">★</span>
                <span>TRAIN DIFFERENT</span>
                <span className="text-[color:var(--color-neon)]">★</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { n: 12600, suffix: "+", label: "Instagram Family" },
            { n: 20, suffix: "+", label: "Weekly Classes" },
            { n: 100, suffix: "%", label: "Month-to-Month" },
            { n: 4, suffix: "+", label: "Class Disciplines" },
          ].map((s) => (
            <Reveal key={s.label} className="text-center">
              <div className="font-display text-5xl sm:text-6xl text-[color:var(--color-neon)] glow-neon">
                <Counter to={s.n} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs sm:text-sm tracking-widest uppercase text-white/70">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <Reveal>
          <h2 className="font-display text-5xl sm:text-7xl">
            WHY <span className="text-[color:var(--color-pink)] glow-pink">CLUB TKO</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group h-full p-6 rounded-2xl bg-[#0d0d0d] border border-white/5 hover:border-[color:var(--color-neon)]/50 hover:-translate-y-1 transition-all">
                <div className="w-10 h-10 rounded-full bg-[color:var(--color-neon)]/15 grid place-items-center text-[color:var(--color-neon)] font-display text-xl">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-5 font-display text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CLASSES */}
      <section className="bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <Reveal>
              <h2 className="font-display text-5xl sm:text-7xl">
                FEATURED <span className="text-[color:var(--color-neon)] glow-neon">CLASSES</span>
              </h2>
            </Reveal>
            <Reveal>
              <Link to="/classes" className="btn-ghost">Full Schedule</Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLASSES.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06}>
                <Link to="/classes" className="group block relative overflow-hidden rounded-2xl aspect-[3/4] border border-white/5">
                  <img src={c.img} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <h3 className="font-display text-2xl leading-tight">{c.name}</h3>
                    <p className="mt-1 text-xs text-white/75">{c.desc}</p>
                    <span className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-[color:var(--color-${c.accent === "neon" ? "neon" : c.accent === "pink" ? "pink" : c.accent === "purple" ? "purple" : "orange"})]`}>
                      Learn more →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <Reveal>
          <h2 className="font-display text-5xl sm:text-7xl">
            TRAIN ON <span className="text-[color:var(--color-pink)] glow-pink">YOUR TERMS</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl">Simple month-to-month pricing. Cancel any time.</p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={`relative h-full p-7 rounded-2xl border transition-all hover:-translate-y-1 ${
                  t.popular
                    ? "bg-[color:var(--color-neon)] text-black border-transparent shadow-[0_0_48px_rgba(182,255,0,0.4)]"
                    : "bg-[#0d0d0d] border-white/8"
                }`}
              >
                {t.popular && (
                  <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-black text-[color:var(--color-neon)] text-xs font-bold tracking-widest uppercase">Most Popular</span>
                )}
                <h3 className="font-display text-3xl">{t.name}</h3>
                <div className="mt-4 font-display text-6xl">{t.price}</div>
                <p className={`mt-2 text-sm ${t.popular ? "text-black/70" : "text-muted-foreground"}`}>{t.note}</p>
                <Link
                  to="/membership"
                  className={`mt-6 inline-flex w-full justify-center font-display tracking-wider uppercase rounded-full py-3 ${
                    t.popular ? "bg-black text-[color:var(--color-neon)]" : "bg-white text-black hover:bg-[color:var(--color-neon)]"
                  } transition`}
                >
                  Choose
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section className="relative">
        <img src={gymImg} alt="Club TKO gym interior" loading="lazy" className="w-full h-[60vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="absolute inset-0 grid place-items-center text-center px-5">
          <Reveal>
            <h2 className="font-display text-5xl sm:text-7xl md:text-8xl">
              TRAIN IN THE HEART OF<br/>
              <span className="text-[color:var(--color-neon)] glow-neon">BRAAM</span>
            </h2>
            <p className="mt-5 text-white/80">82 Juta St · Braamfontein · Johannesburg</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="https://maps.google.com/?q=82+Juta+St,+Braamfontein,+Johannesburg" target="_blank" rel="noreferrer" className="btn-neon btn-neon-hover">Get Directions</a>
              <Link to="/contact" className="btn-ghost">Contact Us</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
