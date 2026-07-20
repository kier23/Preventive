import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Reveal } from "../motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Wire this up to your email/API provider of choice.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-sage-50 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-start">
        <Reveal offset={{ x: -40 }}>
          <h2 className="font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            Let's Connect!
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-forest-900/75">
            Have questions about our programs or want to learn more about natural
            health care? Reach out — we're here to help.
          </p>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-forest-900/50">
              Contact Details
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-forest-900/85">
              <li className="flex items-center gap-3">
                <IconPin /> Anywhere, Region, Philippines
              </li>
              <li className="flex items-center gap-3">
                <IconMail /> preventive.ph@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <IconPhone /> Email@email.com
              </li>
            </ul>
          </div>

          <p className="mt-8 text-sm italic text-forest-900/60">
            Whether you're curious about our services or ready to start your
            wellness journey, we're just a message away.
          </p>
        </Reveal>

        <Reveal offset={{ x: 40 }} delay={0.1}>
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-8 shadow-xl"
        >
          <label className="block text-sm font-medium text-forest-900">
            Fullname:
            <input
              type="text"
              required
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-2 w-full rounded-lg border border-forest-600/20 bg-sage-50 px-4 py-2.5 text-sm outline-none ring-lime-500 focus:ring-2"
            />
          </label>

          <label className="mt-5 block text-sm font-medium text-forest-900">
            Email:
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-2 w-full rounded-lg border border-forest-600/20 bg-sage-50 px-4 py-2.5 text-sm outline-none ring-lime-500 focus:ring-2"
            />
          </label>

          <label className="mt-5 block text-sm font-medium text-forest-900">
            Message:
            <textarea
              required
              rows={4}
              placeholder="Write your message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 w-full resize-none rounded-lg border border-forest-600/20 bg-sage-50 px-4 py-2.5 text-sm outline-none ring-lime-500 focus:ring-2"
            />
          </label>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full rounded-full bg-lime-500 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-lime-600"
          >
            Send
          </motion.button>

          {submitted && (
            <p className="mt-3 text-center text-xs font-medium text-forest-700">
              Thanks — your message has been noted.
            </p>
          )}
        </form>
        </Reveal>
      </div>
    </section>
  );
}

function IconPin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="flex-none">
      <path d="M12 21s-7-6.5-7-11a7 7 0 1114 0c0 4.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="flex-none">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="flex-none">
      <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.4 2.1L8 9.7a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.8.3 1.7.5 2.6.6a2 2 0 011.9 2z" />
    </svg>
  );
}
