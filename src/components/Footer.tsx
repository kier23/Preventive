import type { ReactNode } from "react";
import { Reveal } from "../motion";

const siteMap = [
  { label: "Homepage", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Accreditation and certification", href: "#membership" },
  { label: "Our Team", href: "#team" },
  { label: "Contact Us", href: "#contact" },
];

const legal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-900 pt-16 text-white/80">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <h3 className="font-display text-2xl font-semibold text-lime-500">
              Preventive PH
            </h3>
            <p className="mt-3 max-w-xs text-sm text-white/60">
              Rest, breathe, talk, and slow down.
            </p>
            <div className="mt-6 flex gap-3">
              <SocialIcon label="Facebook">
                <path d="M14 9h3V6h-3a4 4 0 00-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2a1 1 0 011-1z" />
              </SocialIcon>
              <SocialIcon label="X">
                <path d="M4 4l16 16M20 4L4 20" />
              </SocialIcon>
              <SocialIcon label="Instagram">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </SocialIcon>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Site Map
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {siteMap.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="transition hover:text-lime-500">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Legal
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {legal.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="transition hover:text-lime-500">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="flex flex-col items-center gap-4 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Preventive PH. All rights reserved.</p>
          <a
            href="#top"
            className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 transition hover:border-lime-500 hover:text-lime-500"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ children, label }: { children: ReactNode; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition hover:border-lime-500 hover:text-lime-500"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        {children}
      </svg>
    </a>
  );
}
