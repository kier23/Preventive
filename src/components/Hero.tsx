import { motion } from "framer-motion";
import leavesbg from "../assets/Background/Bg.png";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-forest-950">
      <div className="absolute inset-0">
        <motion.img
          src={leavesbg}
          alt="Background"
          className="h-full w-full opacity-50"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: easeOut }}
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-6 pb-28 pt-40 md:pb-36 md:pt-48">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="font-display text-5xl font-semibold leading-[1.05] text-white md:text-7xl"
        >
          Prevention
          <br />
          Starts Early
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
          className="max-w-md text-base text-white/80 md:text-lg"
        >
          Don't wait for symptoms before taking action
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: easeOut }}
          className="mt-2 flex flex-wrap gap-4"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-lime-500 px-7 py-3 text-sm font-semibold text-forest-950 shadow-lg shadow-lime-500/20 transition-colors hover:bg-lime-600"
          >
            Join Us
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            Learn More
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
