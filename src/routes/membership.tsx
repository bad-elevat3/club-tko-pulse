import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — Train On Your Terms | Club TKO" },
      { name: "description", content: "Month-to-month gym membership in Braamfontein. No contracts. No hidden fees. Student, Standard and Day Pass options." },
      { property: "og:title", content: "Club TKO Membership" },
      { property: "og:description", content: "Month-to-month. No lock-ins. No hidden fees." },
      { property: "og:url", content: "/membership" },
    ],
    links: [{ rel: "canonical", href: "/membership" }],
  }),
  component: Membership,
});

const TIERS = [
  { name: "Student", price: "R270", note: "Verified students", features: ["All classes", "Community access", "Cancel anytime"] },
  { name: "Standard", price: "R450", note: "Everyone", popular: true, features: ["All classes", "Priority booking", "Community events", "Cancel anytime"] },
  { name: "Day Pass", price: "R120", note: "Drop in", features: ["1 day access", "Any class", "No commitment"] },
];

const BENEFITS = [
  "All Classes Included",
  "Community Access",
  "Flexible Membership",
  "No Contracts",
  "Expert Instructors",
  "Supportive Environment",
];

const FAQS = [
  { q: "Do I need to sign a contract?", a: "No. All memberships are strictly month-to-month. Cancel any time, no hidden fees." },
  { q: "I've never trained before. Can I still join?", a: "Absolutely. Every class is beginner-friendly. Our coaches scale everything to your level." },
  { q: "Do I need my own gear?", a: "Just comfy gym kit. Boxing gloves and pads can be borrowed on your first few visits — bring your own when you're hooked." },
  { q: "Can I freeze my membership?", a: "Yes, talk to us on WhatsApp and we'll sort it out — no admin fees." },
  { q: "Where exactly are you?", a: "82 Juta St, Braamfontein, Johannesburg. Right in the middle of the action." },
];

function Membership() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-24 pb-12 noise">
        <Reveal>
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl leading-[0.85]">
            TRAIN ON<br/><span className="text-[color:var(--color-neon)] glow-neon">YOUR TERMS.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Month-to-month memberships. No contracts. No hidden fees. Just walk in and train.
          </p>
        </Reveal>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className={`relative h-full p-8 rounded-2xl border transition-all hover:-translate-y-1 ${
                t.popular
                  ? "bg-[color:var(--color-neon)] text-black border-transparent shadow-[0_0_56px_rgba(182,255,0,0.45)]"
                  : "bg-[#0d0d0d] border-white/8"
              }`}>
                {t.popular && (
                  <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-black text-[color:var(--color-neon)] text-xs font-bold tracking-widest uppercase">Most Popular</span>
                )}
                <h3 className="font-display text-3xl">{t.name}</h3>
                <div className="mt-3 font-display text-6xl">{t.price}</div>
                <p className={`text-sm ${t.popular ? "text-black/70" : "text-muted-foreground"}`}>{t.note}</p>
                <ul className={`mt-6 space-y-2 text-sm ${t.popular ? "text-black/85" : "text-white/85"}`}>
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className={`inline-grid place-items-center w-5 h-5 rounded-full ${t.popular ? "bg-black text-[color:var(--color-neon)]" : "bg-[color:var(--color-neon)] text-black"} text-[11px] font-bold`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#join" className={`mt-7 inline-flex w-full justify-center font-display tracking-wider uppercase rounded-full py-3 ${
                  t.popular ? "bg-black text-[color:var(--color-neon)]" : "bg-white text-black hover:bg-[color:var(--color-neon)]"
                } transition`}>Choose plan</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-6xl">WHAT'S INCLUDED</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b} delay={i * 0.04}>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#0d0d0d] border border-white/5">
                <span className="inline-grid place-items-center w-9 h-9 rounded-full bg-[color:var(--color-neon)] text-black font-bold">✓</span>
                <span className="font-semibold">{b}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#080808] py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-5xl sm:text-7xl">FAQ</h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {FAQS.map((f, i) => (
              <FAQ key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* SIGN UP */}
      <section id="join" className="mx-auto max-w-3xl px-5 sm:px-8 py-20">
        <Reveal>
          <h2 className="font-display text-5xl sm:text-7xl">
            READY? <span className="text-[color:var(--color-pink)] glow-pink">SIGN UP.</span>
          </h2>
          <p className="mt-3 text-muted-foreground">Drop your details, we'll reach out within 24 hours.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <SignupForm />
        </Reveal>
      </section>
    </>
  );
}

function FAQ({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="rounded-xl bg-[#0d0d0d] border border-white/5 overflow-hidden">
      <button onClick={() => setOpen((v) => !v)} className="w-full px-5 py-4 flex items-center justify-between text-left">
        <span className="font-display text-xl">{q}</span>
        <span className={`text-[color:var(--color-neon)] text-2xl transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-white/80">{a}</p>
        </div>
      </div>
    </div>
  );
}

function SignupForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", plan: "Standard", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Club TKO, I'd like to join.%0A%0AName: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0APlan: ${form.plan}%0A%0A${form.message}`;
    window.open(`https://wa.me/27000000000?text=${text}`, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mt-8 p-8 rounded-2xl bg-[color:var(--color-neon)] text-black text-center">
        <div className="font-display text-4xl">YOU'RE IN.</div>
        <p className="mt-2">We'll be in touch on WhatsApp shortly. Welcome to the squad.</p>
      </div>
    );
  }

  const input = "w-full px-4 py-3 rounded-xl bg-[#0d0d0d] border border-white/10 focus:border-[color:var(--color-neon)] focus:outline-none transition";

  return (
    <form onSubmit={submit} className="mt-8 grid gap-4">
      <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
      <div className="grid sm:grid-cols-2 gap-4">
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
        <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={input} />
      </div>
      <select value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })} className={input}>
        <option>Student — R270</option>
        <option>Standard — R450</option>
        <option>Day Pass — R120</option>
      </select>
      <textarea rows={4} placeholder="Anything we should know?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={input} />
      <button type="submit" className="btn-neon btn-neon-hover w-full !py-4">Send via WhatsApp</button>
    </form>
  );
}
