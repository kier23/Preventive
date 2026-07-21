import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Preventive from "../assets/Logos/Preventive_Logo.png";
import EnquiryModal from "./EnquiryModal";

type NavItem =
  | { label: string; href: string; type: "anchor" }
  | { label: string; type: "modal"; topic: "Programs" | "Membership" };

const links: NavItem[] = [
  { label: "About Us", href: "#about", type: "anchor" },
  { label: "Programs", type: "modal", topic: "Programs" },
  { label: "Membership", type: "modal", topic: "Membership" },
  { label: "Our Team", href: "#team", type: "anchor" },
  { label: "Contact", href: "#contact", type: "anchor" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [modalTopic, setModalTopic] = useState<
    "Programs" | "Membership" | "Login" | null
  >(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textTone = scrolled
    ? "text-forest-900/80 hover:text-forest-900"
    : "text-white/90 hover:text-white";

  const openModal = (topic: "Programs" | "Membership" | "Login") => {
    setOpen(false);
    setModalTopic(topic);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/40 bg-white/60 shadow-sm backdrop-blur-xl"
            : "border-b border-white/10 bg-white/10 backdrop-blur-md"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <motion.span
              whileHover={{ scale: 1.06, rotate: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lime-500 backdrop-blur"
            >
              <img
                src={Preventive}
                alt="Preventive Logo"
                className="rounded-xl scale-110"
              />
            </motion.span>
            <span
              className={`font-display text-lg font-semibold transition-colors ${
                scrolled ? "text-forest-900" : "text-white"
              }`}
            >
              PREVENTIVE
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.label} className="relative">
                {l.type === "anchor" ? (
                  <a
                    href={l.href}
                    className={`group text-sm font-medium transition-colors ${textTone}`}
                  >
                    {l.label}
                    <span className="block h-0.5 max-w-0 bg-lime-500 transition-all duration-300 group-hover:max-w-full" />
                  </a>
                ) : (
                  <button
                    onClick={() => openModal(l.topic)}
                    className={`group text-sm font-medium transition-colors ${textTone}`}
                  >
                    {l.label}
                    <span className="block h-0.5 max-w-0 bg-lime-500 transition-all duration-300 group-hover:max-w-full" />
                  </button>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <motion.button
              onClick={() => openModal("Login")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-lime-500 px-6 py-2.5 text-sm font-semibold text-forest-950 shadow-sm transition-colors hover:bg-lime-600"
            >
              Log in
            </motion.button>
          </div>

          <button
            className={`flex h-9 w-9 items-center justify-center rounded-md md:hidden ${
              scrolled ? "text-forest-900" : "text-white"
            }`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/20 bg-white/80 backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-4 px-6 py-4">
                {links.map((l) => (
                  <li key={l.label}>
                    {l.type === "anchor" ? (
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block text-sm font-medium text-forest-900/80"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => openModal(l.topic)}
                        className="block text-left text-sm font-medium text-forest-900/80"
                      >
                        {l.label}
                      </button>
                    )}
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => openModal("Login")}
                    className="w-full rounded-full bg-lime-500 px-6 py-2.5 text-sm font-semibold text-forest-950"
                  >
                    Log in
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <EnquiryModal
        open={modalTopic !== null}
        topic={modalTopic}
        onClose={() => setModalTopic(null)}
      />
    </>
  );
}
