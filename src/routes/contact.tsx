import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Club TKO Braamfontein" },
      { name: "description", content: "Get in touch with Club TKO. Located at 82 Juta St, Braamfontein, Johannesburg. WhatsApp, email or visit us." },
      { property: "og:title", content: "Contact Club TKO" },
      { property: "og:description", content: "Let's talk. Ready to train?" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const WHATSAPP = "https://wa.me/27000000000?text=Hi%20Club%20TKO%2C%20I%27d%20like%20to%20learn%20more%20about%20joining.";

const CARDS = [
  { label: "Location", value: "82 Juta St, Braamfontein", action: "Open in Maps", href: "https://maps.google.com/?q=82+Juta+St,+Braamfontein,+Johannesburg", color: "neon" },
  { label: "WhatsApp", value: "Tap to chat now", action: "Message us", href: WHATSAPP, color: "neon" },
  { label: "Instagram", value: "@clubtko", action: "Follow", href: "https://instagram.com/clubtko", color: "pink" },
  { label: "Email", value: "hello@clubtko.co.za", action: "Send email", href: "mailto:hello@clubtko.co.za", color: "purple" },
];

const colorMap: Record<string, string> = {
  neon: "var(--color-neon)",
  pink: "var(--color-pink)",
  purple: "var(--color-purple)",
};

function Contact() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-24 pb-12 noise">
        <Reveal>
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl leading-[0.85]">
            LET'S TALK.<br/>
            <span className="text-[color:var(--color-pink)] glow-pink">READY TO TRAIN?</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="block h-full p-6 rounded-2xl bg-[#0d0d0d] border border-white/5 hover:-translate-y-1 transition-all"
                style={{ boxShadow: `inset 0 0 0 0 ${colorMap[c.color]}` }}
              >
                <div className="text-xs tracking-widest uppercase" style={{ color: colorMap[c.color] }}>{c.label}</div>
                <div className="mt-2 font-display text-2xl">{c.value}</div>
                <div className="mt-6 text-sm text-white/70">{c.action} →</div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MAP */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <Reveal>
          <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[16/9]">
            <iframe
              title="Club TKO location map"
              src="https://www.google.com/maps?q=82+Juta+St,+Braamfontein,+Johannesburg&output=embed"
              className="w-full h-full grayscale-[40%] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>

      {/* FORM */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-20">
        <Reveal>
          <h2 className="font-display text-5xl sm:text-6xl">SEND A MESSAGE</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}

function ContactForm() {
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const input = "w-full px-4 py-3 rounded-xl bg-[#0d0d0d] border border-white/10 focus:border-[color:var(--color-neon)] focus:outline-none transition";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`);
    window.location.href = `mailto:hello@clubtko.co.za?subject=${subject}&body=${body}`;
    setDone(true);
  };

  if (done) {
    return (
      <div className="mt-8 p-8 rounded-2xl bg-[color:var(--color-neon)] text-black text-center animate-[scale-in_0.3s_ease-out]">
        <div className="font-display text-4xl">MESSAGE SENT.</div>
        <p className="mt-2">We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-4">
      <input required placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={input} />
      <input required type="email" placeholder="Your email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={input} />
      <textarea required rows={5} placeholder="Your message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={input} />
      <button type="submit" className="btn-neon btn-neon-hover w-full !py-4">Send Message</button>
    </form>
  );
}
