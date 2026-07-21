import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface EnquiryModalProps {
  open: boolean;
  topic: "Programs" | "Membership" | "Login" | null;
  onClose: () => void;
}

const COMPANY_EMAIL = "preventive.ph@gmail.com";

const copy: Record<
  "Programs" | "Membership" | "Login",
  { title: string; body: string; placeholder: string }
> = {
  Programs: {
    title: "Ask About Our Programs",
    body: "Tell us a bit about what you're looking for — CPD/CEU training, community health education, or something else — and our team will follow up by email.",
    placeholder: "I'd like to learn more about your programs, specifically...",
  },
  Membership: {
    title: "Ask About Membership",
    body: "Interested in joining as a member or partner organization? Share a few details and we'll get back to you by email.",
    placeholder: "I'd like to learn more about becoming a member...",
  },
  Login: {
    title: "Request Account Access",
    body: "Account log in isn't open yet — send us your details and we'll email you back with access or next steps.",
    placeholder: "I'd like to request access to my account...",
  },
};

export default function EnquiryModal({
  open,
  topic,
  onClose,
}: EnquiryModalProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // Lock background scroll while the dialog is open.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Reset form state each time the dialog is opened for a fresh topic.
  useEffect(() => {
    if (open) {
      setForm({ name: "", email: "", message: "" });
      setSubmitted(false);
    }
  }, [open, topic]);

  if (!topic) return null;
  const { title, body, placeholder } = copy[topic];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`${topic} Enquiry from ${form.name}`);
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    // Opens the user's mail client, addressed to the company, prefilled.
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${mailBody}`;

    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center px-4 py-8">
          <motion.div
            className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-forest-900/50 transition hover:bg-sage-50 hover:text-forest-900"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {!submitted ? (
              <>
                <h3
                  id="enquiry-modal-title"
                  className="font-display text-2xl font-semibold text-forest-800"
                >
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-900/70">
                  {body}
                </p>

                <form onSubmit={handleSubmit} className="mt-6">
                  <label className="block text-sm font-medium text-forest-900">
                    Fullname:
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="mt-2 w-full rounded-lg border border-forest-600/20 bg-sage-50 px-4 py-2.5 text-sm outline-none ring-lime-500 focus:ring-2"
                    />
                  </label>

                  <label className="mt-4 block text-sm font-medium text-forest-900">
                    Email:
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="mt-2 w-full rounded-lg border border-forest-600/20 bg-sage-50 px-4 py-2.5 text-sm outline-none ring-lime-500 focus:ring-2"
                    />
                  </label>

                  <label className="mt-4 block text-sm font-medium text-forest-900">
                    Message:
                    <textarea
                      required
                      rows={4}
                      placeholder={placeholder}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="mt-2 w-full resize-none rounded-lg border border-forest-600/20 bg-sage-50 px-4 py-2.5 text-sm outline-none ring-lime-500 focus:ring-2"
                    />
                  </label>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 w-full rounded-full bg-lime-500 py-3 text-sm font-semibold text-forest-950 transition hover:bg-lime-600"
                  >
                    Send Email
                  </motion.button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime-500/15 text-lime-600">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-forest-800">
                  Your email client is ready
                </h3>
                <p className="mt-2 text-sm text-forest-900/70">
                  We've opened a pre-filled email to {COMPANY_EMAIL} — just hit
                  send from there and we'll be in touch soon.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 rounded-full border border-forest-600/20 px-6 py-2.5 text-sm font-semibold text-forest-800 transition hover:bg-sage-50"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
