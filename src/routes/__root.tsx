import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const WHATSAPP_URL =
  "https://wa.me/27000000000?text=Hi%20Club%20TKO%2C%20I%27d%20like%20to%20learn%20more%20about%20joining.";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-[color:var(--color-neon)] glow-neon">404</h1>
        <h2 className="mt-4 font-display text-3xl">Page knocked out</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          That page doesn't exist. Get back in the ring.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-neon btn-neon-hover">Back home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl">Something broke.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try again or head home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-neon btn-neon-hover">Try again</button>
          <a href="/" className="btn-ghost">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Club TKO — Boxing & Fitness in Braamfontein" },
      { name: "description", content: "Club TKO is Braamfontein's home for boxing, pole, movement and fitness. Month-to-month membership. No lock-in contracts." },
      { name: "author", content: "Club TKO" },
      { property: "og:title", content: "Club TKO — Boxing & Fitness in Braamfontein" },
      { property: "og:description", content: "Club TKO is Braamfontein's home for boxing, pole, movement and fitness. Month-to-month membership. No lock-in contracts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#050505" },
      { name: "twitter:title", content: "Club TKO — Boxing & Fitness in Braamfontein" },
      { name: "twitter:description", content: "Club TKO is Braamfontein's home for boxing, pole, movement and fitness. Month-to-month membership. No lock-in contracts." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/24c0fd10-2e84-4356-a5ea-19cf3de9d22e/id-preview-219ca1b5--a87d0f1f-f994-44bd-85f4-442b0bd670b1.lovable.app-1781311172283.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/24c0fd10-2e84-4356-a5ea-19cf3de9d22e/id-preview-219ca1b5--a87d0f1f-f994-44bd-85f4-442b0bd670b1.lovable.app-1781311172283.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Anton&family=Inter:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SportsClub",
          name: "Club TKO",
          description: "Boxing and fitness club in Braamfontein, Johannesburg.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "82 Juta St",
            addressLocality: "Braamfontein",
            addressRegion: "Gauteng",
            addressCountry: "ZA",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <span className="font-display text-2xl tracking-wider text-white group-hover:text-[color:var(--color-neon)] transition-colors">
        CLUB <span className="text-[color:var(--color-neon)]">TKO</span>
      </span>
    </Link>
  );
}

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/classes", label: "Classes" },
  { to: "/membership", label: "Membership" },
  { to: "/contact", label: "Contact" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="font-display text-lg tracking-wide text-white/85 hover:text-[color:var(--color-neon)] transition-colors"
              activeProps={{ className: "font-display text-lg tracking-wide text-[color:var(--color-neon)] glow-neon" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/membership" className="btn-neon btn-neon-hover !py-2 !px-5 !text-base">Join Now</Link>
        </nav>
        <button
          aria-label="Open menu"
          className="md:hidden text-white p-2"
          onClick={() => setOpen(true)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col noise animate-[fade-in_0.2s_ease-out]">
          <div className="flex items-center justify-between px-5 h-16">
            <Logo />
            <button aria-label="Close menu" className="text-white p-2" onClick={() => setOpen(false)}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-7 px-6">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="font-display text-5xl text-white hover:text-[color:var(--color-neon)] hover:glow-neon transition-colors"
              >
                {n.label}
              </Link>
            ))}
            <Link to="/membership" onClick={() => setOpen(false)} className="btn-neon btn-neon-hover mt-6">Join Now</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display text-3xl">CLUB <span className="text-[color:var(--color-neon)]">TKO</span></div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Braamfontein's home for boxing, pole, movement & community. Train hard. Move different.
          </p>
        </div>
        <div>
          <h4 className="font-display text-xl text-[color:var(--color-neon)]">Visit</h4>
          <p className="mt-3 text-sm text-muted-foreground">82 Juta St<br/>Braamfontein<br/>Johannesburg</p>
        </div>
        <div>
          <h4 className="font-display text-xl text-[color:var(--color-neon)]">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-white/80 hover:text-[color:var(--color-neon)]">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl text-[color:var(--color-neon)]">Follow</h4>
          <div className="mt-3 flex gap-3">
            <a href="https://instagram.com/clubtko" target="_blank" rel="noreferrer" className="px-4 py-2 border border-white/15 rounded-full text-sm hover:bg-[color:var(--color-pink)] hover:border-transparent transition">Instagram</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="px-4 py-2 border border-white/15 rounded-full text-sm hover:bg-[color:var(--color-neon)] hover:text-black hover:border-transparent transition">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 px-5 sm:px-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Club TKO. No lock-ins. No ego. Just movement.
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] shadow-[0_0_24px_rgba(37,211,102,0.6)] hover:scale-110 transition-transform"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="#050505">
        <path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.98 2.65 1.12 2.83.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.89 0-10.67 4.78-10.67 10.67 0 1.88.5 3.71 1.43 5.32L5.33 26.67l5.51-1.44a10.6 10.6 0 0 0 5.18 1.32h.01c5.89 0 10.67-4.78 10.67-10.67 0-2.85-1.11-5.53-3.12-7.55a10.6 10.6 0 0 0-7.56-3z" />
      </svg>
    </a>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main className="min-h-screen pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </QueryClientProvider>
  );
}
